/* eslint-disable @angular-eslint/directive-selector -- legacy selector */
import { ComponentRef, Directive, Input, Type, ViewContainerRef, AfterContentInit } from '@angular/core';
import { InjectContentService } from './inject-content.service';
import { InjectableContentEntity } from './models/inject-content.model';
import { takeWhile } from 'rxjs/operators';
import { UntypedFormGroup } from '@angular/forms';
import { SmzForm, SmzFormsResponse } from '../../../modules/smz-forms/models/smz-forms';

@Directive({
  selector: '[appInjectContent]',
  standalone: false
})
export class InjectContentDirective implements AfterContentInit {
  @Input() public appInjectContent: Type<unknown>;
  @Input() public config: SmzForm<unknown>;
  @Input() public inputs: InjectableContentEntity[];
  @Input() public outputs: string[];
  @Input() public form: UntypedFormGroup;
  @Input() public data: () => SmzFormsResponse<unknown>;
  @Input() public componentRef: { componentRef: ComponentRef<unknown> };
  public isActive = true;

  constructor(public viewContainerRef: ViewContainerRef, private service: InjectContentService) {
  }

  public ngAfterContentInit(): void {
    if (this.appInjectContent != null) {
      setTimeout(() => {
        this.addComp();
      }, 0);
    }
  }

  public addComp(): void {
    const componentRef = this.viewContainerRef.createComponent(this.appInjectContent);

    this.inputs.forEach(i => {
      (componentRef.instance as Record<string, unknown>)[i.input] = i.data;
    });

    if (this.outputs != null) {
      this.outputs.forEach(output => {
        ((componentRef.instance as Record<string, unknown>)[output] as { pipe: (op: unknown) => { subscribe: (fn: (event: unknown) => void) => void } })
          .pipe(takeWhile(() => this.isActive))
          .subscribe((event: unknown) => {
            const emit: Record<string, Record<string, unknown>> = {};
            const componentName = (this.appInjectContent as { name?: string }).name ?? '';
            emit[componentName] = {};
            emit[componentName][output] = event;

            this.config.functions?.customBehavior?.(this.data(), this.config, this.form, emit);
          });
      });
    }

    if (this.componentRef != null) {
      this.componentRef.componentRef = componentRef;
    }

    this.service.setComponent(componentRef);
  }

  public removeComp(): void {
    this.isActive = false;
    this.viewContainerRef.remove();
  }
}
