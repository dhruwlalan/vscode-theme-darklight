import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { getSemanticTokenColors } from "./semanticTokens.js";
import { getTokenColors } from "./tokens/index.js";
import type { ThemeDefinition } from "./types.js";
import { getUiColors } from "./ui/index.js";

export function buildTheme(): ThemeDefinition {
  return {
    $schema: "vscode://schemas/color-theme",
    name: "darklight",
    type: "dark",
    semanticHighlighting: true,
    colors: getUiColors(),
    tokenColors: getTokenColors(),
    semanticTokenColors: getSemanticTokenColors(),
  };
}

function main(): void {
  const currentDir = dirname(fileURLToPath(import.meta.url));
  const outPath = resolve(currentDir, "..", "themes", "darklight-color-theme.json");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, `${JSON.stringify(buildTheme(), null, 2)}\n`, "utf8");
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
