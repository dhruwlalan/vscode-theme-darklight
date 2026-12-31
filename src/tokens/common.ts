import { palette } from "../palette.js";
import type { TokenRule } from "../types.js";

export function getCommonTokens(): TokenRule[] {
  const { text, accent, legacy } = palette;

  return [
    {
      scope: "emphasis",
      settings: { fontStyle: "italic" },
    },
    {
      scope: "strong",
      settings: { fontStyle: "bold" },
    },
    {
      scope: "header",
      settings: { foreground: legacy.headerNavy },
    },
    // Invalid
    {
      scope: "invalid",
      settings: { foreground: accent.tomato },
    },
    // Punctuations
    {
      scope: ["punctuation", "text", "source"],
      settings: { fontStyle: "", foreground: text.white },
    },
    // Comment
    {
      scope: ["comment", "punctuation.definition.comment"],
      settings: { foreground: text.comment },
    },
    // String
    {
      scope: ["string", "punctuation.definition.string", "source.coffee.embedded"],
      settings: { foreground: accent.springGreen },
    },
    // String Interpolation
    {
      scope: [
        "punctuation.definition.template-expression.begin",
        "punctuation.definition.template-expression.end",
      ],
      settings: { fontStyle: "", foreground: accent.interpolation },
    },
    {
      scope: ["punctuation.definition.interpolation", "punctuation.section.embedded"],
      settings: { fontStyle: "bold", foreground: accent.interpolation },
    },
    // Constant
    {
      scope: [
        "constant",
        "variable.other.enummember",
        "variable.other.constant.property",
        "punctuation.definition.constant",
        "support.constant",
      ],
      settings: { foreground: accent.violet },
    },
    // Variables
    {
      name: "Variable and parameter name",
      scope: [
        "variable",
        "meta.definition.variable.name",
        "support.variable",
        "entity.name.variable",
      ],
      settings: { foreground: text.white },
    },
    // Keywords
    {
      scope: ["storage", "keyword", "variable.language.wildcard.java", "entity.name.operator"],
      settings: { foreground: accent.deepPink },
    },
    // Functions
    {
      name: "Function declarations",
      scope: [
        "entity.name.function",
        "support.function",
        "variable.language.super",
        "support.constant.handlebars",
        "source.powershell variable.other.member",
        "entity.name.operator.custom-literal",
      ],
      settings: { foreground: accent.cyan },
    },
  ];
}
