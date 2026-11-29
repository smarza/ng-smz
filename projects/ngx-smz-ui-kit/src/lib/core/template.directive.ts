import { Directive, TemplateRef, inject, input } from '@angular/core';

/**
 * Substitui o `pTemplate` do PrimeNG: marca um `ng-template` com um nome para o componente
 * hospedeiro localizar via `contentChildren(SmzTemplateDirective)`.
 *
 * <ng-template smzTemplate="header">...</ng-template>
 */
@Directive({
  selector: 'ng-template[smzTemplate]',
})
export class SmzTemplateDirective {
  public readonly template = inject<TemplateRef<unknown>>(TemplateRef);
  public readonly name = input.required<string>({ alias: 'smzTemplate' });

  /** Compatibilidade com `PrimeTemplate.getType()`. */
  public getType(): string {
    return this.name();
  }
}

export function smzFindTemplate(
  templates: readonly SmzTemplateDirective[],
  name: string,
): TemplateRef<unknown> | undefined {
  return templates.find((item) => item.name() === name)?.template;
}
