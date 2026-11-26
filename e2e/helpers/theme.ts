import { Page } from '@playwright/test';

export type ThemeMode = 'light' | 'dark';

/** Chave em que o seletor de tema do demos guarda o estado (`theme-switcher.component.ts`). */
const DEMOS_THEME_STORAGE_KEY = 'demos-theme';

/**
 * Define o modo claro/escuro do demos antes do carregamento da página, pelo mesmo estado que o seletor de tema
 * persiste. Chamar antes de `page.goto`.
 */
export async function seedThemeMode(page: Page, mode: ThemeMode): Promise<void> {
  await page.addInitScript(
    ([key, dark]) => {
      window.localStorage.setItem(key as string, JSON.stringify({ dark, primary: 'default', radius: 'default', density: 'default' }));
    },
    [DEMOS_THEME_STORAGE_KEY, mode === 'dark'] as const,
  );
}

/** Sobrescreve variáveis CSS do tema no `<html>` (por exemplo `{ '--smz-color-primary': '255 0 0' }`). */
export async function setThemeTokens(page: Page, tokens: Record<string, string>): Promise<void> {
  await page.evaluate((entries) => {
    for (const [name, value] of Object.entries(entries)) document.documentElement.style.setProperty(name, value);
  }, tokens);
}
