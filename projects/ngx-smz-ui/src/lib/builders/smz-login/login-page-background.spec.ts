import '@angular/compiler';
import { afterEach, describe, expect, it } from 'vitest';
import { SMZ_DEFAULT_THEME, defineSmzTheme } from '@ngx-smz/ui-kit';

import { SMZ_LOGIN_PAGE_BACKGROUND_VAR, smzLoginPageBackground, smzLoginPageBackgroundConfigured } from './login-page-background';
import { SMZ_LOGIN_DEFAULT_STYLE_CLASS } from './state-builder';

// Fundo histórico da página `pages/login` (o de `pages/superuser-login` é `bg-black`).
const LEGADO = 'bg-[#1e293b]';

describe('fundo das páginas de login prontas (login.page.background)', () => {
  afterEach(() => document.documentElement.style.removeProperty(SMZ_LOGIN_PAGE_BACKGROUND_VAR));

  it('sem configuração do app mantém o fundo histórico da página', () => {
    expect(smzLoginPageBackgroundConfigured(SMZ_DEFAULT_THEME, document)).toBe(false);
    expect(smzLoginPageBackground(LEGADO, SMZ_DEFAULT_THEME, document)).toBe(LEGADO);
  });

  it('um tema que só troca a cor primária não muda o fundo da página', () => {
    const tema = defineSmzTheme({ semantic: { color: { primary: { default: '#7c3aed' } } } } as never);

    expect(smzLoginPageBackground(LEGADO, tema, document)).toBe(LEGADO);
  });

  it('com components.login.page.background no tema, a página segue o token', () => {
    const tema = defineSmzTheme({ components: { login: { page: { background: '#0f766e' } } } });

    expect(smzLoginPageBackgroundConfigured(tema, document)).toBe(true);
    expect(smzLoginPageBackground(LEGADO, tema, document)).toBe(SMZ_LOGIN_DEFAULT_STYLE_CLASS.background);
    expect(smzLoginPageBackground('bg-black', tema, document)).toBe('bg-ui-login-page');
  });

  it('com a variável CSS do token já no <html> (folha do CLI ou setVariable), a página segue o token', () => {
    document.documentElement.style.setProperty(SMZ_LOGIN_PAGE_BACKGROUND_VAR, '#0f766e');

    expect(smzLoginPageBackground(LEGADO, SMZ_DEFAULT_THEME, document)).toBe('bg-ui-login-page');
  });

  it('sem documento nem tema (SSR, testes) mantém o fundo histórico', () => {
    expect(smzLoginPageBackground(LEGADO, null, null)).toBe(LEGADO);
  });
});
