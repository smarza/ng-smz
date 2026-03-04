/* eslint-disable @angular-eslint/directive-selector -- legacy selector */
import { Directive, ViewContainerRef, Input, AfterContentInit, OnDestroy } from '@angular/core';
import { takeWhile } from 'rxjs/operators';
import { InjectComponentService } from './inject-component.service';
import { SmzInjectableComponent } from './models/injectable.model';

@Directive({
  selector: '[smzStandaloneInjectComponent]',
  standalone: true
})
export class StandaloneInjectComponentDirective implements AfterContentInit, OnDestroy {
  @Input() public smzStandaloneInjectComponent: SmzInjectableComponent;
  @Input() public context: unknown;
  public isActive = true;

  constructor(public viewContainerRef: ViewContainerRef, private service: InjectComponentService) {
  }

  public ngAfterContentInit(): void {
    if (this.smzStandaloneInjectComponent != null && this.smzStandaloneInjectComponent.component != null) {
      setTimeout(() => {
        this.addComp();
      }, 0);
    }
  }

  public addComp(): void {
    const componentRef = this.viewContainerRef.createComponent(this.smzStandaloneInjectComponent.component, {});

    if (this.smzStandaloneInjectComponent.styleClass != null) {
      const element = componentRef.location.nativeElement as HTMLElement;
      element.classList.add(...this.smzStandaloneInjectComponent.styleClass.split(' '));
    }

    this.smzStandaloneInjectComponent.inputs.forEach(i => {
      (componentRef.instance as Record<string, unknown>)[i.input] = i.data;
    });

    if (this.smzStandaloneInjectComponent.outputs != null) {
      this.smzStandaloneInjectComponent.outputs.forEach(output => {
        const instance = componentRef.instance as Record<string, { pipe: (op: unknown) => { subscribe: (fn: (event: unknown) => void) => void } }>;
        instance[output.output]
          .pipe(takeWhile(() => this.isActive))
          .subscribe((event: unknown) => {
            if (output.callback != null) {
              output.callback(event);
            }
          });
      });
    }

    this.smzStandaloneInjectComponent.ref = { componentRef: componentRef };
    const componentId = this.smzStandaloneInjectComponent.componentId ?? '';
    this.service.setComponent(componentId, componentRef);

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
