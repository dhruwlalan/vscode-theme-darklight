import { getExtensionUiColors } from "./extensions.js";
import { getTerminalColors } from "./terminal.js";
import { getWorkbenchColors } from "./workbench.js";

export function getUiColors(): Record<string, string> {
  return {
    ...getWorkbenchColors(),
    ...getTerminalColors(),
    ...getExtensionUiColors(),
  };
}
