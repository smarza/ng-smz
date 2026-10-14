import { signal } from '@angular/core';
import { ControlValueAccessor } from '@angular/forms';

/**
 * Base de ControlValueAccessor para os controles de formulario do ui-kit.
 * O componente concreto deve registrar NG_VALUE_ACCESSOR em `providers`.
 */
export abstract class SmzValueAccessor<T> implements ControlValueAccessor {
  public readonly current = signal<T | null>(null);
  public readonly disabled = signal(false);

  private onChange: (value: T | null) => void = () => undefined;
  private onTouched: () => void = () => undefined;

  public writeValue(value: T | null): void {
    this.current.set(value);
  }

  public registerOnChange(fn: (value: T | null) => void): void {
    this.onChange = fn;
  }

  public registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  public setDisabledState(isDisabled: boolean): void {
    this.disabled.set(isDisabled);
  }

  protected commit(value: T | null): void {
    this.current.set(value);
    this.onChange(value);
  }

  protected touch(): void {
    this.onTouched();
  }
}
