/* eslint-disable @angular-eslint/directive-selector -- legacy selector */
/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access -- dynamic component instance */
import { Directive, ViewContainerRef, Input, AfterContentInit } from '@angular/core';
import { takeWhile } from 'rxjs/operators';
import { SmzDialogContext, SmzInjectable } from '../../../modules/smz-dialogs/models/smz-dialogs';
import { InjectComponentService } from './inject-component.service';

@Directive({
  selector: '[appInjectComponent]',
  standalone: false
})
export class InjectComponentDirective implements AfterContentInit {
  @Input() public appInjectComponent: SmzInjectable;
  @Input() public context: SmzDialogContext<unknown>;
  public isActive = true;

  constructor(public viewContainerRef: ViewContainerRef, private service: InjectComponentService) {
  }

  public ngAfterContentInit(): void {
    if (this.appInjectComponent != null && this.appInjectComponent.component != null) {
      setTimeout(() => this.addComp(), 0);
    }
  }

  public addComp(): void {
    const componentRef = this.viewContainerRef.createComponent(this.appInjectComponent.component);

    this.appInjectComponent.inputs.forEach((i: { input: string; data: unknown }) => {
      (componentRef.instance as Record<string, unknown>)[i.input] = i.data;
    });

    if (this.appInjectComponent.outputs != null) {
      this.appInjectComponent.outputs.forEach((output: { output: string; callback: ((event: unknown) => void) | null }) => {
        ((componentRef.instance as Record<string, unknown>)[output.output] as { pipe: (op: unknown) => { subscribe: (fn: (event: unknown) => void) => void } })
          .pipe(takeWhile(() => this.isActive))
          .subscribe((event: unknown) => {
            if (this.appInjectComponent.type === 'component' && this.context.behaviors.includeComponentResponses) {
              this.includeObjectResponse(this.context.advancedResponse, this.appInjectComponent.component.name, output.output, event);
              this.includeFlattedResponse(this.context.simpleResponse as Record<string, unknown>, output.output, event);
            }

            if (output.callback != null) {
              output.callback(event);
            }
          });
      });
    }

    this.appInjectComponent.ref = { componentRef: componentRef };
    this.service.setComponent(this.appInjectComponent.componentId, componentRef);
  }

  private includeFlattedResponse(contextResponse: Record<string, unknown>, property: string, data: unknown): void {
    if (contextResponse[property] == null) {
      contextResponse[property] = {};
    }

    contextResponse[property] = data;
  }

  private includeObjectResponse(contextResponse: Record<string, unknown>, name: string, property: string, data: unknown): void {
    if (contextResponse[name] == null) {
      contextResponse[name] = {};
    }

    (contextResponse[name] as Record<string, unknown>)[property] = data;
  }

  public removeComp(): void {
    this.isActive = false;
    this.viewContainerRef.remove();
  }
}
