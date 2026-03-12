/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, @typescript-eslint/no-unused-vars, max-len, @angular-eslint/directive-selector */
import { Directive, ElementRef, AfterViewInit, Input } from '@angular/core';

@Directive({
  // tslint:disable-next-line:directive-selector
  selector: '[focusFirstInput]',
  standalone: false
})
export class FormFocusFirstInputDirective implements AfterViewInit {
    @Input() public focus: boolean;

    constructor(private el: ElementRef) {

    }

    public ngAfterViewInit(): void {
      if (!this.focus) return;

      const byClass = this.el.nativeElement.getElementsByClassName('smz__input_value');

      if (byClass == null) return;

      try {
        const inputs = Array.from(byClass);

        if (inputs.length === 0) return;

        const first = inputs[0] as any;

        if (first) {
          setTimeout(() => {
            first.focus();
          }, 0);
        }
      }
      catch (error) {

      }

    }

}
