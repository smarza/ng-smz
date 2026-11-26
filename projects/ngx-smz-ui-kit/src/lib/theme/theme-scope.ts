import { OverlayRef } from '@angular/cdk/overlay';

/** Atributo que marca um contêiner com tema próprio (diretiva `[smzTheme]`) e os overlays abertos a partir dele. */
export const SMZ_THEME_SCOPE_ATTRIBUTE = 'data-smz-theme-scope';

/** Atributos de tema que um overlay herda do escopo de onde foi aberto. */
const INHERITED = [SMZ_THEME_SCOPE_ATTRIBUTE, 'data-smz-mode', 'data-smz-density'];

/**
 * Faz o painel de um overlay herdar o tema do escopo de onde ele foi aberto.
 *
 * O contêiner de overlays do CDK é filho do `<body>`, fora do contêiner com `[smzTheme]`, então as variáveis do
 * escopo não chegam ao painel pela árvore. Todo overlay do kit chama esta função logo depois de criado.
 */
export function smzInheritThemeScope(overlayRef: OverlayRef, origin: Element | null | undefined): void {
  const scope = origin?.closest(`[${SMZ_THEME_SCOPE_ATTRIBUTE}]`);
  if (scope == null) return;
  for (const name of INHERITED) {
    const value = scope.getAttribute(name);
    if (value != null) overlayRef.overlayElement.setAttribute(name, value);
  }
}
