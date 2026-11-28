import { EnvironmentProviders, inject, makeEnvironmentProviders, provideEnvironmentInitializer } from '@angular/core';
import { PrimeConfigService } from './prime-config.service';

/**
 * Textos do kit (`SmzLocaleService`: tradução de `SmzUiBuilder` e modos de filtro) e filtros próprios do core
 * (`SmzFilterService`), aplicados na inicialização do app por `NgxSmzUiModule.forRoot`.
 *
 * Antes, quem chamava `PrimeConfigService.init()` era o `smz-ui-outlet` dos layouts do core; com a casca de
 * `@ngx-smz/layout` ninguém chamava e os textos do kit voltavam ao inglês. `init()` só regrava os mesmos valores:
 * um app ou layout antigo que ainda o chama não vê diferença.
 */
export function provideSmzLocaleStartup(): EnvironmentProviders {
  return makeEnvironmentProviders([provideEnvironmentInitializer(() => inject(PrimeConfigService).init())]);
}
