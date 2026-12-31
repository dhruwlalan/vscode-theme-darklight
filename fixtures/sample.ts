import { EventEmitter } from "node:events";

/**
 * Sample TypeScript fixture for previewing DarkLight syntax & semantic tokens.
 */
export interface ThemeConfig {
  readonly name: string;
  accent?: string;
  retries: number;
}

export enum Mode {
  Dark = "dark",
  HighContrast = "hc",
}

const DEFAULT_RETRIES = 3;
const PATTERN = /^#[0-9A-F]{6}(?:[0-9A-F]{2})?$/i;

export class ThemeManager<T extends ThemeConfig> extends EventEmitter {
  private readonly config: T;

  constructor(config: T) {
    super();
    this.config = { ...config, retries: config.retries ?? DEFAULT_RETRIES };
  }

  public validate(hex: string): boolean {
    try {
      const ok = PATTERN.test(hex) && this.config.retries > 0;
      const { name, accent = "#00FFFF" } = this.config;
      console.log(`Theme ${name} (${accent}) valid=${ok}`);
      return ok;
    } catch (error) {
      console.error("Validation failed", error);
      return false;
    }
  }
}
