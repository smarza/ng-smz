import { SMZ_DEFAULT_THEME, defineSmzTheme } from '../engine/define';
import { SmzTheme } from '../engine/theme.models';

/**
 * Presets do arquivo de tema: pontos de partida prontos. Um app usa um deles direto
 * (`.setTheme(smzAthenaPreset)`) ou parte dele (`defineSmzTheme({ extends: smzAthenaPreset, … })`).
 * Trocar de preset muda todo o visual sem CSS adicional.
 */

/** O visual padrão das bibliotecas `@ngx-smz/*`: azul sobre superfícies cinza-azuladas, claro e escuro. */
export const smzDefaultPreset: SmzTheme = SMZ_DEFAULT_THEME;

/** Superfícies, texto e bordas que os apps de vitrine `athena` e `hephaestus` compartilham no modo claro. */
const SHOWCASE_LIGHT = {
  surface: { 0: '#f1f2f7', 3: '#e2e4ec' },
  fg: { default: '#2a2b30', muted: '#565861', subtle: '#878b97' },
  line: { default: '#e2e4ec', strong: '#cfd2dc' },
};

/** Tema do app de vitrine Athena: primária vinho sobre superfícies cinza-azuladas. */
export const smzAthenaPreset: SmzTheme = defineSmzTheme({
  name: 'athena',
  semantic: {
    light: {
      color: {
        ...SHOWCASE_LIGHT,
        primary: { default: '#970c10', hover: '#860b0f', active: '#6f090c' },
        focus: '#970c10',
      },
    },
    dark: {
      color: {
        primary: { default: '#e56f74', hover: '#f2a8ab', active: '#f9cfd1', contrast: '#2a0304' },
        focus: '#e56f74',
      },
    },
  },
});

/** Tema do app de vitrine Hephaestus: primária âmbar, com texto escuro sobre ela, nas mesmas superfícies do Athena. */
export const smzHephaestusPreset: SmzTheme = defineSmzTheme({
  name: 'hephaestus',
  semantic: {
    light: {
      color: {
        ...SHOWCASE_LIGHT,
        primary: { default: '{amber.400}', hover: '{amber.500}', active: '{amber.600}', contrast: '{gray.800}' },
        focus: '{amber.500}',
      },
    },
    dark: {
      color: {
        primary: { default: '{amber.400}', hover: '{amber.300}', active: '{amber.200}', contrast: '{gray.800}' },
        focus: '{amber.400}',
      },
    },
  },
});

/**
 * Aproxima o tema Lara (azul) do PrimeNG, que os apps usavam com `ngx-smz-ui@17`: azul mais claro na primária,
 * texto cinza, cantos de 6px e fundo de página azulado. É um ponto de partida para quem migra e quer manter a cara
 * antiga; não é uma cópia pixel a pixel do tema do PrimeNG.
 */
export const smzLegacyPrimePreset: SmzTheme = defineSmzTheme({
  name: 'legacyPrime',
  semantic: {
    radius: { control: '6px', card: '6px', overlay: '6px' },
    light: {
      color: {
        primary: { default: '{blue.500}', hover: '{blue.600}', active: '{blue.700}', contrast: '{white}' },
        focus: '{blue.500}',
        surface: { 0: '#eff3f8', 1: '{white}', 2: '{white}', 3: '{gray.100}' },
        fg: { default: '{gray.600}', muted: '{gray.500}', subtle: '{gray.400}' },
        line: { default: '#dfe7ef', strong: '{gray.300}' },
      },
    },
    dark: {
      color: {
        primary: { default: '{blue.400}', hover: '{blue.300}', active: '{blue.200}', contrast: '{gray.950}' },
        focus: '{blue.400}',
        surface: { 0: '{gray.900}', 1: '{gray.800}', 2: '{gray.800}', 3: '{gray.700}' },
        fg: { default: '{gray.100}', muted: '{gray.300}', subtle: '{gray.400}' },
        line: { default: '{gray.700}', strong: '{gray.600}' },
      },
    },
  },
});

/** Presets pelo nome, para um seletor de tema. */
export const SMZ_THEME_PRESETS: Readonly<Record<string, SmzTheme>> = Object.freeze({
  default: smzDefaultPreset,
  legacyPrime: smzLegacyPrimePreset,
  athena: smzAthenaPreset,
  hephaestus: smzHephaestusPreset,
});
