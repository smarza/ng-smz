/** Estilos de tamanho que precisam ir para o painel do CDK Overlay (e nao para o frame dentro dele). */
export interface SmzDialogPaneSize {
  width?: string;
  height?: string;
  minWidth?: string;
  maxWidth?: string;
  minHeight?: string;
  maxHeight?: string;
}

const KEYS: Record<string, keyof SmzDialogPaneSize> = {
  width: 'width',
  height: 'height',
  minWidth: 'minWidth',
  'min-width': 'minWidth',
  maxWidth: 'maxWidth',
  'max-width': 'maxWidth',
  minHeight: 'minHeight',
  'min-height': 'minHeight',
  maxHeight: 'maxHeight',
  'max-height': 'maxHeight',
};

/**
 * Separa os estilos de tamanho (`width`, `height`, `min-*`, `max-*`) do resto do `style`.
 *
 * Porcentagens so significam "porcentagem da tela" quando aplicadas ao painel do overlay (cujo pai ocupa a viewport);
 * dentro do frame elas seriam relativas ao painel, que tem largura "shrink-to-fit" (ex.: 60% de 531px).
 * O painel recebe o tamanho; o frame passa a ocupar 100% dele.
 */
export function smzSplitDialogSize(style: Record<string, string | number | null | undefined> | null | undefined, extra?: SmzDialogPaneSize): { pane: SmzDialogPaneSize; rest: Record<string, string | number> } {
  const pane: SmzDialogPaneSize = { ...(extra ?? {}) };
  const rest: Record<string, string | number> = {};
  for (const [key, value] of Object.entries(style ?? {})) {
    if (value === null || value === undefined || value === '') continue;
    const target = KEYS[key];
    if (target) pane[target] = String(value);
    else rest[key] = value;
  }
  for (const key of Object.keys(pane) as Array<keyof SmzDialogPaneSize>) {
    if (!pane[key]) delete pane[key];
  }
  return { pane, rest };
}
