import { palette } from "../palette.js";
import type { TokenRule } from "../types.js";

export function getJsTsTokens(): TokenRule[] {
  const { text, accent } = palette;

  return [
    // Punctuations & identifiers
    {
      scope: [
        "variable.other.readwrite.js",
        "variable.other.constant.js",
        "meta.brace.round.js",
        "meta.brace.square.js",
        "variable.other.readwrite.ts",
        "variable.other.constant.ts",
        "meta.brace.round.ts",
        "meta.brace.square.ts",
        "keyword.operator.type.annotation.ts",
        "punctuation.definition.typeparameters.begin.ts",
        "punctuation.definition.typeparameters.end.ts",
      ],
      settings: { fontStyle: "", foreground: text.white },
    },
    // Word operators (keep keyword pink instead of symbol operator yellow)
    {
      scope: [
        "keyword.operator.new.js",
        "keyword.operator.expression.typeof.js",
        "keyword.operator.expression.instanceof.js",
        "keyword.operator.expression.in.js",
        "keyword.operator.expression.delete.js",
        "keyword.operator.expression.void.js",
        "keyword.operator.new.ts",
        "keyword.operator.expression.typeof.ts",
        "keyword.operator.expression.instanceof.ts",
        "keyword.operator.expression.in.ts",
        "keyword.operator.expression.delete.ts",
        "keyword.operator.expression.void.ts",
        "keyword.operator.expression.keyof.ts",
        "keyword.operator.expression.is.ts",
        "keyword.operator.expression.as.ts",
        "keyword.operator.expression.infer.ts",
      ],
      settings: { fontStyle: "", foreground: accent.deepPink },
    },
    // Operators Light (scoped to JS/TS)
    {
      scope: [
        "source.js keyword.operator",
        "source.ts keyword.operator",
        "keyword.operator.assignment.js",
        "keyword.operator.relational.js",
        "keyword.operator.assignment.ts",
        "keyword.operator.relational.ts",
      ],
      settings: { fontStyle: "bold", foreground: accent.operatorLight },
    },
    // Operators Medium
    {
      scope: [
        "keyword.operator.comparison.js",
        "keyword.operator.assignment.compound.js",
        "keyword.operator.comparison.ts",
        "keyword.operator.assignment.compound.ts",
      ],
      settings: { fontStyle: "bold", foreground: accent.operatorMedium },
    },
    // Operators Dark
    {
      scope: [
        "keyword.operator.logical.js",
        "keyword.operator.ternary.js",
        "keyword.operator.logical.ts",
        "keyword.operator.ternary.ts",
      ],
      settings: { fontStyle: "bold", foreground: accent.operatorDark },
    },
    // Classes & namespace aliases
    {
      scope: [
        "variable.other.readwrite.alias.js",
        "constant.language.import-export-all.js",
        "meta.function-call.js support.constant",
        "variable.other.readwrite.alias.ts",
        "constant.language.import-export-all.ts",
        "meta.function-call.ts support.constant",
      ],
      settings: { fontStyle: "", foreground: accent.classYellow },
    },
    // Imported objects / DOM
    {
      scope: ["variable.other.object.js", "variable.other.object.ts", "entity.name.type.enum.ts"],
      settings: { fontStyle: "", foreground: accent.classYellowLight },
    },
    // ESM | CommonJS
    {
      scope: [
        "keyword.control.import.js",
        "keyword.control.from.js",
        "keyword.control.as.js",
        "keyword.control.export.js",
        "keyword.control.default.js",
        "support.type.object.module.js",
        "keyword.control.import.ts",
        "keyword.control.from.ts",
        "keyword.control.as.ts",
        "keyword.control.export.ts",
        "keyword.control.default.ts",
        "support.type.object.module.ts",
      ],
      settings: { fontStyle: "bold", foreground: accent.hotPink },
    },
    // Try Catch | parameters | decorators
    {
      scope: [
        "variable.parameter.js",
        "keyword.control.trycatch.js",
        "variable.parameter.ts",
        "punctuation.decorator.ts",
        "keyword.control.trycatch.ts",
      ],
      settings: { fontStyle: "", foreground: accent.orange },
    },
    // Object keys & properties
    {
      scope: [
        "meta.object-literal.key.js",
        "variable.other.object.property.js",
        "variable.other.property.js",
        "support.variable.property.js",
        "meta.object-literal.key.ts",
        "variable.other.object.property.ts",
        "variable.other.property.ts",
        "variable.object.property.ts",
        "support.variable.property.ts",
      ],
      settings: { foreground: accent.coral },
    },
    // Destructuring
    {
      scope: [
        "punctuation.definition.binding-pattern.object.js",
        "punctuation.definition.binding-pattern.array.js",
        "punctuation.definition.binding-pattern.object.ts",
        "punctuation.definition.binding-pattern.array.ts",
      ],
      settings: { fontStyle: "", foreground: accent.classYellow },
    },
    // Support Class & Modules
    {
      scope: [
        "support.constant.math.js",
        "entity.name.type.module.js",
        "entity.name.type.class.js",
        "entity.name.type.module.ts",
        "entity.name.type.class.ts",
        "entity.other.inherited-class.ts",
      ],
      settings: { fontStyle: "bold", foreground: accent.classYellow },
    },
    // This
    {
      scope: ["variable.language.this.js", "variable.language.this.ts"],
      settings: { fontStyle: "bold", foreground: accent.operatorMedium },
    },
    // TS Specific types
    {
      scope: [
        "entity.name.type.ts",
        "support.type.primitive.ts",
        "entity.name.type.alias.ts",
        "entity.name.type.interface.ts",
        "meta.interface.ts entity.other.inherited-class.ts",
      ],
      settings: { fontStyle: "", foreground: accent.skyBlue },
    },
  ];
}
