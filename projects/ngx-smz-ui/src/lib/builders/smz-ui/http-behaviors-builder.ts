/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { extractRfc9110ProblemDetails } from '../../modules/rbk-utils/error-handler/rfc9110-problem-detailes-extractor';
import { SmzBuilderUtilities } from '../common/smz-builder-utilities';
import { SmzUiBuilder } from './ui-builder';

export class SmzUiHttpBehaviorsBuilder extends SmzBuilderUtilities<SmzUiHttpBehaviorsBuilder> {
  protected override that = this;
  constructor(private _builder: SmzUiBuilder) {
    super();
  }

  public useErrorHandlingAsToast(): SmzUiHttpBehaviorsBuilder {
    this._builder._state.rbkUtils.httpBehaviors.defaultParameters.errorHandlingType = 'toast';
    return this.that;
  }

  public useErrorHandlingAsDialog(): SmzUiHttpBehaviorsBuilder {
    this._builder._state.rbkUtils.httpBehaviors.defaultParameters.errorHandlingType = 'dialog';
    return this.that;
  }

  public useRfc9110ProblemDetails(): SmzUiHttpBehaviorsBuilder {
    this._builder._state.rbkUtils.httpBehaviors.extractErrorMessageCallback = extractRfc9110ProblemDetails;
    this._builder._state.rbkUtils.httpBehaviors.useCustomErrorMessages = true;
    return this.that;
  }

  public useCustomProblemDetails(extractor: (error: unknown) => string[]): SmzUiHttpBehaviorsBuilder {
    this._builder._state.rbkUtils.httpBehaviors.extractErrorMessageCallback = extractor;
    this._builder._state.rbkUtils.httpBehaviors.useCustomErrorMessages = true;
    return this.that;
  }

  public get builder(): SmzUiBuilder {
    return this._builder;
  }
}
