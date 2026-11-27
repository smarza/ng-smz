import { Directive, ElementRef, inject } from '@angular/core';

/**
 * Efeito ripple. Substitui o `pRipple` do PrimeNG.
 * Usa a Web Animations API, entao nao depende de CSS/keyframes.
 */
@Directive({
  selector: '[smzRipple]',
  host: {
    class: 'relative overflow-hidden',
    '(pointerdown)': 'ripple($event)',
  },
})
export class SmzRippleDirective {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected ripple(event: PointerEvent): void {
    const element = this.host.nativeElement;
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;

    const wave = document.createElement('span');
    wave.className = 'pointer-events-none absolute rounded-pill bg-current';
    wave.style.width = `${size}px`;
    wave.style.height = `${size}px`;
    wave.style.left = `${event.clientX - rect.left - size / 2}px`;
    wave.style.top = `${event.clientY - rect.top - size / 2}px`;
    element.appendChild(wave);

    const animation = wave.animate(
      [
        { transform: 'scale(0)', opacity: 0.25 },
        { transform: 'scale(1)', opacity: 0 },
      ],
      { duration: 500, easing: 'ease-out' },
    );
    animation.onfinish = (): void => wave.remove();
  }
}
