import chroma from "chroma-js";

export function alpha(hex: string, opacity: number): string {
  return chroma(hex).alpha(opacity).hex().toUpperCase();
}

export const palette = {
  surfaces: {
    titleBar: "#000000",
    tabsStrip: "#0E0E0E",
    sideBar: "#0F0F0F",
    panel: "#141414",
    editor: "#181818",
    tabActive: "#191919",
    indentGuide: "#202020",
    lineHighlight: "#212121",
    control: "#242424",
    controlHover: "#2E2E2E",
    transparent: "#00000000",
  },
  text: {
    white: "#FFFFFF",
    titleBar: "#DEF7F7",
    tabInactive: "#C5C5C5",
    muted: "#9A9A9A",
    comment: "#808080",
  },
  accent: {
    cyan: "#00FFFF",
    cyanHover: "#00D8D8",
    deepPink: "#FF1493",
    hotPink: "#FF69B4",
    springGreen: "#00FA9A",
    violet: "#EE82EE",
    coral: "#FF9999",
    orange: "#FFA500",
    tomato: "#FF6347",
    classYellow: "#F1FF7B",
    classYellowLight: "#F7FFB3",
    skyBlue: "#00BFFF",
    operatorLight: "#EEE8AA",
    operatorMedium: "#F0E68C",
    operatorDark: "#FFFF00",
    cssPropName: "#37FFB2",
    cssPropValue: "#FFF969",
    scssPlaceholder: "#6ADFFF",
  },
  vue: {
    tagReserved: "#3AEDA0",
    tag: "#00FFC3",
    tagPunctuation: "#00F7BD",
    attribute: "#5CF1B1",
    bind: "#7AFFCC",
  },
} as const;
