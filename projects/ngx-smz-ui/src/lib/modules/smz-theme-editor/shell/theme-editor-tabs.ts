import { Type } from '@angular/core';
import { SmzSeverity } from '@ngx-smz/ui-kit';
import { SmzThemeEditorChangesTabComponent } from '../tabs/changes-tab.component';
import { SmzThemeEditorContrastTabComponent } from '../tabs/contrast-tab.component';
import { SmzThemeEditorHistoryTabComponent } from '../tabs/history-tab.component';
import { SmzThemeEditorInspectorTabComponent } from '../tabs/inspector-tab.component';
import { SmzThemeEditorPaletteTabComponent } from '../tabs/palette-tab.component';
import { SmzThemeEditorPresetsTabComponent } from '../tabs/presets-tab.component';
import { SmzThemeEditorSaveTabComponent } from '../tabs/save-tab.component';
import { SmzThemeEditorTokensTabComponent } from '../tabs/tokens-tab.component';
import { SmzThemeEditorTransferTabComponent } from '../tabs/transfer-tab.component';
import { SmzThemeEditorTabId } from '../theme-editor.models';

export interface SmzThemeEditorTab {
  id: SmzThemeEditorTabId;
  /** Tab title (pt-BR). */
  label: string;
  /** Standalone component rendered as the body of the tab. It gets the state with `inject(SmzThemeEditorService)`. */
  component: Type<unknown>;
  /** Severity of the counter next to the title (`SmzThemeEditorService.setTabBadge`). Default: `secondary`. */
  badgeSeverity?: SmzSeverity;
}

/**
 * Tabs of the panel, in the order of the approved mockup. Each tab is one standalone component in its own file
 * under `../tabs`: to build a tab, replace the content of its file and leave this list alone.
 */
export const SMZ_THEME_EDITOR_TABS: readonly SmzThemeEditorTab[] = [
  { id: 'tokens', label: 'Tokens', component: SmzThemeEditorTokensTabComponent },
  { id: 'inspector', label: 'Inspetor', component: SmzThemeEditorInspectorTabComponent },
  { id: 'palette', label: 'Paleta', component: SmzThemeEditorPaletteTabComponent },
  { id: 'contrast', label: 'Contraste', component: SmzThemeEditorContrastTabComponent, badgeSeverity: 'danger' },
  { id: 'changes', label: 'Alterações', component: SmzThemeEditorChangesTabComponent, badgeSeverity: 'warning' },
  { id: 'history', label: 'Histórico', component: SmzThemeEditorHistoryTabComponent },
  { id: 'presets', label: 'Presets', component: SmzThemeEditorPresetsTabComponent },
  { id: 'transfer', label: 'Importar e exportar', component: SmzThemeEditorTransferTabComponent },
  { id: 'save', label: 'Salvar', component: SmzThemeEditorSaveTabComponent },
];
