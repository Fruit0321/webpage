# Sites Environment

This directory is reserved for OpenAI Sites metadata.

- Do not commit production environment variables or secrets here.
- If a Site is created, keep `.openai/hosting.json` under version control and reuse its `project_id`.
- Runtime values must be configured in Sites settings, then redeploy the approved saved version.
- Keep local variable names in `.env.example`; keep real values only in local `.env` or Sites settings.
