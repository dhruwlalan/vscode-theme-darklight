import { alpha, palette } from "../palette.js";

export function getExtensionUiColors(): Record<string, string> {
  const { text, accent } = palette;

  return {
    // GitLens
    "gitlens.trailingLineForegroundColor": alpha(text.comment, 0.65),
    "gitlens.gutterForegroundColor": text.tabInactive,
    "gitlens.gutterBackgroundColor": alpha(palette.surfaces.panel, 0.7),
    "gitlens.lineHighlightBackgroundColor": alpha(accent.cyan, 0.08),
    "gitlens.openPullRequestIconColor": accent.springGreen,
    "gitlens.mergedPullRequestIconColor": accent.violet,
    "gitlens.closedPullRequestIconColor": accent.tomato,
    "gitlens.openAutolinkedIssueIconColor": accent.springGreen,
    "gitlens.closedAutolinkedIssueIconColor": accent.violet,

    // Error Lens
    "errorLens.errorForeground": accent.tomato,
    "errorLens.errorBackground": alpha(accent.tomato, 0.12),
    "errorLens.warningForeground": accent.orange,
    "errorLens.warningBackground": alpha(accent.orange, 0.12),
    "errorLens.infoForeground": accent.skyBlue,
    "errorLens.infoBackground": alpha(accent.skyBlue, 0.12),
    "errorLens.hintForeground": accent.springGreen,
    "errorLens.hintBackground": alpha(accent.springGreen, 0.1),
  };
}
