import { InjectionToken, inject } from '@angular/core';
import { SmzComponentDefaults } from './engine/theme.models';

/**
 * Props padrão por componente vindas do tema (`defaults` do arquivo de tema), fornecidas por `provideSmzTheme`.
 * Um app também pode fornecer o token direto para um trecho da árvore.
 */
export const SMZ_COMPONENT_DEFAULTS = new InjectionToken<SmzComponentDefaults>('SMZ_COMPONENT_DEFAULTS');

const globalDefaults: SmzComponentDefaults = {};

/**
 * Define props padrão de componentes fora da injeção de dependência (usado pelos builders do `@ngx-smz/core`,
 * que configuram a lib antes de existir injetor). O que vier de `SMZ_COMPONENT_DEFAULTS` tem precedência.
 */
export function smzSetComponentDefaults(defaults: SmzComponentDefaults | null | undefined): void {
  for (const [component, values] of Object.entries(defaults ?? {})) {
    globalDefaults[component] = { ...(globalDefaults[component] ?? {}), ...values };
  }
}

/**
 * Props padrão de um componente, na ordem de precedência: constantes do componente, `smzSetComponentDefaults`,
 * `SMZ_COMPONENT_DEFAULTS`. Chamar em contexto de injeção (inicializador de campo ou construtor).
 *
 * O input explícito do componente continua vencendo: o padrão só vale quando o input não foi informado.
 */
export function smzComponentDefaults<T extends object>(component: string, builtIn: T): T {
  const provided = inject(SMZ_COMPONENT_DEFAULTS, { optional: true });

  return { ...builtIn, ...(globalDefaults[component] as Partial<T> | undefined), ...(provided?.[component] as Partial<T> | undefined) };
}
