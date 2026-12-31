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
      scope: [
        "markup.heading",
        "heading.1.markdown punctuation",
        "markup.heading.setext.1.markdown",
      ],
      settings: { fontStyle: "bold", foreground: accent.cyan },
    },
    {
      scope: [
        "heading.2.markdown",
        "heading.2.markdown punctuation.definition.heading.markdown",
        "markup.heading.setext.2.markdown",
      ],
      settings: { fontStyle: "bold", foreground: accent.skyBlue },
    },
    {
      scope: [
        "heading.3.markdown",
        "heading.3.markdown punctuation.definition.heading.markdown",
        "heading.4.markdown",
        "heading.4.markdown punctuation.definition.heading.markdown",
        "heading.5.markdown",
        "heading.5.markdown punctuation.definition.heading.markdown",
        "heading.6.markdown",
        "heading.6.markdown punctuation.definition.heading.markdown",
      ],
      settings: { fontStyle: "bold", foreground: accent.classYellow },
    },
    {
      scope: [
        "markup.inline.raw.string.markdown",
        "markup.inline.raw.markdown",
        "punctuation.definition.raw.markdown",
      ],
      settings: { foreground: accent.springGreen },
    },
    {
      scope: ["markup.strikethrough.markdown"],
      settings: { fontStyle: "strikethrough", foreground: text.tabInactive },
    },
    {
      scope: ["markup.underline.link.markdown", "markup.underline.link.image.markdown"],
      settings: { fontStyle: "underline", foreground: accent.skyBlue },
    },
    {
      scope: ["meta.separator.markdown"],
      settings: { foreground: text.muted },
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
