/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Store } from '@ngxs/store';
import { SmzAuthorizationUserState } from '../smz-access/modules/users/models/smz-authorization-user-state';
import { SmzDocumentConfig } from '../smz-documents/models/smz-document-config';
import { MenuCreation } from '../smz-layouts/core/models/menu-creation';
import { SmzLoginState } from '../smz-layouts/features/login/login-state';
import { LoginResponse } from './auth/models';
import { CustomError } from './error-handler/error.handler';
import { HttpBehaviorParameters } from './http/base-api.service';
import { SmzUiLocale } from '../../state/database/ui-localization/ui-localization.state';
import { SmzMenuItem } from '../smz-menu/models/smz-menu-item';
import { AuthenticationEndpointsRoutes } from './auth/authentication-endpoints.routes';
import { AuthorizationEndpointsRoutes } from './auth/authorization-endpoints.routes';

export class NgxRbkUtilsConfig {
  public debugMode: boolean;
  public applicationName: string;
  public useTitleService?: boolean;
  public diagnostics: {
    url: string;
    throttleTime: number;
  };
  public notifications: {
    url: string;
    updateMethod?: 'interval';
    updateRate?: number;
    httpBehavior?: Partial<HttpBehaviorParameters>;
    emptyMessage?: string;
    title?: string;
    rowsPerPage?: number;
    pageOptions?: number[];
    showTypeIndicators?: boolean;
    showRefreshButton?: boolean;
    width?: string;
    styleClass?: string;
    zIndex?: number;
    date?: {
      recentsMethod: 'fromNow' | 'calendar',
      recentsDaysCount: number,
      othersFormat: string;
    };
  };
  public documents?: {
    defaultStyles: SmzDocumentConfig;
  };
  public uiDefinitions: {
    isEnabled: boolean;
    url: string;
    httpBehavior: Partial<HttpBehaviorParameters>;
  };
  public uiLocalization: {
    url: string;
    current: string;
    locales: SmzUiLocale[];
    httpBehavior: Partial<HttpBehaviorParameters>;
    allowLocalizationSwitching: boolean;
    isEnabled: boolean;
  };
  public state: {
    database: { [name: string]: DatabaseStateParameters };
    feature: { [name: string]: DatabaseStateParameters };
  };
  public authentication: {
    endpointsRoutes: AuthenticationEndpointsRoutes;
    localStoragePrefix: string;
    authenticatedRoot: string;
    nonAuthenticatedRoot: string;
    /** When true, a successful remote login restores the URL captured by `RbkAuthGuard`. */
    returnToAttemptedRoute?: boolean;
    allowSuperuser: boolean;
    useSingleTenantAplication: boolean;
    allowTenantSwitching: boolean;
    /** When true, switching tenant reloads the page keeping the current route instead of going to the root. */
    keepRouteOnTenantSwitch?: boolean;
    login: {
      route: string;
      superuserRoute?: string;
      loadingBehavior: 'global' | 'local' | 'none';
      errorHandlingType: 'toast' | 'dialog' | 'none';
      responsePropertyName: string; // this is used in the login and refresh token endpoint responses
      redirectCallback?: (response: LoginResponse) => void;
      superuser: string;
      applicationTenant: string;
      showTenantSelector: boolean;
      forceLowercaseUsername?: boolean;
      page: {
        useSmzLoginModule: boolean;
        customButtons?: SmzMenuItem[];
        state: SmzLoginState<any, any>;
        overrideState: Partial<SmzLoginState<any, any>>;
      }
    };
    refreshToken: {
      loadingBehavior: 'global' | 'local' | 'none';
      errorHandlingType: 'toast' | 'dialog' | 'none';
      responsePropertyName: string; // this is used in the login and refresh token endpoint responses
      extraProperties?: { [name: string]: string };
    };
    accessTokenClaims?: { claimName: string; propertyName: string; type: 'string' | 'array' | 'boolean' }[];
    useWindowsAuthentication?: boolean;
  };
  public httpBehaviors: {
    defaultParameters: HttpBehaviorParameters;
    useCustomErrorMessages: boolean;
    extractErrorMessageCallback: (error: unknown) => string[];
  };
  public toastConfig: {
    severity: string;
    life: number;
    sticky: boolean;
    closable: boolean;
    successTitle: string;
    warningTitle: string;
    errorTitle: string;
    infoTitle: string;
    debounceDistinctDelay: number;
    /** Barra de progresso do tempo de vida (padrão: true). */
    showProgress?: boolean;
    /** Mouse ou foco sobre a pilha seguram o fechamento (padrão: true). */
    pauseOnHover?: boolean;
    /** Máximo de toasts visíveis ao mesmo tempo; os excedentes entram quando abrir espaço (padrão: 5). */
    maxVisible?: number;
    /** Mensagem idêntica a uma ainda visível reinicia o tempo e mostra um contador em vez de empilhar (padrão: true). */
    groupDuplicates?: boolean;
    /** Tempo de vida (ms) por severidade; sem valor vale o `life`. Padrão: aviso e erro ficam 8s. */
    lifeBySeverity?: { success?: number; info?: number; warn?: number; error?: number };
  };
  public dialogsConfig: {
    errorDialogTitle: string;
    warningDialogTitle: string;
  };
  public errorsConfig: {
    page: {
      title: string;
      message: string;
      imagePath: string;
      route: string;
      buttons: {
        isVisible: () => boolean;
        label?: string;
        styleClass?: string;
        redirectTo?: string;
        callback?: () => void
      }[],
    };
    clearBehaviors: {
      method: 'onError' | 'onRedirect' | 'none';
      globalStates: boolean;
      databaseStates: boolean;
      featuresStates: boolean;
      localStorage: 'appPrefix' | 'none';
      navigationHistory: boolean;
    };
    javascriptErrors: {
      errorHandlingType: 'toast' | 'redirect' | 'none'
    };
    callback?: (error: CustomError, store: Store) => void
  };
  public authorization: {
    endpointsRoutes: AuthorizationEndpointsRoutes;
    navigationMenu: MenuCreation,
    profileMenu: MenuCreation[],
    allowMultipleRolesPerUser: boolean;
    users: SmzAuthorizationUserState<any>,
    validationSelectors: {
      hasGroupOfClaimAccess: any,
      hasAnyOfClaimAccess: any,
      hasClaimAccess: any
    },
    roles: {
      title?: string;
      router?: {
        path: string,
        claim?: string
      },
      httpBehavior?: Partial<HttpBehaviorParameters>;
      isVisible?: boolean;
    },
    claims: {
      title?: string;
      router?: {
        path: string,
        claim?: string
      },
      httpBehavior?: Partial<HttpBehaviorParameters>;
      isVisible?: boolean;
    },
    tenants: {
      title?: string;
      router?: {
        path: string,
        claim?: string
      },
      httpBehavior?: Partial<HttpBehaviorParameters>;
      isVisible?: boolean;
    }
  };
}

export type RoleBehavior = 'single' | 'multiple';

export interface DatabaseStateParameters {
  state: any;
  loadAction?: any;
  clearAction?: any;
  successAction?: any;
  clearFunction?: () => {};
  cacheTimeout?: number;
}
