import { palette } from "../palette.js";
import type { TokenRule } from "../types.js";

export function getCommonTokens(): TokenRule[] {
  const { text, accent } = palette;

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
      settings: { fontStyle: "bold", foreground: accent.skyBlue },
    },
    // Invalid
    {
      scope: "invalid",
      settings: { foreground: accent.tomato },
    },
    // Base text and punctuation
    {
      scope: ["punctuation", "text", "source"],
      settings: { fontStyle: "", foreground: text.white },
    },
    // Comments
    {
      scope: ["comment", "punctuation.definition.comment"],
      settings: { foreground: text.comment },
    },
    // Strings
    {
      scope: ["string", "punctuation.definition.string", "source.coffee.embedded"],
      settings: { foreground: accent.springGreen },
    },
    // String interpolation
    {
      scope: [
        "punctuation.definition.template-expression.begin",
        "punctuation.definition.template-expression.end",
      ],
      settings: { fontStyle: "", foreground: accent.skyBlue },
    },
    {
      scope: ["punctuation.definition.interpolation", "punctuation.section.embedded"],
      settings: { fontStyle: "bold", foreground: accent.skyBlue },
    },
    // Constants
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
    // Keywords & declarations
    {
      scope: ["storage", "keyword", "variable.language.wildcard.java", "entity.name.operator"],
      settings: { foreground: accent.deepPink },
    },
    // Control flow keywords (brighter contrast for if, return, await, loops)
    {
      scope: ["keyword.control"],
      settings: { foreground: accent.hotPink },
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
