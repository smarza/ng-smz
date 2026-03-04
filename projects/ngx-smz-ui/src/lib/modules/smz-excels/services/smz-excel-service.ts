/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Injectable } from '@angular/core';
import { Actions, ofActionSuccessful, Store } from '@ngxs/store';
import { SmzExcelState, SmzExcelsDetails } from '../models/smz-excel-table';
import { take } from 'rxjs/operators';
import { ExcelsUiActions } from '../../../state/ui/excels/excels.actions';
import { SmzExcelMockData } from '../models/smz-excel-mock';
import { ExcelsService } from '../../../state/ui/excels/excels.service';

@Injectable({providedIn: 'root'})
export class SmzExcelService {
  constructor(private store: Store, private actions$: Actions, private excelsService: ExcelsService) { }

  public generate(data: SmzExcelState): void {
    this.store.dispatch(new ExcelsUiActions.GenerateTable(data, true));
  }

  public mock(): void {
    this.store.dispatch(new ExcelsUiActions.GenerateTable(SmzExcelMockData, true));
  }

}