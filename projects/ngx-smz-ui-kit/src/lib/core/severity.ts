export type SmzSeverity = 'primary' | 'secondary' | 'success' | 'warning' | 'danger';

/** Severidades do vocabulario antigo (PrimeNG), aceitas por compatibilidade. */
export type SmzLegacySeverity = 'info' | 'warn' | 'error' | 'help' | 'contrast';

const LEGACY: Record<SmzLegacySeverity, SmzSeverity> = {
  info: 'primary',
  warn: 'warning',
  error: 'danger',
  help: 'secondary',
  contrast: 'secondary',
};

export function smzNormalizeSeverity(value: string | null | undefined, fallback: SmzSeverity = 'primary'): SmzSeverity {
  if (!value) return fallback;
  if (value in LEGACY) return LEGACY[value as SmzLegacySeverity];
  return (value in SMZ_SOLID_TONE ? value : fallback) as SmzSeverity;
}

/**
 * Fundo solido por severidade. Strings literais para o Tailwind encontrar no scan.
 *
 * @deprecated Badge e tag usam os tokens de componente proprios (`badge.<severidade>.*`, `tag.<severidade>.*`). Mantido para apps que importam o mapa.
 */
export const SMZ_SOLID_TONE: Record<SmzSeverity, string> = {
  primary: 'bg-ui-primary text-ui-on-primary',
  secondary: 'bg-ui-surface-3 text-ui-fg',
  success: 'bg-ui-success text-ui-on-success',
  warning: 'bg-ui-warning text-ui-on-warning',
  danger: 'bg-ui-danger text-ui-on-danger',
};

/**
 * Fundo suave com borda por severidade.
 *
 * @deprecated A mensagem usa os tokens de componente proprios (`message.<severidade>.*`). Mantido para apps que importam o mapa.
 */
export const SMZ_SOFT_TONE: Record<SmzSeverity, string> = {
  primary: 'border-ui-primary/30 bg-ui-primary/10 text-ui-primary',
  secondary: 'border-ui-line bg-ui-surface-3 text-ui-fg',
  success: 'border-ui-success/30 bg-ui-success/10 text-ui-success',
  warning: 'border-ui-warning/40 bg-ui-warning/10 text-ui-warning',
  danger: 'border-ui-danger/30 bg-ui-danger/10 text-ui-danger',
};
