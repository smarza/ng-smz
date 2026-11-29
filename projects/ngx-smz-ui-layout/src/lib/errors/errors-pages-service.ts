import { Injectable, signal } from '@angular/core';

export interface ErrorPageButton {
  label: string;
  url: string;
  command: () => void;
  severity?: 'success' | 'info' | 'warn' | 'danger' | 'help' | 'primary' | 'secondary' | 'contrast';
}

export interface ErrorPagesConfig {
  notfound?: {
    code: number;
    title: string;
    message: string;
    backgroundPath: string;
    links: {
      icon: string;
      title: string;
      description: string;
      url: string;
    }[];
    buttons: ErrorPageButton[];
  };
  access?: {
    icon: string;
    title: string;
    message: string;
    imagePath: string;
    backgroundPath: string;
    buttons: ErrorPageButton[];
  };
  error?: {
    icon: string;
    title: string;
    message: string;
    imagePath: string;
    backgroundPath: string;
    buttons: ErrorPageButton[];
  };
}

@Injectable({ providedIn: 'root' })
export class ErrorPagesConfigService {
  // Criando um signal com a configuração padrão inicial
  public readonly config = signal<ErrorPagesConfig>({
    notfound: {
      code: 404,
      title: 'Página não encontrada',
      message: 'A página que você está procurando não foi encontrada.',
      backgroundPath: 'assets/images/pages/bg-404.jpg',
      links: [],
      buttons: [
        {
          label: 'Voltar para a home',
          url: '/',
          command: (): void => { },
          severity: 'warn'
        }
      ]
    },
    access: {
      icon: 'fa-solid fa-fw fa-lock',
      title: 'Acesso restrito',
      message: 'Acesso restrito',
      imagePath: 'assets/images/asset-access.svg',
      backgroundPath: 'assets/images/pages/bg-access.jpg',
      buttons: [
        {
          label: 'Voltar para a home',
          url: '/',
          command: (): void => { },
          severity: 'warn'
        }
      ]
    },
    error: {
      icon: 'fa-solid fa-fw fa-circle-exclamation',
      title: 'Ocorreu um erro',
      message: 'Ocorreu um erro ao carregar a página.',
      imagePath: 'assets/images/asset-error.svg',
      backgroundPath: 'assets/images/pages/bg-error.jpg',
      buttons: [
        {
          label: 'Voltar para a home',
          url: '/',
          command: (): void => { },
          severity: 'danger'
        },
      ]
    }
  });

  // Método para atualizar dinamicamente a configuração de forma merge
  public updateConfig(newConfig: Partial<ErrorPagesConfig>): void {
    this.config.update((currentConfig) => ({
      ...currentConfig,
      ...newConfig,
      // Faz merge interno para cada seção, preservando os valores não alterados
      notfound: { ...currentConfig.notfound, ...newConfig.notfound },
      access: { ...currentConfig.access, ...newConfig.access },
      error: { ...currentConfig.error, ...newConfig.error }
    }));
  }
}
