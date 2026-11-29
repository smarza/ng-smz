import { Injectable, Signal, inject, signal } from '@angular/core';
import { SMZ_THEME_PRESETS, SmzThemeService, defineSmzTheme } from '@ngx-smz/ui-kit';
import { demosTheme, demosThemeComponents } from '../../app.theme';

/** Chave do preset escolhido no demos. Separada da chave do seletor de tema (`demos-theme`). */
export const DEMOS_THEME_PRESET_STORAGE_KEY = 'demos-theme-preset';

/** Preset de partida do demos: o tema de `app.theme.ts`, que estende o preset padrão do kit. */
export const DEMOS_DEFAULT_PRESET = 'default';

const PRESET_NAMES: string[] = Object.keys(SMZ_THEME_PRESETS);

/**
 * Preset de tema do demos: troca o app inteiro entre os presets do kit (`SMZ_THEME_PRESETS`) em runtime.
 *
 * Sem escolha guardada não faz nada: vale o tema que o app aplicou na inicialização (`demosTheme`). Com um preset
 * escolhido, aplica `defineSmzTheme({ extends: <preset>, components: <sobrescritas do demos> })`, para o sino do
 * cabeçalho manter a cor em qualquer preset.
 */
@Injectable({ providedIn: 'root' })
export class DemosThemePresetService {
  private readonly theme = inject(SmzThemeService);
  private readonly current = signal<string>(this.load());

  /** Nomes dos presets, na ordem do kit. */
  public readonly names: string[] = PRESET_NAMES;
  public readonly selected: Signal<string> = this.current.asReadonly();

  constructor() {
    if (this.current() !== DEMOS_DEFAULT_PRESET) this.apply(this.current());
  }

  public select(name: string): void {
    const next = PRESET_NAMES.includes(name) ? name : DEMOS_DEFAULT_PRESET;
    if (next === this.current()) return;
    this.current.set(next);
    this.apply(next);
    try {
      if (next === DEMOS_DEFAULT_PRESET) localStorage.removeItem(DEMOS_THEME_PRESET_STORAGE_KEY);
      else localStorage.setItem(DEMOS_THEME_PRESET_STORAGE_KEY, next);
    }
    catch { /* sem storage */ }
  }

  private apply(name: string): void {
    this.theme.setTheme(
      name === DEMOS_DEFAULT_PRESET
        ? demosTheme
        : defineSmzTheme({ name: `demos-${name}`, extends: SMZ_THEME_PRESETS[name], components: demosThemeComponents }),
    );
  }

  private load(): string {
    try {
      const stored = localStorage.getItem(DEMOS_THEME_PRESET_STORAGE_KEY);

      return stored != null && PRESET_NAMES.includes(stored) ? stored : DEMOS_DEFAULT_PRESET;
    }
    catch {
      return DEMOS_DEFAULT_PRESET;
    }
  }
}
