import { palette } from "../palette.js";
import type { TokenRule } from "../types.js";

export function getRegexTokens(): TokenRule[] {
  const { legacy } = palette;

  return [
    {
      name: "Regular expression groups",
      scope: [
        "punctuation.definition.group.regexp",
        "punctuation.definition.group.assertion.regexp",
        "punctuation.definition.character-class.regexp",
        "punctuation.character.set.begin.regexp",
        "punctuation.character.set.end.regexp",
        "keyword.operator.negation.regexp",
        "support.other.parenthesis.regexp",
      ],
      settings: { foreground: legacy.darkPlusString },
    },
    {
      scope: [
        "constant.character.character-class.regexp",
        "constant.other.character-class.set.regexp",
        "constant.other.character-class.regexp",
        "constant.character.set.regexp",
      ],
      settings: { foreground: legacy.darkPlusRegexChar },
    },
    {
      scope: ["keyword.operator.or.regexp", "keyword.control.anchor.regexp"],
      settings: { foreground: legacy.darkPlusRegexOp },
    },
    {
      scope: "keyword.operator.quantifier.regexp",
      settings: { foreground: legacy.darkPlusRegexQuant },
    },
  ];
}
