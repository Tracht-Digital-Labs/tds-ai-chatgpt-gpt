# AGENTS.md — tds-ai-chatgpt-gpt

Configuration of the custom GPT "Tracht Digital Redaktion". The Actions come from
`https://api.tracht-digital.de/ai/v1/openapi.json` (tools in `tds-ext-ai-pkg`); this repo
holds only what is pasted into the GPT editor.

## Commands

```bash
node scripts/check.mjs   # instruction length (8,000), no "Ich" sentence start, no tokens
```

## Hard rules

- Never commit a token; it is entered in the GPT editor only.
- Never copy the OpenAPI document here; the GPT imports it from the API.
- Instructions follow the house copy rules and stay under 8,000 characters.
- Releases via the Release workflow.
