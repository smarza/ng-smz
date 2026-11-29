import { isDevMode } from '@angular/core';

/** O aviso sai uma vez por execução, não a cada criação do componente. */
let warned = false;

/** Texto do aviso de depreciação do `<app-configurator>`. */
export function smzConfiguratorDeprecationMessage(): string {
  return (
    '[ngx-smz] O <app-configurator> (e o <app-floating-configurator>) está depreciado: é um atalho de cor primária, ' +
    'superfície e modo de menu. Use o editor de tema do @ngx-smz/core: SmzUiBuilder.enableThemeEditor() e a opção ' +
    '`showThemeEditor` da topbar. Para o usuário final, SmzUiBuilder.enableEndUserTheme() com <smz-end-user-theme-panel />.'
  );
}

/**
 * Avisa no console, só em modo de desenvolvimento e uma vez, que o configurador do layout está depreciado.
 * Em produção não faz nada.
 */
export function warnSmzConfiguratorDeprecated(): void {
  if (!isDevMode() || warned) return;
  warned = true;
  // eslint-disable-next-line no-console
  console.warn(smzConfiguratorDeprecationMessage());
}
