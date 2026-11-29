import { ChangeDetectionStrategy, Component, DestroyRef, Injector, afterNextRender, computed, forwardRef, inject, input, output } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NG_VALUE_ACCESSOR, NgControl } from '@angular/forms';
import { SmzValueAccessor } from '../core/value-accessor';

/**
 * Radio do ui-kit. Substitui o `p-radiobutton` do PrimeNG.
 * Cada radio do grupo usa o mesmo controle de formulario e o mesmo `name`.
 *
 * <ui-radio-button formControlName="tipo" name="tipo" value="a" label="A" />
 */
@Component({
  selector: 'ui-radio-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => SmzRadioButtonComponent), multi: true }],
  host: { class: 'group/smz-field inline-flex','data-smz-part': 'root' },
  template: `
    <label
      data-smz-part="label"
      class="inline-flex items-center gap-ui-radio-button font-ui text-ui-radio-button-size text-ui-radio-button"
      [class]="isDisabled() ? 'cursor-not-allowed opacity-ui-radio-button-disabled' : 'cursor-pointer'"
    >
      <input
        type="radio"
        class="peer sr-only"
        data-smz-part="input"
        [name]="name()"
        [checked]="checked()"
        [disabled]="isDisabled()"
        (change)="select()"
        (blur)="touch()"
      />
      <span
        data-smz-part="box"
        class="inline-flex h-ui-radio-button-box-size w-ui-radio-button-box-size items-center justify-center rounded-ui-radio-button-box border-ui-radio-button-box-width transition-colors
          duration-ui-radio-button-box peer-focus-visible:ring-2 peer-focus-visible:ring-ui-radio-button-focus
          group-[.ng-invalid.ng-dirty]/smz-field:border-ui-radio-button-box-invalid"
        [class]="checked() ? 'border-ui-radio-button-box-checked bg-ui-radio-button-box-checked' : 'border-ui-radio-button-box bg-ui-radio-button-box'"
        [attr.data-state]="checked() ? 'checked' : 'unchecked'"
      >
        @if (checked()) {
          <span data-smz-part="dot" class="h-ui-radio-button-dot-size w-ui-radio-button-dot-size rounded-ui-radio-button-dot bg-ui-radio-button-dot"></span>
        }
      </span>
      @if (label()) {
        <span>{{ label() }}</span>
      }
      <ng-content />
    </label>
  `,
})
export class SmzRadioButtonComponent extends SmzValueAccessor<unknown> {
  private readonly injector = inject(Injector);
  private readonly destroyRef = inject(DestroyRef);

  public readonly value = input<unknown>(undefined);
  public readonly name = input<string>('');
  public readonly label = input<string | null | undefined>('');
  public readonly clicked = output<{ value: unknown }>();

  /**
   * Os radios do grupo compartilham o mesmo controle, mas `commit` so atualiza o radio clicado.
   * Acompanhar o valor do controle mantem os demais radios sincronizados (desmarcam visualmente).
   */
  constructor() {
    super();
    // O controle so e associado a diretiva depois dos hooks do componente; por isso apos a primeira renderizacao.
    afterNextRender(() => {
      const control = this.injector.get(NgControl, null, { self: true, optional: true })?.control;
      control?.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((value: unknown) => this.current.set(value));
    });
  }

  protected readonly checked = computed(() => this.current() === this.value());

  protected select(): void {
    this.commit(this.value());
    this.clicked.emit({ value: this.value() });
  }
}
