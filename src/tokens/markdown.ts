import { palette } from "../palette.js";
import type { TokenRule } from "../types.js";

export function getMarkdownTokens(): TokenRule[] {
  const { legacy } = palette;

  return [
    {
      scope: "markup.bold",
      settings: { fontStyle: "bold", foreground: legacy.darkPlusBlue },
    },
    {
      scope: "markup.italic",
      settings: { fontStyle: "italic" },
    },
    {
      scope: "markup.inserted",
      settings: { foreground: legacy.mdInserted },
    },
    {
      scope: "markup.deleted",
      settings: { foreground: legacy.mdDeleted },
    },
    {
      scope: "markup.changed",
      settings: { foreground: legacy.darkPlusBlue },
    },
    {
      scope: ["markup.heading", "heading.1.markdown punctuation"],
      settings: { fontStyle: "bold", foreground: legacy.mdHeading },
    },
    {
      scope: ["punctuation.definition.quote.begin.markdown", "markup.quote.markdown"],
      settings: { foreground: legacy.mdQuote },
    },
    {
      scope: ["markup.fenced_code.block.markdown punctuation"],
      settings: { fontStyle: "bold", foreground: legacy.mdFence },
    },
    {
      scope: ["fenced_code.block.language.markdown"],
      settings: { fontStyle: "bold", foreground: legacy.mdLang },
    },
    {
      scope: "punctuation.definition.list.begin.markdown",
      settings: { foreground: legacy.mdList },
    },
    {
      scope: [
        "punctuation.definition.string.begin.markdown",
        "punctuation.definition.string.end.markdown",
        "punctuation.definition.metadata.markdown",
      ],
      settings: { fontStyle: "bold", foreground: legacy.mdFence },
    },
    {
      scope: ["meta.link.inline.markdown"],
      settings: { foreground: legacy.mdLinkInline },
    },
    {
      scope: ["string.other.link.title.markdown"],
      settings: { fontStyle: "bold", foreground: legacy.mdLinkTitle },
    },
  ];
}
