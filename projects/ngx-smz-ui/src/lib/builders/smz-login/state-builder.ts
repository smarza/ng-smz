import { AuthenticationSelectors } from '../../state/global/authentication/authentication.selectors';
import { AuthenticationActions } from '../../state/global/authentication/authentication.actions';
import { SmzControlType } from '../../modules/smz-forms/models/control-types';
import { SmzForm } from '../../modules/smz-forms/models/smz-forms';
import { SmzLoginState } from '../../modules/smz-layouts/features/login/login-state';
import { GlobalInjector } from '../../common/services/global-injector';
import { SmzGenericMenuBuilder } from '../smz-menu/generic-menu-builder';

/** Classes padrão da tela de login: fundo da página e do cartão, lidos dos tokens `login.*` do tema. */
export const SMZ_LOGIN_DEFAULT_STYLE_CLASS: Readonly<{ background: string; card: string }> = { background: 'bg-ui-login-page', card: 'bg-ui-login-card' };

export class SmzLoginBuilder<TResponse, TPayload> {
  public loginState: SmzLoginState<TResponse, TPayload> = {
    isDebug: false,
    message: null,
    loginButtonLabel: 'ENTRAR',
    extraInfo: null,
    logo: {
      type: 'vertical',
      styleClass: '',
      customPath: null
    },
    form: {
      formId: 'smz-ui-login-form',
      behaviors: { flattenResponse: false, submitOnEnter: true },
      groups: [
        {
          name: null,
          showName: true,
          children: [
            {
              propertyName: 'username', type: SmzControlType.TEXT, name: 'Usuário',
              validatorsPreset: { isRequired: true },
              template: { extraSmall: { row: 12 } }
            },
            {
              propertyName: 'password', type: SmzControlType.PASSWORD, name: 'Senha',
              feedback: false,
              toggleMask: false,
              promptLabel: 'Digite a senha',
              weakLabel: 'Fraca',
              mediumLabel: 'Moderada',
              strongLabel: 'Forte',
              mediumRegex: '^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.{8,})',
              strongRegex: '^(((?=.*[a-z])(?=.*[A-Z]))|((?=.*[a-z])(?=.*[0-9]))|((?=.*[A-Z])(?=.*[0-9])))(?=.{6,}).',
              validatorsPreset: { isRequired: true },
              template: { extraSmall: { row: 12 } }
            }
          ],
          template: { extraSmall: { row: 12 } }
        }
      ],
    },
    isFormVisible: true,
    callbacks: {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars -- default no-op signature
      payload: (_response: TResponse) => (null),
      // eslint-disable-next-line @typescript-eslint/no-unused-vars -- default no-op signature
      submit: (_response: TResponse) => { }
    },
    isAuthenticatedSelector: AuthenticationSelectors.isAuthenticated,
    actions: {
      logout: AuthenticationActions.Logout,
      login: AuthenticationActions.RemoteLogin
    },
    styleClass: { ...SMZ_LOGIN_DEFAULT_STYLE_CLASS },
    customButtons: []
  };

  constructor() {
    // Sem setLogoSize(): a largura do logo vem do token login.logo.width (padrão 40%, o antigo tamanho medium).
    this.loginState.logo.styleClass = 'w-ui-login-logo';
  }

  public setMessage(message: string): SmzLoginBuilder<TResponse, TPayload> {
    this.loginState.message = message;
    return this;
  }

  public setLoginButtonLabel(label: string): SmzLoginBuilder<TResponse, TPayload> {
    this.loginState.loginButtonLabel = label;
    return this;
  }

  public setExtraInfo(extraInfo: string): SmzLoginBuilder<TResponse, TPayload> {
    this.loginState.extraInfo = extraInfo;
    return this;
  }

  public setPayloadCallback(callback: (response: TResponse) => TPayload): SmzLoginBuilder<TResponse, TPayload> {
    this.loginState.callbacks.payload = callback;
    return this;
  }

  public setSubmitCallback(callback: (response: TResponse) => void): SmzLoginBuilder<TResponse, TPayload> {
    this.loginState.callbacks.submit = callback;
    return this;
  }

  public setLogoType(type: 'horizontal' | 'vertical' | 'icon' | 'typo'): SmzLoginBuilder<TResponse, TPayload> {
    this.loginState.logo.type = type;
    return this;
  }

  public useCustomLogo(imagePath: string): SmzLoginBuilder<TResponse, TPayload> {
    this.loginState.logo.customPath = imagePath;
    return this;
  }

  public addButtons(): SmzGenericMenuBuilder<SmzLoginBuilder<TResponse, TPayload>> {
    return new SmzGenericMenuBuilder(this, this.loginState.customButtons);
  }

  public setLogoSize(sizes: 'small' | 'medium' | 'large' | 'hero'): SmzLoginBuilder<TResponse, TPayload> {
    switch (sizes) {
    case 'small':
      this.loginState.logo.styleClass = 'w-1/4';
      break;
    case 'medium':
      this.loginState.logo.styleClass = 'w-2/5 ';
      break;
    case 'large':
      this.loginState.logo.styleClass = 'w-3/5 ';
      break;
    case 'hero':
      this.loginState.logo.styleClass = 'w-full';
      break;
    }
    return this;
  }

  public debugMode(): SmzLoginBuilder<TResponse, TPayload> {
    this.loginState.isDebug = true;
    return this;
  }

  public setForm(form: SmzForm<TResponse>): SmzLoginBuilder<TResponse, TPayload> {
    this.loginState.form = form;
    return this;
  }

  public setLogoutAction(action: unknown, redirection: string = GlobalInjector.config.rbkUtils.authentication.login.route): SmzLoginBuilder<TResponse, TPayload> {
    this.loginState.actions.logout = action;
    this.loginState.logoutRedirection = redirection;
    return this;
  }

  public setLoginAction(action: unknown): SmzLoginBuilder<TResponse, TPayload> {
    this.loginState.actions.login = action;
    return this;
  }

  public disableLoginActionCall(): SmzLoginBuilder<TResponse, TPayload> {
    this.loginState.actions.login = null;
    return this;
  }

  public setBackground(styleClass: string): SmzLoginBuilder<TResponse, TPayload> {
    this.loginState.styleClass.background = styleClass;
    return this;
  }

  public setCard(styleClass: string): SmzLoginBuilder<TResponse, TPayload> {
    this.loginState.styleClass.card = styleClass;
    return this;
  }

  public build(): SmzLoginState<TResponse, TPayload> {

    if (this.loginState.isDebug) {
      // eslint-disable-next-line no-console -- debug only
      console.log(this.loginState);
    }

    return this.loginState;
  }
}