/* eslint-disable @angular-eslint/directive-selector -- legacy selector */
import { Directive, ElementRef, Output, EventEmitter, HostListener } from '@angular/core';
import { isEqual } from 'lodash-es';

export interface InputChangeData {
  old: string;
  new: string;
}

@Directive({
  selector: '[appInputChangeDetection]',
  standalone: false
})
export class InputChangeDetectionDirective {
  @Output() public valueChanged: EventEmitter<InputChangeData> = new EventEmitter<InputChangeData>();

  @HostListener('focus') public focus(): void {
    this.value = (this.el.nativeElement as HTMLInputElement).value;
  }

  @HostListener('blur') public blur(): void {
    const newValue = (this.el.nativeElement as HTMLInputElement).value;

    // eslint-disable-next-line @typescript-eslint/no-unsafe-call -- isEqual from lodash
    if (!isEqual(this.value, newValue)) {
      this.valueChanged.emit({ old: this.value, new: newValue });
    }
  }

  public value = '';

  constructor(private el: ElementRef) {
  }
}