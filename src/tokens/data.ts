import { palette } from "../palette.js";
import type { TokenRule } from "../types.js";

export function getDataTokens(): TokenRule[] {
  const { accent } = palette;

  return [
    // Property Name - top level
    {
      scope: [
        "support.type.property-name.json",
        "punctuation.support.type.property-name.begin.json",
        "punctuation.support.type.property-name.end.json",
      ],
      settings: { fontStyle: "bold", foreground: accent.coral },
    },
    // Property Name - nested
    {
      scope: [
        "meta.structure.dictionary.value.json support.type.property-name.json",
        "meta.structure.dictionary.value.json punctuation.support.type.property-name.begin.json",
        "meta.structure.dictionary.value.json punctuation.support.type.property-name.end.json",
      ],
      settings: { fontStyle: "", foreground: accent.coral },
    },
  ];
}
