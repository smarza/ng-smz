/* eslint-disable @angular-eslint/directive-selector -- legacy selector */
import { Directive, Input, NgModule, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[customNgForOf]',
  standalone: false
})
export class CustomNgForDirective {
  constructor(
    private templateRef: TemplateRef<{ $implicit: { type: string; value: unknown } }>,
    private viewContainer: ViewContainerRef
  ) { }

  @Input() public set customNgForOf(context: unknown[]) {
    this.viewContainer.clear();
    for (const item of context) {
      this.viewContainer.createEmbeddedView(
        this.templateRef,
        { $implicit: this.parseItem(item) }
      );
    }
  }

  private parseItem(item: unknown): { type: string; value: unknown } {
    return {
      type: typeof item === 'string' ? 'string' : 'object',
      value: item
    };
  }
}

@NgModule({
  imports: [],
  exports: [CustomNgForDirective],
  declarations: [CustomNgForDirective],
  providers: [],
})
export class CustomNgForModule { }
