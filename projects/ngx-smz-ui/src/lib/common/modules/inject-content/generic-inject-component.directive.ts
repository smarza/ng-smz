/* eslint-disable @angular-eslint/directive-selector -- legacy selector */
/* eslint-disable @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access -- dynamic component instance */
import { Directive, ViewContainerRef, Input, AfterContentInit, OnDestroy } from '@angular/core';
import { takeWhile } from 'rxjs/operators';
import { InjectComponentService } from './inject-component.service';
import { SmzInjectableComponent } from './models/injectable.model';

@Directive({
  selector: '[smzGenericInjectComponent]',
  standalone: false
})
export class GenericInjectComponentDirective implements AfterContentInit, OnDestroy {
  @Input() public smzGenericInjectComponent: SmzInjectableComponent;
  @Input() public context: unknown;
  public isActive = true;

  constructor(public viewContainerRef: ViewContainerRef, private service: InjectComponentService) {
  }

  public ngAfterContentInit(): void {
    if (this.smzGenericInjectComponent != null && this.smzGenericInjectComponent.component != null) {
      setTimeout(() => {
        this.addComp();
      }, 0);
    }
  }

  public addComp(): void {
    const componentRef = this.viewContainerRef.createComponent(this.smzGenericInjectComponent.component, {});

    if (this.smzGenericInjectComponent.styleClass != null) {
      (componentRef.location.nativeElement as HTMLElement).classList.add(...this.smzGenericInjectComponent.styleClass.split(' '));
    }

    this.smzGenericInjectComponent.inputs.forEach((i: { input: string; data: unknown }) => {
      (componentRef.instance as Record<string, unknown>)[i.input] = i.data;
    });

    if (this.smzGenericInjectComponent.outputs != null) {
      this.smzGenericInjectComponent.outputs.forEach((output: { output: string; callback: ((event: unknown) => void) | null }) => {
        ((componentRef.instance as Record<string, unknown>)[output.output] as { pipe: (op: unknown) => { subscribe: (fn: (event: unknown) => void) => void } })
          .pipe(takeWhile(() => this.isActive))
          .subscribe((event: unknown) => {
            if (output.callback != null) {
              output.callback(event);
            }
          });
      });
    }

    this.smzGenericInjectComponent.ref = { componentRef: componentRef };
    this.service.setComponent(this.smzGenericInjectComponent.componentId, componentRef);

    componentRef.hostView.markForCheck();
  }

  public removeComp(): void {
    this.isActive = false;
    this.viewContainerRef.remove();
  }

  public ngOnDestroy(): void {
    this.removeComp();
  }
}
