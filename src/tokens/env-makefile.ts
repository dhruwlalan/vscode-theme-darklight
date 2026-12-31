import { palette } from "../palette.js";
import type { TokenRule } from "../types.js";

export function getEnvMakefileTokens(): TokenRule[] {
  const { text, accent } = palette;

  return [
    {
      scope: ["entity.name.function.makefile", "support.function.makefile"],
      settings: { fontStyle: "bold", foreground: accent.cyan },
    },
    {
      scope: ["variable.other.makefile", "variable.language.makefile"],
      settings: { fontStyle: "", foreground: text.white },
    },
    {
      scope: ["punctuation.separator.key-value.makefile"],
      settings: { fontStyle: "", foreground: accent.deepPink },
    },
    {
      scope: ["string.quoted.single.makefile", "string.quoted.double.makefile"],
      settings: { fontStyle: "", foreground: accent.springGreen },
    },
  ];
}
