/* eslint-disable max-len -- classes Tailwind nos templates */
import { ChangeDetectionStrategy, Component, booleanAttribute, computed, forwardRef, inject, input, signal } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { SmzLocaleService } from '../core/locale.service';
import { SmzValueAccessor } from '../core/value-accessor';

const DEFAULT_MEDIUM = '^(((?=.*[a-z])(?=.*[A-Z]))|((?=.*[a-z])(?=.*[0-9]))|((?=.*[A-Z])(?=.*[0-9])))(?=.{6,})';
const DEFAULT_STRONG = '^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.{8,})';

/**
 * Campo de senha com alternancia de visibilidade e medidor de forca. Substitui o `p-password` do PrimeNG.
 *
 * <ui-password [formControl]="senha" [toggleMask]="true" [feedback]="true" />
 */
@Component({
  selector: 'ui-password',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => SmzPasswordComponent), multi: true }],
  host: { class: 'block min-w-0' },
  template: `
    <div class="relative flex w-full items-stretch">
      <input
        [type]="visible() ? 'text' : 'password'"
        autocomplete="off"
        class="h-control w-full min-w-0 rounded-control border border-ui-line-strong bg-ui-surface-1 px-input-x font-ui text-ui-md text-ui-fg transition-colors duration-ui placeholder:text-ui-fg-subtle focus:outline-none focus:border-ui-focus focus:ring-1 focus:ring-ui-focus disabled:cursor-not-allowed disabled:opacity-50 [&.ng-invalid.ng-dirty]:border-ui-danger"
        [class.pr-10]="toggleMask()"
        [attr.id]="inputId() || null"
        [attr.placeholder]="placeholder() || null"
        [disabled]="isDisabled()"
        [value]="current() ?? ''"
        (input)="onInput($event)"
        (blur)="touch()"
      />
      @if (toggleMask()) {
        <button
          type="button"
          class="absolute inset-y-0 right-0 inline-flex w-10 cursor-pointer items-center justify-center rounded-r-control text-ui-fg-muted hover:text-ui-fg disabled:cursor-not-allowed disabled:opacity-50"
          [attr.aria-label]="visible() ? 'Ocultar senha' : 'Mostrar senha'"
          [disabled]="isDisabled()"
          (click)="visible.set(!visible())"
        >
          @if (visible()) {
            <svg viewBox="0 0 16 16" class="h-4 w-4" fill="none" aria-hidden="true">
              <path d="M1.5 8s2.5-4.5 6.5-4.5S14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
              <circle cx="8" cy="8" r="2" stroke="currentColor" stroke-width="1.5" />
            </svg>
          }
          @else {
            <svg viewBox="0 0 16 16" class="h-4 w-4" fill="none" aria-hidden="true">
              <path d="M2 2l12 12M6.3 4.2A6.6 6.6 0 0 1 8 3.5c4 0 6.5 4.5 6.5 4.5a11 11 0 0 1-2 2.5M9.7 11.8A6.6 6.6 0 0 1 8 12.5C4 12.5 1.5 8 1.5 8a11 11 0 0 1 2.3-2.7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          }
        </button>
      }
    </div>
    @if (feedback() && !isDisabled()) {
      <div class="mt-2" aria-live="polite">
        <div class="h-1 w-full overflow-hidden rounded-full bg-ui-surface-3">
          <div class="h-full rounded-full transition-all duration-ui" [class]="meterClass()" [style.width.%]="meterWidth()"></div>
        </div>
        <div class="mt-1 text-ui-xs text-ui-fg-muted">{{ meterLabel() }}</div>
      </div>
    }
  `,
})
export class SmzPasswordComponent extends SmzValueAccessor<string> {
  public readonly toggleMask = input(false, { transform: booleanAttribute });
  public readonly feedback = input(true, { transform: booleanAttribute });
  public readonly promptLabel = input<string | null | undefined>(undefined);
  public readonly weakLabel = input<string | null | undefined>(undefined);
  public readonly mediumLabel = input<string | null | undefined>(undefined);
  public readonly strongLabel = input<string | null | undefined>(undefined);
  public readonly mediumRegex = input<string | null | undefined>(DEFAULT_MEDIUM);
  public readonly strongRegex = input<string | null | undefined>(DEFAULT_STRONG);
  public readonly placeholder = input<string | null | undefined>('');
  public readonly inputId = input<string | null | undefined>('');

  private readonly locale = inject(SmzLocaleService);
  protected readonly visible = signal(false);

  private readonly strength = computed<0 | 1 | 2 | 3>(() => {
    const value = this.current() ?? '';
    if (!value) return 0;
    if (new RegExp(this.strongRegex() || DEFAULT_STRONG).test(value)) return 3;
    if (new RegExp(this.mediumRegex() || DEFAULT_MEDIUM).test(value)) return 2;
    return 1;
  });

  protected readonly meterWidth = computed(() => [0, 33, 66, 100][this.strength()]);
  protected readonly meterClass = computed(() => ['bg-transparent', 'bg-ui-danger', 'bg-ui-warning', 'bg-ui-success'][this.strength()]);
  protected readonly meterLabel = computed(() => {
    const t = this.locale.translation();
    return [
      this.promptLabel() || t.passwordPrompt,
      this.weakLabel() || t.weak,
      this.mediumLabel() || t.medium,
      this.strongLabel() || t.strong,
    ][this.strength()];
  });

  protected onInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.commit(value === '' ? null : value);
  }
}
