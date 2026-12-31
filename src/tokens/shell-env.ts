import { palette } from "../palette.js";
import type { TokenRule } from "../types.js";

export function getShellEnvTokens(): TokenRule[] {
  const { text, accent } = palette;

  return [
    // .env
    {
      scope: ["variable.other.env", "keyword.other.env"],
      settings: { fontStyle: "bold", foreground: accent.coral },
    },
    {
      scope: ["keyword.operator.assignment.env", "punctuation.separator.key-value.env"],
      settings: { fontStyle: "", foreground: accent.deepPink },
    },
    {
      scope: ["source.env string.unquoted", "source.env constant.numeric"],
      settings: { fontStyle: "", foreground: accent.springGreen },
    },

    // Makefile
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

    // Shell / Bash / Zsh
    {
      scope: ["support.function.builtin.shell", "entity.name.command.shell"],
      settings: { fontStyle: "", foreground: accent.cyan },
    },
    {
      scope: [
        "variable.other.normal.shell",
        "variable.other.special.shell",
        "variable.other.positional.shell",
        "variable.other.bracket.shell",
      ],
      settings: { fontStyle: "", foreground: accent.classYellowLight },
    },
    {
      scope: ["punctuation.definition.variable.shell"],
      settings: { fontStyle: "", foreground: accent.skyBlue },
    },
    {
      scope: ["keyword.operator.pipe.shell", "keyword.operator.redirect.shell"],
      settings: { fontStyle: "bold", foreground: accent.operatorMedium },
    },
    {
      scope: ["keyword.operator.logical.shell"],
      settings: { fontStyle: "bold", foreground: accent.operatorDark },
    },

    // Dockerfile
    {
      scope: ["keyword.other.special-method.dockerfile", "keyword.control.dockerfile"],
      settings: { fontStyle: "bold", foreground: accent.deepPink },
    },
    {
      scope: ["variable.other.dockerfile"],
      settings: { fontStyle: "", foreground: accent.cyan },
    },
  ];
}
