import { palette } from "../palette.js";
import type { TokenRule } from "../types.js";

export function getFallbackTokens(): TokenRule[] {
  const { text, accent } = palette;

  return [
    {
      scope: ["meta.embedded", "source.groovy.embedded"],
      settings: { foreground: text.white },
    },
    {
      scope: "meta.diff.header",
      settings: { fontStyle: "bold", foreground: accent.skyBlue },
    },
    {
      scope: ["meta.preprocessor", "entity.name.function.preprocessor"],
      settings: { foreground: accent.skyBlue },
    },
    {
      scope: "meta.preprocessor.string",
      settings: { foreground: accent.springGreen },
    },
    {
      scope: "meta.preprocessor.numeric",
      settings: { foreground: accent.violet },
    },
    {
      scope: "meta.structure.dictionary.key.python",
      settings: { foreground: accent.coral },
    },
    {
      scope: "support.function.git-rebase",
      settings: { foreground: accent.cyan },
    },
    {
      scope: "constant.sha.git-rebase",
      settings: { foreground: accent.violet },
    },
    {
      name: "Types declaration and references",
      scope: [
        "meta.return-type",
        "support.type",
        "entity.name.type",
        "entity.name.namespace",
        "entity.other.attribute",
        "entity.name.scope-resolution",
        "entity.name.class",
        "storage.type.numeric.go",
        "storage.type.byte.go",
        "storage.type.boolean.go",
        "storage.type.string.go",
        "storage.type.uintptr.go",
        "storage.type.error.go",
        "storage.type.rune.go",
        "storage.type.cs",
        "storage.type.generic.cs",
        "storage.type.modifier.cs",
        "storage.type.variable.cs",
        "storage.type.annotation.java",
        "storage.type.generic.java",
        "storage.type.java",
        "storage.type.object.array.java",
        "storage.type.primitive.array.java",
        "storage.type.primitive.java",
        "storage.type.token.java",
        "storage.type.groovy",
        "storage.type.annotation.groovy",
        "storage.type.parameters.groovy",
        "storage.type.generic.groovy",
        "storage.type.object.array.groovy",
        "storage.type.primitive.array.groovy",
        "storage.type.primitive.groovy",
      ],
      settings: { foreground: accent.classYellow },
    },
    {
      name: "Support classes",
      scope: "support.class",
      settings: { fontStyle: "bold", foreground: accent.classYellow },
    },
  ];
}
