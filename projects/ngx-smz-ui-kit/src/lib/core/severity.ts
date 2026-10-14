export type SmzSeverity = 'primary' | 'secondary' | 'success' | 'warning' | 'danger';

/** Fundo solido por severidade (badge, tag). Strings literais para o Tailwind encontrar no scan. */
export const SMZ_SOLID_TONE: Record<SmzSeverity, string> = {
  primary: 'bg-ui-primary text-ui-on-primary',
  secondary: 'bg-ui-surface-3 text-ui-fg',
  success: 'bg-ui-success text-ui-on-success',
  warning: 'bg-ui-warning text-ui-on-warning',
  danger: 'bg-ui-danger text-ui-on-danger',
};

/** Fundo suave com borda por severidade (message). */
export const SMZ_SOFT_TONE: Record<SmzSeverity, string> = {
  primary: 'border-ui-primary/30 bg-ui-primary/10 text-ui-primary',
  secondary: 'border-ui-line bg-ui-surface-3 text-ui-fg',
  success: 'border-ui-success/30 bg-ui-success/10 text-ui-success',
  warning: 'border-ui-warning/40 bg-ui-warning/10 text-ui-warning',
  danger: 'border-ui-danger/30 bg-ui-danger/10 text-ui-danger',
};
