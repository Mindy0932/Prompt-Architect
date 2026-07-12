# Prompt Architect — Vercel Deployment

1. Import this folder as a Vercel project, or push it to a GitHub repository and import that repository.
2. In **Settings → Environment Variables**, add `QWEN_API_KEY` with your existing Qwen API key. Apply it to Production and Preview.
3. Deploy. The site and the AI endpoint share the same domain, so no additional frontend configuration is required.

Do not upload a local `.env` file or share the API key in source code.
