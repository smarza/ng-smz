import { AfterContentChecked, Directive, ElementRef, booleanAttribute, inject, input } from '@angular/core';
import { SmzDomHandler } from './dom-handler';

/**
 * Foca o primeiro elemento focavel (ou o proprio hospedeiro) apos a renderizacao.
 * Substitui o `pAutoFocus` do PrimeNG.
 *
 * <input smzAutoFocus />   <div [smzAutoFocus]="true"> ... </div>
 */
@Directive({
  selector: '[smzAutoFocus]',
})
export class SmzAutoFocusDirective implements AfterContentChecked {
  public readonly autofocus = input(true, { alias: 'smzAutoFocus', transform: (value: unknown) => value === '' || booleanAttribute(value) });

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private focused = false;

  public ngAfterContentChecked(): void {
    if (this.focused) return;

    setTimeout(() => {
      if (this.focused || !this.autofocus()) return;
      const element = this.host.nativeElement;
      const focusable = SmzDomHandler.getFocusableElements(element) as HTMLElement[];
      if (focusable.length > 0) focusable[0].focus();
      else element.focus();
      this.focused = true;
    }, 5);
  }
}
