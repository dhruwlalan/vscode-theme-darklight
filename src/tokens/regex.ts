import { palette } from "../palette.js";
import type { TokenRule } from "../types.js";

export function getRegexTokens(): TokenRule[] {
  const { accent } = palette;

  return [
    {
      name: "Regular expression groups and character classes",
      scope: [
        "punctuation.definition.group.regexp",
        "punctuation.definition.group.assertion.regexp",
        "punctuation.definition.character-class.regexp",
        "punctuation.character.set.begin.regexp",
        "punctuation.character.set.end.regexp",
        "keyword.operator.negation.regexp",
        "support.other.parenthesis.regexp",
      ],
      settings: { foreground: accent.orange },
    },
    {
      scope: [
        "constant.character.character-class.regexp",
        "constant.other.character-class.set.regexp",
        "constant.other.character-class.regexp",
        "constant.character.set.regexp",
      ],
      settings: { foreground: accent.coral },
    },
    {
      scope: ["keyword.operator.or.regexp", "keyword.control.anchor.regexp"],
      settings: { fontStyle: "bold", foreground: accent.operatorDark },
    },
    {
      scope: "keyword.operator.quantifier.regexp",
      settings: { fontStyle: "bold", foreground: accent.operatorMedium },
    },
  ];
}
