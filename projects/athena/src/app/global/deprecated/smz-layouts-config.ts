import { SmzLayoutsConfig, SmzContentTheme, SmzLoader, MenuType, SidebarState, AthenaLayout } from '@ngx-smz/core';

declare const require;

export const smzAthenaConfig: AthenaLayout = {
  menu: MenuType.HORIZONTAL,
  sidebarState: SidebarState.INACTIVE,
  mobileSidebarState: SidebarState.INACTIVE,
  sidebarWidth: '16rem',
  sidebarSlimWidth: '6rem',
};

export const smzLayoutsConfig: SmzLayoutsConfig = {
  debugMode: false,
  appLogo: {
    horizontal: {
      dark: 'assets/layout/app/horizontal-dark.svg',
      light: 'assets/layout/app/horizontal-dark.svg'
    },
    vertical: {
      dark: 'assets/layout/app/vertical-dark.svg',
      light: 'assets/layout/app/vertical-light.svg'
    },
    typo: {
      dark: 'assets/layout/app/typo-dark.svg',
      light: 'assets/layout/app/typo-light.svg'
    },
    icon: {
      dark: 'assets/layout/app/icon-dark.svg',
      light: 'assets/layout/app/icon-light.svg'
    },
  },
  appName: 'Athena',
  usernameProperty: 'username',
  profileMessage: 'Olá, ',
  footer: {
    leftSideText: `(v11111) Tecgraf PUC-Rio | Petrobras`,
    rightSideImages: ['assets/layout/company/TecgrafAzulHorizontal.svg', 'assets/layout/company/Principal_h_cor_RGB-no-margin.svg'],
    rightSideText: '',
    showAppName: true,
    showLogo: true,
  },
  toast: {
    position: 'bottom-right'
  },
  themes: {
    content: SmzContentTheme.CUSTOM_LIGHT, // #970C10
  },
  loader: {
    type: SmzLoader.CUBE,
    title: 'Carregando...',
    message: 'Aguarde por favor',
  },
  pages: {
    notFoundTitle: 'Página não encontrada',
    notFoundMessage: 'A rota solicitada não existe ou não se encontra disponível no momento.',
    notFoundImagePath: 'assets/images/pages/bg-404.jpg',
  },
  assistance: {
    isEnabled: false,
    sidebarData: {
      position: 'right'
    },
    buttonPosition: 'right-bottom'
  },
  dialogs: {
    closeAllAfterNavigate: true,
  },
  applicationActions: {
    registerLogs: true,
  },
  monitoreMouseEvents: true
};
