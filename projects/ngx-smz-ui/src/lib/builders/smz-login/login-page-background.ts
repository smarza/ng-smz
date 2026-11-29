import { SmzTheme } from '@ngx-smz/ui-kit';
import { SMZ_LOGIN_DEFAULT_STYLE_CLASS } from './state-builder';

/** Caminho do token de fundo da tela de login no catálogo e a variável CSS que ele gera. */
export const SMZ_LOGIN_PAGE_BACKGROUND_TOKEN = 'login.page.background';
export const SMZ_LOGIN_PAGE_BACKGROUND_VAR = '--smz-login-page-background';

/**
 * Classe de fundo das páginas de login prontas do core (`pages/login` e `pages/superuser-login`).
 *
 * Quando o app configura `components.login.page.background` (no tema aplicado pelo `SmzThemeService`, numa folha
 * gerada pelo CLI ou com `setVariable`), a página usa a classe padrão do builder (`bg-ui-login-page`) e segue o
 * token. Sem essa configuração, a página mantém o fundo que já tinha (`legacy`): o padrão do token é a cor primária,
 * que é o fundo da galeria e das telas montadas pelo app, e trocar o padrão mudaria todas elas.
 */
export function smzLoginPageBackground(legacy: string, theme: SmzTheme | null, document: Document | null): string {
  return smzLoginPageBackgroundConfigured(theme, document) ? SMZ_LOGIN_DEFAULT_STYLE_CLASS.background : legacy;
}

/** O app declarou o token de fundo da tela de login (tema em runtime ou variável CSS já presente no `<html>`). */
export function smzLoginPageBackgroundConfigured(theme: SmzTheme | null, document: Document | null): boolean {
  if (theme?.overrides?.[SMZ_LOGIN_PAGE_BACKGROUND_TOKEN] != null) return true;

  const root = document?.documentElement;
  const view = document?.defaultView;
  if (root == null || view == null || typeof view.getComputedStyle !== 'function') return false;

  return view.getComputedStyle(root).getPropertyValue(SMZ_LOGIN_PAGE_BACKGROUND_VAR).trim() !== '';
}
