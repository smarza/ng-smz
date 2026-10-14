/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Injectable, QueryList, TemplateRef } from '@angular/core';
import { SmzEasyTableState } from '../models/smz-easy-table-state';
import { SmzTemplateDirective } from '@ngx-smz/ui-kit';

@Injectable()
export class TableContentService {

  public state: SmzEasyTableState;
  public contentTemplate: TemplateRef<any>;
  public templates: QueryList<SmzTemplateDirective>;

  constructor() {

  }

  public init() {

    this.templates.forEach((item) => {
      switch (item.getType()) {

      case 'content':
        this.contentTemplate = item.template;
        break;
      }
    });
  }

}
