/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type, @angular-eslint/directive-selector */
import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';
import { Store } from '@ngxs/store';
import { AuthenticationSelectors } from '../../../../state/global/authentication/authentication.selectors';
import { GlobalInjector } from '../../../../common/services/global-injector';

@Directive({
  selector: '[rbkClaimGuard]',
  standalone: false
})
export class RbkClaimGuardDirective {

  constructor(
    private store: Store,
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef) { }

  @Input() set rbkClaimGuard(claim: string) {
    const validationSelectors = GlobalInjector.config.rbkUtils.authorization.validationSelectors;
    const canAccess = this.store.select(validationSelectors.hasClaimAccess(claim));

    if (canAccess) {
      this.viewContainer.createEmbeddedView(this.templateRef);
    }
    else {
      this.viewContainer.clear();
    }
  }
}