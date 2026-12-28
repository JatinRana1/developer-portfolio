import { siteOrigin, sitemapPaths } from "../src/lib/publication.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { discover } from "../scripts/projects.mjs";

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), "portfolio-test-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  function add(name, changes = {}, body = "## Overview") {
    const folder = join(root, name);
    mkdirSync(folder, { recursive: true });
    const data = {
      title: name, slug: name, summary: "Summary", description: "Description",
      status: "published", order: 1, featured: true, category: "Test", stack: ["Test"],
      ...changes,
    };
    writeFileSync(join(folder, "index.mdx"), `---\n${JSON.stringify(data)}\n---\n${body}\n`);
  }
  return { add, read: () => discover(root, root) };
}

test("automatic discovery, display order, drafts, GFM and stable IDs", async (t) => {
  const { add, read } = fixture(t);
  add("a", { order: 2 }, "## Design & tests\n\n|a|b|\n|-|-|\n|c|d|\n\n### Other");
  add("private", { status: "draft" }, "TODO");
  add("b", { sections: [{ id: "fixed-id", label: "Overview" }] });
  const result = await read();
  assert.deepEqual(result.map(({ project }) => project.slug), ["b", "a"]);
  assert.equal(result[0].project.sections[0].id, "fixed-id");
  assert.deepEqual(result[1].project.sections, [{ label: "Design & tests", id: "design-tests" }]);
  assert.match(result[1].code, /id: "design-tests"/);
  assert.match(result[1].code, /table:/);
});

for (const [reason, data, expected] of [
  ["duplicate slug", { slug: "a" }, /Duplicate slug/],
  ["duplicate order", {}, /Duplicate published order/],
  ["missing cover", { order: 2, cover: { src: "/projects/b/a.png", alt: "A", width: 1, height: 1 } }, /Missing or misplaced cover/],
  ["untrusted URL scheme", { demoUrl: "javascript:alert(1)" }, /demoUrl/],
  ["invalid date range", { startDate: "2025-01-01", endDate: "2024-01-01" }, /endDate/],
  ["empty stack", { stack: [] }, /stack/],
  ["invalid order", { order: -1 }, /order/],
  ["missing alt", { cover: { src: "/projects/b/a.png", width: 1, height: 1 } }, /alt/],
  ["mismatched sections", { order: 2, sections: [{ id: "a", label: "Other" }] }, /Expected heading/],
]) {
  test(`rejects ${reason} with source path`, async (t) => {
    const { add, read } = fixture(t);
    add("a");
    add("b", data);
    await assert.rejects(read(), (error) => {
      assert.match(error.message, /index\.mdx/);
      assert.match(error.message, expected);
      return true;
    });
  });
}

test("rejects duplicate headings, H1 and unresolved draft copy", async (t) => {
  const { add, read } = fixture(t);
  for (const body of ["## Overview\n\n## Overview", "# Title", "## Overview\n\nTODO"]) {
    add("a", {}, body);
    await assert.rejects(read(), /duplicate|plain|TODO/);
  }
});

test("a switch to draft removes the entry before MDX compilation", async (t) => {
  const { add, read } = fixture(t);
  add("draft");
  const [entry] = await read();
  assert.equal(entry.project.slug, "draft");
  add("draft", { status: "draft" }, "This is incomplete <MDX");
  assert.deepEqual(await read(), []);
});

test("public sitemap excludes both drafts and published previews", async (t) => {
  const { add, read } = fixture(t);
  add("ready");
  add("private", { status: "draft" });
  add("sample", { order: 2, preview: true });
  const entries = await read();
  assert.deepEqual(sitemapPaths(entries.map(({ project }) => project)), [
    "/", "/projects", "/experience", "/about", "/contact", "/projects/ready",
  ]);
});

test("site origin is optional and rejects invalid metadata bases", () => {
  assert.equal(siteOrigin(undefined), undefined);
  assert.equal(siteOrigin("https://example.org/"), "https://example.org");
  for (const value of ["invalid", "file:///tmp/", "https://user@example.org", "https://example.org/path", "https://example.org/?q=x"]) {
    assert.throws(() => siteOrigin(value), /SITE_URL/);
  }
});
