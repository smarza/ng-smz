import { Component, DestroyRef, inject, Input, OnInit } from '@angular/core';
import { UntypedFormControl } from '@angular/forms';
import { SmzFormsBehaviorsConfig } from '../../models/behaviors';
import { SmzColorPickerControl } from '../../models/control-types';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'smz-color-picker',
  templateUrl: './color-picker.component.html',
  standalone: false
})
export class ColorPickerComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
    @Input() public input: SmzColorPickerControl;
    @Input() public control: UntypedFormControl;
    @Input() public behaviors: SmzFormsBehaviorsConfig;
    public color: string;

    public ngOnInit(): void {
      this.color = this.control.value as string;

      this.control.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((event: unknown) => {
        if (event !== this.color) {
          this.onPickerChange(event);
        }
      });
    }

    public onPickerChange(event: unknown): void {
      this.color = event as string;
    }

    public onInputChange(event: unknown): void {
      this.control.setValue(event);
    }

    public markAsTouched(): void {
      this.control.markAsTouched();
    }

}
