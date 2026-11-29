import { SmzDensity, SmzThemeMode } from '../catalog/token.models';
import { SmzComponentsTheme, SmzPrimitiveTheme, SmzSemanticTheme } from '../generated/theme-types';

/**
 * Valores de uma camada, com sobrescritas opcionais por modo (`light`, `dark`). O que fica fora deles vale nos dois.
 * Na mesma definição, o valor de um modo vence o da raiz naquele modo, qualquer que seja a ordem das chaves; com
 * `extends`, o que o filho define (na raiz ou em um modo) sobrescreve o pai nos modos em que vale.
 */
export type SmzThemeLayer<T> = T & { light?: T; dark?: T };

/** Props padrão por componente, por exemplo `{ dialog: { closeButtonVariant: 'outlined' } }`. */
export type SmzComponentDefaults = Record<string, Record<string, unknown>>;

export interface SmzThemeBase {
  /**
   * Tamanho de fonte da raiz do app, em px (padrão 16). Os tokens do kit são desenhados em `rem` para raiz de 16px;
   * um app com outra raiz declara o valor aqui e o motor converte os tokens, em vez de o app recalcular cada um.
   */
  rootFontSize?: number;
  /** Fator de escala aplicado às dimensões (1 = sem escala). */
  scale?: number;
}

/** O arquivo de tema de um app: o contrato de aparência das bibliotecas `@ngx-smz/*`. */
export interface SmzThemeDefinition {
  name?: string;
  /** Tema de que este parte. Sem `extends`, parte do preset padrão. */
  extends?: SmzTheme;
  /** Paletas e escalas brutas. */
  primitive?: SmzPrimitiveTheme;
  /** Papéis: superfícies, texto, bordas, primária e severidades, controles, raios, sombras. */
  semantic?: SmzThemeLayer<SmzSemanticTheme>;
  /** Partes e estados de cada componente. */
  components?: SmzThemeLayer<SmzComponentsTheme>;
  base?: SmzThemeBase;
  density?: SmzDensity;
  defaults?: SmzComponentDefaults;
}

/** Valor bruto (com referências `{…}`) que um tema define para um token, por modo. */
export type SmzTokenOverride = Partial<Record<SmzThemeMode, string>>;

/** Tema validado e achatado, pronto para gerar CSS. Criado por `defineSmzTheme`. */
export interface SmzTheme {
  readonly name: string;
  /** Sobrescritas em relação ao catálogo, por caminho de token, já somadas às do tema estendido. */
  readonly overrides: Readonly<Record<string, SmzTokenOverride>>;
  readonly base: Readonly<Required<SmzThemeBase>>;
  readonly density: SmzDensity;
  readonly defaults: Readonly<SmzComponentDefaults>;
}

export const SMZ_THEME_MODES: SmzThemeMode[] = ['light', 'dark'];
