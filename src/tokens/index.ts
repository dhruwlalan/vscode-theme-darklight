import type { TokenRule } from "../types.js";
import { getCommonTokens } from "./common.js";
import { getDataTokens } from "./data.js";
import { getEnvMakefileTokens } from "./env-makefile.js";
import { getFallbackTokens } from "./fallbacks.js";
import { getJsTsTokens } from "./js-ts.js";
import { getMarkdownTokens } from "./markdown.js";
import { getRegexTokens } from "./regex.js";
import { getVueAndReactTokens, getWebTokens } from "./web.js";

export function getTokenColors(): TokenRule[] {
  return [
    ...getFallbackTokens(),
    ...getCommonTokens(),
    ...getEnvMakefileTokens(),
    ...getDataTokens(),
    ...getWebTokens(),
    ...getJsTsTokens(),
    ...getVueAndReactTokens(),
    ...getRegexTokens(),
    ...getMarkdownTokens(),
  ];
}
