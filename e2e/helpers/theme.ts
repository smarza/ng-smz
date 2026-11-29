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

/** Presets do kit (`SMZ_THEME_PRESETS` em `projects/ngx-smz-ui-kit/src/lib/theme/presets/index.ts`). `default` é o tema do demos. */
export const THEME_PRESETS = ['default', 'legacyPrime', 'athena', 'hephaestus'] as const;
export type ThemePreset = (typeof THEME_PRESETS)[number];

/** Chave em que o demos guarda o preset escolhido (`theme-preset.service.ts`). */
const DEMOS_THEME_PRESET_STORAGE_KEY = 'demos-theme-preset';

/**
 * Define o preset de tema do demos antes do carregamento da página, pelo mesmo estado que o seletor de preset
 * persiste. `default` deixa o app sem escolha guardada. Chamar antes de `page.goto`.
 */
export async function seedThemePreset(page: Page, name: ThemePreset): Promise<void> {
  await page.addInitScript(
    ([key, preset]) => {
      if (preset === 'default') window.localStorage.removeItem(key);
      else window.localStorage.setItem(key, preset);
    },
    [DEMOS_THEME_PRESET_STORAGE_KEY, name] as const,
  );
}

/** Sobrescreve variáveis CSS do tema no `<html>` (por exemplo `{ '--smz-color-primary': '255 0 0' }`). */
export async function setThemeTokens(page: Page, tokens: Record<string, string>): Promise<void> {
  await page.evaluate((entries) => {
    for (const [name, value] of Object.entries(entries)) document.documentElement.style.setProperty(name, value);
  }, tokens);
}
