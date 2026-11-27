/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { mergeClone } from '../../common/utils/deep-merge';
import { NgxRbkUtilsConfig } from '../../modules/rbk-utils/ngx-rbk-utils.config';
import { SmzDialogsConfig } from '../../modules/smz-dialogs/smz-dialogs.config';
import { defaultFormsModuleConfig } from '../../modules/smz-forms/smz-forms.module';
import { SmzLayoutsConfig } from '../../modules/smz-layouts/core/globals/smz-layouts.config';
import { NgxSmzUiConfig } from '../../ngx-smz-ui.config';
import { SmzThemeEditorOptions } from '../../modules/smz-theme-editor/theme-editor.models';
import { SmzEndUserThemeOptions } from '../../modules/smz-theme-editor/end-user/end-user-theme.models';
import { SmzTheme, SmzThemeDefinition, SmzTooltipDefaults, defineSmzTheme, smzSetComponentDefaults, smzSetToastDefaults, smzSetTooltipDefaults } from '@ngx-smz/ui-kit';
import { SmzBuilderUtilities } from '../common/smz-builder-utilities';
import { SmzUiAuthenticationBuilder } from './authentication-builder';
import { SmzUiAuthorizationBuilder } from './authorization-builder';
import { SmzUiStatesBuilder } from './states-builder';
import { SmzUiLayoutsBuilder } from './layouts-builder';
import { SmzLoader } from '../../modules/smz-layouts/core/models/loaders';
import { SmzUiErrorsPageBuilder } from './errors-page-builder';
import { TenantAuthenticationSelectors } from '../../state/global/authentication/tenant-authentication.selectors';
import { SmzUiHttpBehaviorsBuilder } from './http-behaviors-builder';
import { SmzUiNotificationsBuilder } from './notifications-builder';
import { SmzUiTablesBuilder } from './tables-builder';
import { SmzUiLocalizationBuilder } from './localization-builder';
import { DEFAULT_AUTHENTICATION_ENDPOINTS_ROUTES } from '../../modules/rbk-utils/auth/authentication-endpoints.routes';
import { DEFAULT_AUTHORIZATION_ENDPOINTS_ROUTES } from '../../modules/rbk-utils/auth/authorization-endpoints.routes';

export class SmzUiBuilder extends SmzBuilderUtilities<SmzUiBuilder> {
  protected override that = this;
  public _state: NgxSmzUiConfig = {
    debugMode: false,
    legacyMode: false,
    rbkUtils: {
      debugMode: false,
      applicationName: 'application',
      useTitleService: true,
      uiDefinitions: {
        isEnabled: true,
        url: '/api/ui-definitions',
        httpBehavior: {
          authentication: false,
          compression: true,
          errorHandlingType: 'dialog',
          loadingBehavior: 'global',
          needToRefreshToken: false
        }
      },
      uiLocalization: {
        isEnabled: false,
        url: '/api/ui-localization',
        current: null,
        locales: [],
        httpBehavior: {
          authentication: false,
          compression: true,
          errorHandlingType: 'dialog',
          loadingBehavior: 'global',
          needToRefreshToken: false
        },
        allowLocalizationSwitching: false
      },
      diagnostics: {
        url: '/api/diagnostics',
        throttleTime: 5000
      },
      notifications: {
        url: null
      },
      documents: {
        defaultStyles: {
          globals: {
            font: {
              scale: '1rem',
              family: 'Roboto'
            },
          },
          viewer: {
            container: 'bg-ui-document-viewer',
            paper: 'bg-ui-document-paper text-ui-document-paper m-6 shadow-ui-document-paper border border-solid border-ui-document-paper',
          },
          titles: {
            container: 'bg-ui-document-title',
            text: 'text-ui-document-title smz-document-text-2xl font-ui-document-title',
          },
          subTitles: {
            container: 'mt-2',
            text: 'text-ui-document-sub-title smz-document-text-lg font-ui-document-sub-title',
          },
          dividers: {
            container: 'py-1'
          },
          fields: {
            container: 'p-1 px-2 smz-document-border',
            label: 'text-ui-document-field-label smz-document-text-xs my-1',
            text: 'text-ui-document-field-text smz-document-text-base',
          },
          fieldsGroup: {
            container: ''
          },
          images: {
            container: '',
            styles: '',
          },
          tables: {
            container: 'bg-ui-document-table text-ui-document-table smz-document-text-base text-left',
            header: {
              container: '',
              columns: 'p-1 px-2 smz-document-border bg-ui-document-table-header'
            },
            content: 'p-1 px-2 smz-document-border'
          },
          charts: {
            container: ''
          },
          components: {
            container: 'bg-ui-document-component text-ui-document-component'
          },
          contents: {
            container: ''
          }
        }
      },
      authentication: {
        localStoragePrefix: 'ui-demo',
        authenticatedRoot: '/home',
        nonAuthenticatedRoot: '/login',
        returnToAttemptedRoute: false,
        allowSuperuser: false,
        useSingleTenantAplication: false,
        allowTenantSwitching: false,
        keepRouteOnTenantSwitch: false,
        login: {
          route: 'login',
          errorHandlingType: 'toast',
          responsePropertyName: 'accessToken',
          loadingBehavior: 'global',
          superuser: 'superuser',
          applicationTenant: '',
          showTenantSelector: false,
          page: {
            useSmzLoginModule: false,
            customButtons: [],
            state: null,
            overrideState: {}
          }
        },
        refreshToken: {
          errorHandlingType: 'toast',
          responsePropertyName: 'refreshToken',
          loadingBehavior: 'global',
          extraProperties: {}
        },
        accessTokenClaims: [
          { claimName: 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name', propertyName: 'username', type: 'string' },
        ],
        endpointsRoutes: {
          ...DEFAULT_AUTHENTICATION_ENDPOINTS_ROUTES,
        },
      },
      state: {
        database: {
        },
        feature: {
        },
      },
      httpBehaviors: {
        defaultParameters: {
          ignoreErrorHandling: false,
          compression: true,
          authentication: true,
          needToRefreshToken: true,
          loadingBehavior: 'global',
          errorHandlingType: 'dialog',
          localLoadingTag: null,
          restoreStateOnError: true,
          useWindowsAuthentication: false,
          mockedUserId: null
        },
        useCustomErrorMessages: false,
        extractErrorMessageCallback: (error: unknown) => [],
      },
      toastConfig: {
        severity: 'success',
        life: 5000,
        sticky: false,
        closable: true,
        successTitle: 'SUCESSO',
        errorTitle: 'ERRO',
        warningTitle: 'ALERTA',
        infoTitle: 'AVISO',
        debounceDistinctDelay: 200,
        showProgress: true,
        pauseOnHover: true,
        maxVisible: 5,
        groupDuplicates: true,
        lifeBySeverity: { warn: 8000, error: 8000 }
      },
      dialogsConfig: {
        errorDialogTitle: 'ERRO',
        warningDialogTitle: 'ALERTA'
      },
      errorsConfig: {
        page: {
          route: '/error',
          title: 'Erro',
          message: 'Ocorreu um erro com a sua solicitação. Caso persista, entre em contato com seu administrador de sistema.',
          imagePath: 'assets/images/pages/bg-error.jpg',
          buttons: [],
        },
        clearBehaviors: {
          method: 'onError',
          globalStates: true,
          databaseStates: true,
          featuresStates: true,
          localStorage: 'appPrefix',
          navigationHistory: true
        },
        callback: null,
        javascriptErrors: {
          errorHandlingType: 'none',
        }
      },
      authorization: {
        endpointsRoutes: {
          ...DEFAULT_AUTHORIZATION_ENDPOINTS_ROUTES,
        },
        navigationMenu: null,
        allowMultipleRolesPerUser: false,
        profileMenu: [],
        users: {},
        roles: {},
        claims: {},
        tenants: {},
        validationSelectors: {
          hasGroupOfClaimAccess: TenantAuthenticationSelectors.hasGroupOfClaimAccess,
          hasAnyOfClaimAccess: TenantAuthenticationSelectors.hasAnyOfClaimAccess,
          hasClaimAccess: TenantAuthenticationSelectors.hasClaimAccess
        },
      }
    },
    dialogs: {
    },
    tables: {
      export: {
        absoluteApiUrl: '/api/table-exporter/generate-tables',
        requestLimit: 30000000
      }
    },
    layouts: {
      loader: {
        type: SmzLoader.CUBE,
        title: 'Carregando...',
        message: 'Please wait, we\'re preparing your data',
        globalLoaderPendingTimeout: 0
      },
    },
    locale: null
  };

  constructor() {
    super();
    this.setLocale('pt-BR');
  }

  public useLegacy(): SmzUiBuilder {
    this._state.legacyMode = true;
    return this.that;
  }

  public disableDiagnostics(): SmzUiBuilder {
    this._state.rbkUtils.diagnostics.url = null;
    return this.that;
  }

  public setDiagnosticsThrottleTime(throttleTime: number): SmzUiBuilder {

    if (this._state.rbkUtils.diagnostics.url === null) {
      throw new Error('You can\'t call \'setDiagnosticsThrottleTime\' if the Diagnostics is disabled.');
    }

    this._state.rbkUtils.diagnostics.throttleTime = throttleTime;
    return this.that;
  }


  public setJavascriptErrorBehavior(errorHandlingType: 'toast' | 'redirect' | 'none'): SmzUiBuilder {
    this._state.rbkUtils.errorsConfig.javascriptErrors.errorHandlingType = errorHandlingType;
    return this.that;
  }

  public disableUiDefinitions(): SmzUiBuilder {
    this._state.rbkUtils.uiDefinitions.isEnabled = false;
    return this.that;
  }

  /**
   * Padrões globais do `smzTooltip`: variante (`dark`/`light`), seta, `showDelay`, `hideDelay`, janela de aquecimento
   * (`warmupWindow`), evento e posição.
   */
  public setTooltipDefaults(defaults: Partial<SmzTooltipDefaults>): SmzUiBuilder {
    this._state.tooltips = { ...(this._state.tooltips ?? {}), ...defaults };
    return this.that;
  }

  /**
   * Padrões dos toasts (`ToastActions.*`, `ToastService`): `life`, `lifeBySeverity`, `showProgress`, `pauseOnHover`,
   * `maxVisible`, `groupDuplicates`, títulos padrão etc. Mescla com `rbkUtils.toastConfig`.
   */
  public setToastDefaults(defaults: Partial<NgxRbkUtilsConfig['toastConfig']>): SmzUiBuilder {
    this._state.rbkUtils.toastConfig = { ...this._state.rbkUtils.toastConfig, ...defaults };
    return this.that;
  }

  /**
   * Tema do app: o arquivo de tema é o contrato de toda a aparência das libs `@ngx-smz/*`.
   * Aceita o tema pronto (`defineSmzTheme({...})`) ou a definição. É aplicado na inicialização do app.
   *
   * ```ts
   * new SmzUiBuilder().setTheme(appTheme)
   * ```
   */
  public setTheme(theme: SmzTheme | SmzThemeDefinition): SmzUiBuilder {
    this._state.theme = 'overrides' in theme ? theme : defineSmzTheme(theme);
    return this.that;
  }

  /**
   * Turns on the visual theme editor: a panel docked to the app that edits the theme tokens live, keeps the draft in
   * `localStorage` and writes the app theme file. Open it with `Topbar.showThemeEditor` (`@ngx-smz/layout`) or with a
   * `<button smzThemeEditorButton>` in the `headerExtras` template of a legacy layout.
   *
   * Off in production builds by default: pass `{ allowInProduction: true }` to force it on. The editor code is loaded
   * on demand, so an app that never opens it does not download it.
   *
   * ```ts
   * new SmzUiBuilder().setTheme(appTheme).enableThemeEditor({ themeFile: 'src/app/app.theme.ts' })
   * ```
   */
  public enableThemeEditor(options: SmzThemeEditorOptions = {}): SmzUiBuilder {
    this._state.themeEditor = { ...options, enabled: true };
    return this.that;
  }

  /**
   * Lets the end user change part of the appearance of the app: the listed tokens and the settings `'mode'`,
   * `'density'` and `'scale'`. Preferences are kept by user (`localStorage` by default, or the given `store`) and
   * applied when the app starts. Place `<smz-end-user-theme-panel />` where the user reaches it.
   *
   * ```ts
   * new SmzUiBuilder().setTheme(appTheme).enableEndUserTheme({ tokens: ['color.primary.default', 'mode', 'density'], claim: 'CHANGE_APPEARANCE' })
   * ```
   */
  public enableEndUserTheme(options: SmzEndUserThemeOptions): SmzUiBuilder {
    this._state.endUserTheme = { ...options, enabled: true };
    return this.that;
  }

  public setDialogsConfigManually(config: SmzDialogsConfig): SmzUiBuilder {
    this._state.dialogs = mergeClone(defaultDialogsModuleConfig, config);
    return this.that;
  }

  public setRbkUtilsConfigManually(config: Partial<NgxRbkUtilsConfig>): SmzUiBuilder {
    this._state.rbkUtils = mergeClone(this._state.rbkUtils, config) as unknown as NgxRbkUtilsConfig;
    return this.that;
  }

  public layouts(config: SmzLayoutsConfig): SmzUiLayoutsBuilder {
    return new SmzUiLayoutsBuilder(this, config);
  }

  public setApplicationName(name: string): SmzUiBuilder {
    this._state.rbkUtils.applicationName = name;
    return this.that;
  }

  public httpBehaviors(): SmzUiHttpBehaviorsBuilder {
    return new SmzUiHttpBehaviorsBuilder(this);
  }

  public notifications(): SmzUiNotificationsBuilder {
    return new SmzUiNotificationsBuilder(this);
  }

  public localization(): SmzUiLocalizationBuilder {
    return new SmzUiLocalizationBuilder(this);
  }

  public authentication(): SmzUiAuthenticationBuilder {
    return new SmzUiAuthenticationBuilder(this);
  }

  public authorization<TUserDetails>(): SmzUiAuthorizationBuilder<TUserDetails> {
    return new SmzUiAuthorizationBuilder(this, this._state);
  }

  public errorsPage(): SmzUiErrorsPageBuilder {
    return new SmzUiErrorsPageBuilder(this, this._state);
  }

  public tables(): SmzUiTablesBuilder {
    return new SmzUiTablesBuilder(this);
  }

  public states(): SmzUiStatesBuilder {
    return new SmzUiStatesBuilder(this);
  }

  public debugMode(): SmzUiBuilder {
    this._state.debugMode = true;
    return this.that;
  }

  public setLocale(language: 'pt-BR' | 'en-US'): SmzUiBuilder {

    switch (language) {
    case 'pt-BR':
      this._state.locale = {
        code: language,
        authorization: {
          tenant: {
            displayName: 'Domínio'
          }
        },
        translation: {
          accept: 'Sim',
          addRule: 'Adicionar Regra',
          after: 'Depois',
          apply: 'Aplicar',
          before: 'Antes',
          clear: 'Limpar',
          contains: 'Contem',
          dayNames: ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'],
          dayNamesMin: ['D', 'S', 'T', 'Qua', 'Qui', 'Sex', 'Sa'],
          dayNamesShort: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
          endsWith: 'Termina com',
          equals: 'Igual',
          gt: 'Maior que',
          gte: 'Maior que ou igual a',
          is: 'É',
          isNot: 'Não é',
          lt: 'Menor que',
          lte: 'Menor que ou Igual a',
          matchAll: 'Combina com Todos',
          matchAny: 'Combina com qualquer',
          monthNames: ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'],
          monthNamesShort: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
          dateFormat: 'dd/mm/yy',
          firstDayOfWeek: 0,
          notContains: 'Não contém',
          notEquals: 'Diferente',
          reject: 'Não',
          removeRule: 'Remover Regra',
          startsWith: 'Começa com',
          today: 'Hoje',
          weekHeader: 'Sem',
          dateIs: 'Igual a',
          dateAfter: 'Depois de',
          dateBefore: 'Anterior a',
          dateIsNot: 'Diferente de'
        }
      };

      break;

    case 'en-US':

      this._state.locale = {
        code: language,
        authorization: {
          tenant: {
            displayName: 'Tenant'
          }
        },
        translation: {
          startsWith: 'Starts with',
          contains: 'Contains',
          notContains: 'Not contains',
          endsWith: 'Ends with',
          equals: 'Equals',
          notEquals: 'Not equals',
          noFilter: 'No Filter',
          lt: 'Less than',
          lte: 'Less than or equal to',
          gt: 'Greater than',
          gte: 'Greater than or equal to',
          is: 'Is',
          isNot: 'Is not',
          before: 'Before',
          after: 'After',
          dateIs: 'Date is',
          dateIsNot: 'Date is not',
          dateBefore: 'Date is before',
          dateAfter: 'Date is after',
          clear: 'Clear',
          apply: 'Apply',
          matchAll: 'Match All',
          matchAny: 'Match Any',
          addRule: 'Add Rule',
          removeRule: 'Remove Rule',
          accept: 'Yes',
          reject: 'No',
          choose: 'Choose',
          upload: 'Upload',
          cancel: 'Cancel',
          dayNames: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          dayNamesShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
          dayNamesMin: ['Su','Mo','Tu','We','Th','Fr','Sa'],
          monthNames: ['January','February','March','April','May','June','July','August','September','October','November','December'],
          monthNamesShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun','Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
          dateFormat: 'mm/dd/yy',
          firstDayOfWeek: 0,
          today: 'Today',
          weekHeader: 'Wk',
          weak: 'Weak',
          medium: 'Medium',
          strong: 'Strong',
          passwordPrompt: 'Enter a password',
          emptyMessage: 'No results found',
          emptyFilterMessage: 'No results found'
        }
      };

      break;

    default:
      break;
    }

    return this;
  }

  public build(): NgxSmzUiConfig {
    smzSetTooltipDefaults(this._state.tooltips);
    smzSetComponentDefaults(this._state.theme?.defaults);

    const toastConfig = this._state.rbkUtils.toastConfig;
    smzSetToastDefaults({
      showProgress: toastConfig?.showProgress,
      pauseOnHover: toastConfig?.pauseOnHover,
      maxVisible: toastConfig?.maxVisible,
      groupDuplicates: toastConfig?.groupDuplicates,
    });

    if (this._state.debugMode) {
      console.log(this._state);
    }

    if (this._state.legacyMode) {

      this._state.rbkUtils.authentication.login.page.useSmzLoginModule = false;
      this._state.rbkUtils.authentication.login.showTenantSelector = false;
      this._state.rbkUtils.authentication.allowSuperuser = false;
      this._state.rbkUtils.authentication.allowTenantSwitching = false;
      this._state.rbkUtils.authentication.useSingleTenantAplication = true;

      if (this._state.debugMode) {
        console.log('LEGACY MODE ENABLED.');
        console.log('authentication.login.page.useSmzLoginModule: ', this._state.rbkUtils.authentication.login.page.useSmzLoginModule);
        console.log('authentication.login.showTenantSelector: ', this._state.rbkUtils.authentication.login.showTenantSelector);
        console.log('authentication.allowSuperuser: ', this._state.rbkUtils.authentication.allowSuperuser);
        console.log('authentication.allowTenantSwitching: ', this._state.rbkUtils.authentication.allowTenantSwitching);
        console.log('authentication.useSingleTenantAplication: ', this._state.rbkUtils.authentication.useSingleTenantAplication);
      }
    }

    return this._state;
  }
}

const defaultDialogsModuleConfig: SmzDialogsConfig = {
  dialogs: {
    behaviors: {
      showCancelButton: true,
      showConfirmButton: true,
      showCloseButton: true,
      showOkButton: false,
      useAdvancedResponse: false,
      closeOnEscape: false,
      confirmOnEnter: false,
      showHeader: true,
      showFooter: true,
      dismissableMask: false,
      // defaultWidth: '50%',
      contentPadding: '1.5em',
      baseZIndex: 0,
      includeComponentResponses: true,
    },
    builtInButtons: {
      confirmName: 'CONFIRM',
      // confirmClass: 'smz-button-success',
      confirmDependsOnValidation: true,
      cancelName: 'CANCEL',
      cancelClass: 'p-button-outlined',
      okName: 'OK',
      okDependsOnValidation: false,
      saveName: 'SALVAR',
      saveDependsOnValidation: true
    },
    featureTemplate: {
      extraSmall: { row: 12 }
    },
    dialogTemplate: {
      extraSmall: { row: 12 },
      large: { row: 6 },
    }
  },
  forms: defaultFormsModuleConfig,
  charts: {
    emptyMessage: 'Sem dados para exibir'
  }
};