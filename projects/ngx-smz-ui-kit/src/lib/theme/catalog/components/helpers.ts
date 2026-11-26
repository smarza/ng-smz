import { SmzTokenDefinition, token } from '../token.models';

/**
 * Atalhos para declarar tokens de componente. O padrão de um token de componente é sempre uma referência a um
 * semântico (`'{color.primary.default}'`) ou um literal sem variação por modo (`'0.5rem'`, `'500'`).
 * A propriedade CSS e o utilitário Tailwind saem do último segmento do caminho (`SMZ_COMPONENT_PROPERTIES`).
 */
export const color = (value: string, description: string): SmzTokenDefinition => token('color', value, description);
export const dimension = (value: string, description: string): SmzTokenDefinition => token('dimension', value, description);
export const fontWeight = (value: string, description: string): SmzTokenDefinition => token('fontWeight', value, description);
export const shadow = (value: string, description: string): SmzTokenDefinition => token('shadow', value, description);
export const duration = (value: string, description: string): SmzTokenDefinition => token('duration', value, description);
export const number = (value: string, description: string): SmzTokenDefinition => token('number', value, description);

/** Cor com transparência: `alpha('{color.primary.default}', 10)` reproduz o utilitário `bg-ui-primary/10`. */
export const alpha = (reference: string, percent: number): string => `color-mix(in srgb, ${reference} ${percent}%, transparent)`;

/** Severidades que os componentes do kit aceitam, com o rótulo usado nas descrições. */
export const SEVERITY_LABELS = {
  primary: 'primário',
  secondary: 'secundário',
  danger: 'de perigo',
  success: 'de sucesso',
  warning: 'de alerta',
} as const;

export type SeverityName = keyof typeof SEVERITY_LABELS;

export const SEVERITY_NAMES = Object.keys(SEVERITY_LABELS) as SeverityName[];

/** Monta um grupo com uma entrada por severidade. */
export function bySeverity<T>(build: (name: SeverityName, label: string) => T): Record<SeverityName, T> {
  return Object.fromEntries(SEVERITY_NAMES.map((name) => [name, build(name, SEVERITY_LABELS[name])])) as Record<SeverityName, T>;
}
