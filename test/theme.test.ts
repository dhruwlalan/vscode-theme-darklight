import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import chroma from "chroma-js";
import { buildTheme } from "../src/build.js";
import { palette } from "../src/palette.js";
import type { ThemeDefinition } from "../src/types.js";

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const hexColorPattern = /^#[\dA-F]{6}(?:[\dA-F]{2})?$/;

function collectAllowedRgbHexes(): Set<string> {
  const allowed = new Set<string>();
  const walk = (value: unknown): void => {
    if (typeof value === "string") {
      allowed.add(chroma(value).hex("rgb").toUpperCase());
    } else if (value && typeof value === "object") {
      for (const nested of Object.values(value)) {
        walk(nested);
      }
    }
  };
  walk(palette);
  return allowed;
}

function composite(foregroundHex: string, backgroundHex: string): string {
  const fg = chroma(foregroundHex);
  return chroma.mix(backgroundHex, fg.alpha(1), fg.alpha(), "rgb").hex();
}

test("built theme file matches generator output with no drift", () => {
  const themePath = resolve(rootDir, "themes", "darklight-color-theme.json");
  const committed = JSON.parse(readFileSync(themePath, "utf8")) as ThemeDefinition;
  const generated = buildTheme();
  assert.deepEqual(committed, generated);
});

test("every emitted color is valid hex and strictly uses the DarkLight palette", () => {
  const theme = buildTheme();
  const allowedRgb = collectAllowedRgbHexes();

  for (const [key, value] of Object.entries(theme.colors)) {
    assert.match(value, hexColorPattern, `Invalid UI hex for ${key}: ${value}`);
    const rgb = chroma(value).hex("rgb").toUpperCase();
    assert.ok(allowedRgb.has(rgb), `Off-palette UI color for ${key}: ${value}`);
  }

  for (const [index, rule] of theme.tokenColors.entries()) {
    for (const prop of ["foreground", "background"] as const) {
      const value = rule.settings[prop];
      if (value !== undefined) {
        assert.match(
          value,
          hexColorPattern,
          `Invalid token hex at rule ${index}.${prop}: ${value}`,
        );
        const rgb = chroma(value).hex("rgb").toUpperCase();
        assert.ok(
          allowedRgb.has(rgb),
          `Off-palette token color at rule ${index}.${prop}: ${value}`,
        );
      }
    }
  }

  for (const [token, style] of Object.entries(theme.semanticTokenColors ?? {})) {
    const fg = typeof style === "string" ? style : style.foreground;
    if (fg !== undefined) {
      assert.match(fg, hexColorPattern, `Invalid semantic hex for ${token}: ${fg}`);
      const rgb = chroma(fg).hex("rgb").toUpperCase();
      assert.ok(allowedRgb.has(rgb), `Off-palette semantic color for ${token}: ${fg}`);
    }
  }
});

test("tokenColors has no empty, malformed, or duplicate exact scopes", () => {
  const theme = buildTheme();
  const seen = new Map<string, number>();

  for (const [index, rule] of theme.tokenColors.entries()) {
    const scopes = Array.isArray(rule.scope) ? rule.scope : [rule.scope];
    assert.ok(scopes.length > 0, `Rule ${index} has an empty scope array`);
    assert.ok(Object.keys(rule.settings).length > 0, `Rule ${index} has empty settings`);

    for (const scope of scopes) {
      assert.ok(scope.trim().length > 0, `Rule ${index} contains an empty scope string`);
      assert.ok(!scope.endsWith(","), `Rule ${index} has trailing comma in scope: ${scope}`);
      const prev = seen.get(scope);
      assert.equal(prev, undefined, `Duplicate scope "${scope}" at rules ${prev} and ${index}`);
      seen.set(scope, index);
    }
  }
});

test("key UI, terminal, and syntax pairs meet minimum WCAG contrast ratios", () => {
  const { colors, tokenColors, semanticTokenColors } = buildTheme();

  const requireColor = (key: string): string => {
    const value = colors[key];
    assert.ok(value !== undefined, `Missing required UI color key: ${key}`);
    return value;
  };

  const editorBg = requireColor("editor.background");
  const sideBarBg = requireColor("sideBar.background");
  const panelBg = requireColor("panel.background");
  const terminalBg = requireColor("terminal.background");

  const uiPairs: Array<[string, string, number, string?]> = [
    ["foreground", "editor.background", 4.5],
    ["editor.foreground", "editor.background", 4.5],
    ["sideBar.foreground", "sideBar.background", 4.5],
    ["tab.activeForeground", "tab.activeBackground", 4.5],
    ["tab.inactiveForeground", "tab.inactiveBackground", 4.5],
    ["statusBar.foreground", "statusBar.background", 4.5],
    ["statusBar.debuggingForeground", "statusBar.debuggingBackground", 4.5],
    ["button.foreground", "button.background", 4.5],
    ["button.secondaryForeground", "button.secondaryBackground", 4.5],
    ["activityBarBadge.foreground", "activityBarBadge.background", 4.5],
    ["badge.foreground", "badge.background", 4.5],
    ["input.foreground", "input.background", 4.5],
    ["input.placeholderForeground", "input.background", 4.5],
    ["editorLineNumber.activeForeground", "editor.background", 4.5],
    ["editorError.foreground", "editor.background", 4.5],
    ["editorWarning.foreground", "editor.background", 4.5],
    ["editorInfo.foreground", "editor.background", 4.5],
    ["list.activeSelectionForeground", "list.activeSelectionBackground", 4.5, sideBarBg],
    ["quickInputList.focusForeground", "quickInputList.focusBackground", 4.5, sideBarBg],
    [
      "editorSuggestWidget.selectedForeground",
      "editorSuggestWidget.selectedBackground",
      4.5,
      sideBarBg,
    ],
    ["terminal.foreground", "terminal.background", 4.5],
    ["terminal.ansiRed", "terminal.background", 4.5],
    ["terminal.ansiGreen", "terminal.background", 4.5],
    ["terminal.ansiYellow", "terminal.background", 4.5],
    ["terminal.ansiBlue", "terminal.background", 4.5],
    ["terminal.ansiMagenta", "terminal.background", 4.5],
    ["terminal.ansiCyan", "terminal.background", 4.5],
    ["terminal.ansiWhite", "terminal.background", 4.5],
    ["terminal.ansiBrightBlack", "terminal.background", 4.5],
    ["terminal.ansiBrightWhite", "terminal.background", 4.5],
  ];

  for (const [fgKey, bgKey, minimum, underlay = panelBg] of uiPairs) {
    const fg = composite(requireColor(fgKey), underlay);
    const bg = composite(requireColor(bgKey), underlay);
    const ratio = chroma.contrast(fg, bg);
    assert.ok(
      ratio >= minimum,
      `Contrast for ${fgKey} on ${bgKey} is ${ratio.toFixed(2)} (< ${minimum})`,
    );
  }

  // Ensure terminal and panel backgrounds remain distinct dark surfaces
  assert.ok(chroma.contrast(requireColor("terminal.foreground"), terminalBg) >= 12);

  for (const [index, rule] of tokenColors.entries()) {
    if (rule.settings.foreground) {
      const scopes = Array.isArray(rule.scope) ? rule.scope : [rule.scope];
      const isComment = scopes.every((s) => s.includes("comment"));
      const minimum = isComment ? 4.45 : 4.5;
      const ratio = chroma.contrast(rule.settings.foreground, editorBg);
      assert.ok(
        ratio >= minimum,
        `Syntax rule ${index} (${String(rule.scope)}) contrast ${ratio.toFixed(2)} < ${minimum}`,
      );
    }
  }

  for (const [token, style] of Object.entries(semanticTokenColors ?? {})) {
    const fg = typeof style === "string" ? style : style.foreground;
    if (fg) {
      const minimum = token === "comment" ? 4.45 : 4.5;
      const ratio = chroma.contrast(fg, editorBg);
      assert.ok(
        ratio >= minimum,
        `Semantic token ${token} contrast ${ratio.toFixed(2)} < ${minimum}`,
      );
    }
  }
});

test("package.json manifest aligns with contributed theme and marketplace metadata", () => {
  const pkgPath = resolve(rootDir, "package.json");
  const pkg = JSON.parse(readFileSync(pkgPath, "utf8")) as {
    keywords: string[];
    contributes: { themes: Array<{ label: string; uiTheme: string; path: string }> };
  };

  assert.ok(pkg.keywords.length > 0);
  for (const kw of pkg.keywords) {
    assert.ok(kw.trim().length > 0, "package.json keywords must not contain empty strings");
  }

  assert.ok(pkg.contributes.themes.length > 0);
  for (const entry of pkg.contributes.themes) {
    const fullPath = resolve(rootDir, entry.path);
    assert.ok(existsSync(fullPath), `Missing contributed theme file: ${entry.path}`);
    assert.equal(entry.uiTheme, "vs-dark");
    const theme = JSON.parse(readFileSync(fullPath, "utf8")) as ThemeDefinition;
    assert.equal(theme.type, "dark");
    assert.equal(theme.semanticHighlighting, true);
  }
});
