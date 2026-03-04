/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type, @angular-eslint/directive-selector */
import { Directive, ElementRef, HostBinding, Input } from '@angular/core';

@Directive({
  selector: '[imgPlaceholder]',
  host: {
    '(error)': 'updateUrl()',
    '(load)': 'load()'
  },
  standalone: false
})
export class ImgPlaceholderDirective {
    @Input() public placeholder = 'assets/images/placeholder.jpeg';
    @HostBinding('class') public className: string;

    constructor(private readonly elementRef: ElementRef<HTMLImageElement>) {}

    public updateUrl(): void {
      this.elementRef.nativeElement.src = this.placeholder;
    }

    public load(): void {
      this.className = 'image-loaded';
    }
}