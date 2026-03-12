/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type, @angular-eslint/directive-selector */
import { Directive, Input, OnInit, EventEmitter, OnDestroy } from '@angular/core';
import { TreeTable } from 'primeng/treetable';
import { Table } from 'primeng/table';
import { takeWhile } from 'rxjs/operators';

@Directive({
  selector: '[rbkInputClearExtension]',
  standalone: false
})
export class InputClearExtensionDirective implements OnInit, OnDestroy {
    @Input() public rbkInputClearExtension: { table: TreeTable | Table, component: any };
    private isDirectiveActive = true;

    constructor() {

    }
    public ngOnInit(): void {
      const event: EventEmitter<void> = this.rbkInputClearExtension.table['clearEvent'];

      event.pipe(takeWhile(() => this.isDirectiveActive)).subscribe(() => {
        this.clear();
      });
    }
    public clear(): void {
      const component = this.rbkInputClearExtension.component;

      // INPUTS
      if (component.localName != null && component.localName === 'input') {
        component.value = '';
      }
      // MULTI-SELECTS
      else if (component['value'] != null && Array.isArray(component['value'])) {
        while (component['value']?.length > 0) {
          component['value'].pop();
        }

        component['valuesAsString'] = component['defaultLabel'];
      }
      // DROPDOWNS
      else if (component['value'] != null) {

        component['selectedOption'] = null;
        component['value'] = null;

      }
    }

    public ngOnDestroy(): void {
      this.isDirectiveActive = false;
    }
}

