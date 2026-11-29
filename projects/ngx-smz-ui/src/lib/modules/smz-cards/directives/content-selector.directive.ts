/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type, @angular-eslint/directive-selector */
import { AfterViewInit, Directive, ElementRef, Input, OnChanges, SimpleChanges } from '@angular/core';
import { SmzCardsContentType, SmzCardsContentTypes } from '../models/smz-cards-contents';
import { SmzObjectUtils } from '@ngx-smz/ui-kit';

@Directive({
  selector: 'div[contentSelector]',
  standalone: false
})
export class SmzCardsContentSelectorDirective implements AfterViewInit, OnChanges {

  @Input() public content: SmzCardsContentTypes<unknown>;
  @Input() public data: any;
  @Input() public callback: (data: any, row: any) => string;
  constructor(private el: ElementRef) { }

  public ngOnChanges(changes: SimpleChanges): void {
    if (!changes['data']?.isFirstChange()) {
      this.setupInnerHtml();
    }
  }

  public ngAfterViewInit(): void {
    this.setupInnerHtml();
  }
  public setupInnerHtml() {

    const content = this.content;

    let value = this.getValue(this.data, content.dataPath);

    switch (content.type) {
    case SmzCardsContentType.TEXT:
      if (content.callback != null) {
        value = content.callback(value, this.data);
      }

      if (content.maxLength != null && value.length > content.maxLength) {
        value = `${value.slice(0, content.maxLength - 1)}${content.shortenSuffix}`;
      }

      break;

    default:
      break;
    }

    this.setInnerHtml(value);
  }

  private hide() {
    this.el.nativeElement.classList.add('hidden');
  }

  private show() {
    this.el.nativeElement.classList.remove('hidden');
  }

  private setInnerHtml(html: string) {
    if (html == null) {
      this.hide();
    }
    else {
      this.show();
    }

    this.el.nativeElement.innerHTML = html;
  }

  private getValue(data: any, field: string): string {
    if (data == null) return '';
    return SmzObjectUtils.resolveFieldData(data, field) ?? '';
  }

}