import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';

/** Paleta no formato Tailwind (`500`, `600`...) em hexadecimal. */
export type SmzPalette = Partial<Record<0 | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950, string>>;

const hexToChannels = (hex: string): string => {
  const value = hex.replace('#', '');
  const full = value.length === 3 ? value.split('').map((c) => c + c).join('') : value;
  const n = parseInt(full, 16);
  return `${Math.floor(n / 65536) % 256} ${Math.floor(n / 256) % 256} ${n % 256}`;
};

/**
 * Altera tokens do tema em tempo de execucao (cores sao canais RGB em `--smz-color-*`).
 * O tema base vem do CSS (themes/*.css); este servico apenas sobrescreve variaveis no `<html>`.
 */
@Injectable({ providedIn: 'root' })
export class SmzThemeService {
  private readonly root = inject(DOCUMENT).documentElement;

  /** Sobrescreve cores: `{ primary: '#6366f1' }` -> `--smz-color-primary`. Aceita hexadecimal ou canais ("99 102 241"). */
  public setColors(colors: Record<string, string>): void {
    for (const [name, value] of Object.entries(colors)) {
      this.root.style.setProperty(`--smz-color-${name}`, value.startsWith('#') ? hexToChannels(value) : value);
    }
  }

  /** Define a cor primaria a partir de uma paleta; escolhe os tons por modo claro/escuro. */
  public setPrimaryPalette(palette: SmzPalette, dark: boolean = this.isDark()): void {
    const pick = (light: keyof SmzPalette, night: keyof SmzPalette): string => (dark ? palette[night] : palette[light]) ?? palette[500] ?? '#2563eb';
    this.setColors({
      primary: pick(500, 400),
      'primary-hover': pick(600, 300),
      'primary-active': pick(700, 200),
      focus: pick(500, 400),
      'on-primary': dark ? '#0f172a' : '#ffffff',
    });
  }

  /** Remove todas as sobrescritas feitas por este servico (volta ao tema do CSS). */
  public reset(): void {
    const style = this.root.style;
    for (let i = style.length - 1; i >= 0; i--) {
      const prop = style.item(i);
      if (prop.startsWith('--smz-')) style.removeProperty(prop);
    }
  }

  public isDark(): boolean {
    return this.root.classList.contains('app-dark') || this.root.getAttribute('data-smz-mode') === 'dark';
  }
}
