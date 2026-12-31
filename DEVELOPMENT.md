# DarkLight Theme — Developer & Maintainer Guide

This document is the maintainer handbook for **DarkLight Theme** (`dhruwlalan.vscode-theme-darklight`): how the modular TypeScript theme generator works, how to preview and test changes locally, and how releases are published to the Visual Studio Marketplace.

---

## 1. Project Architecture

DarkLight generates `themes/darklight-color-theme.json` from modular TypeScript source files under `src/`. No runtime code or dependencies ship in the published `.vsix` extension — only the compiled theme JSON and Marketplace metadata.

### Repository Layout

| Path                                | Purpose                                                                                                                                                          |
| :---------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/palette.ts`                    | Single source of truth for all DarkLight surface, UI, syntax, and semantic colors + `alpha()` helper (`chroma-js`)                                               |
| `src/types.ts`                      | TypeScript interfaces for VS Code theme JSON structure                                                                                                           |
| `src/ui/`                           | Modular UI color definitions (`workbench.ts`, `terminal.ts`, `extensions.ts`)                                                                                    |
| `src/semanticTokens.ts`             | LSP `semanticTokenColors` mappings aligned with DarkLight TextMate rules                                                                                         |
| `src/tokens/`                       | Ordered TextMate rules split by domain (`fallbacks.ts`, `common.ts`, `shell-env.ts`, `data.ts`, `web.ts`, `js-ts.ts`, `languages.ts`, `regex.ts`, `markdown.ts`) |
| `src/build.ts`                      | Compiles all modules into `themes/darklight-color-theme.json`                                                                                                    |
| `themes/darklight-color-theme.json` | Generated output theme JSON consumed by VS Code (includes `$schema` and `semanticHighlighting: true`)                                                            |
| `fixtures/`                         | Sample code files across supported languages for visual testing under `F5`                                                                                       |
| `test/theme.test.ts`                | Automated `node:test` suite verifying zero build drift, strict palette compliance, zero duplicate scopes, WCAG contrast ratios, and manifest sync                |
| `package.json`                      | Extension manifest, scripts, and devDependencies                                                                                                                 |
| `.vscode/`                          | `launch.json` (`F5`), `tasks.json` (background watch build), and `extensions.json`                                                                               |
| `.vscodeignore`                     | Strict allowlist ensuring only runtime Marketplace files ship in `.vsix`                                                                                         |
| `.github/workflows/`                | `verify.yml` (lint, typecheck, build-drift check, test, package) and `publish.yml` (OIDC publish)                                                                |

---

## 2. Prerequisites & Setup

- **Node.js 22+** (pinned via `.nvmrc`)
- **Visual Studio Code** (for live visual previews)

Install development dependencies:

```bash
npm install
```

---

## 3. Working on the Theme Locally

### Live Preview Loop (`F5`)

1. Start watch mode (or let VS Code's default build task run it via `.vscode/tasks.json`):
   ```bash
   npm start
   ```
2. Open the repository in VS Code and press **`F5`** (_Run > Start Debugging_) to launch an **Extension Development Host** window.
3. Select **DarkLight** in the Color Theme picker (`Cmd+K Cmd+T`).
4. Open files inside `fixtures/` to inspect syntax highlighting, UI chrome, lists, popups, and terminal colors.
5. Edit files in `src/` and save — `tsx watch` regenerates `themes/darklight-color-theme.json` and the Extension Development Host updates immediately.

### Inspecting Scopes & UI Keys

- **Syntax tokens / semantic tokens:** Run **`Developer: Inspect Editor Tokens and Scopes`** (`Cmd+Shift+P`) in the Extension Development Host and click any token to inspect winning TextMate scopes and semantic token modifiers.
- **UI color keys:** Check `themes/darklight-color-theme.json` (backed by `"$schema": "vscode://schemas/color-theme"`) or VS Code's [Theme Color Reference](https://code.visualstudio.com/api/references/theme-color).

### Available Scripts

| Command                       | Purpose                                                                           |
| :---------------------------- | :-------------------------------------------------------------------------------- |
| `npm run build`               | Compile `src/` into `themes/darklight-color-theme.json`                           |
| `npm start` / `npm run watch` | Rebuild automatically whenever `src/` changes                                     |
| `npm run lint`                | Run ESLint and Prettier check                                                     |
| `npm run lint:fix`            | Auto-fix ESLint and Prettier formatting                                           |
| `npm run typecheck`           | Run `tsc --noEmit` across `src/` and `test/`                                      |
| `npm test`                    | Run automated validation & WCAG contrast tests (`node --test`)                    |
| `npm run ls`                  | Inspect exact files included in the `.vsix` bundle                                |
| `npm run package`             | Rebuild and create a local `.vsix` archive                                        |
| `npm run release`             | Bump version, update `CHANGELOG.md`, commit, and tag via `commit-and-tag-version` |

---

## 4. Publishing Releases

1. Ensure all checks pass and there is no build drift:
   ```bash
   npm run lint && npm run typecheck && npm run build && npm test
   ```
2. Bump version, generate the `CHANGELOG.md` entry, commit, and tag:
   ```bash
   npm run release
   ```
3. Push the commit and tag to trigger `.github/workflows/publish.yml` (which re-runs all checks, packages the `.vsix`, and publishes via OIDC Trusted Publishing):
   ```bash
   git push && git push --follow-tags
   ```
