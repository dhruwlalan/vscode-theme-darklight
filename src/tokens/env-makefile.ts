import { palette } from "../palette.js";
import type { TokenRule } from "../types.js";

export function getEnvMakefileTokens(): TokenRule[] {
  const { text, accent } = palette;

  return [
    {
      scope: ["variable.other.makefile"],
      settings: { fontStyle: "", foreground: text.white },
    },
    {
      scope: ["punctuation.separator.key-value.makefile"],
      settings: { fontStyle: "", foreground: accent.deepPink },
    },
    {
      scope: ["source.makefile"],
      settings: { fontStyle: "", foreground: accent.springGreen },
    },
  ];
}
