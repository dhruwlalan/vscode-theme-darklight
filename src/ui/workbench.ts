import { alpha, palette } from "../palette.js";

export function getWorkbenchColors(): Record<string, string> {
  const { surfaces, text, accent, legacy } = palette;

  return {
    // Scrollbar
    "scrollbarSlider.background": alpha(accent.cyan, 0x30 / 255),
    "scrollbarSlider.hoverBackground": alpha(accent.cyan, 0x50 / 255),
    "scrollbarSlider.activeBackground": alpha(accent.cyan, 0x70 / 255),
    "scrollbar.shadow": surfaces.transparent,

    // Activity Bar
    "activityBar.background": surfaces.editor,
    "activityBar.foreground": text.activityBar,
    "activityBarBadge.background": legacy.oneDarkBadgeBg,
    "activityBarBadge.foreground": legacy.oneDarkBadgeFg,

    // Side Bar
    "sideBar.background": surfaces.sideBar,
    "sideBar.foreground": text.white,
    "sideBarTitle.foreground": accent.cyan,

    // Editor Groups & Tabs
    "editorGroup.border": alpha(accent.cyan, 0x70 / 255),
    "editorGroupHeader.tabsBackground": surfaces.tabsStrip,
    "editorGroupHeader.tabsBorder": surfaces.tabActive,
    "tab.activeBackground": surfaces.tabActive,
    "tab.activeForeground": accent.cyan,
    "tab.inactiveForeground": text.tabInactive,
    "tab.inactiveBackground": surfaces.tabsStrip,
    "tab.border": surfaces.indentGuide,
    "tab.hoverForeground": accent.cyan,
    "tab.activeBorder": alpha(accent.cyan, 0),
    "tab.activeBorderTop": accent.cyan,

    // Editor
    "editor.background": surfaces.editor,
    "editorLineNumber.foreground": alpha(accent.cyan, 0x80 / 255),
    "editorLineNumber.activeForeground": accent.cyan,
    "editorCursor.foreground": text.white,
    "editor.lineHighlightBackground": surfaces.lineHighlight,
    "editor.selectionBackground": alpha(accent.cyan, 0x30 / 255),
    "editor.selectionHighlightBackground": alpha(accent.cyan, 0x10 / 255),
    "editor.selectionHighlightBorder": alpha(accent.cyan, 0x60 / 255),
    "editorIndentGuide.background": surfaces.indentGuide,
    "editorBracketMatch.background": alpha(accent.cyan, 0x30 / 255),
    "editorBracketMatch.border": surfaces.transparent,

    // Status Bar
    "statusBar.background": surfaces.editor,
    "statusBar.foreground": accent.cyan,
    "statusBar.noFolderBackground": surfaces.editor,
    "statusBarItem.hoverBackground": alpha(accent.cyan, 0x20 / 255),

    // Title Bar & Panel
    "titleBar.activeBackground": surfaces.titleBar,
    "titleBar.activeForeground": text.titleBar,
    "panelTitle.activeBorder": accent.cyan,
    "panel.background": surfaces.panel,
    "panelSection.border": accent.cyan,

    // Base Chrome
    focusBorder: alpha(accent.cyan, 0x30 / 255),
    foreground: text.white,
    "icon.foreground": alpha(accent.cyan, 0x80 / 255),
  };
}
