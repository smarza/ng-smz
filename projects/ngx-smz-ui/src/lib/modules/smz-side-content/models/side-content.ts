/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
export interface SmzSideContent {
  // visible: boolean;
  // position?: 'left' | 'right';
  // overlay?: boolean;
  fullScreen?: boolean;
  styleClass?: string;
  style?: { [klass: string]: any } | null | undefined;
  blockScroll?: boolean;
  dismissible?: boolean;
  modal?: boolean;
  showCloseIcon?: boolean;
  ariaCloseLabel?: string;
  closeOnEscape?: boolean;
}

export const SmzSideContentDefault: SmzSideContent = {
  // visible: false,
  // position: 'right',
  // overlay: false,
  fullScreen: false,
  styleClass: null,
  style: null,
  blockScroll: false,
  dismissible: true,
  modal: true,
  showCloseIcon: true,
  ariaCloseLabel: 'Fechar',
  closeOnEscape: true,
};