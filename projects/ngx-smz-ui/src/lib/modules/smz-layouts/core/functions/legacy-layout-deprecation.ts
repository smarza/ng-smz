import { isDevMode } from '@angular/core';

/** Layouts legados do core, fora do contrato de tema do Design System. Saem na 22.0. */
export type SmzLegacyLayoutName = 'athena' | 'new-athena' | 'hephaestus';

/** Layouts que já avisaram nesta execução: o aviso sai uma vez por layout, não a cada criação do componente. */
const WARNED = new Set<SmzLegacyLayoutName>();

/** Texto do aviso de depreciação de um layout legado. */
export function smzLegacyLayoutDeprecationMessage(layout: SmzLegacyLayoutName): string {
  return (
    `[ngx-smz] O layout "${layout}" (<smz-ui-${layout}-layout>) está depreciado e será removido na versão 22.0. ` +
    'Use a casca do @ngx-smz/layout (<app-layout>). Guia de migração: docs/design-system/migracao-layout.md'
  );
}

/**
 * Avisa no console, só em modo de desenvolvimento e uma vez por layout, que o layout legado está depreciado.
 * Em produção não faz nada.
 */
export function warnSmzLegacyLayoutDeprecated(layout: SmzLegacyLayoutName): void {
  if (!isDevMode() || WARNED.has(layout)) return;
  WARNED.add(layout);
  // eslint-disable-next-line no-console
  console.warn(smzLegacyLayoutDeprecationMessage(layout));
}
