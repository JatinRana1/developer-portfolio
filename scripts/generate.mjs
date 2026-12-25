import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, unlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { discover } from "./projects.mjs";
import { renderDiagram } from "./diagrams.mjs";

const root = "src/content/projects";
const output = "src/lib/projects/generated";

function write(name, value) {
  const path = join(output, name);
  if (existsSync(path) && readFileSync(path, "utf8") === value) return;
  const temp = path + "." + process.pid;
  writeFileSync(temp, value);
  renameSync(temp, path);
}

const entries = await discover(root, "public", {
  render: process.argv.includes("--diagrams") ? renderDiagram : undefined,
});
mkdirSync(output, { recursive: true });
write("slugs.json", JSON.stringify(entries.map(({ project }) => project.slug)));
for (const { project, code } of entries) write("body-" + project.slug + ".js", code);
const imports = entries.map(({ project }, i) => `import Body${i} from "./body-${project.slug}.js";`);
const rows = entries.map(({ project }, i) => `{ project: ${JSON.stringify(project)}, Body: Body${i} }`);
write("registry.js", [...imports, `export default [${rows.join(",\n")}];\n`].join("\n"));
for (const file of readdirSync(output)) {
  if (file.endsWith(".js") && file !== "registry.js" && !entries.some(({project}) => "body-" + project.slug + ".js" === file)) {
    unlinkSync(join(output, file));
  }
}
