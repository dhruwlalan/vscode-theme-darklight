import type { TokenRule } from "../types.js";
import { getCommonTokens } from "./common.js";
import { getDataTokens } from "./data.js";
import { getFallbackTokens } from "./fallbacks.js";
import { getJsTsTokens } from "./js-ts.js";
import { getLanguageTokens } from "./languages.js";
import { getMarkdownTokens } from "./markdown.js";
import { getRegexTokens } from "./regex.js";
import { getShellEnvTokens } from "./shell-env.js";
import { getVueAndReactTokens, getWebTokens } from "./web.js";

export function getTokenColors(): TokenRule[] {
  return [
    ...getFallbackTokens(),
    ...getCommonTokens(),
    ...getShellEnvTokens(),
    ...getDataTokens(),
    ...getWebTokens(),
    ...getJsTsTokens(),
    ...getVueAndReactTokens(),
    ...getLanguageTokens(),
    ...getRegexTokens(),
    ...getMarkdownTokens(),
  ];
}
