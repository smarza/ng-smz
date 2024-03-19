import { CustomError } from '../error-handler/custom-error';

export class ErrorsConfig {

  public page!: {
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
}
  public clearBehaviors!: {
    method: 'onError' | 'onRedirect' | 'none';
    globalStates: boolean;
    databaseStates: boolean;
    featuresStates: boolean;
    localStorage: 'appPrefix' | 'none';
    navigationHistory: boolean;
};
  public javascriptErrors?: { errorHandlingType: 'toast' | 'redirect' | 'none' };
  public callback?: (error: CustomError) => void
  constructor() {

    this.page = {
      route: '/error',
      title: 'Erro',
      message: 'Ocorreu um erro com a sua solicitação. Caso persista, entre em contato com seu administrador de sistema.',
      imagePath: 'assets/images/pages/bg-error.jpg',
      buttons: [],
    };

    this.clearBehaviors = {
      method: 'onError',
      globalStates: true,
      databaseStates: true,
      featuresStates: true,
      localStorage: 'appPrefix',
      navigationHistory: true
    };

    this.javascriptErrors = {
      errorHandlingType: 'none',
    };

  }
}