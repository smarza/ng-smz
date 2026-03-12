/* eslint-disable @angular-eslint/directive-selector -- legacy selector */
import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[clickStopPropagation]',
  standalone: false
})
export class ClickStopPropagationDirective {
  @HostListener('click', ['$event'])
  public onClick(event: MouseEvent): void {
    event.stopPropagation();
  }
}
