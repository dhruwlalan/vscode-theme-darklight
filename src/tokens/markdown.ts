import { palette } from "../palette.js";
import type { TokenRule } from "../types.js";

export function getMarkdownTokens(): TokenRule[] {
  const { text, accent } = palette;

  return [
    {
      scope: "markup.bold",
      settings: { fontStyle: "bold", foreground: accent.classYellow },
    },
    {
      scope: "markup.italic",
      settings: { fontStyle: "italic", foreground: accent.classYellowLight },
    },
    {
      scope: "markup.inserted",
      settings: { foreground: accent.springGreen },
    },
    {
      scope: "markup.deleted",
      settings: { foreground: accent.tomato },
    },
    {
      scope: "markup.changed",
      settings: { foreground: accent.orange },
    },
    {
      scope: ["markup.heading", "heading.1.markdown punctuation"],
      settings: { fontStyle: "bold", foreground: accent.cyan },
    },
    {
      scope: ["punctuation.definition.quote.begin.markdown", "markup.quote.markdown"],
      settings: { fontStyle: "italic", foreground: text.tabInactive },
    },
    {
      scope: ["markup.fenced_code.block.markdown punctuation"],
      settings: { fontStyle: "bold", foreground: accent.coral },
    },
    {
      scope: ["fenced_code.block.language.markdown"],
      settings: { fontStyle: "bold", foreground: accent.operatorDark },
    },
    {
      scope: "punctuation.definition.list.begin.markdown",
      settings: { fontStyle: "bold", foreground: accent.deepPink },
    },
    {
      scope: [
        "punctuation.definition.string.begin.markdown",
        "punctuation.definition.string.end.markdown",
        "punctuation.definition.metadata.markdown",
      ],
      settings: { fontStyle: "bold", foreground: accent.coral },
    },
    {
      scope: ["meta.link.inline.markdown"],
      settings: { foreground: accent.violet },
    },
    {
      scope: ["string.other.link.title.markdown"],
      settings: { fontStyle: "bold", foreground: accent.skyBlue },
    },
  ];
}
