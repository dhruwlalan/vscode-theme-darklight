import { palette } from "../palette.js";
import type { TokenRule } from "../types.js";

export function getWebTokens(): TokenRule[] {
  const { text, accent } = palette;

  return [
    // HTML
    {
      scope: ["meta.tag.metadata.doctype.html entity.other.attribute-name.html"],
      settings: { fontStyle: "bold", foreground: accent.orange },
    },
    {
      scope: "entity.name.tag",
      settings: { fontStyle: "bold", foreground: accent.deepPink },
    },
    {
      scope: ["entity.other.attribute-name"],
      settings: { fontStyle: "", foreground: accent.cyan },
    },
    {
      scope: ["punctuation.definition.entity.html"],
      settings: { fontStyle: "bold", foreground: accent.orange },
    },
    {
      scope: [
        "punctuation.definition.tag.begin",
        "punctuation.definition.tag.end",
        "punctuation.definition.tag",
      ],
      settings: { fontStyle: "", foreground: text.tabInactive },
    },

    // CSS / SCSS
    {
      scope: [
        "punctuation.definition.keyword.css",
        "punctuation.definition.keyword.scss",
        "keyword.control.css",
        "keyword.control.scss",
        "keyword.control.at-rule.css",
        "keyword.control.at-rule.scss",
      ],
      settings: { fontStyle: "", foreground: accent.deepPink },
    },
    {
      scope: [
        "keyword.control.at-rule.media.scss",
        "keyword.control.at-rule.keyframes.scss",
        "keyword.control.at-rule.fontface.scss",
        "keyword.control.at-rule.media.scss punctuation.definition.keyword.scss",
        "keyword.control.at-rule.keyframes.scss punctuation.definition.keyword.scss",
        "keyword.control.at-rule.fontface.scss punctuation.definition.keyword.scss",
        "meta.at-rule.include.scss entity.name.function.scss",
        "meta.at-rule.mixin.scss entity.name.function.scss",
      ],
      settings: { fontStyle: "bold", foreground: accent.coral },
    },
    {
      scope: ["support.function.misc.css", "support.function.misc.scss"],
      settings: { fontStyle: "bold", foreground: accent.orange },
    },
    {
      scope: [
        "support.type.property-name.css",
        "support.type.property-name.media.css",
        "support.type.vendored.property-name.css",
        "meta.at-rule.media.header.css",
        "meta.property-list.scss entity.name.tag.css",
        "meta.property-value.scss support.type.property-name.css",
        "argument.name.scss",
        "meta.property-name.scss",
        "meta.property-name.media-query.scss",
      ],
      settings: { fontStyle: "", foreground: accent.cssPropName },
    },
    {
      scope: [
        "support.constant.font-name.css",
        "support.constant.property-value.css",
        "meta.property-value.scss",
        "meta.property-value.media-query.scss",
        "meta.at-rule.keyframes.scss",
        "entity.name.function.scss",
      ],
      settings: { fontStyle: "", foreground: accent.cssPropValue },
    },
    {
      scope: ["keyword.operator.css"],
      settings: { fontStyle: "bold", foreground: accent.operatorLight },
    },
    {
      scope: [
        "keyword.operator.comparison.scss",
        "source.css keyword.operator.logical",
        "keyword.control.operator.css.scss",
      ],
      settings: { fontStyle: "bold", foreground: accent.operatorMedium },
    },
    // SCSS @if / @else condition values
    {
      scope: [
        "meta.at-rule.if.scss support.constant.property-value.css",
        "meta.at-rule.else.scss support.constant.property-value.css",
      ],
      settings: { fontStyle: "bold", foreground: accent.operatorDark },
    },
    {
      scope: [
        "entity.other.attribute-name.class.css",
        "entity.other.attribute-name.class.css punctuation.definition.entity.css",
      ],
      settings: { fontStyle: "bold", foreground: accent.skyBlue },
    },
    {
      scope: [
        "entity.other.attribute-name.id.css",
        "entity.other.attribute-name.id.css punctuation.definition.entity.css",
      ],
      settings: { fontStyle: "bold", foreground: accent.violet },
    },
    {
      scope: ["entity.name.tag.reference.scss"],
      settings: { fontStyle: "bold", foreground: accent.deepPink },
    },
    {
      scope: [
        "entity.other.attribute-name.parent-selector-suffix.css punctuation.definition.entity.css",
      ],
      settings: { fontStyle: "", foreground: accent.skyBlue },
    },
    {
      scope: [
        "entity.other.attribute-name.pseudo-element.css",
        "entity.other.attribute-name.pseudo-element.css punctuation.definition.entity.css",
        "entity.other.attribute-name.pseudo-class.css",
        "entity.other.attribute-name.pseudo-class.css punctuation.definition.entity.css",
      ],
      settings: { fontStyle: "bold", foreground: accent.operatorMedium },
    },
    {
      scope: ["variable.css", "variable.scss"],
      settings: { fontStyle: "", foreground: accent.cyan },
    },
    {
      scope: "constant.numeric.css",
      settings: { fontStyle: "", foreground: text.white },
    },
    {
      scope: "keyword.other.unit",
      settings: { fontStyle: "", foreground: accent.deepPink },
    },
    {
      scope: "keyword.keyframes.scss",
      settings: { fontStyle: "bold", foreground: accent.deepPink },
    },
    {
      scope: "entity.other.attribute-name.placeholder.css",
      settings: { fontStyle: "", foreground: accent.scssPlaceholder },
    },
    {
      scope: ["keyword.other.important.css", "keyword.other.important.scss"],
      settings: { fontStyle: "bold", foreground: accent.tomato },
    },
    {
      scope: "variable.language.expanded-namespace.scss",
      settings: { fontStyle: "bold", foreground: accent.coral },
    },
    {
      scope: ["entity.name.tag.wildcard.scss", "entity.name.tag.wildcard.css"],
      settings: { fontStyle: "bold", foreground: accent.deepPink },
    },
  ];
}

export function getVueAndReactTokens(): TokenRule[] {
  const { text, accent, vue } = palette;

  return [
    // Vue (Vetur + Vue Official / Volar)
    {
      scope: ["text.html.vue-html", "text.html.vue", "source.vue"],
      settings: { fontStyle: "", foreground: text.white },
    },
    {
      scope: [
        "text.html.vue-html string.quoted.double.html",
        "text.html.vue-html string.quoted.single.html",
        "text.html.vue-html punctuation.definition.string",
      ],
      settings: { fontStyle: "", foreground: accent.operatorMedium },
    },
    {
      scope: [
        "punctuation.definition.generic.begin.html",
        "punctuation.definition.generic.end.html",
        "punctuation.definition.interpolation.begin.html.vue",
        "punctuation.definition.interpolation.end.html.vue",
      ],
      settings: { fontStyle: "bold", foreground: accent.springGreen },
    },
    {
      scope: ["vue.generic.tag.html"],
      settings: { fontStyle: "bold", foreground: accent.deepPink },
    },
    {
      scope: ["generic.attribute.html"],
      settings: { fontStyle: "", foreground: accent.cyan },
    },
    {
      scope: [
        "vue.tag.template.html",
        "vue.tag.script.html",
        "vue.tag.style.html",
        "vue.tag.reserved.html",
        "source.vue meta.tag.structure.template.start.html entity.name.tag.html",
        "source.vue meta.tag.structure.template.end.html entity.name.tag.html",
        "source.vue meta.tag.structure.script.start.html entity.name.tag.html",
        "source.vue meta.tag.structure.script.end.html entity.name.tag.html",
        "source.vue meta.tag.structure.style.start.html entity.name.tag.html",
        "source.vue meta.tag.structure.style.end.html entity.name.tag.html",
      ],
      settings: { fontStyle: "bold", foreground: vue.tagReserved },
    },
    {
      scope: ["vue.tag.html", "support.class.component.vue"],
      settings: { fontStyle: "bold", foreground: vue.tag },
    },
    {
      scope: [
        "punctuation.definition.vue.tag.begin.html",
        "punctuation.definition.vue.tag.end.html",
      ],
      settings: { fontStyle: "", foreground: vue.tagPunctuation },
    },
    {
      scope: [
        "vue.attribute.html",
        "meta.directive.vue entity.other.attribute-name.html",
        "entity.other.attribute-name.vue",
      ],
      settings: { fontStyle: "bold", foreground: vue.attribute },
    },
    {
      scope: ["vue.attribute.string.begin.html", "vue.attribute.string.end.html"],
      settings: { fontStyle: "", foreground: accent.springGreen },
    },
    {
      scope: [
        "vue.attribute.seperator.html",
        "meta.directive.vue punctuation.definition.directive.vue",
        "meta.directive.vue punctuation.attribute-shorthand.bind.html.vue",
        "meta.directive.vue punctuation.attribute-shorthand.event.html.vue",
        "meta.directive.vue punctuation.attribute-shorthand.slot.html.vue",
      ],
      settings: { fontStyle: "bold", foreground: vue.bind },
    },
    {
      scope: [
        "vue.attribute.seperator.key-value.html",
        "meta.directive.vue punctuation.separator.key-value.html",
      ],
      settings: { fontStyle: "", foreground: vue.bind },
    },

    // React (JSX & TSX)
    {
      scope: [
        "entity.name.tag support.class.component",
        "support.class.component.js",
        "support.class.component.jsx",
        "support.class.component.ts",
        "support.class.component.tsx",
      ],
      settings: { fontStyle: "bold", foreground: accent.hotPink },
    },
  ];
}
