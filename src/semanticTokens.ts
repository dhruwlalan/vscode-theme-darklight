import { palette } from "./palette.js";
import type { SemanticTokenStyle } from "./types.js";

export function getSemanticTokenColors(): Record<string, SemanticTokenStyle> {
  const { text, accent } = palette;

  return {
    // Core tokens aligned with DarkLight TextMate hierarchy
    comment: text.comment,
    string: accent.springGreen,
    number: accent.violet,
    boolean: accent.violet,
    regexp: accent.coral,
    keyword: accent.deepPink,
    operator: { foreground: accent.operatorLight, bold: true },
    selfKeyword: { foreground: accent.operatorMedium, bold: true },

    // Variables & parameters (keep const/let variables crisp white)
    variable: text.white,
    "variable.readonly": text.white,
    "variable.defaultLibrary": accent.classYellowLight,
    parameter: accent.orange,
    "parameter.declaration": accent.orange,

    // Properties, functions, classes, & namespaces
    property: accent.coral,
    "property.declaration": accent.coral,
    "property.defaultLibrary": accent.coral,
    function: accent.cyan,
    "function.declaration": accent.cyan,
    "function.defaultLibrary": accent.cyan,
    "function.async": { foreground: accent.cyan, italic: true },
    method: accent.cyan,
    "method.declaration": accent.cyan,
    "method.async": { foreground: accent.cyan, italic: true },
    class: { foreground: accent.classYellow, bold: true },
    "class.declaration": { foreground: accent.classYellow, bold: true },
    namespace: { foreground: accent.classYellow, bold: true },
    enum: accent.classYellowLight,
    enumMember: accent.violet,
    interface: accent.classYellow,
    type: accent.classYellow,
    struct: accent.classYellow,
    typeParameter: accent.classYellow,
    macro: { foreground: accent.hotPink, bold: true },
    decorator: accent.orange,
    "*.deprecated": { strikethrough: true },

    // TypeScript / TSX keep DarkLight's #00BFFF type distinction
    "interface:typescript": accent.skyBlue,
    "interface:typescriptreact": accent.skyBlue,
    "type:typescript": accent.skyBlue,
    "type:typescriptreact": accent.skyBlue,
    "type.defaultLibrary:typescript": accent.skyBlue,
    "type.defaultLibrary:typescriptreact": accent.skyBlue,
    "typeParameter:typescript": accent.skyBlue,
    "typeParameter:typescriptreact": accent.skyBlue,
    "variable.readonly:javascript": text.white,
    "variable.readonly:javascriptreact": text.white,
    "variable.readonly:typescript": text.white,
    "variable.readonly:typescriptreact": text.white,
    "property.readonly:javascript": accent.coral,
    "property.readonly:javascriptreact": accent.coral,
    "property.readonly:typescript": accent.coral,
    "property.readonly:typescriptreact": accent.coral,

    // Python
    "class:python": { foreground: accent.classYellow, bold: true },
    "class.builtin:python": accent.skyBlue,
    "variable.typeHint:python": accent.skyBlue,
    "function.decorator:python": accent.orange,

    // Go
    "type.defaultLibrary:go": accent.skyBlue,
    "variable.readonly.defaultLibrary:go": accent.violet,
  };
}
