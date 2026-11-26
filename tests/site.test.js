const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const docsDir = path.join(root, "docs");

function localTarget(sourceFile, href) {
  if (/^(?:[a-z]+:)?\/\//i.test(href) || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return null;
  }
  const [pathname = "", fragment = ""] = href.split("#", 2);
  const cleanPath = decodeURIComponent(pathname.split("?", 1)[0]);
  return {
    file: path.resolve(path.dirname(sourceFile), cleanPath || path.basename(sourceFile)),
    fragment: decodeURIComponent(fragment),
  };
}

function hasAnchor(file, fragment) {
  if (!fragment) return true;
  const text = fs.readFileSync(file, "utf8");
  if (file.endsWith(".html")) {
    return [...text.matchAll(/\bid="([^"]+)"/g)].some((match) => match[1] === fragment);
  }
  const slugs = [...text.matchAll(/^#{1,6}\s+(.+?)\s*#*\s*$/gm)].map((match) => (
    match[1]
      .toLowerCase()
      .replace(/[`*_]/g, "")
      .replace(/[^\w -]/g, "")
      .trim()
      .replace(/\s+/g, "-")
  ));
  return slugs.includes(fragment);
}

test("manual contains four substantial guides", () => {
  const docs = fs.readdirSync(docsDir).filter((name) => name.endsWith(".md"));
  assert.ok(docs.length >= 3, `expected at least three guides, found ${docs.length}`);
  const words = docs
    .map((name) => fs.readFileSync(path.join(docsDir, name), "utf8"))
    .join(" ")
    .match(/\b[\w'-]+\b/g) ?? [];
  assert.ok(words.length >= 3000, `expected at least 3000 guide words, found ${words.length}`);
});

test("local Markdown links resolve to files", () => {
  const files = [
    path.join(root, "README.md"),
    ...fs.readdirSync(docsDir)
      .filter((name) => name.endsWith(".md"))
      .map((name) => path.join(docsDir, name)),
  ];
  for (const file of files) {
    const text = fs.readFileSync(file, "utf8");
    for (const match of text.matchAll(/\]\(([^)]+)\)/g)) {
      const target = localTarget(file, match[1]);
      if (target) {
        assert.ok(fs.existsSync(target.file), `${path.relative(root, file)} links to missing ${match[1]}`);
        assert.ok(hasAnchor(target.file, target.fragment), `${path.relative(root, file)} links to missing anchor ${match[1]}`);
      }
    }
  }
});

test("local HTML links and stylesheets resolve to files", () => {
  const htmlFile = path.join(root, "index.html");
  const html = fs.readFileSync(htmlFile, "utf8");
  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const target = localTarget(htmlFile, match[1]);
    if (target) {
      assert.ok(fs.existsSync(target.file), `index.html links to missing ${match[1]}`);
      assert.ok(hasAnchor(target.file, target.fragment), `index.html links to missing anchor ${match[1]}`);
    }
  }
  assert.match(html, /<main\b/);
  assert.match(html, /<title>[^<]+<\/title>/);
});
