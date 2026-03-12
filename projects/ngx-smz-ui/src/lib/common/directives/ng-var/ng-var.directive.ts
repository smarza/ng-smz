/* eslint-disable @angular-eslint/directive-selector, @angular-eslint/directive-class-suffix -- legacy selector and class name */
/* eslint-disable no-underscore-dangle -- Angular template guard and context names */
/* eslint-disable @typescript-eslint/no-non-null-assertion -- context initialisation for template */
import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';

export class NgVarContext<T = unknown> {
  public $implicit: T = null!;
  public ngVar: T = null!;
}

@Directive({
  selector: '[ngVar]',
  standalone: false
})
export class NgVar<T = unknown> {
  private context: NgVarContext<T> = new NgVarContext<T>();

  @Input() public set ngVar(value: T) {
    this.context.$implicit = this.context.ngVar = value;

    if (!this.hasView) {
      this.vcRef.createEmbeddedView(this.templateRef, this.context);
      this.hasView = true;
    }
  }

  private hasView = false;

  constructor(private templateRef: TemplateRef<NgVarContext<T>>, private vcRef: ViewContainerRef) {}

  /** @internal */
  public static ngVarUseVarTypeGuard: void;

  /**
    * Assert the correct type of the expression bound to the `ngVar` input within the template.
    *
    * The presence of this static field is a signal to the Ivy template type check compiler that
    * when the `NgVar` structural directive renders its template, the type of the expression bound
    * to `ngVar` should be narrowed in some way. For `NgVar`, the binding expression itself is used to
    * narrow its type, which allows the strictNullChecks feature of TypeScript to work with `NgVar`.
    */
  public static ngTemplateGuard_ngVar: 'binding';

  /**
    * Asserts the correct type of the context for the template that `NgVar` will render.
    *
    * The presence of this method is a signal to the Ivy template type-check compiler that the
    * `NgVar` structural directive renders its template with a specific context type.
    */
  public static ngTemplateContextGuard<U>(_dir: NgVar<U>, ctx: NgVarContext<U>): ctx is NgVarContext<Exclude<U, false | 0 | '' | null | undefined>> {
    return true;
  }
}


