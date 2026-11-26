import { EnvironmentProviders, InjectionToken, inject, makeEnvironmentProviders, provideAppInitializer } from '@angular/core';
import { SMZ_COMPONENT_DEFAULTS } from './component-defaults';
import { defineSmzTheme } from './engine/define';
import { SmzTheme, SmzThemeDefinition } from './engine/theme.models';
import { SmzThemeService } from './theme.service';

/** Tema do app, como fornecido por `provideSmzTheme`. */
export const SMZ_THEME = new InjectionToken<SmzTheme>('SMZ_THEME');

/**
 * Aplica o arquivo de tema do app na inicialização e disponibiliza as props padrão de componente do tema.
 *
 * ```ts
 * bootstrapApplication(App, { providers: [provideSmzTheme(appTheme)] });
 * ```
 *
 * O CSS do tema entra em runtime, depois do primeiro paint. Para evitar a troca visível em apps com tema muito
 * diferente do padrão, gere o CSS em build (`smz-theme build`) e inclua-o nos estilos do app.
 */
export function provideSmzTheme(theme: SmzTheme | SmzThemeDefinition): EnvironmentProviders {
  const resolved = 'overrides' in theme ? theme : defineSmzTheme(theme);

  return makeEnvironmentProviders([
    { provide: SMZ_THEME, useValue: resolved },
    { provide: SMZ_COMPONENT_DEFAULTS, useValue: resolved.defaults },
    provideAppInitializer(() => inject(SmzThemeService).setTheme(resolved)),
  ]);
}
