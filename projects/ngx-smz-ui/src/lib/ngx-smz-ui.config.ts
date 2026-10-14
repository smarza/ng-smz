import { NgxRbkUtilsConfig } from './modules/rbk-utils/ngx-rbk-utils.config';
import { SmzDialogsConfig } from './modules/smz-dialogs/smz-dialogs.config';
import { SmzLayoutsConfig } from './modules/smz-layouts/core/globals/smz-layouts.config';
import { SmzTablesConfig } from './modules/smz-tables/models/table-configs';
import { SmzTranslation } from '@ngx-smz/ui-kit';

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