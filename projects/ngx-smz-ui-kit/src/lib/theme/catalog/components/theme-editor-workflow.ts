import { SmzTokenGroup } from '../token.models';

/**
 * Tokens of the theme editor (`themeEditor.*`): changes (diff), history, preset gallery, import and export, saving and the end-user mode.
 * Merged into the `themeEditor` group in `index.ts`, next to the shell tokens of `theme-editor.ts`.
 * Parts reserved for this file: changes, history, preset, transfer, save, endUser. Rules: `README.md` in this folder.
 */
export const THEME_EDITOR_WORKFLOW_TOKENS = {
} satisfies SmzTokenGroup;
