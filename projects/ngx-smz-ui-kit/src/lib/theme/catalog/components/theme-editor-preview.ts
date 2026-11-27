import { SmzTokenGroup } from '../token.models';

/**
 * Tokens of the theme editor (`themeEditor.*`): toolbar (mode, density, scale, preview), inspector, contrast checker and palette generator.
 * Merged into the `themeEditor` group in `index.ts`, next to the shell tokens of `theme-editor.ts`.
 * Parts reserved for this file: toolbar, inspector, contrast, palette. Rules: `README.md` in this folder.
 */
export const THEME_EDITOR_PREVIEW_TOKENS = {
} satisfies SmzTokenGroup;
