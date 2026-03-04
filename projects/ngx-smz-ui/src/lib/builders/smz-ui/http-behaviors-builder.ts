/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { SmzBuilderUtilities } from '../common/smz-builder-utilities';
import { SmzUiBuilder } from './ui-builder';

export class SmzUiHttpBehaviorsBuilder extends SmzBuilderUtilities<SmzUiHttpBehaviorsBuilder> {
  protected override that = this;
  constructor(private _builder: SmzUiBuilder) {
    super();
  }

  public useErrorToastNotifications(): SmzUiHttpBehaviorsBuilder {
    this._builder._state.rbkUtils.httpBehaviors.defaultParameters.errorHandlingType = 'toast';
    return this.that;
  }

  public get builder(): SmzUiBuilder {
    return this._builder;
  }
}
