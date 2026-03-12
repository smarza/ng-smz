/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Assistance } from '../models/assistance';
import { ColorSchema, ColorSchemaDefinition } from '../models/color-schemas';
import { SmzFooter } from '../models/footer';
import { LoaderData } from '../models/layout';
import { LogoResource } from '../models/logo';
import { PagesConfig } from '../models/pages';
import { EdgePositionType } from '../models/positions';
import { SmzContentTheme } from '../models/themes';

export class SmzLayoutsConfig {
  debugMode?: boolean;
  useDock?: boolean;
  appLogo?: LogoResource;
  appName?: string;
  footer?: SmzFooter;
  usernameProperty?: string;
  useAvatar?: boolean;
  avatarProperty?: string;
  profileMessage?: string;
  themes?: {
        content: SmzContentTheme;
        schema?: ColorSchemaDefinition | string;
        custom?: ColorSchema;
        forceDimmer?: boolean;
        system?: {
            enabled: boolean;
            light: SmzContentTheme;
            dark: SmzContentTheme;
        };
    };
  toast?: {
        position: EdgePositionType;
    };
  loader: LoaderData;
  pages?: PagesConfig;
  dialogs?: {
        closeAllAfterNavigate: boolean;
    };
  assistance?: Assistance;
  applicationActions?: {
        registerLogs: boolean;
    };
    /**
     * Flag para indicar se a store de UI deverá atualizar as atividades de entrada e saída do mouse na aplicação
     */
  monitoreMouseEvents?: boolean;
  _internal?: {
        specificThemeNavigationEndCallback?: () => void
    };
}
