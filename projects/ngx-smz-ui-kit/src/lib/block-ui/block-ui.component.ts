import { ChangeDetectionStrategy, Component, ElementRef, OnDestroy, effect, inject, input, viewChild } from '@angular/core';
import { booleanAttribute } from '@angular/core';

/** Alvo que sabe qual elemento deve ser bloqueado (equivale ao `BlockableUI` do PrimeNG). */
export interface SmzBlockableUi {
  getBlockableElement(): HTMLElement;
}

export type SmzBlockTarget = HTMLElement | SmzBlockableUi | null | undefined;

function resolveElement(target: SmzBlockTarget): HTMLElement | null {
  if (!target) return null;
  if (target instanceof HTMLElement) return target;
  return typeof target.getBlockableElement === 'function' ? target.getBlockableElement() : null;
}

/**
 * Bloqueia a interacao com um elemento exibindo uma mascara por cima dele. Substitui o `p-blockUI` do PrimeNG.
 * Sem `target`, bloqueia o proprio pai do componente.
 *
 * <ui-block-ui [target]="elemento" [blocked]="carregando"><i class="fa-solid fa-lock"></i></ui-block-ui>
 */
@Component({
  selector: 'ui-block-ui',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'contents' },
  template: `
    <div
      #mask
      data-smz-part="mask"
      class="absolute inset-0 z-ui-block-ui-mask hidden items-center justify-center bg-ui-block-ui-mask text-ui-block-ui-mask"
      aria-hidden="true"
    >
      <ng-content />
    </div>
  `,
})
export class SmzBlockUiComponent implements OnDestroy {
  public readonly target = input<SmzBlockTarget | unknown>(null);
  public readonly blocked = input(false, { transform: booleanAttribute });

  private readonly mask = viewChild.required<ElementRef<HTMLElement>>('mask');
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private attachedTo: HTMLElement | null = null;
  private previousPosition = '';

  constructor() {
    effect(() => {
      const element = resolveElement(this.target() as SmzBlockTarget) ?? this.host.nativeElement.parentElement;
      if (this.blocked() && element) this.block(element);
      else this.unblock();
    });
  }

  public ngOnDestroy(): void {
    this.unblock();
  }

  private block(element: HTMLElement): void {
    if (this.attachedTo === element) return;
    this.unblock();

    this.previousPosition = element.style.position;
    if (getComputedStyle(element).position === 'static') element.style.position = 'relative';

    const mask = this.mask().nativeElement;
    mask.classList.remove('hidden');
    mask.classList.add('flex');
    element.appendChild(mask);
    this.attachedTo = element;
  }

  private unblock(): void {
    if (!this.attachedTo) return;

    const mask = this.mask().nativeElement;
    mask.classList.add('hidden');
    mask.classList.remove('flex');
    this.host.nativeElement.appendChild(mask);
    this.attachedTo.style.position = this.previousPosition;
    this.attachedTo = null;
  }
}
