import { palette } from "../palette.js";
import type { TokenRule } from "../types.js";

export function getLanguageTokens(): TokenRule[] {
  const { text, accent } = palette;

  return [
    // Python
    {
      scope: [
        "variable.language.special.self.python",
        "variable.parameter.function.language.special.self.python",
        "variable.language.special.cls.python",
        "variable.parameter.function.language.special.cls.python",
      ],
      settings: { fontStyle: "bold", foreground: accent.operatorMedium },
    },
    {
      scope: [
        "entity.name.function.decorator.python",
        "punctuation.definition.decorator.python",
        "meta.function.decorator.python support.type.python",
      ],
      settings: { fontStyle: "", foreground: accent.orange },
    },
    {
      scope: ["variable.parameter.function.language.python"],
      settings: { fontStyle: "", foreground: accent.orange },
    },
    {
      scope: ["meta.function-call.arguments.python variable.parameter.function-call.python"],
      settings: { fontStyle: "", foreground: accent.coral },
    },
    {
      scope: ["meta.function-call.generic.python", "support.function.builtin.python"],
      settings: { fontStyle: "", foreground: accent.cyan },
    },
    {
      scope: ["support.type.python"],
      settings: { fontStyle: "", foreground: accent.skyBlue },
    },
    {
      scope: ["storage.type.string.python"],
      settings: { fontStyle: "bold", foreground: accent.deepPink },
    },
    {
      scope: [
        "constant.character.format.placeholder.other.python",
        "punctuation.definition.fstring-expression.python",
      ],
      settings: { fontStyle: "", foreground: accent.skyBlue },
    },
    {
      scope: [
        "string.quoted.docstring.multi.python",
        "string.quoted.docstring.single.python",
        "string.quoted.docstring.raw.multi.python",
        "string.quoted.docstring.raw.single.python",
      ],
      settings: { fontStyle: "italic", foreground: text.tabInactive },
    },
    {
      scope: ["keyword.operator.logical.python"],
      settings: { fontStyle: "", foreground: accent.hotPink },
    },

    // Go
    {
      scope: ["keyword.package.go", "keyword.import.go"],
      settings: { fontStyle: "bold", foreground: accent.hotPink },
    },
    {
      scope: ["support.function.builtin.go"],
      settings: { fontStyle: "", foreground: accent.cyan },
    },
    {
      scope: ["variable.other.member.go"],
      settings: { fontStyle: "", foreground: accent.coral },
    },

    // Rust
    {
      scope: [
        "storage.modifier.lifetime.rust",
        "entity.name.lifetime.rust",
        "punctuation.definition.lifetime.rust",
        "meta.attribute.rust",
      ],
      settings: { fontStyle: "", foreground: accent.orange },
    },
    {
      scope: ["entity.name.function.macro.rust", "support.macro.rust"],
      settings: { fontStyle: "bold", foreground: accent.hotPink },
    },
    {
      scope: ["variable.language.self.rust"],
      settings: { fontStyle: "bold", foreground: accent.operatorMedium },
    },
    {
      scope: ["variable.other.member.rust"],
      settings: { fontStyle: "", foreground: accent.coral },
    },

    // C / C++ / C# / Java
    {
      scope: [
        "variable.other.property.cpp",
        "variable.other.object.property.java",
        "variable.other.object.property.cs",
      ],
      settings: { fontStyle: "", foreground: accent.coral },
    },
    {
      scope: [
        "variable.language.this.cpp",
        "variable.language.this.java",
        "variable.language.this.cs",
      ],
      settings: { fontStyle: "bold", foreground: accent.operatorMedium },
    },

    // SQL
    {
      scope: [
        "keyword.other.DML.sql",
        "keyword.other.DDL.sql",
        "keyword.other.order.sql",
        "keyword.other.sql",
      ],
      settings: { fontStyle: "bold", foreground: accent.deepPink },
    },
    {
      scope: [
        "keyword.operator.comparison.sql",
        "keyword.operator.math.sql",
        "keyword.operator.concatenator.sql",
      ],
      settings: { fontStyle: "bold", foreground: accent.operatorMedium },
    },
    {
      scope: ["keyword.operator.star.sql"],
      settings: { fontStyle: "bold", foreground: accent.operatorDark },
    },
    {
      scope: ["support.function.sql"],
      settings: { fontStyle: "", foreground: accent.cyan },
    },
    {
      scope: ["constant.other.table-name.sql"],
      settings: { fontStyle: "", foreground: accent.classYellow },
    },
    {
      scope: ["constant.other.database-name.sql"],
      settings: { fontStyle: "", foreground: accent.coral },
    },

    // Diff & Git Commit
    {
      scope: ["markup.inserted.diff"],
      settings: { foreground: accent.springGreen },
    },
    {
      scope: ["markup.deleted.diff"],
      settings: { foreground: accent.tomato },
    },
    {
      scope: ["markup.changed.diff"],
      settings: { foreground: accent.orange },
    },
    {
      scope: ["meta.diff.range.unified", "punctuation.definition.range.diff"],
      settings: { fontStyle: "bold", foreground: accent.cyan },
    },
    {
      scope: ["invalid.deprecated.line-too-long.git-commit"],
      settings: { foreground: accent.orange },
    },
    {
      scope: ["invalid.illegal.line-too-long.git-commit"],
      settings: { foreground: accent.tomato },
    },
  ];
}
