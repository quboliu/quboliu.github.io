import { createMarkdownProcessor, parseFrontmatter } from "@astrojs/markdown-remark";
import rehypeRaw from "rehype-raw";

export async function checkJottingFormat(markdown) {
  const { content } = parseFrontmatter(markdown, { frontmatter: "empty-with-lines" });
  const issues = [];

  // Inspect rendered elements so code examples and literal quotation marks are allowed.
  function checkElement(node) {
    if (node.tagName === "blockquote" || node.tagName === "q") {
      issues.push({
        line: node.position?.start.line,
        message: "Jottings must use plain paragraphs instead of quote formatting",
      });
      return;
    }
    for (const child of node.children ?? []) checkElement(child);
  }

  const processor = await createMarkdownProcessor({
    syntaxHighlight: false,
    rehypePlugins: [rehypeRaw, () => checkElement],
  });
  await processor.render(content);
  return issues;
}
