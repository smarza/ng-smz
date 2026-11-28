import { DOCUMENT } from '@angular/common';
import { Injectable, Signal, inject, isDevMode, signal } from '@angular/core';
import { SmzDensity, SmzThemeMode } from './catalog/token.models';
import { smzReportThemeContrast } from './dev-report/contrast';
import { smzScheduleLegacyUsageReport } from './dev-report/legacy-usage';
import { smzParseColor, smzToChannels } from './engine/color';
import { SMZ_DEFAULT_THEME, defineSmzTheme } from './engine/define';
import { SmzTheme, SmzThemeDefinition } from './engine/theme.models';
import { smzLiteralTokenValue, smzThemeCssBlocks, smzThemeToCss } from './engine/to-css';

/** Paleta no formato Tailwind (`500`, `600`...) em hexadecimal. */
export type SmzPalette = Partial<Record<0 | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950, string>>;

/** Id da folha de estilo que o serviço mantém no `<head>` com as variáveis do tema do app. */
export const SMZ_THEME_STYLE_ID = 'smz-theme';

const MODE_ATTRIBUTE = 'data-smz-mode';
const DENSITY_ATTRIBUTE = 'data-smz-density';
/** Classe que as folhas de estilo anteriores ao contrato usam para o modo escuro. */
const LEGACY_DARK_CLASS = 'app-dark';

/**
 * Tema em runtime: aplica o arquivo de tema (`setTheme`), troca modo, densidade e escala, e mantém os atalhos
 * anteriores ao contrato (`setColors`, `setPrimaryPalette`).
 *
 * O tema do app vira uma folha de estilo no `<head>` (só as variáveis que diferem do preset padrão). Os atalhos
 * escrevem variáveis no `style` do `<html>`, que têm precedência sobre a folha.
 */
@Injectable({ providedIn: 'root' })
export class SmzThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly root = this.document.documentElement;
  private readonly current = signal<SmzTheme>(SMZ_DEFAULT_THEME);
  private readonly currentMode = signal<SmzThemeMode>(this.isDark() ? 'dark' : 'light');
  /** Variáveis que este serviço escreveu no `<html>`; `reset()` remove só estas. */
  private readonly inline = new Set<string>();

  /** Tema aplicado. */
  public readonly theme: Signal<SmzTheme> = this.current.asReadonly();
  /** Modo aplicado por `setMode` (ou o encontrado no `<html>` ao iniciar). */
  public readonly mode: Signal<SmzThemeMode> = this.currentMode.asReadonly();

  /** Aplica um tema: substitui a folha de estilo do tema e a densidade. Aceita o tema pronto ou a definição. */
  public setTheme(theme: SmzTheme | SmzThemeDefinition): void {
    const resolved = 'overrides' in theme ? theme : defineSmzTheme(theme);
    this.current.set(resolved);
    this.styleElement().textContent = smzThemeToCss(resolved);
    this.applyDensity(resolved.density);
    if (isDevMode()) {
      // eslint-disable-next-line no-console
      for (const warning of smzThemeCssBlocks(resolved).warnings) console.warn(`[smz-theme] ${warning}`);
      // Uma vez por página, depois da primeira renderização: variáveis legadas e seletores internos que o CSS do app ainda usa.
      // O teste de `ngDevMode` deixa o build de produção descartar o relatório e as listas dele.
      if (typeof ngDevMode === 'undefined' || ngDevMode) {
        smzScheduleLegacyUsageReport(this.document, () => this.current(), SMZ_THEME_STYLE_ID);
        // Pares de texto e fundo que o tema do app deixou abaixo de WCAG AA.
        smzReportThemeContrast(resolved);
      }
    }
  }

  /** Aplica uma alteração sobre o tema atual (o que o editor de tema faz a cada mudança). */
  public patch(definition: Omit<SmzThemeDefinition, 'extends'>): void {
    this.setTheme(defineSmzTheme({ ...definition, extends: this.current() }));
  }

  /** Modo claro ou escuro. Marca `data-smz-mode` e, por compatibilidade, a classe `app-dark` no `<html>`. */
  public setMode(mode: SmzThemeMode): void {
    this.root.setAttribute(MODE_ATTRIBUTE, mode);
    this.root.classList.toggle(LEGACY_DARK_CLASS, mode === 'dark');
    this.currentMode.set(mode);
  }

  public setDensity(density: SmzDensity): void {
    this.patch({ density });
  }

  /** Fator de escala das dimensões do tema (1 = sem escala). */
  public setScale(scale: number): void {
    this.patch({ base: { scale } });
  }

  /** Sobrescreve cores: `{ primary: '#6366f1' }` -> `--smz-color-primary`. Aceita hexadecimal ou canais ("99 102 241"). */
  public setColors(colors: Record<string, string>): void {
    for (const [name, value] of Object.entries(colors)) {
      const parsed = smzParseColor(value);
      this.setInline(`--smz-color-${name}`, parsed != null ? smzToChannels(parsed) : value);
    }
  }

  /** Define a cor primaria a partir de uma paleta; escolhe os tons por modo claro/escuro. */
  public setPrimaryPalette(palette: SmzPalette, dark: boolean = this.isDark()): void {
    // O que a paleta não traz vem do catálogo: a cor primária padrão (modo claro) e o texto sobre ela no modo pedido.
    const fallback = smzLiteralTokenValue(SMZ_DEFAULT_THEME, 'color.primary.default', 'light');
    const pick = (light: keyof SmzPalette, night: keyof SmzPalette): string => (dark ? palette[night] : palette[light]) ?? palette[500] ?? fallback;
    this.setColors({
      primary: pick(500, 400),
      'primary-hover': pick(600, 300),
      'primary-active': pick(700, 200),
      focus: pick(500, 400),
      'on-primary': smzLiteralTokenValue(SMZ_DEFAULT_THEME, 'color.primary.contrast', dark ? 'dark' : 'light'),
    });
  }

  /** Escreve uma variável CSS do tema direto no `<html>` (tem precedência sobre o tema aplicado). */
  public setVariable(name: string, value: string): void {
    this.setInline(name, value);
  }

  /** Remove as sobrescritas feitas por `setColors`, `setPrimaryPalette` e `setVariable`. O tema aplicado por `setTheme` fica. */
  public reset(): void {
    for (const name of this.inline) this.root.style.removeProperty(name);
    this.inline.clear();
  }

  /**
   * Valor literal de um token no tema aplicado, com as referências resolvidas: `resolve('chart.vivid1.1')`.
   * Serve para o que desenha fora do CSS (canvas) e para os primitivos, que não viram variável CSS.
   * Lê os sinais do tema e do modo: dentro de um `effect` ou `computed`, refaz a leitura quando eles mudam.
   */
  public resolve(path: string, mode: SmzThemeMode = this.currentMode()): string {
    return smzLiteralTokenValue(this.current(), path, mode);
  }

  public isDark(): boolean {
    return this.root.classList.contains(LEGACY_DARK_CLASS) || this.root.classList.contains('dark') || this.root.getAttribute(MODE_ATTRIBUTE) === 'dark';
  }

  private setInline(name: string, value: string): void {
    this.root.style.setProperty(name, value);
    this.inline.add(name);
  }

  private applyDensity(density: SmzDensity): void {
    if (density === 'normal') this.root.removeAttribute(DENSITY_ATTRIBUTE);
    else this.root.setAttribute(DENSITY_ATTRIBUTE, density);
  }

  private styleElement(): HTMLStyleElement {
    const existing = this.document.getElementById(SMZ_THEME_STYLE_ID);
    if (existing instanceof HTMLStyleElement) return existing;
    const created = this.document.createElement('style');
    created.id = SMZ_THEME_STYLE_ID;
    this.document.head.appendChild(created);

    return created;
  }
}
