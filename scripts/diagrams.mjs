import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { execFileSync } from "node:child_process";

function stamp(source, svg) {
  const hash = createHash("sha256").update(readFileSync(source)).update(svg).digest("hex");
  return `\n<!-- mermaid-source-and-output: ${hash} -->`;
}

export function checkDiagram(source, output) {
  const file = readFileSync(output, "utf8");
  const svg = file.split("\n<!-- mermaid-source-and-output:")[0];
  if (file !== svg + stamp(source, svg)) throw Error(`Stale ${output}. Run npm run diagrams`);
}

export function renderDiagram(source, output) {
  mkdirSync(dirname(output), { recursive: true });
  execFileSync("npx", ["--yes", "@mermaid-js/mermaid-cli@12.2.0", "-i", source, "-o", output, "-b", "white",
    ...(process.env.MERMAID_PUPPETEER_CONFIG ? ["-p", process.env.MERMAID_PUPPETEER_CONFIG] : [])],
  { stdio: "inherit" });
  const svg = readFileSync(output, "utf8");
  writeFileSync(output, svg + stamp(source, svg));
}
