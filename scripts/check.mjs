// Checks the GPT configuration before it is pasted into the GPT editor:
// ChatGPT cuts instructions at 8,000 characters, and the house rule that no
// sentence opens with "Ich" holds for the instructions themselves.
import { readFileSync } from "node:fs";

const MAX = 8000;
const text = readFileSync(new URL("../gpt/instructions.md", import.meta.url), "utf8");
const problems = [];
if (text.length > MAX) problems.push(`instructions.md: ${text.length} characters, the GPT editor takes ${MAX}`);
if (/(^|[.!?:]\s+|\n\s*-\s+)Ich\b/u.test(text)) problems.push("instructions.md: a sentence opens with „Ich“");
if (/tds_pat_[0-9a-f]{8}/.test(text + readFileSync(new URL("../gpt/settings.md", import.meta.url), "utf8"))) {
  problems.push("gpt/: contains what looks like an API token");
}
if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`gpt check: ok (${text.length}/${MAX} characters)`);
