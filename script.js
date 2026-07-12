"use strict";

// =====================
// DOM REFERENCES
// =====================

const generateBtn = document.getElementById("generate-btn");
const promptContent = document.getElementById("prompt-content");
const briefContent = document.getElementById("brief-content");
const analysisContent = document.getElementById("analysis-content");
const blueprintContent = document.getElementById("blueprint-content");
const assistantText = document.getElementById("assistant-text");
const selectedGoal = document.getElementById("selected-goal");
const creativeVision = document.getElementById("creative-vision");
const mediaFormat = document.getElementById("media-format");
const mediaPlatform = document.getElementById("media-platform");
const targetAudience = document.getElementById("target-audience");
const communicationGoal = document.getElementById("communication-goal");
const contextStatus = document.getElementById("context-status");
const contextSummary = document.getElementById("context-summary");
const visionExamples = document.getElementById("vision-examples");

const directionSection = document.getElementById("direction-section");
const strategySection = document.getElementById("strategy-section");
const briefSection = document.getElementById("creative-brief-section");
const promptSection = document.getElementById("prompt-section");
const analysisSection = document.getElementById("analysis-section");
const exportSection = document.getElementById("export-section");

const goalButtons = document.querySelectorAll(".goal-btn");
const visualButtons = document.querySelectorAll(".visual-btn");
const subjectButtons = document.querySelectorAll(".subject-btn");
const constraintButtons = document.querySelectorAll(".constraint-btn");
const strategyButtons = document.querySelectorAll(".strategy-btn");

const copyBtn = document.getElementById("copy-btn");
const downloadBtn = document.getElementById("download-btn");
const jsonBtn = document.getElementById("json-btn");
const historyList = document.getElementById("history-list");
const historyModal = document.getElementById("history-modal");
const historyModalContent = document.getElementById("history-modal-content");
const historyModalTitle = document.getElementById("history-modal-title");
const historyModalClose = document.getElementById("history-modal-close");
const historyModalCancel = document.getElementById("history-modal-cancel");
const historyModalRestore = document.getElementById("history-modal-restore");

const API_BASE_URL =
  window.PROMPT_ARCHITECT_CONFIG?.apiBaseUrl ||
  (window.location.protocol === "file:"
    ? "http://localhost:5000"
    : window.location.origin);
const GENERATION_TIMEOUT_MS = 60000;
const LANGUAGE_STORAGE_KEY = "prompt-architect-language";
let currentLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY) || "en";

const zhHantTranslations = {
  "Media Context": "媒體使用情境",
  "Creative Vision": "創意願景",
  "Creative Direction": "創意方向",
  "AI Direction": "AI 創意解讀",
  "Media Analysis": "媒體分析",
  "Design Your Creative Vision": "打造你的創意願景",
  "Turn creative intent into platform-aware visual communication.": "將創意意圖轉化為適合平台傳播的視覺策略。",
  "Where will this visual communicate?": "這個視覺將在哪裡傳播？",
  "Define the media format, distribution context, audience, and communication goal.": "設定媒體形式、發布平台、目標受眾與傳播目標。",
  "Context incomplete": "情境尚未完整",
  "Context ready": "情境已就緒",
  "Media Format": "媒體形式",
  "Select a format": "選擇媒體形式",
  "Article Cover": "文章封面",
  "Social Post": "社交媒體貼文",
  "Storyboard": "分鏡概念圖",
  "Campaign Poster": "宣傳海報",
  "Distribution Context": "發布平台",
  "Select a platform": "選擇發布平台",
  "WeChat Official Account": "微信公眾號",
  "Short-video Platform": "短影片平台",
  "General Digital Display": "一般數碼展示",
  "Target Audience": "目標受眾",
  "Communication Goal": "傳播目標",
  "Select a goal": "選擇傳播目標",
  "Build Awareness": "建立認知",
  "Drive Engagement": "促進互動",
  "Explain Information": "解釋資訊",
  "Evoke Emotion": "喚起情感",
  "Encourage Action": "鼓勵行動",
  "Choose a format and platform to receive media-specific creative guidance.": "選擇媒體形式與平台，以獲得針對性的創意指引。",
  "Describe the subject, the feeling you want to create, and why it matters to this audience.": "描述主題、希望營造的感受，以及它為何對目標受眾重要。",
  "Choose a media format and platform to see tailored examples.": "選擇媒體形式與平台後即可查看情境化示例。",
  "Try an example": "試用示例",
  "What is the communication purpose?": "這次創作的傳播用途是什麼？",
  "Editorial Story": "編輯敘事",
  "Brand or Campaign Narrative": "品牌或活動敘事",
  "Social Engagement": "社交互動",
  "Informational Explainer": "資訊解說",
  "Define the Creative Direction": "設定創意方向",
  "Primary Subject": "主要表達對象",
  "Person or Community": "人物或社群",
  "Product or Service": "產品或服務",
  "Place or Environment": "地點或環境",
  "Issue, Data, or Idea": "議題、數據或概念",
  "Production Constraints": "製作限制",
  "Reserve Headline Space": "預留標題空間",
  "Text Overlay Allowed": "允許文字疊加",
  "Brand-safe Composition": "品牌安全構圖",
  "Thumbnail-first Readability": "縮圖優先辨識",
  "Logo Placement Area": "預留標誌位置",
  "No Embedded Text": "畫面不含內嵌文字",
  "Mood": "情緒氛圍",
  "Mysterious": "神秘",
  "Minimal": "極簡",
  "Emotional": "感性",
  "Futuristic": "未來感",
  "Visual Style": "視覺風格",
  "Cinematic": "電影感",
  "Anime": "動畫風格",
  "Realistic": "寫實",
  "Surreal": "超現實",
  "Lighting": "光線",
  "Soft Light": "柔光",
  "Golden Hour": "黃金時刻",
  "Neon Light": "霓虹光",
  "High Contrast": "高對比",
  "Camera Language": "鏡頭語言",
  "Close-up": "特寫",
  "Wide Shot": "廣角全景",
  "85mm Lens": "85mm 鏡頭",
  "Drone View": "空拍視角",
  "Choose a Prompt Strategy": "選擇提示詞策略",
  "Different creative strategies influence how AI interprets your vision.": "不同策略會影響 AI 如何解讀你的創意願景。",
  "Balanced": "平衡",
  "Concept Art": "概念藝術",
  "Commercial": "商業傳播",
  "AI Creative Brief": "AI 創意簡報",
  "Brief not generated yet": "尚未生成創意簡報",
  "AI Prompt Studio": "AI 提示詞工作室",
  "Generate AI Prompt": "生成 AI 提示詞",
  "Your generated prompt will appear here.": "生成的提示詞將顯示在這裡。",
  "Generate a prompt to receive AI evaluation.": "生成提示詞後即可取得 AI 評估。",
  "AI assessment based on the selected media context. Scores are directional, not objective measurements.": "此評估以所選媒體情境為基礎；分數僅供方向參考，並非客觀測量。",
  "Export": "匯出",
  "Copy Prompt": "複製提示詞",
  "Export JSON": "匯出 JSON",
  "Creative Assistant": "創意助手",
  "AI Creative Guide": "AI 創意指引",
  "Creative Blueprint": "創意藍圖",
  "Prompt History": "提示詞紀錄",
  "No previous prompts.": "尚無歷史提示詞。",
  "Creative Concept": "創意概念",
  "Generated Prompt": "生成提示詞",
  "Production-ready": "可直接製作",
  "Next Iteration": "下一輪優化",
  "Refine with AI Suggestion": "依照 AI 建議優化",
  "Creative Clarity": "創意清晰度",
  "Media Fit": "媒體適配度",
  "Platform Readiness": "平台發布適配度",
  "Next improvement": "下一步改進",
  "Saved iteration": "已儲存版本",
  "Close": "關閉",
  "Restore This Version": "還原此版本",
  "Try Again": "再試一次",
  "Copied!": "已複製！",
  "Copy failed": "複製失敗",
  "Generation failed": "生成失敗",
  "Generating...": "生成中…",
  "Generating creative direction...": "正在生成創意方向…",
  "Recommended next action": "建議的下一步",
  "Environment": "環境",
  "Key Elements": "關鍵元素",
  "Composition": "構圖",
  "Lighting Strategy": "光線策略",
  "Color System": "色彩系統",
  "Material & Texture": "材質與質感",
  "Creative Identity": "創意定位",
  "Visual Language": "視覺語言",
  "Emotional Direction": "情緒方向",
  "Production Approach": "製作方式",
  "Subject pending": "尚未選擇主體",
  "Developing": "尚在發展中",
  "Not defined": "尚未設定",
  "Define the intended media context.": "請先設定預期的媒體使用情境。",
  "Describe your creative intention...": "請描述你的創意意圖…",
  "Balance creative exploration with clarity, coherence, and practical production choices.": "兼顧創意探索、清晰表達、整體一致性與可執行的製作選擇。",
  "Prioritize atmosphere, camera language, environmental storytelling, and emotional pacing.": "優先考慮氛圍、鏡頭語言、環境敘事與情緒節奏。",
  "Prioritize world-building, symbolic visuals, imaginative exploration, and visual experimentation.": "優先發展世界觀、象徵性視覺、想像力探索與視覺實驗。",
  "Prioritize information hierarchy, brand recognition, audience response, and action.": "優先考慮資訊層級、品牌辨識、受眾回應與行動引導。",
  "Narrative Emotion": "敘事情緒"
  ,"Use one dominant focal point, strong contrast, and a protected headline area. Keep details legible at thumbnail size.": "使用單一明確焦點、足夠對比與受保護的標題區域，並確保縮圖尺寸下仍可辨識。"
  ,"Build a clear first-glance hook, keep the composition readable on a phone, and reserve flexible space for concise overlay copy.": "建立第一眼即可理解的視覺吸引點，確保手機閱讀清晰，並為簡潔疊加文字預留彈性空間。"
  ,"Prioritize a strong opening frame, clear subject separation, and composition that remains readable under interface overlays.": "優先設計有力的開場畫面、清晰的主體分離，以及在介面覆蓋下仍易讀的構圖。"
  ,"Use a scalable focal structure, controlled text-safe space, and avoid important details near crop-sensitive edges.": "採用可縮放的焦點結構與受控文字安全區，避免將重要細節放在容易裁切的邊緣。"
  ,"Start by defining the media format and distribution context. This determines how composition, hierarchy, and platform fit will be evaluated.": "先設定媒體形式與發布平台，這將決定構圖、資訊層級與平台適配的評估方式。"
  ,"Now define the target audience and communication goal. Media fit depends on who should notice the visual and what response it should create.": "接著設定目標受眾與傳播目標；媒體適配取決於誰應注意畫面，以及希望引發什麼反應。"
  ,"Write a concise Creative Vision that states the central idea and intended feeling.": "寫下一段簡潔的創意願景，說明核心概念與希望營造的感受。"
  ,"Choose the primary visual subject so the composition has a clear focal anchor.": "選擇主要表達對象，讓構圖具有明確的視覺焦點。"
  ,"Select one visual style to establish a consistent image language.": "選擇一種視覺風格，以建立一致的影像語言。"
  ,"Select a lighting direction to control hierarchy and atmosphere.": "選擇光線方向，以控制視覺層級與氛圍。"
  ,"Add at least one mood to define the audience's intended emotional response.": "至少加入一種情緒氛圍，以界定希望受眾產生的情感反應。"
  ,"Add camera language if framing is important to this media format.": "若取景對此媒體形式重要，請加入相應的鏡頭語言。"
  ,"Your direction is ready to generate. Review whether the focal point remains legible in the selected distribution context.": "創意方向已可生成；請再次確認視覺焦點在所選發布情境中仍清晰易讀。"
  ,"Emotional pet story": "寵物情感故事"
  ,"Editorial explainer": "編輯資訊解說"
  ,"Human story": "人物故事"
  ,"Local discovery": "城市探索"
  ,"Opening frame": "開場畫面"
  ,"Campaign sequence": "活動敘事序列"
  ,"Campaign concept": "宣傳概念"
  ,"Cultural story": "文化故事"
};

const originalTextNodes = new WeakMap();

function t(englishText) {
  return currentLanguage === "zh-Hant"
    ? zhHantTranslations[englishText] || englishText
    : englishText;
}

function translateTextNodes(root = document.body) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node;

  while ((node = walker.nextNode())) {
    if (["SCRIPT", "STYLE"].includes(node.parentElement?.tagName)) continue;

    if (!originalTextNodes.has(node)) {
      originalTextNodes.set(node, node.nodeValue);
    }

    const original = originalTextNodes.get(node);
    const trimmed = original.trim();
    const translated = t(trimmed);

    if (!trimmed || translated === trimmed) {
      node.nodeValue = original;
      continue;
    }

    const leading = original.match(/^\s*/)?.[0] || "";
    const trailing = original.match(/\s*$/)?.[0] || "";
    node.nodeValue = `${leading}${translated}${trailing}`;
  }
}

function applyLanguage(language) {
  currentLanguage = language === "zh-Hant" ? "zh-Hant" : "en";
  localStorage.setItem(LANGUAGE_STORAGE_KEY, currentLanguage);
  document.documentElement.lang = currentLanguage;

  document.querySelectorAll(".language-btn").forEach((button) => {
    const active = button.dataset.language === currentLanguage;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  const audiencePlaceholder =
    currentLanguage === "zh-Hant"
      ? "例如：關注城市文化的 Z 世代受眾"
      : "e.g. urban Gen Z culture enthusiasts";
  const visionPlaceholder =
    currentLanguage === "zh-Hant"
      ? "描述你的創意、故事、產品或視覺概念…"
      : "Describe your creative idea, story, product, or visual concept...";

  if (targetAudience) targetAudience.placeholder = audiencePlaceholder;
  if (creativeVision) creativeVision.placeholder = visionPlaceholder;

  translateTextNodes();
  syncMediaContext();
  if (aiResult) {
    renderGeneratedBrief();
    renderOutput();
    renderAnalysis();
  }
}

// =====================
// STATE
// =====================

let finalPrompt = "";
let aiResult = null;
let promptHistory = [];
let isGenerating = false;
let previewedHistoryIndex = null;
const HISTORY_STORAGE_KEY = "prompt-architect-history-v3";

const creativeData = {
  mediaContext: {
    format: "",
    platform: "",
    audience: "",
    communicationGoal: ""
  },
  idea: "",
  goal: "",
  subject: "",
  mood: [],
  style: "",
  lighting: "",
  camera: [],
  constraints: [],
  strategy: "Balanced"
};

const mediaRules = {
  "WeChat Official Account": {
    priority: "clear hierarchy and strong recognition in a fast-moving article feed",
    guidance: "Use one dominant focal point, strong contrast, and a protected headline area. Keep details legible at thumbnail size."
  },
  Xiaohongshu: {
    priority: "mobile-first discovery, immediate emotional appeal, and save-worthy visual value",
    guidance: "Build a clear first-glance hook, keep the composition readable on a phone, and reserve flexible space for concise overlay copy."
  },
  "Short-video Platform": {
    priority: "vertical-screen storytelling and rapid visual comprehension",
    guidance: "Prioritize a strong opening frame, clear subject separation, and composition that remains readable under interface overlays."
  },
  "General Digital Display": {
    priority: "adaptable visual hierarchy across digital placements",
    guidance: "Use a scalable focal structure, controlled text-safe space, and avoid important details near crop-sensitive edges."
  }
};

function getVisionExamples(context) {
  const platform = context.platform;
  const format = context.format;

  if (platform === "WeChat Official Account") {
    return [
      {
        label: "Editorial explainer",
        text: "Visualize how everyday food waste moves through a city, using one clear focal subject and space for an editorial headline."
      },
      {
        label: "Human story",
        text: "Tell the quiet story of a night-shift worker returning home at dawn, designed to make urban readers pause and empathize."
      }
    ];
  }

  if (platform === "Xiaohongshu") {
    return [
      {
        label: "Emotional pet story",
        text: "Create a warm visual story about a rescued dog experiencing its first day in a new home, designed to encourage young pet owners to pause and connect emotionally."
      },
      {
        label: "Local discovery",
        text: "Show the sensory atmosphere of a small neighborhood bakery at first light, inviting young city residents to save and share the discovery."
      }
    ];
  }

  if (platform === "Short-video Platform" || format === "Storyboard") {
    return [
      {
        label: "Opening frame",
        text: "Create a striking opening frame for a short video about a student leaving a crowded metro station and discovering a hidden rooftop garden."
      },
      {
        label: "Campaign sequence",
        text: "Develop a visual moment that introduces a zero-waste refill service through one human action, clear product context, and immediate mobile-screen readability."
      }
    ];
  }

  return [
    {
      label: "Campaign concept",
      text: "Create a public-facing visual concept that makes a local sustainability initiative feel immediate, human, and easy to understand."
    },
    {
      label: "Cultural story",
      text: "Tell a visual story about a disappearing neighborhood ritual, balancing contemporary design with emotional respect for cultural memory."
    }
  ];
}

function renderVisionExamples() {
  if (!visionExamples) return;

  const context = creativeData.mediaContext;

  if (!context.format || !context.platform) {
    visionExamples.innerHTML =
      `<span class="example-helper">${escapeHTML(
        t("Choose a media format and platform to see tailored examples.")
      )}</span>`;
    return;
  }

  const examples = getVisionExamples(context);
  visionExamples.innerHTML = `
    <span class="example-label">${escapeHTML(t("Try an example"))}</span>
    ${examples
      .map(
        (example, index) =>
          `<button class="example-chip" type="button" data-example-index="${index}">${escapeHTML(
            t(example.label)
          )}</button>`
      )
      .join("")}
  `;

  visionExamples.querySelectorAll(".example-chip").forEach((button) => {
    button.addEventListener("click", () => {
      const example = examples[Number(button.dataset.exampleIndex)];
      if (!example) return;

      if (
        creativeVision.value.trim() &&
        !window.confirm("Replace your current Creative Vision with this example?")
      ) {
        return;
      }

      creativeVision.value = example.text;
      creativeData.idea = example.text;
      creativeVision.focus();
      updateAll();
    });
  });
}

// =====================
// HELPERS
// =====================

function escapeHTML(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function setHidden(element, hidden) {
  if (element) element.classList.toggle("hidden", hidden);
}

function getButtonText(button) {
  return button.dataset.value || button.textContent.trim();
}

function createDownload(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();

  window.setTimeout(() => URL.revokeObjectURL(url), 0);
}

function showSectionsAfterGoal() {
  [directionSection, strategySection, briefSection, promptSection].forEach(
    (section) => setHidden(section, false)
  );
}

function normalizeAIResult(data) {
  const result = data && typeof data === "object" ? data : {};
  const fallbackMetric = (metric, score, reason, improvement) => ({
    score: Math.max(0, Math.min(100, Number(metric?.score) || score)),
    reason: String(metric?.reason || reason),
    improvement: String(metric?.improvement || improvement)
  });
  const evaluation = result.mediaEvaluation || {};

  return {
    creativeConcept: String(result.creativeConcept || "No creative concept returned."),
    visualDirection:
      result.visualDirection && typeof result.visualDirection === "object"
        ? result.visualDirection
        : {},
    generatedPrompt: String(result.generatedPrompt || ""),
    creativeSuggestion: String(
      result.creativeSuggestion || "No creative suggestion returned."
    ),
    mediaEvaluation: {
      creativeClarity: fallbackMetric(
        evaluation.creativeClarity,
        70,
        "The creative direction contains a recognizable central idea.",
        "Clarify the intended subject, emotion, and visual hierarchy."
      ),
      mediaFit: fallbackMetric(
        evaluation.mediaFit,
        70,
        "The direction has a basic relationship to the selected media context.",
        "Connect the composition more explicitly to the audience and communication goal."
      ),
      platformReadiness: fallbackMetric(
        evaluation.platformReadiness,
        65,
        "The prompt contains a usable production direction.",
        "Specify crop safety, text-safe space, and small-screen legibility."
      )
    }
  };
}

function saveHistory() {
  try {
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(promptHistory));
  } catch (error) {
    console.warn("Prompt history could not be saved on this device.", error);
  }
}

function loadHistory() {
  try {
    const stored = JSON.parse(localStorage.getItem(HISTORY_STORAGE_KEY) || "[]");
    promptHistory = Array.isArray(stored) ? stored : [];
  } catch (error) {
    console.warn("Saved prompt history could not be loaded.", error);
    promptHistory = [];
  }
}

// =====================
// MEDIA CONTEXT
// =====================

function syncMediaContext() {
  creativeData.mediaContext = {
    format: mediaFormat?.value || "",
    platform: mediaPlatform?.value || "",
    audience: targetAudience?.value.trim() || "",
    communicationGoal: communicationGoal?.value || ""
  };

  const context = creativeData.mediaContext;
  const complete = Object.values(context).every(Boolean);
  const platformRule = mediaRules[context.platform];

  if (contextStatus) {
    contextStatus.textContent = complete ? t("Context ready") : t("Context incomplete");
    contextStatus.classList.toggle("ready", complete);
  }

  if (contextSummary) {
    if (!context.format && !context.platform) {
      contextSummary.textContent = t(
        "Choose a format and platform to receive media-specific creative guidance."
      );
    } else {
      const parts = [
        context.format && `${context.format} for ${context.platform || "a digital platform"}`,
        context.audience && `designed for ${context.audience}`,
        context.communicationGoal && `with the goal to ${context.communicationGoal.toLowerCase()}`
      ].filter(Boolean);

      contextSummary.textContent =
        currentLanguage === "zh-Hant"
          ? `${t(context.format || "")}${context.platform ? `，發布於${t(context.platform)}` : ""}${
              context.audience ? `，面向${context.audience}` : ""
            }${context.communicationGoal ? `，傳播目標為${t(context.communicationGoal)}` : ""}。${
              platformRule?.guidance
                ? t(platformRule.guidance)
                : "完成媒體情境後即可取得平台化指引。"
            }`
          : `${parts.join(", ")}. ${
              platformRule?.guidance ||
              "Complete the context to unlock platform-aware guidance."
            }`;
    }
  }

  renderVisionExamples();
  updateAll();
}

[mediaFormat, mediaPlatform, communicationGoal].forEach((field) => {
  field?.addEventListener("change", syncMediaContext);
});

targetAudience?.addEventListener("input", syncMediaContext);

// =====================
// CREATIVE VISION
// =====================

if (creativeVision) {
  creativeData.idea = creativeVision.value.trim();

  creativeVision.addEventListener("input", () => {
    creativeData.idea = creativeVision.value.trim();
    updateAll();
  });
}

// =====================
// GOAL
// =====================

goalButtons.forEach((button) => {
  button.addEventListener("click", () => {
    goalButtons.forEach((item) => item.classList.remove("selected"));
    button.classList.add("selected");

    creativeData.goal = button.dataset.goal || getButtonText(button);

    if (selectedGoal) {
      selectedGoal.innerHTML = `Creative Goal: <strong>${escapeHTML(
        creativeData.goal
      )}</strong>`;
    }

    showSectionsAfterGoal();
    updateAll();
  });
});

// =====================
// SUBJECT
// =====================

subjectButtons.forEach((button) => {
  button.addEventListener("click", () => {
    subjectButtons.forEach((item) => item.classList.remove("selected"));
    button.classList.add("selected");
    creativeData.subject = getButtonText(button);
    updateAll();
  });
});

// =====================
// VISUAL DIRECTION
// =====================

visualButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const group = button.dataset.group;
    const singleSelect = group === "style" || group === "lighting";

    if (singleSelect) {
      const wasSelected = button.classList.contains("selected");
      document
        .querySelectorAll(`.visual-btn[data-group="${group}"]`)
        .forEach((item) => item.classList.remove("selected"));
      if (!wasSelected) button.classList.add("selected");
    } else {
      button.classList.toggle("selected");
    }

    collectVisual();
    updateAll();
  });
});

function collectVisual() {
  creativeData.mood = [];
  creativeData.style = "";
  creativeData.lighting = "";
  creativeData.camera = [];

  document.querySelectorAll(".visual-btn.selected").forEach((item) => {
    const value = getButtonText(item);
    const group = item.dataset.group;

    if (group === "mood") creativeData.mood.push(value);
    if (group === "style") creativeData.style = value;
    if (group === "lighting") creativeData.lighting = value;
    if (group === "camera") creativeData.camera.push(value);
  });
}

// =====================
// CONSTRAINTS
// =====================

constraintButtons.forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.toggle("selected");
    creativeData.constraints = Array.from(
      document.querySelectorAll(".constraint-btn.selected")
    ).map(getButtonText);
    updateAll();
  });
});

// =====================
// STRATEGY
// =====================

strategyButtons.forEach((button) => {
  button.addEventListener("click", () => {
    strategyButtons.forEach((item) => item.classList.remove("selected"));
    button.classList.add("selected");
    creativeData.strategy = button.dataset.strategy || getButtonText(button);
    updateAll();
  });
});

// =====================
// UI UPDATES
// =====================

function updateAll() {
  updateCreativeBrief();
  updateBlueprint();
  updateAssistant();
}

function updateCreativeBrief() {
  if (!briefContent) return;

  briefContent.innerHTML = `
    <div class="brief-placeholder">
      <strong>Brief not generated yet</strong>
      <p>
        This area will contain the AI's professional interpretation of your
        media strategy, composition, visual system, and narrative direction.
      </p>
    </div>
  `;
}

function renderGeneratedBrief(result = aiResult) {
  if (!briefContent || !result) return;

  const visual = result.visualDirection || {};
  const directionItems = [
    ["Environment", visual.environment],
    ["Key Elements", visual.keyElements],
    ["Composition", visual.composition],
    ["Lighting Strategy", visual.lightingStrategy],
    ["Color System", visual.colorSystem],
    ["Material & Texture", visual.materialTexture],
    ["Narrative Emotion", visual.narrativeEmotion]
  ].filter(([, value]) => value);

  briefContent.innerHTML = `
    <div class="brief-concept">
      <span class="eyebrow">AI interpretation</span>
      <p>${escapeHTML(result.creativeConcept)}</p>
    </div>
    <div class="brief-direction-grid">
      ${directionItems
        .map(
          ([label, value]) => `
            <div class="brief-direction-item">
              <strong>${escapeHTML(label)}</strong>
              <p>${escapeHTML(value)}</p>
            </div>
          `
        )
        .join("")}
    </div>
  `;
}

function updateBlueprint() {
  if (!blueprintContent) return;

  const vision = creativeData.idea || t("Describe your creative intention...");
  const context = creativeData.mediaContext;
  const visual = [
    creativeData.style,
    ...creativeData.mood,
    creativeData.lighting
  ]
    .filter(Boolean)
    .map((value) => t(value))
    .join(" + ");
  const production = [
    creativeData.strategy,
    ...creativeData.camera,
    ...creativeData.constraints
  ]
    .filter(Boolean)
    .map((value) => t(value))
    .join(" + ");
  const contextSeparator = currentLanguage === "zh-Hant" ? "・" : " · ";

  blueprintContent.innerHTML = `
    <div class="blueprint-item">
      <strong>${t("Media Context")}</strong>
      <p>${escapeHTML(
        [context.format, context.platform, context.communicationGoal]
          .map((value) => t(value))
          .filter(Boolean)
          .join(contextSeparator) || t("Define the intended media context.")
      )}</p>
    </div>

    <div class="blueprint-item">
      <strong>${t("Creative Vision")}</strong>
      <p>${escapeHTML(vision)}</p>
    </div>

    <div class="blueprint-item">
      <strong>${t("Creative Identity")}</strong>
      <p>
        ${escapeHTML(t(creativeData.goal || "Not defined"))}<br>
        ${escapeHTML(t(creativeData.subject || "Subject pending"))}
      </p>
    </div>

    <div class="blueprint-item">
      <strong>${t("Visual Language")}</strong>
      <p>${escapeHTML(visual || t("Developing"))}</p>
    </div>

    <div class="blueprint-item">
      <strong>${t("Emotional Direction")}</strong>
      <p>${escapeHTML(
        creativeData.mood.length
          ? creativeData.mood.map((value) => t(value)).join(currentLanguage === "zh-Hant" ? "、" : ", ")
          : t("Not defined")
      )}</p>
    </div>

    <div class="blueprint-item">
      <strong>${t("Production Approach")}</strong>
      <p>${escapeHTML(production || t("Not defined"))}</p>
    </div>
  `;
}

function updateAssistant() {
  if (!assistantText) return;

  const context = creativeData.mediaContext;
  const platformRule = mediaRules[context.platform];

  if (!context.format || !context.platform) {
    assistantText.textContent =
      "Start by defining the media format and distribution context. This determines how composition, hierarchy, and platform fit will be evaluated.";
    return;
  }

  if (!context.audience || !context.communicationGoal) {
    assistantText.textContent =
      "Now define the target audience and communication goal. Media fit depends on who should notice the visual and what response it should create.";
    return;
  }

  if (!creativeData.goal) {
    assistantText.textContent = `${platformRule?.guidance || "Define the creative goal next."} Then choose what kind of visual you want to create.`;
    return;
  }

  const nextStep = !creativeData.idea
    ? "Write a concise Creative Vision that states the central idea and intended feeling."
    : !creativeData.subject
      ? "Choose the primary visual subject so the composition has a clear focal anchor."
      : !creativeData.style
        ? "Select one visual style to establish a consistent image language."
        : !creativeData.lighting
          ? "Select a lighting direction to control hierarchy and atmosphere."
          : creativeData.mood.length === 0
            ? "Add at least one mood to define the audience's intended emotional response."
            : creativeData.camera.length === 0
              ? "Add camera language if framing is important to this media format."
              : "Your direction is ready to generate. Review whether the focal point remains legible in the selected distribution context.";

  assistantText.innerHTML = `
    <strong>Recommended next action</strong><br><br>
    ${escapeHTML(nextStep)}
    ${
      platformRule?.guidance
        ? `<span class="assistant-context-note">${escapeHTML(
            platformRule.guidance
          )}</span>`
        : ""
    }
  `;
}

// =====================
// REQUEST DATA
// =====================

function buildCreativeBrief() {
  return {
    mediaContext: { ...creativeData.mediaContext },
    idea: creativeData.idea,
    goal: creativeData.goal,
    subject: creativeData.subject,
    mood: [...creativeData.mood],
    style: creativeData.style,
    lighting: creativeData.lighting,
    camera: [...creativeData.camera],
    constraints: [...creativeData.constraints],
    strategy: creativeData.strategy
  };
}

// =====================
// GENERATE
// =====================

if (generateBtn) {
  generateBtn.addEventListener("click", async () => {
    if (isGenerating) return;

    const missingContext = Object.values(creativeData.mediaContext).some(
      (value) => !value
    );

    if (missingContext) {
      if (promptContent) {
        promptContent.innerHTML =
          '<div class="ai-result error">Please complete the Media Context before generating.</div>';
      }
      document
        .getElementById("media-context-section")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    if (!creativeData.goal) {
      if (promptContent) {
        promptContent.innerHTML =
          '<div class="ai-result">Please select a creative goal first.</div>';
      }
      return;
    }

    isGenerating = true;
    generateBtn.disabled = true;
    generateBtn.classList.add("is-loading");
    const originalButtonText = generateBtn.textContent;
    generateBtn.textContent = t("Generating...");

    if (promptContent) {
      promptContent.innerHTML =
        '<div class="ai-result">Generating creative direction...</div>';
    }

    try {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(
        () => controller.abort(),
        GENERATION_TIMEOUT_MS
      );
      let response;

      try {
        response = await fetch(`${API_BASE_URL}/api/generate`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ creativeBrief: buildCreativeBrief() }),
          signal: controller.signal
        });
      } finally {
        window.clearTimeout(timeoutId);
      }

      let data;

      try {
        data = await response.json();
      } catch {
        throw new Error("The server returned an invalid response.");
      }

      if (!response.ok) {
        throw new Error(
          data.detail
            ? `${data.error || "Request failed"}: ${data.detail}`
            : data.error || `Request failed (${response.status}).`
        );
      }

      if (data.error) throw new Error(data.error);

      const normalizedResult = normalizeAIResult(data);

      if (!normalizedResult.generatedPrompt.trim()) {
        throw new Error("The server did not return a generated prompt.");
      }

      aiResult = normalizedResult;
      finalPrompt = normalizedResult.generatedPrompt;

      promptHistory.push({
        version: `Prompt ${promptHistory.length + 1}`,
        content: finalPrompt,
        time: new Date().toLocaleTimeString(),
        output: structuredClone(normalizedResult),
        creativeBrief: structuredClone(buildCreativeBrief())
      });
      saveHistory();

      renderOutput();
      renderGeneratedBrief();
      renderAnalysis();
      updateHistory();
      setHidden(analysisSection, false);
      setHidden(exportSection, false);
    } catch (error) {
      console.error("Prompt generation failed:", error);

      if (promptContent) {
        const message =
          error.name === "AbortError"
            ? "The AI service took too long to respond."
            : error.message || "Unknown error";
        promptContent.innerHTML = `
          <div class="ai-result error">
            <strong>Generation failed</strong>
            <p>${escapeHTML(message)}</p>
            <button id="retry-generation-btn" type="button">Try Again</button>
          </div>
        `;
        document
          .getElementById("retry-generation-btn")
          ?.addEventListener("click", () => generateBtn.click());
      }
    } finally {
      isGenerating = false;
      generateBtn.disabled = false;
      generateBtn.classList.remove("is-loading");
      generateBtn.textContent = originalButtonText;
    }
  });
}

// =====================
// OUTPUT
// =====================

function renderOutput() {
  if (!promptContent || !aiResult) return;

  promptContent.innerHTML = `
    <div class="ai-result">
      <div class="result-section concept-section">
        <span class="eyebrow">Creative Concept</span>
        <p>${escapeHTML(aiResult.creativeConcept)}</p>
      </div>

      <div class="result-section prompt-output-section">
        <div class="result-section-heading">
          <h4>Generated Prompt</h4>
          <span>Production-ready</span>
        </div>
        <p class="generated-prompt-text">${escapeHTML(aiResult.generatedPrompt)}</p>
      </div>

      <div class="result-section suggestion-section">
        <h4>Next Iteration</h4>
        <p>${escapeHTML(aiResult.creativeSuggestion)}</p>
      </div>

      <button id="refine-btn" class="secondary-action" type="button">
        Refine with AI Suggestion
      </button>
    </div>
  `;

  document.getElementById("refine-btn")?.addEventListener("click", () => {
    const originalVision = creativeData.idea.trim();
    const refinement = aiResult.creativeSuggestion.trim();
    const nextVision = originalVision
      ? `${originalVision}\n\nRefinement direction: ${refinement}`
      : refinement;

    creativeVision.value = nextVision;
    creativeData.idea = nextVision;
    updateAll();
    creativeVision.focus();
    creativeVision.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

// =====================
// ANALYSIS
// =====================

function renderAnalysis() {
  if (!analysisContent || !aiResult) return;

  const titles = {
    creativeClarity: "Creative Clarity",
    mediaFit: "Media Fit",
    platformReadiness: "Platform Readiness"
  };
  const entries = Object.entries(aiResult.mediaEvaluation || {});

  analysisContent.innerHTML = entries.length
    ? entries
        .map(
          ([key, metric]) => `
            <div class="analysis-card">
              <div class="score-heading">
                <h4>${escapeHTML(titles[key] || key)}</h4>
                <strong>${escapeHTML(Math.round(metric.score))}</strong>
              </div>
              <div class="score-track" role="progressbar" aria-label="${escapeHTML(
                titles[key] || key
              )}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${escapeHTML(
                Math.round(metric.score)
              )}">
                <span data-score="${escapeHTML(metric.score)}" style="width:0"></span>
              </div>
              <p>${escapeHTML(metric.reason)}</p>
              <div class="metric-improvement">
                <strong>Next improvement</strong>
                <span>${escapeHTML(metric.improvement)}</span>
              </div>
            </div>
          `
        )
        .join("")
    : '<div class="analysis-card"><p>No analysis was returned.</p></div>';

  window.requestAnimationFrame(() => {
    analysisContent.querySelectorAll(".score-track span").forEach((bar) => {
      bar.style.width = `${bar.dataset.score}%`;
    });
  });
}

// =====================
// HISTORY
// =====================

function updateHistory() {
  if (!historyList) return;

  historyList.innerHTML = "";

  promptHistory.forEach((item, index) => {
    const historyItem = document.createElement("button");
    const preview =
      item.content.length > 100
        ? `${item.content.slice(0, 100)}...`
        : item.content;

    historyItem.type = "button";
    historyItem.className = "history-item";
    historyItem.dataset.index = String(index);
    historyItem.innerHTML = `
      <strong>${escapeHTML(item.version)}</strong>
      <p>${escapeHTML(preview)}</p>
      <small>${escapeHTML(item.time)}</small>
    `;

    historyItem.addEventListener("click", () => openHistoryPreview(index));
    historyList.appendChild(historyItem);
  });
}

function openHistoryPreview(index) {
  const item = promptHistory[index];
  if (!item || !historyModal || !historyModalContent) return;

  previewedHistoryIndex = index;
  const context = item.creativeBrief?.mediaContext || {};
  const versionLabel = item.version || `Prompt ${index + 1}`;

  if (historyModalTitle) {
    historyModalTitle.textContent = versionLabel;
  }

  historyModalContent.innerHTML = `
    <div class="history-preview-meta">
      <span>${escapeHTML(item.time || "Saved version")}</span>
      <span>${escapeHTML(
        [context.format, context.platform].filter(Boolean).join(" · ") ||
          "Media context unavailable"
      )}</span>
    </div>

    <div class="history-preview-section">
      <strong>Creative Vision</strong>
      <p>${escapeHTML(
        item.creativeBrief?.idea || "No Creative Vision saved in this version."
      )}</p>
    </div>

    <div class="history-preview-section">
      <strong>Creative Concept</strong>
      <p>${escapeHTML(item.output?.creativeConcept || "Not available")}</p>
    </div>

    <div class="history-preview-section prompt-preview">
      <strong>Generated Prompt</strong>
      <p>${escapeHTML(item.content || "Not available")}</p>
    </div>
  `;

  historyModal.classList.remove("hidden");
  document.body.classList.add("modal-open");
  historyModalClose?.focus();
}

function closeHistoryPreview() {
  if (!historyModal) return;
  historyModal.classList.add("hidden");
  document.body.classList.remove("modal-open");
  previewedHistoryIndex = null;
}

historyModalClose?.addEventListener("click", closeHistoryPreview);
historyModalCancel?.addEventListener("click", closeHistoryPreview);
historyModal?.addEventListener("click", (event) => {
  if (event.target === historyModal) closeHistoryPreview();
});
historyModalRestore?.addEventListener("click", () => {
  if (previewedHistoryIndex === null) return;
  const index = previewedHistoryIndex;
  closeHistoryPreview();
  restoreHistory(index);
  promptSection?.scrollIntoView({ behavior: "smooth", block: "start" });
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !historyModal?.classList.contains("hidden")) {
    closeHistoryPreview();
  }
});

function restoreHistory(index) {
  const item = promptHistory[index];
  if (!item) return;

  aiResult = structuredClone(item.output);
  finalPrompt = item.content;
  if (item.creativeBrief) restoreCreativeBrief(item.creativeBrief);
  renderOutput();
  renderGeneratedBrief();
  renderAnalysis();
  setHidden(analysisSection, false);
  setHidden(exportSection, false);
}

function restoreCreativeBrief(snapshot) {
  const restored = structuredClone(snapshot);

  creativeData.mediaContext = restored.mediaContext || {
    format: "",
    platform: "",
    audience: "",
    communicationGoal: ""
  };
  creativeData.idea = restored.idea || "";
  creativeData.goal = restored.goal || "";
  creativeData.subject = restored.subject || "";
  creativeData.mood = restored.mood || [];
  creativeData.style = restored.style || "";
  creativeData.lighting = restored.lighting || "";
  creativeData.camera = restored.camera || [];
  creativeData.constraints = restored.constraints || [];
  creativeData.strategy = restored.strategy || "Balanced";

  mediaFormat.value = creativeData.mediaContext.format;
  mediaPlatform.value = creativeData.mediaContext.platform;
  targetAudience.value = creativeData.mediaContext.audience;
  communicationGoal.value = creativeData.mediaContext.communicationGoal;
  creativeVision.value = creativeData.idea;

  goalButtons.forEach((button) => {
    button.classList.toggle(
      "selected",
      (button.dataset.goal || getButtonText(button)) === creativeData.goal
    );
  });
  subjectButtons.forEach((button) => {
    button.classList.toggle("selected", getButtonText(button) === creativeData.subject);
  });
  constraintButtons.forEach((button) => {
    button.classList.toggle(
      "selected",
      creativeData.constraints.includes(getButtonText(button))
    );
  });
  strategyButtons.forEach((button) => {
    button.classList.toggle(
      "selected",
      (button.dataset.strategy || getButtonText(button)) === creativeData.strategy
    );
  });
  visualButtons.forEach((button) => {
    const value = getButtonText(button);
    const group = button.dataset.group;
    const selected =
      (group === "mood" && creativeData.mood.includes(value)) ||
      (group === "style" && creativeData.style === value) ||
      (group === "lighting" && creativeData.lighting === value) ||
      (group === "camera" && creativeData.camera.includes(value));
    button.classList.toggle("selected", selected);
  });

  if (selectedGoal) {
    selectedGoal.innerHTML = `Creative Goal: <strong>${escapeHTML(
      creativeData.goal || "Not defined"
    )}</strong>`;
  }

  showSectionsAfterGoal();
  syncMediaContext();
}

// =====================
// EXPORT
// =====================

if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    if (!finalPrompt) return;

    const originalText = copyBtn.textContent;

    try {
      await navigator.clipboard.writeText(finalPrompt);
      copyBtn.textContent = t("Copied!");
    } catch (error) {
      console.error("Copy failed:", error);
      copyBtn.textContent = t("Copy failed");
    }

    window.setTimeout(() => {
      copyBtn.textContent = originalText;
    }, 1500);
  });
}

if (downloadBtn) {
  downloadBtn.addEventListener("click", () => {
    if (!finalPrompt) return;
    createDownload("prompt.txt", finalPrompt, "text/plain;charset=utf-8");
  });
}

if (jsonBtn) {
  jsonBtn.addEventListener("click", () => {
    if (!aiResult) return;

    createDownload(
      "prompt-architect.json",
      JSON.stringify(
        {
          creativeBlueprint: buildCreativeBrief(),
          output: aiResult,
          history: promptHistory
        },
        null,
        2
      ),
      "application/json;charset=utf-8"
    );
  });
}

// =====================
// NAVIGATION
// =====================

document.querySelectorAll(".nav-item").forEach((item) => {
  item.addEventListener("click", () => {
    document
      .querySelectorAll(".nav-item")
      .forEach((navItem) => navItem.classList.remove("active"));

    item.classList.add("active");

    const targetId = item.dataset.target;
    const target = targetId ? document.getElementById(targetId) : null;

    if (target) {
      setHidden(target, false);
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// =====================
// INITIAL RENDER
// =====================

document
  .querySelectorAll(
    ".goal-btn, .subject-btn, .constraint-btn, .visual-btn, .strategy-btn"
  )
  .forEach((button) => {
    if (!button.dataset.value) {
      button.dataset.value =
        button.dataset.goal || button.dataset.strategy || button.textContent.trim();
    }
  });

document.querySelectorAll(".language-btn").forEach((button) => {
  button.addEventListener("click", () => applyLanguage(button.dataset.language));
});

const translationObserver = new MutationObserver((mutations) => {
  if (currentLanguage !== "zh-Hant") return;
  if (mutations.some((mutation) => mutation.addedNodes.length > 0)) {
    translateTextNodes();
  }
});

translationObserver.observe(document.body, { childList: true, subtree: true });

collectVisual();
loadHistory();
updateHistory();
applyLanguage(currentLanguage);
