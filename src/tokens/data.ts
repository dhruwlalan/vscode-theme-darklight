import { palette } from "../palette.js";
import type { TokenRule } from "../types.js";

export function getDataTokens(): TokenRule[] {
  const { text, accent } = palette;

  return [
    // JSON / JSONC
    {
      scope: [
        "support.type.property-name.json",
        "punctuation.support.type.property-name.begin.json",
        "punctuation.support.type.property-name.end.json",
      ],
      settings: { fontStyle: "bold", foreground: accent.coral },
    },
    {
      scope: [
        "meta.structure.dictionary.value.json support.type.property-name.json",
        "meta.structure.dictionary.value.json punctuation.support.type.property-name.begin.json",
        "meta.structure.dictionary.value.json punctuation.support.type.property-name.end.json",
      ],
      settings: { fontStyle: "", foreground: accent.coral },
    },

    // YAML
    {
      scope: ["entity.name.tag.yaml"],
      settings: { fontStyle: "bold", foreground: accent.coral },
    },
    {
      scope: ["punctuation.separator.key-value.mapping.yaml"],
      settings: { fontStyle: "", foreground: text.white },
    },
    {
      scope: ["string.unquoted.plain.out.yaml", "string.unquoted.block.yaml"],
      settings: { fontStyle: "", foreground: accent.springGreen },
    },
    {
      scope: ["punctuation.definition.block.sequence.item.yaml"],
      settings: { fontStyle: "bold", foreground: accent.deepPink },
    },
    {
      scope: ["entity.name.type.anchor.yaml", "variable.other.alias.yaml"],
      settings: { fontStyle: "", foreground: accent.orange },
    },

    // TOML & INI
    {
      scope: [
        "entity.other.attribute-name.table.toml",
        "entity.other.attribute-name.table.array.toml",
        "entity.name.section.group-title.ini",
      ],
      settings: { fontStyle: "bold", foreground: accent.cyan },
    },
    {
      scope: [
        "keyword.key.toml",
        "support.type.property-name.toml",
        "support.type.property-name.table.toml",
        "keyword.other.definition.ini",
      ],
      settings: { fontStyle: "", foreground: accent.coral },
    },
    {
      scope: ["constant.other.time.datetime.offset.toml", "constant.other.time.date.toml"],
      settings: { fontStyle: "", foreground: accent.violet },
    },
  ];
}
