import { palette } from "../palette.js";
import type { TokenRule } from "../types.js";

const JS_TS_EXTS = ["js", "jsx", "ts", "tsx"] as const;
const TS_EXTS = ["ts", "tsx"] as const;

function forExts(bases: readonly string[], exts: readonly string[]): string[] {
  return exts.flatMap((ext) => bases.map((base) => `${base}.${ext}`));
}

export function getJsTsTokens(): TokenRule[] {
  const { text, accent } = palette;

  return [
    // Punctuations & identifiers
    {
      scope: [
        ...forExts(
          [
            "variable.other.readwrite",
            "variable.other.constant",
            "meta.brace.round",
            "meta.brace.square",
          ],
          JS_TS_EXTS,
        ),
        ...forExts(
          [
            "keyword.operator.type.annotation",
            "punctuation.definition.typeparameters.begin",
            "punctuation.definition.typeparameters.end",
          ],
          TS_EXTS,
        ),
      ],
      settings: { fontStyle: "", foreground: text.white },
    },
    // Word operators (keep keyword pink instead of symbol operator yellow)
    {
      scope: [
        ...forExts(
          [
            "keyword.operator.new",
            "keyword.operator.expression.typeof",
            "keyword.operator.expression.instanceof",
            "keyword.operator.expression.in",
            "keyword.operator.expression.delete",
            "keyword.operator.expression.void",
          ],
          JS_TS_EXTS,
        ),
        ...forExts(
          [
            "keyword.operator.expression.keyof",
            "keyword.operator.expression.is",
            "keyword.operator.expression.as",
            "keyword.operator.expression.infer",
            "keyword.operator.expression.satisfies",
          ],
          TS_EXTS,
        ),
      ],
      settings: { fontStyle: "", foreground: accent.deepPink },
    },
    // Operators Light (scoped to JS/TS/JSX/TSX)
    {
      scope: [
        "source.js keyword.operator",
        "source.jsx keyword.operator",
        "source.ts keyword.operator",
        "source.tsx keyword.operator",
        ...forExts(
          [
            "keyword.operator.assignment",
            "keyword.operator.relational",
            "punctuation.accessor.optional",
          ],
          JS_TS_EXTS,
        ),
      ],
      settings: { fontStyle: "bold", foreground: accent.operatorLight },
    },
    // Operators Medium
    {
      scope: forExts(
        ["keyword.operator.comparison", "keyword.operator.assignment.compound"],
        JS_TS_EXTS,
      ),
      settings: { fontStyle: "bold", foreground: accent.operatorMedium },
    },
    // Operators Dark
    {
      scope: forExts(["keyword.operator.logical", "keyword.operator.ternary"], JS_TS_EXTS),
      settings: { fontStyle: "bold", foreground: accent.operatorDark },
    },
    // Classes & namespace aliases
    {
      scope: [
        ...forExts(
          [
            "variable.other.readwrite.alias",
            "constant.language.import-export-all",
            "meta.function-call support.constant",
          ],
          JS_TS_EXTS,
        ),
        "meta.function-call.js support.constant",
        "meta.function-call.jsx support.constant",
        "meta.function-call.ts support.constant",
        "meta.function-call.tsx support.constant",
      ],
      settings: { fontStyle: "", foreground: accent.classYellow },
    },
    // Imported objects / DOM / TS enums
    {
      scope: [
        ...forExts(["variable.other.object"], JS_TS_EXTS),
        ...forExts(["entity.name.type.enum"], TS_EXTS),
      ],
      settings: { fontStyle: "", foreground: accent.classYellowLight },
    },
    // ESM | CommonJS
    {
      scope: forExts(
        [
          "keyword.control.import",
          "keyword.control.from",
          "keyword.control.as",
          "keyword.control.export",
          "keyword.control.default",
          "support.type.object.module",
        ],
        JS_TS_EXTS,
      ),
      settings: { fontStyle: "bold", foreground: accent.hotPink },
    },
    // Try Catch | parameters | decorators
    {
      scope: [
        ...forExts(["variable.parameter", "keyword.control.trycatch"], JS_TS_EXTS),
        ...forExts(["punctuation.decorator"], TS_EXTS),
      ],
      settings: { fontStyle: "", foreground: accent.orange },
    },
    // Object keys & properties
    {
      scope: [
        ...forExts(
          [
            "meta.object-literal.key",
            "variable.other.object.property",
            "variable.other.property",
            "support.variable.property",
          ],
          JS_TS_EXTS,
        ),
        ...forExts(["variable.object.property"], TS_EXTS),
      ],
      settings: { foreground: accent.coral },
    },
    // Destructuring
    {
      scope: forExts(
        [
          "punctuation.definition.binding-pattern.object",
          "punctuation.definition.binding-pattern.array",
        ],
        JS_TS_EXTS,
      ),
      settings: { fontStyle: "", foreground: accent.classYellow },
    },
    // Support Class & Modules
    {
      scope: [
        ...forExts(
          ["support.constant.math", "entity.name.type.module", "entity.name.type.class"],
          JS_TS_EXTS,
        ),
        ...forExts(["entity.other.inherited-class"], TS_EXTS),
      ],
      settings: { fontStyle: "bold", foreground: accent.classYellow },
    },
    // This
    {
      scope: forExts(["variable.language.this"], JS_TS_EXTS),
      settings: { fontStyle: "bold", foreground: accent.operatorMedium },
    },
    // TS / TSX Specific types
    {
      scope: [
        ...forExts(
          [
            "entity.name.type",
            "support.type.primitive",
            "entity.name.type.alias",
            "entity.name.type.interface",
          ],
          TS_EXTS,
        ),
        "meta.interface.ts entity.other.inherited-class.ts",
        "meta.interface.tsx entity.other.inherited-class.tsx",
      ],
      settings: { fontStyle: "", foreground: accent.skyBlue },
    },
    // JSX / TSX expression braces & React components
    {
      scope: [
        "punctuation.section.embedded.begin.jsx",
        "punctuation.section.embedded.end.jsx",
        "punctuation.section.embedded.begin.tsx",
        "punctuation.section.embedded.end.tsx",
      ],
      settings: { fontStyle: "bold", foreground: accent.skyBlue },
    },
    // JSDoc / TSDoc comments
    {
      scope: [
        "comment.block.documentation storage.type.class.jsdoc",
        "comment.block.documentation punctuation.definition.block.tag.jsdoc",
      ],
      settings: { fontStyle: "", foreground: accent.deepPink },
    },
    {
      scope: ["comment.block.documentation entity.name.type.instance.jsdoc"],
      settings: { fontStyle: "", foreground: accent.skyBlue },
    },
    {
      scope: ["comment.block.documentation variable.other.jsdoc"],
      settings: { fontStyle: "", foreground: accent.orange },
    },
  ];
}
