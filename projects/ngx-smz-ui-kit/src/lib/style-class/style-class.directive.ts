import { Directive, ElementRef, OnDestroy, booleanAttribute, inject, input } from '@angular/core';

/**
 * Alterna classes de um elemento alvo ao clicar no hospedeiro (menus e paineis). Substitui o `pStyleClass` do PrimeNG.
 * O alvo vem de `smzStyleClass`: `@next`, `@prev`, `@parent`, `@grandparent` ou um seletor CSS.
 *
 * <button smzStyleClass="@next" enterFromClass="hidden" enterActiveClass="animate-scalein" leaveToClass="hidden" leaveActiveClass="animate-fadeout" [hideOnOutsideClick]="true"></button>
 *
 * As classes `*ActiveClass` sao removidas ao fim da animacao (evento `animationend`).
 */
@Directive({
  selector: '[smzStyleClass]',
  host: { '(click)': 'onClick($event)' },
})
export class SmzStyleClassDirective implements OnDestroy {
  public readonly selector = input<string>('', { alias: 'smzStyleClass' });
  public readonly enterFromClass = input<string>('');
  public readonly enterActiveClass = input<string>('');
  public readonly enterToClass = input<string>('');
  public readonly leaveFromClass = input<string>('');
  public readonly leaveActiveClass = input<string>('');
  public readonly leaveToClass = input<string>('');
  public readonly hideOnOutsideClick = input(false, { transform: booleanAttribute });
  public readonly toggleClass = input<string>('');

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private documentListener?: (event: MouseEvent) => void;

  public ngOnDestroy(): void {
    this.unbindOutsideClick();
  }

  protected onClick(event: Event): void {
    const target = this.resolveTarget();
    if (!target) return;

    if (this.toggleClass()) {
      target.classList.toggle(this.toggleClass());
      return;
    }

    if (target.offsetParent === null) this.enter(target);
    else this.leave(target);
    event.stopPropagation();
  }

  private resolveTarget(): HTMLElement | null {
    const selector = this.selector();
    const host = this.host.nativeElement;
    switch (selector) {
    case '@next': return host.nextElementSibling as HTMLElement | null;
    case '@prev': return host.previousElementSibling as HTMLElement | null;
    case '@parent': return host.parentElement;
    case '@grandparent': return host.parentElement?.parentElement ?? null;
    default: return selector ? document.querySelector<HTMLElement>(selector) : null;
    }
  }

  private classes(value: string): string[] {
    return value.split(/\s+/).filter(Boolean);
  }

  private apply(target: HTMLElement, remove: string, add: string[]): void {
    target.classList.remove(...this.classes(remove));
    if (add.length) target.classList.add(...add);
  }

  private enter(target: HTMLElement): void {
    const active = this.classes(this.enterActiveClass());
    this.apply(target, this.enterFromClass(), [...active, ...this.classes(this.enterToClass())]);
    this.afterAnimation(target, active);
    if (this.hideOnOutsideClick()) this.bindOutsideClick(target);
  }

  private leave(target: HTMLElement): void {
    const active = this.classes(this.leaveActiveClass());
    this.apply(target, this.leaveFromClass(), active);
    this.afterAnimation(target, active, () => target.classList.add(...this.classes(this.leaveToClass())));
    this.unbindOutsideClick();
  }

  private afterAnimation(target: HTMLElement, active: string[], done?: () => void): void {
    const finish = (): void => {
      target.classList.remove(...active);
      done?.();
    };
    if (active.length === 0) {
      finish();
      return;
    }
    const handle = setTimeout(finish, 500);
    target.addEventListener('animationend', () => {
      clearTimeout(handle);
      finish();
    }, { once: true });
  }

  private bindOutsideClick(target: HTMLElement): void {
    this.unbindOutsideClick();
    this.documentListener = (event: MouseEvent): void => {
      const node = event.target as Node;
      if (this.host.nativeElement.contains(node) || target.contains(node)) return;
      if (target.offsetParent !== null) this.leave(target);
    };
    document.addEventListener('click', this.documentListener, true);
  }

  private unbindOutsideClick(): void {
    if (this.documentListener) document.removeEventListener('click', this.documentListener, true);
    this.documentListener = undefined;
  }
}
