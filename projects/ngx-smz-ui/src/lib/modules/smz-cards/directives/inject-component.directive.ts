/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type, @angular-eslint/directive-selector, @angular-eslint/directive-class-suffix */
import { Directive, ViewContainerRef, Input, AfterContentInit, OnDestroy } from '@angular/core';
import { takeWhile } from 'rxjs/operators';
import { SmzAdvancedInjectable } from '../models/smz-cards-component';
import { SmzObjectUtils } from '@ngx-smz/ui-kit';

@Directive({
  selector: '[smzInjectDataPathComponent]',
  standalone: false
})
export class SmzInjectDataPathComponent implements AfterContentInit, OnDestroy {
    @Input() public smzInjectDataPathComponent: SmzAdvancedInjectable;
    @Input() public data: any;
    @Input() public state: any;
    public isActive = true;

    constructor(public viewContainerRef: ViewContainerRef) {

    }

    public ngAfterContentInit(): void {

      if (this.smzInjectDataPathComponent != null && this.smzInjectDataPathComponent.component != null) {
        setTimeout(() => {
          this.addComp();
        }, 0);
      }
    }

    public addComp(): void {

      const componentRef = this.viewContainerRef.createComponent(this.smzInjectDataPathComponent.component, {});

      // if (this.smzInjectDataPathComponent.styleClass != null) {
      //     componentRef.location.nativeElement.classList.add(...this.smzInjectDataPathComponent.styleClass.split(' '));
      // }

      this.smzInjectDataPathComponent.inputs.forEach(i => {
        if (i.injectState) {
          (<any>componentRef.instance)[i.input] = this.state;
        }
        else if (i.injectData) {
          (<any>componentRef.instance)[i.input] = this.data;
        }
        else if(i.dataPath != null) {
          const data = this.getValue(this.data, i.dataPath);
          (<any>componentRef.instance)[i.input] = data;
        }
        else {
          (<any>componentRef.instance)[i.input] = i.value;
        }
      });

      if (this.smzInjectDataPathComponent.outputs != null) {

        this.smzInjectDataPathComponent.outputs.forEach(output => {
          (<any>componentRef.instance)[output.output]
                    .pipe(takeWhile(x => this.isActive))
                    .subscribe(event => {
                      if (output.callback != null) output.callback(event);
                    });
        });
      }

      // this.smzInjectDataPathComponent.ref = { componentRef: componentRef };

      componentRef.hostView.markForCheck();
    }

    public removeComp(): void {
      // console.log('.....removeComp');
      this.isActive = false;
      this.viewContainerRef.remove();
    }

    private getValue(data: any, field: string): string {
      if (data == null) return '';
      return SmzObjectUtils.resolveFieldData(data, field) ?? '';
    }

    public ngOnDestroy(): void {
      this.removeComp();
    }

}
