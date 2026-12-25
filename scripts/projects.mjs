import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { compile } from "@mdx-js/mdx";
import gfm from "remark-gfm";
import { parse } from "yaml";
import { figure, metadata } from "../src/lib/projects/schema.mjs";
import { checkDiagram } from "./diagrams.mjs";

function articlePlugin(declared, sections, checkImage) {
  return () => (tree) => {
    const used = new Set(["top", "main"]);
    function walk(node) {
      if (node.type === "image") checkImage(node.url, node.alt);
      if (node.type === "heading") {
        if (![2, 3].includes(node.depth) || node.children.some((n) => n.type !== "text")) {
          throw Error("Use plain ## or ### headings. The layout supplies H1.");
        }
        const label = node.children.map((n) => n.value).join("").trim();
        const entry = node.depth === 2 && declared?.[sections.length];
        if (entry && entry.label !== label) throw Error(`Expected heading "${entry.label}", found "${label}"`);
        const id = entry?.id || label.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");
        if (!id || used.has(id)) throw Error(`Missing, duplicate or reserved heading ID "${id}"`);
        used.add(id);
        node.data = { hProperties: { id } };
        if (node.depth === 2) sections.push({ id, label });
        else if (!sections.length) throw Error("Start the article with an H2");
      }
      node.children?.forEach(walk);
    }
    walk(tree);
    if (!sections.length || (declared && declared.length !== sections.length)) {
      throw Error("Expected at least one H2 and matching sections");
    }
  };
}

function readEntry(path) {
  const raw = readFileSync(path, "utf8").replaceAll("\r\n", "\n");
  const match = /^---\n([\s\S]*?)\n---(?:\n|$)/.exec(raw);
  if (!match) throw Error("Expected YAML frontmatter between --- lines");
  return { data: metadata.parse(parse(match[1])), body: raw.slice(match[0].length) };
}

export async function discover(root, assets, { render } = {}) {
  const projects = [];
  const slugs = new Set();
  const orders = new Set();
  for (const folder of readdirSync(root).sort()) {
    const path = join(root, folder, "index.mdx");
    if (!existsSync(path)) continue;
    try {
      const { data, body } = readEntry(path);
      const { slug, order } = data;
      if (slugs.has(slug)) throw Error(`Duplicate slug "${slug}"`);
      slugs.add(slug);
      if (slug !== folder) {
        if (existsSync(join(root, slug, "index.mdx")) && readEntry(join(root, slug, "index.mdx")).data.slug === slug) {
          throw Error(`Duplicate slug "${slug}"`);
        }
        throw Error(`Slug "${slug}" must match directory "${folder}"`);
      }
      if (data.status === "draft") continue;
      if (orders.has(order)) throw Error(`Duplicate published order ${order}`);
      orders.add(order);
      if (/\bTODO\b/i.test(body) || /\bTODO\b/i.test(JSON.stringify(data))) throw Error("Resolve TODOs before publishing");
      function checkImage(src, alt) {
        figure.pick({ src: true, alt: true }).parse({ src, alt });
        if (!src.startsWith(`/projects/${slug}/`) || !existsSync(join(assets, src))) {
          throw Error(`Missing or misplaced cover or image ${src}`);
        }
      }
      if (data.cover) checkImage(data.cover.src, data.cover.alt);
      for (const file of readdirSync(join(root, folder)).filter((f) => f.endsWith(".mmd"))) {
        const source = join(root, folder, file);
        const target = join(assets, "projects", slug, "diagrams", file.replace(/\.mmd$/, ".svg"));
        render?.(source, target);
        checkDiagram(source, target);
      }
      const sections = [];
      const code = await compile(body, {
        remarkPlugins: [gfm, articlePlugin(data.sections, sections, checkImage)],
      });
      projects.push({ project: { ...data, sections }, code: String(code) });
    } catch (error) {
      throw Error(`${path}: ${error.message}`);
    }
  }
  return projects.sort((a, b) => a.project.order - b.project.order);
}
