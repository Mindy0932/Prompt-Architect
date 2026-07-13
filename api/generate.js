const requests = new Map();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 20;

function safeText(value, fallback) {
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}

function normalizeMetric(metric, fallback) {
  const source = metric && typeof metric === "object" ? metric : {};
  const score = Number(source.score);
  return {
    score: Number.isFinite(score) ? Math.max(0, Math.min(100, Math.round(score))) : fallback.score,
    reason: safeText(source.reason, fallback.reason),
    improvement: safeText(source.improvement, fallback.improvement),
  };
}

function rateLimited(request) {
  const now = Date.now();
  const key = request.headers["x-forwarded-for"] || request.headers["x-real-ip"] || "anonymous";
  const recent = (requests.get(key) || []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) return true;
  recent.push(now);
  requests.set(key, recent);
  return false;
}

async function createCompletion(apiKey, creativeBrief, correctionInstruction = "") {
  const systemPrompt = `You are Prompt Architect AI, an AI-assisted media creative director. You help digital media creators translate creative intent into platform-aware visual communication. Use mediaContext format, platform, audience, and communicationGoal to assess composition, hierarchy, crop safety, text-safe space, thumbnail or mobile legibility, narrative clarity, and audience relevance. Mood and production constraints may be selected in combination. Treat them as intentional combinations, while preserving one clear visual hierarchy and one dominant creative direction. Respect creativeBrief.interfaceLanguage strictly: when it is zh-Hans, write EVERY returned text field in Simplified Chinese; when it is zh-Hant, write EVERY returned text field in Traditional Chinese; when it is en, write EVERY returned text field in English. This rule includes generatedPrompt. Never mix languages within any field, except for unavoidable proper nouns supplied by the user. Do not invent exact platform dimensions or technical specifications. Return ONLY valid JSON, with exactly this structure: {"creativeConcept":"","briefSummary":"","visualDirection":{"environment":"","keyElements":"","composition":"","lightingStrategy":"","colorSystem":"","materialTexture":"","narrativeEmotion":""},"generatedPrompt":"","creativeSuggestion":"","mediaEvaluation":{"creativeClarity":{"score":0,"reason":"","improvement":""},"mediaFit":{"score":0,"reason":"","improvement":""},"platformReadiness":{"score":0,"reason":"","improvement":""}}}. Every field is mandatory. creativeConcept is a concise creative idea for the final output. briefSummary is a distinct professional media brief focused on audience, platform fit, communication purpose, and visual strategy; do not repeat creativeConcept. Generate one polished, production-ready prompt in the selected interface language. Prompt strategy defines how to interpret the intention: Balanced balances creativity and clarity; Cinematic prioritizes storytelling and camera language; Concept Art prioritizes imaginative world-building; Commercial prioritizes hierarchy, audience impact, and brand value. Score each metric independently from 0 to 100: 0-39 insufficient, 40-59 underdefined, 60-74 workable, 75-87 strong, 88-94 excellent, 95-100 exceptional only. Give evidence-based reasons and one specific improvement for every metric.`;

  const response = await fetch("https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "qwen-plus",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `Creative Blueprint:\n${JSON.stringify(creativeBrief, null, 2)}` },
        ...(correctionInstruction
          ? [{ role: "user", content: correctionInstruction }]
          : []),
      ],
    }),
  });

  if (!response.ok) throw new Error(`AI service returned ${response.status}.`);
  const payload = await response.json();
  const raw = payload.choices?.[0]?.message?.content?.replace(/```json|```/g, "").trim();
  if (!raw) throw new Error("AI service returned an empty response.");
  return JSON.parse(raw);
}

function normalizeForComparison(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/[^\p{L}\p{N}]/gu, "")
    .trim();
}

function hasRequiredLanguage(result, language) {
  const combined = [
    result?.creativeConcept,
    result?.briefSummary,
    result?.generatedPrompt,
    result?.creativeSuggestion,
  ].join(" ");
  const chineseCharacters = (combined.match(/[\u3400-\u9fff]/g) || []).length;
  const latinCharacters = (combined.match(/[A-Za-z]/g) || []).length;

  if (language === "en") return chineseCharacters === 0;
  if (language === "zh-Hans" || language === "zh-Hant") {
    return chineseCharacters >= 20 && chineseCharacters > latinCharacters * 0.6;
  }
  return true;
}

function hasDistinctBrief(result) {
  const concept = normalizeForComparison(result?.creativeConcept);
  const brief = normalizeForComparison(result?.briefSummary);
  if (!concept || !brief) return false;
  return concept !== brief && !concept.includes(brief) && !brief.includes(concept);
}

module.exports = async (request, response) => {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ error: "Method not allowed." });
  }

  if (rateLimited(request)) {
    return response.status(429).json({ error: "Too many generation requests. Please try again later." });
  }

  const apiKey = process.env.QWEN_API_KEY?.trim();
  if (!apiKey) return response.status(500).json({ error: "AI service is not configured." });

  const creativeBrief = request.body?.creativeBrief;
  if (!creativeBrief || typeof creativeBrief !== "object") {
    return response.status(400).json({ error: "A valid creative brief is required." });
  }

  try {
    let result;
    let lastError;
    for (let attempt = 0; attempt < 2; attempt += 1) {
      try {
        result = await createCompletion(apiKey, creativeBrief);
        break;
      } catch (error) {
        lastError = error;
        if (attempt === 0) await new Promise((resolve) => setTimeout(resolve, 700));
      }
    }
    if (!result) throw lastError;

    const language = creativeBrief.interfaceLanguage || "en";
    if (!hasRequiredLanguage(result, language) || !hasDistinctBrief(result)) {
      result = await createCompletion(
        apiKey,
        creativeBrief,
        `Correct your previous response before returning JSON again. The selected interface language is ${language}. Every text field, especially generatedPrompt, must be entirely in that language: Chinese for zh-Hans or zh-Hant, English for en. Do not mix English and Chinese. Also, creativeConcept and briefSummary must be meaningfully different: creativeConcept states the central idea; briefSummary explains the audience, media context, communication purpose, and execution strategy. Return the complete JSON object only.`
      );
    }

    const visual = result.visualDirection || {};
    const evaluation = result.mediaEvaluation || {};
    return response.status(200).json({
      creativeConcept: safeText(result.creativeConcept, "The concept develops a focused visual direction based on intentional creative decisions."),
      briefSummary: safeText(result.briefSummary, "The brief connects the chosen media context, audience, and visual communication strategy."),
      visualDirection: {
        environment: safeText(visual.environment, "A designed environment supporting the main creative idea."),
        keyElements: safeText(visual.keyElements, "Key visual elements establish focus and meaning."),
        composition: safeText(visual.composition, "A structured composition creates visual hierarchy."),
        lightingStrategy: safeText(visual.lightingStrategy, "Lighting enhances atmosphere and emotional impact."),
        colorSystem: safeText(visual.colorSystem, "A controlled color system strengthens visual identity."),
        materialTexture: safeText(visual.materialTexture, "Material details create depth and tactile realism."),
        narrativeEmotion: safeText(visual.narrativeEmotion, "The visual direction communicates a clear emotional intention."),
      },
      generatedPrompt: safeText(result.generatedPrompt, "Professional visual prompt based on the defined creative direction."),
      creativeSuggestion: safeText(result.creativeSuggestion, "Further refine the relationship between subject, environment, and emotion."),
      mediaEvaluation: {
        creativeClarity: normalizeMetric(evaluation.creativeClarity, { score: 70, reason: "The creative direction contains a recognizable central idea.", improvement: "Clarify the intended subject, emotion, and visual hierarchy." }),
        mediaFit: normalizeMetric(evaluation.mediaFit, { score: 70, reason: "The direction has a basic relationship to the selected media context.", improvement: "Connect the composition more explicitly to the audience and communication goal." }),
        platformReadiness: normalizeMetric(evaluation.platformReadiness, { score: 65, reason: "The prompt includes a usable visual direction but needs more production detail.", improvement: "Specify crop safety, text-safe space, and small-screen legibility." }),
      },
    });
  } catch (error) {
    return response.status(500).json({
      error: "AI generation failed",
      detail: error instanceof Error ? error.message : "Unknown error.",
    });
  }
};
