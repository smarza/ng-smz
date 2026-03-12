/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { SmzLayoutsConfig } from '../../modules/smz-layouts/core/globals/smz-layouts.config';
import { SmzLoader } from '../../modules/smz-layouts/core/models/loaders';
import { SmzBuilderUtilities } from '../common/smz-builder-utilities';
import { SmzUiBuilder } from './ui-builder';

export class SmzUiTablesBuilder extends SmzBuilderUtilities<SmzUiTablesBuilder> {
  protected override that = this;
  constructor(private _builder: SmzUiBuilder) {
    super();
  }

  public setExportApiAbsoluteUrl(url: string): SmzUiTablesBuilder {
    this._builder._state.tables.export.absoluteApiUrl = url;
    return this.that;
  }

  public setExportApiRelativeUrl(controller: string, endpoint: string): SmzUiTablesBuilder {
    this._builder._state.tables.export.absoluteApiUrl = `/api/${controller}/${endpoint}`;
    return this.that;
  }

  public setExportRequestLimit(limit: number): SmzUiTablesBuilder {
    this._builder._state.tables.export.requestLimit = limit;
    return this.that;
  }

  public get builder(): SmzUiBuilder {
    return this._builder;
  }
}
