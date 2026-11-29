import '@angular/compiler';
import { EnvironmentInjector, createEnvironmentInjector } from '@angular/core';
import { afterEach, describe, expect, it } from 'vitest';
import { SmzFilterService, SmzLocaleService } from '@ngx-smz/ui-kit';
import { NgxSmzUiConfig } from '../../ngx-smz-ui.config';
import { GlobalInjector } from './global-injector';
import { PrimeConfigService } from './prime-config.service';
import { provideSmzLocaleStartup } from './prime-config.providers';

/** Parte da tradução pt-BR do `SmzUiBuilder` que o painel de filtro da tabela mostra (smarza/ng-smz#101). */
const TRANSLATION = { matchAll: 'Combina com Todos', startsWith: 'Começa com', addRule: 'Adicionar Regra', clear: 'Limpar' };

describe('provideSmzLocaleStartup (NgxSmzUiModule.forRoot)', () => {
  const created: EnvironmentInjector[] = [];

  afterEach(() => created.splice(0).forEach((injector) => injector.destroy()));

  function bootstrap(): EnvironmentInjector {
    GlobalInjector.config = { locale: { translation: TRANSLATION } } as unknown as NgxSmzUiConfig;
    // Os serviços entram explícitos: o injector do teste não é o `root`.
    const injector = createEnvironmentInjector([SmzLocaleService, SmzFilterService, PrimeConfigService, provideSmzLocaleStartup()], null as unknown as EnvironmentInjector);
    created.push(injector);

    return injector;
  }

  it('aplica a tradução do builder e os filtros do core na inicialização, sem layout', () => {
    const injector = bootstrap();
    const locale = injector.get(SmzLocaleService);

    for (const [key, text] of Object.entries(TRANSLATION)) expect(locale.getTranslation(key), key).toBe(text);
    expect(locale.filterMatchModeOptions['text'][0]).toBe('contains');
    expect(typeof injector.get(SmzFilterService).filters['multiselectById']).toBe('function');
  });

  it('init() chamado de novo (app ou layout antigo) não muda nada', () => {
    const injector = bootstrap();
    const locale = injector.get(SmzLocaleService);
    const before = { translation: locale.translation(), options: locale.filterMatchModeOptions, filters: Object.keys(injector.get(SmzFilterService).filters) };

    injector.get(PrimeConfigService).init();

    expect(locale.translation()).toEqual(before.translation);
    expect(locale.filterMatchModeOptions).toEqual(before.options);
    expect(Object.keys(injector.get(SmzFilterService).filters)).toEqual(before.filters);
  });
});
