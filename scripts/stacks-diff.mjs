#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

const catalogPath =
  process.argv[2] ??
  path.join(os.homedir(), "literature/collection/books/catalog.json");
const stacksRoot = path.resolve("src/content/stacks");

if (!fs.existsSync(catalogPath)) {
  process.stderr.write(`Catalog not found: ${catalogPath}\n`);
  process.exit(1);
}

const catalog = JSON.parse(fs.readFileSync(catalogPath, "utf8"));
const existing = new Set(
  fs.existsSync(stacksRoot)
    ? fs
        .readdirSync(stacksRoot, { withFileTypes: true })
        .filter(
          entry =>
            entry.isDirectory() &&
            !entry.name.startsWith("_") &&
            fs.existsSync(path.join(stacksRoot, entry.name, "index.md"))
        )
        .map(entry => entry.name)
    : []
);

const missing = catalog.filter(book => !existing.has(book.id));
const extra = [...existing].filter(
  id => !catalog.some(book => book.id === id)
);

process.stdout.write(
  `Catalog: ${catalog.length} books | Stacks: ${existing.size} cards | Missing: ${missing.length}\n`
);

if (extra.length) {
  process.stdout.write(`\nCards not in catalog (${extra.length}):\n`);
  for (const id of extra) process.stdout.write(`  - ${id}\n`);
}

if (missing.length) {
  const byCategory = new Map();
  for (const book of missing) {
    const list = byCategory.get(book.category) ?? [];
    list.push(book);
    byCategory.set(book.category, list);
  }
  process.stdout.write("\nMissing by category:\n");
  for (const [category, books] of byCategory) {
    process.stdout.write(`  ${category}: ${books.length}\n`);
  }
}
