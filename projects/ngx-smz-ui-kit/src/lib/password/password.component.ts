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
  host: { class: 'group/smz-field block min-w-0', 'data-smz-part': 'root' },
  template: `
    <div class="relative flex w-full items-stretch">
      <input
        [type]="visible() ? 'text' : 'password'"
        autocomplete="off"
        data-smz-part="input"
        class="h-ui-password w-full min-w-0 rounded-ui-password border border-ui-password bg-ui-password px-ui-password-x font-ui text-ui-password-size text-ui-password transition-colors duration-ui-password placeholder:text-ui-password-placeholder focus:outline-none focus:border-ui-password-focus focus:ring-1 focus:ring-ui-password-focus disabled:cursor-not-allowed disabled:opacity-ui-password-disabled disabled:border-ui-password-disabled disabled:bg-ui-password-disabled disabled:text-ui-password-disabled group-[.ng-invalid.ng-dirty]/smz-field:border-ui-password-invalid"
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
          data-smz-part="toggle"
          class="absolute inset-y-0 right-0 inline-flex w-10 cursor-pointer items-center justify-center rounded-r-ui-password-toggle text-ui-password-toggle hover:text-ui-password-toggle-hover disabled:cursor-not-allowed disabled:opacity-ui-password-toggle-disabled"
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
      <div class="mt-2" aria-live="polite" data-smz-part="feedback">
        <div class="h-ui-password-meter w-full overflow-hidden rounded-ui-password-meter bg-ui-password-meter" data-smz-part="meter">
          <div class="h-full rounded-ui-password-meter transition-all duration-ui-password-meter" data-smz-part="meter-fill" [class]="meterClass()" [style.width.%]="meterWidth()"></div>
        </div>
        <div class="mt-1 text-ui-password-label-size text-ui-password-label" data-smz-part="label">{{ meterLabel() }}</div>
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
  protected readonly meterClass = computed(() => ['bg-transparent', 'bg-ui-password-meter-weak', 'bg-ui-password-meter-medium', 'bg-ui-password-meter-strong'][this.strength()]);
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
