/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { SmzForm } from '../../../smz-forms/models/smz-forms';
import { SmzMenuItem } from '../../../smz-menu/models/smz-menu-item';

export interface SmzLoginState<TResponse, TPayload> {
  isDebug: boolean;
  loginButtonLabel: string;
  message: string;
  extraInfo: string;
  form: SmzForm<TResponse>;
  isFormVisible: boolean;
  logoutRedirection?: string;
  logo: {
    type: 'horizontal' | 'vertical' | 'icon' | 'typo';
    customPath?: string;
    styleClass: string;
  }
  callbacks: {
    payload: (response: TResponse) => TPayload;
    submit: (response: TResponse) => void;
  }
  isAuthenticatedSelector: any;
  actions: {
    logout: any;
    login: any;
  }
  styleClass: {
    background: string;
    card: string;
  }
  customButtons: SmzMenuItem[];
}