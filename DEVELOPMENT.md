# DarkLight Theme — Developer & Maintainer Guide

This document is a refresher and practical handbook for working on **DarkLight Theme** (`dhruwlalan.vscode-theme-darklight`), maintaining its high-contrast low-vision palette, testing locally in VS Code, and publishing updates to the Visual Studio Marketplace.

---

## 1. Project Overview

DarkLight is a **pure declarative VS Code color theme extension** (no JavaScript/TypeScript source code, no build step, and no runtime dependencies). VS Code reads `package.json` and loads the JSON theme definition directly.

### Repository Layout

| File                                | Purpose                                                                                                        |
| :---------------------------------- | :------------------------------------------------------------------------------------------------------------- |
| `package.json`                      | Extension manifest (`name`, `displayName`, `version`, `publisher`, `engines.vscode`, and `contributes.themes`) |
| `themes/darklight-color-theme.json` | All UI (`colors`) and syntax (`tokenColors`) rules in JSONC (JSON with Comments)                               |
| `.github/workflows/publish.yml`     | Automated OIDC publishing to Visual Studio Marketplace on `v*` tags or manual trigger                          |
| `.github/workflows/verify.yml`      | Checks `.vsix` packaging on pushes/PRs to `master`                                                             |
| `.vscode/launch.json`               | Debug launch config (`F5`) that opens an Extension Development Host window with this theme loaded              |
| `.vscodeignore`                     | Files excluded when packaging a `.vsix` bundle with `vsce`                                                     |
| `README.md`                         | Public listing page shown on the Visual Studio Marketplace                                                     |
| `CHANGELOG.md`                      | Release notes shown on the Marketplace _Changelog_ tab                                                         |
| `icon.svg` / `icon.png`             | Vector source (`icon.svg`) and rasterized 613×610 Marketplace icon (`icon.png`)                                |
| `screenshot.png`                    | Preview screenshot referenced by `README.md` on GitHub                                                         |

### Current State (from repo history)

- **Last commit:** `v0.1.6` (2021-03-08) — fixed Vue HTML string punctuation scope (`text.html.vue-html punctuation.definition.string`) and bumped `package.json` to `0.1.6`.
- **Minor cleanup items to be aware of:**
  - `CHANGELOG.md` stops at `0.1.5` (`0.1.6` was not added to it yet).
  - Git tags exist for `v0.0.1` through `v0.1.5`, while `v0.1.6` was committed without a tag.
  - `package.json` `"keywords"` currently has a trailing empty string `""`.

---

## 2. How the Theme Works

### Manifest Wiring (`package.json`)

VS Code discovers the theme through `contributes.themes`:

```json
"contributes": {
  "themes": [
    {
      "label": "DarkLight",
      "uiTheme": "vs-dark",
      "path": "./themes/darklight-color-theme.json"
    }
  ]
}
```

- `"uiTheme": "vs-dark"` tells VS Code to inherit the default dark workbench base for any UI keys not explicitly overridden in `"colors"`.
- `"label": "DarkLight"` is the name shown in VS Code's **Color Theme** picker.

### Theme File Structure (`themes/darklight-color-theme.json`)

> **Note:** This file uses **JSONC** (comments starting with `//` and `///`). VS Code parses JSONC natively for theme files, though strict JSON parsers (like `JSON.parse`) will reject comments unless stripped.

Inside `themes/darklight-color-theme.json`, there are two main sections:

1. **`"colors"` — Workbench & Editor Chrome**
   Controls everything outside code syntax tokens: backgrounds, borders, tabs, scrollbars, line numbers, selections, and panels.
   - **Dark surfaces:** `#000000` (active title bar), `#0e0e0e` (tab strip / inactive tabs), `#0f0f0f` (sidebar), `#141414` (bottom panel), `#181818` (editor, activity bar, status bar), `#212121` (active line highlight).
   - **Low-vision cyan accents (`#00ffff` + alpha variants):** active tab text/top border, active line number, group borders, selection highlight, bracket match, scrollbars, focus border, and status bar foreground.

2. **`"tokenColors"` — Syntax Highlighting (TextMate Scopes)**
   An ordered array of `{ "name"?, "scope", "settings": { "foreground", "fontStyle"? } }` rules.
   - **How precedence works:** More specific scopes (e.g., `meta.object-literal.key.js`) override broader scopes (e.g., `source` or `variable`). When specificity ties, rules **later** in the array win.
   - **Section order in this file:**
     1. `UNOWN` — Base/fallback scopes copied from Dark+ style defaults (embedded code, diff headers, preprocessors, broad type/class declarations).
     2. `COMMON` — Core cross-language defaults (`#FFFFFF` base text/punctuation/variables, `#808080` comments, `#00FA9A` strings, `#EE82EE` constants, `#FF1493` keywords/storage, `#00FFFF` functions, `#FF6347` invalid).
     3. Language-specific overrides: `ENV/MAKEFILE`, `JSON`, `HTML`, `CSS/SCSS`, `JS / TS`, `VUE`, `REACT`, `REGEX`, `MARKDOWN`.

### Core Low-Vision Color Palette

| Color                             | Role in DarkLight                                                                  |
| :-------------------------------- | :--------------------------------------------------------------------------------- |
| `#181818`                         | Primary editor background (low-glare dark gray, softer than pure black)            |
| `#FFFFFF`                         | Default foreground, punctuation, variables, CSS numeric values                     |
| `#808080`                         | Comments                                                                           |
| `#00FFFF`                         | Cyan — UI accents, functions, HTML attributes, CSS/SCSS variables                  |
| `#FF1493`                         | Deep Pink — keywords, storage (`const`, `function`), HTML tags, CSS units          |
| `#FF69B4`                         | Hot Pink — ESM/CommonJS `import`/`export`/`from`, React component tags             |
| `#00FA9A`                         | Medium Spring Green — strings, Vue interpolation braces & attribute quotes         |
| `#EE82EE`                         | Violet — constants (`true`, `null`, numbers, enums), CSS `#id` selectors           |
| `#FF9999`                         | Soft Coral — object literal keys, object properties, JSON keys, SCSS mixins        |
| `#FFA500`                         | Orange — function parameters, `try`/`catch`, TS decorators, CSS built-in functions |
| `#F1FF7B` / `#F7FFB3`             | Pastel Yellows — classes, types, inherited classes, imported objects / DOM         |
| `#00BFFF`                         | Deep Sky Blue — CSS `.class` selectors, TS types/interfaces/aliases                |
| `#37FFB2` / `#FFF969`             | Mint / Bright Yellow — CSS property names (`#37FFB2`) and values (`#FFF969`)       |
| `#EEE8AA` / `#F0E68C` / `#FFFF00` | Gold/Yellow tiers — operators (light -> medium -> dark/logical) & `this`           |
| `#FF6347`                         | Tomato — `invalid` syntax, CSS `!important`                                        |

_(The palette legend comment at lines 61–82 of `themes/darklight-color-theme.json` also tracks your color notes.)_

---

## 3. Working on the Theme Locally

### Prerequisites

- **Visual Studio Code** installed locally (if running on a fresh Mac, install VS Code and optionally run `Shell Command: Install 'code' command in PATH` from the VS Code Command Palette).
- **Node.js 22+** (required for modern `@vscode/vsce` packaging/publishing; `npx` works without a global install).

### Live Preview Loop (`F5`)

1. Open the repository folder in **VS Code**.
2. Press **`F5`** (or _Run > Start Debugging_). This uses `.vscode/launch.json` to launch a second **Extension Development Host** window with DarkLight active.
3. In the Extension Development Host window, press **`Cmd+K Cmd+T`** (or open _Preferences: Color Theme_) and choose **DarkLight**.
4. Open sample code files in the languages you want to tune (`.js`, `.ts`, `.vue`, `.css`, `.html`, `.py`, etc.).
5. Edit and save `themes/darklight-color-theme.json` in your main window — **changes apply live immediately** in the Extension Development Host window.

### Inspecting Syntax Scopes (`Inspect Editor Tokens and Scopes`)

Never guess TextMate scope names! Instead:

1. Inside the Extension Development Host window, open the Command Palette (**`Cmd+Shift+P`**).
2. Run **`Developer: Inspect Editor Tokens and Scopes`**.
3. Click any token in your editor. The popup shows:
   - **Foreground / Background** color currently rendered
   - **TextMate scopes** (most specific at the top, broadest at the bottom)
   - **Winning theme rule** (which entry in `tokenColors` matched)
   - **Semantic token type & modifiers** (if the language server emits semantic tokens)
4. Add or adjust the matching scope rule inside `themes/darklight-color-theme.json` and check the result immediately.

### Inspecting Workbench UI Keys (`colors`)

- Inside the `"colors": { ... }` object in `themes/darklight-color-theme.json`, VS Code provides **IntelliSense autocomplete and descriptions** for every valid UI theme color key.
- For hard-to-identify UI widgets, run **`Developer: Toggle Developer Tools`** in the Extension Development Host window to inspect DOM elements, or search VS Code's _Theme Color_ reference docs.

### Testing a Local `.vsix` Build

To verify the packaged extension before publishing:

```bash
npx @vscode/vsce package
```

This creates `vscode-theme-darklight-<version>.vsix` (ignored by `.gitignore`). You can install it into your everyday VS Code instance via:

- Extensions view (`...` menu -> **Install from VSIX...**), or
- CLI: `code --install-extension vscode-theme-darklight-<version>.vsix`

---

## 4. Expanding & Improving the Theme

### Adding Support for a New Language

1. Open a representative file in that language inside the Extension Development Host window.
2. Inspect tokens with **`Developer: Inspect Editor Tokens and Scopes`**.
3. Add a new `///----- LANGUAGE -----///` block at the bottom of `"tokenColors"` in `themes/darklight-color-theme.json` mapping those scopes to your existing palette colors so visual hierarchy stays consistent.
4. Update the **Supported Languages** list in `README.md`.

### High-Impact Areas You Can Enhance Next

- **Semantic Highlighting (optional):** Currently `semanticHighlighting` is not enabled in `themes/darklight-color-theme.json`. Adding `"semanticHighlighting": true` and a `"semanticTokenColors": { ... }` block lets you style contextual information from language servers (such as `variable.readonly`, `parameter`, `interface`, or `function.defaultLibrary`) across TypeScript, Python, Rust, etc.
- **Workbench UI Colors for Low Vision:** `"colors"` currently styles the main layout, tabs, editor, scrollbar, status bar, and panel. Other high-visibility UI areas still using default `vs-dark` colors include:
  - Terminal (`terminal.background`, `terminal.foreground`, `terminal.ansi*`)
  - Autocomplete, Hover, & Command Palette (`editorSuggestWidget.*`, `editorHoverWidget.*`, `quickInput.*`)
  - Find/Replace & Diffs (`editor.findMatchBackground`, `editor.findMatchHighlightBackground`, `diffEditor.*`)
  - Error/Warning Diagnostics & Lists (`editorError.foreground`, `editorWarning.foreground`, `list.activeSelectionBackground`, `input.*`, `button.*`)

---

## 5. Publishing Updates to the VS Code Marketplace

Since 2021, Microsoft moved the CLI from `vsce` to **`@vscode/vsce`** (Node.js 22+ required) and introduced **OIDC Trusted Publishing** so GitHub Actions can publish without storing long-lived Personal Access Tokens (PATs). _(Global Azure DevOps PATs are scheduled to retire on January 27, 2027.)_

### Option A: Automated Publishing via GitHub Actions + OIDC (Recommended)

This repo includes two workflows:

- `.github/workflows/verify.yml` — Runs `vsce ls` and packages a `.vsix` preview artifact on pushes/PRs to `master`.
- `.github/workflows/publish.yml` — Verifies the tag matches `package.json`, builds `extension.vsix`, uploads it as an artifact, and publishes via `npx --yes @vscode/vsce@^4 publish --oidc --packagePath extension.vsix` (`@vscode/vsce >= 4.0.0` + `id-token: write`).

#### One-Time Marketplace Setup (Trusted Publishing Policy)

1. Sign in to the [Visual Studio Marketplace publisher management portal](https://marketplace.visualstudio.com/manage) and open publisher **`dhruwlalan`**.
2. Go to **Trusted Publishing** -> **Create** and fill in:
   - **Policy name:** `Publish DarkLight Theme` (or any descriptive label)
   - **Repository owner:** `dhruwlalan`
   - **Repository:** `vscode-theme-darklight`
   - **Workflow:** `publish.yml`
   - **Environment:** _(leave empty)_
3. Click **Create**.
   - _(Note: If the repository is private, run `publish.yml` within **48 hours** of creating the policy so the first OIDC token exchange permanently activates it.)_

#### Releasing a New Version

1. Update `CHANGELOG.md` (and `README.md` or `screenshot.png` if needed) and commit your changes.
2. Bump `package.json`, commit, and tag in one command:
   ```bash
   npm version patch   # 0.1.6 -> 0.1.7 (or minor / major)
   ```
3. Push the commit and tag to trigger `.github/workflows/publish.yml`:
   ```bash
   git push && git push --follow-tags
   ```
   _(You can also manually trigger **Publish Extension** via **Actions -> Publish Extension -> Run workflow**, with an optional pre-release toggle, to publish the version currently in `package.json`.)_

### Option B: Manual Local Packaging / Publishing

- Test a build locally anytime:
  ```bash
  npx --yes @vscode/vsce@^4 package --no-dependencies
  ```
- Remember to keep `icon.png` as PNG (`vsce` and Marketplace reject `.svg` extension icons and local `.svg` references in `README.md` / `CHANGELOG.md`), and push any `screenshot.png` updates to `master` before publishing since `README.md` embeds `https://github.com/dhruwlalan/vscode-theme-darklight/raw/master/screenshot.png`.
