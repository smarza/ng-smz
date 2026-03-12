/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { mergeClone } from '../../common/utils/deep-merge';
import { defaultSmzLayoutsConfig } from '../../modules/smz-layouts/core/globals/default-smz-layouts.config';
import { SmzLayoutsConfig } from '../../modules/smz-layouts/core/globals/smz-layouts.config';
import { SmzLoader } from '../../modules/smz-layouts/core/models/loaders';
import { SmzBuilderUtilities } from '../common/smz-builder-utilities';
import { SmzUiBuilder } from './ui-builder';

export class SmzUiLayoutsBuilder extends SmzBuilderUtilities<SmzUiLayoutsBuilder> {
  protected override that = this;
  constructor(private _builder: SmzUiBuilder, config: SmzLayoutsConfig) {
    super();

    if (config != null) {
      this._builder._state.layouts = mergeClone(defaultSmzLayoutsConfig, config) as unknown as SmzLayoutsConfig;
    }
  }

  public setLoader(type: SmzLoader): SmzUiLayoutsBuilder {
    this._builder._state.layouts.loader.type = type;
    return this.that;
  }

  public setGlobalLoaderPendingTimeout(timeout: number): SmzUiLayoutsBuilder {
    this._builder._state.layouts.loader.globalLoaderPendingTimeout = timeout;
    return this.that;
  }

  public setTitle(title: string): SmzUiLayoutsBuilder {
    this._builder._state.layouts.loader.title = title;
    return this.that;
  }

  public setMessage(message: string): SmzUiLayoutsBuilder {
    this._builder._state.layouts.loader.message = message;
    return this.that;
  }

  public get builder(): SmzUiBuilder {
    return this._builder;
  }
}
