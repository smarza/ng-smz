import { NgxRbkUtilsConfig } from './modules/rbk-utils/ngx-rbk-utils.config';
import { SmzDialogsConfig } from './modules/smz-dialogs/smz-dialogs.config';
import { SmzLayoutsConfig } from './modules/smz-layouts/core/globals/smz-layouts.config';
import { SmzTablesConfig } from './modules/smz-tables/models/table-configs';
import { SmzTheme, SmzTooltipDefaults, SmzTranslation } from '@ngx-smz/ui-kit';
import { SmzThemeEditorConfig } from './modules/smz-theme-editor/theme-editor.models';
import { SmzEndUserThemeConfig } from './modules/smz-theme-editor/end-user/end-user-theme.models';

export const SmzUiEnvironment = {
  production: false,
  serverUrl: '',
  authenticationApi: '',
  baseHref: ''
};

export class NgxSmzUiConfig {
  public debugMode: boolean;
  public legacyMode: boolean;
  public rbkUtils: NgxRbkUtilsConfig;
  public tables: SmzTablesConfig;
  public dialogs: SmzDialogsConfig;
  public layouts: SmzLayoutsConfig;
  public locale: SmzLocaleConfig;
  /** Padrões globais do `smzTooltip` (variante, seta, atrasos, janela de aquecimento). */
  public tooltips?: Partial<SmzTooltipDefaults>;
  /** Arquivo de tema do app (`defineSmzTheme`): o contrato de aparência das libs. Sem ele vale o preset padrão. */
  public theme?: SmzTheme;
  /**
   * Theme editor (`SmzUiBuilder.enableThemeEditor()`). Absent or `enabled: false`: the editor does not exist in the app.
   * Even when enabled it stays off in production builds, unless `allowInProduction` is `true`.
   */
  public themeEditor?: SmzThemeEditorConfig;
  /**
   * End-user theme (`SmzUiBuilder.enableEndUserTheme()`): the tokens and settings a user of the app may change.
   * Absent or `enabled: false`: the feature does not exist in the app.
   */
  public endUserTheme?: SmzEndUserThemeConfig;
}

export interface SmzLocaleConfig {
    code: 'pt-BR' | 'en-US';
    authorization: {
        tenant: {
            displayName: string;
        }
    }
    translation: SmzTranslation;
}