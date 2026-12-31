import { alpha, palette } from "../palette.js";

export function getTerminalColors(): Record<string, string> {
  const { surfaces, text, accent } = palette;

  return {
    "terminal.background": surfaces.panel,
    "terminal.foreground": text.white,
    "terminal.border": surfaces.indentGuide,
    "terminal.selectionBackground": alpha(accent.cyan, 0.25),
    "terminal.findMatchBackground": alpha(accent.orange, 0.35),
    "terminal.findMatchBorder": accent.orange,
    "terminal.findMatchHighlightBackground": alpha(accent.cyan, 0.16),
    "terminalCursor.foreground": accent.cyan,
    "terminalCursor.background": surfaces.panel,
    "terminal.ansiBlack": surfaces.indentGuide,
    "terminal.ansiRed": accent.tomato,
    "terminal.ansiGreen": accent.springGreen,
    "terminal.ansiYellow": accent.operatorMedium,
    "terminal.ansiBlue": accent.skyBlue,
    "terminal.ansiMagenta": accent.deepPink,
    "terminal.ansiCyan": accent.cyan,
    "terminal.ansiWhite": text.tabInactive,
    "terminal.ansiBrightBlack": text.comment,
    "terminal.ansiBrightRed": accent.coral,
    "terminal.ansiBrightGreen": accent.cssPropName,
    "terminal.ansiBrightYellow": accent.operatorDark,
    "terminal.ansiBrightBlue": accent.scssPlaceholder,
    "terminal.ansiBrightMagenta": accent.violet,
    "terminal.ansiBrightCyan": text.titleBar,
    "terminal.ansiBrightWhite": text.white,
  };
}
