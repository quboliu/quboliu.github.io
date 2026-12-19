import assert from "node:assert/strict";
import test from "node:test";
import { checkJottingFormat } from "./jotting-format.mjs";

test("Jottings flag Markdown and HTML quotations at their source lines", async () => {
  const issues = await checkJottingFormat(
    '---\nlang: en\n---\n\n> Passage\n\n<div><BLOCKQUOTE cite="source">Text</BLOCKQUOTE></div>\n\nAn inline <q>quote</q>.'
  );
  assert.deepEqual(issues.map(issue => issue.line), [5, 7, 9]);
});

test("Jottings allow ordinary quotes, credits and code examples", async () => {
  const text = [
    "正文“原话”。2 > 1。",
    "— [Source](https://example.org/)",
    "Inline `<blockquote>` and `>`.",
    "```md\n> Example\n<q>Example</q>\n```",
  ].join("\n\n");
  assert.deepEqual(await checkJottingFormat(text), []);
});
