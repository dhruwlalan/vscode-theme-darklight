export type FontStyle =
  | ""
  | "italic"
  | "bold"
  | "underline"
  | "strikethrough"
  | "bold italic"
  | "bold underline"
  | "italic underline";

export interface TokenSettings {
  foreground?: string;
  background?: string;
  fontStyle?: FontStyle;
}

export interface TokenRule {
  name?: string;
  scope: string | string[];
  settings: TokenSettings;
}

export type SemanticTokenStyle =
  | string
  | {
      foreground?: string;
      fontStyle?: FontStyle;
      bold?: boolean;
      italic?: boolean;
      underline?: boolean;
      strikethrough?: boolean;
    };

export interface ThemeDefinition {
  $schema: string;
  name: string;
  type: "dark";
  semanticHighlighting?: boolean;
  colors: Record<string, string>;
  tokenColors: TokenRule[];
  semanticTokenColors?: Record<string, SemanticTokenStyle>;
}
