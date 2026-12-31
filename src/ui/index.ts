import { getWorkbenchColors } from "./workbench.js";

export function getUiColors(): Record<string, string> {
  return {
    ...getWorkbenchColors(),
  };
}
