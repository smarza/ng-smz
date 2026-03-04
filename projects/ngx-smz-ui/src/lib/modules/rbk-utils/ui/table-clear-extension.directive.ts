/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type, @angular-eslint/directive-selector */
import { Directive, Input, NgModule, OnInit, EventEmitter, OnDestroy } from '@angular/core';

@Directive({
  selector: '[rbkTableClearExtension]',
  standalone: false
})
export class TableClearExtensionDirective implements OnInit {
    @Input() public rbkTableClearExtension: any;

    constructor() {

    }
    public ngOnInit(): void {
      this.rbkTableClearExtension['clear'] = () => this.clear();
      this.rbkTableClearExtension['clearEvent'] = new EventEmitter();
    }
    public clear(): void {
      this.clearFilters();
      this.rbkTableClearExtension['clearEvent'].emit();
    }
    private clearFilters(): void {
      const filters = Object.keys(this.rbkTableClearExtension.filters);

      for (const filter of filters) {
        this.rbkTableClearExtension.filter('', filter, this.rbkTableClearExtension.filters[filter].matchMode);
      }
    }

}
