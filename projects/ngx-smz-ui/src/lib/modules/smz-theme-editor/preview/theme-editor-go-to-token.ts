import { SmzThemeEditorService } from '../state/theme-editor.service';

/**
 * Takes the user to a token in the "Tokens" tab: the tab opens with the token shown in the tree and its control open.
 */
export function smzThemeEditorGoToToken(editor: SmzThemeEditorService, path: string): void {
  editor.goToToken(path);
}
