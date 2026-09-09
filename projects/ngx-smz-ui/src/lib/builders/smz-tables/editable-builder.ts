import { EditableChanges, flattenMapResults } from '../../modules/smz-tables/models/editable-model';
import { SmzDropdownEditable, SmzEditableType, SmzNumberEditable } from '../../modules/smz-tables/models/editable-types';
import { SmzTableEditableColumn } from '../../modules/smz-tables/models/table-column';
import { SmzBaseColumnBuilder } from './column-builder';
import { SmzTableBuilder } from './state-builder';


export class SmzEditableTableBuilder<TData> {
  constructor(private tableBuilderRef: SmzTableBuilder<TData>) {
    tableBuilderRef.tableState.editable.isEditable = true;
    this.tableBuilderRef.tableState.actions.customActions.columnWidth += 150;
  }

  public useFlattenResults(): SmzEditableTableBuilder<TData> {
    this.tableBuilderRef.tableState.editable.mapResults.push((data, changes: EditableChanges<unknown>) => flattenMapResults(data, changes));
    return this;
  }

  public addMappingResults<T>(mapFunction: (data: T, changes: EditableChanges<T>) => unknown): SmzEditableTableBuilder<TData> {
    this.tableBuilderRef.tableState.editable.mapResults.push(mapFunction);
    return this;
  }

  public setCreationAction(action: unknown, claim?: string, overrideActionPayload?: (row: unknown) => unknown): SmzEditableTableBuilder<TData> {

    this.tableBuilderRef.tableState.editable.actions.creation = action;
    this.tableBuilderRef.tableState.editable.creation.isButtonVisible = true;
    this.tableBuilderRef.tableState.editable.creation.accessClaim = claim;
    this.tableBuilderRef.tableState.editable.creation.overrideActionPayloadCallback = overrideActionPayload;

    return this;
  }

  public onCreationInit(onInit: () => void): SmzEditableTableBuilder<TData> {
    this.tableBuilderRef.tableState.editable.creation.onInit = onInit;
    return this;
  }

  public setUpdateAction(action: unknown, claim?: string, overrideActionPayload?: (row: unknown) => unknown): SmzEditableTableBuilder<TData> {
    this.tableBuilderRef.tableState.editable.actions.update = action;
    this.tableBuilderRef.tableState.editable.update.isButtonVisible = true;
    this.tableBuilderRef.tableState.editable.update.accessClaim = claim;
    this.tableBuilderRef.tableState.editable.update.overrideActionPayloadCallback = overrideActionPayload;

    return this;
  }

  public setUpdateActionCondition(callback: (row: TData) => boolean): SmzEditableTableBuilder<TData> {
    this.tableBuilderRef.tableState.editable.update.condition = callback;
    return this;
  }

  public setRemoveActionCondition(callback: (row: TData) => boolean): SmzEditableTableBuilder<TData> {
    this.tableBuilderRef.tableState.editable.remove.condition = callback;
    return this;
  }

  public onUpdateInit(onInit: (row: unknown) => void): SmzEditableTableBuilder<TData> {
    this.tableBuilderRef.tableState.editable.update.onInit = onInit;
    return this;
  }

  public setRemoveAction(action: unknown, claim?: string, overrideActionPayload?: (row: unknown) => unknown): SmzEditableTableBuilder<TData> {

    this.tableBuilderRef.tableState.editable.actions.remove = action;
    this.tableBuilderRef.tableState.editable.remove.isButtonVisible = true;
    this.tableBuilderRef.tableState.editable.remove.accessClaim = claim;
    this.tableBuilderRef.tableState.editable.remove.overrideActionPayloadCallback = overrideActionPayload;

    return this;
  }

  public onRemoveInit(onInit: (row: unknown) => void): SmzEditableTableBuilder<TData> {
    this.tableBuilderRef.tableState.editable.remove.onInit = onInit;
    return this;
  }

  public get table(): SmzTableBuilder<TData> {

    const actions = this.tableBuilderRef.tableState.editable.actions;
    if ((actions.creation === null || actions.creation === undefined) && (actions.remove === null || actions.remove === undefined) && (actions.update === null || actions.update === undefined)) {
      throw Error('You did not set any actions at editable builder.');
    }

    return this.tableBuilderRef;
  }

}


export abstract class SmzBaseEditableBuilder<T extends SmzBaseEditableBuilder<T, TColumn, TData>, TColumn extends SmzBaseColumnBuilder<TColumn, TData>, TData> {

  protected editableRef: SmzTableEditableColumn = null;

  constructor(protected tableRef: SmzTableBuilder<TData>, protected parentRef: SmzBaseColumnBuilder<TColumn, TData>, type: SmzEditableType, property: string, data: Record<string, unknown>) {
    this.editableRef = {
      property,
      type,
      data,
      validatorsPreset: {
        isRequired: true,
      },
      defaultCreationValue: null
    };

    // this.tableRef.tableState.editable.update.isButtonVisible = false;
    // this.tableRef.tableState.editable.creation.isButtonVisible = false;
    this.parentRef.columnRef.editable = this.editableRef;
    this.tableRef.tableState.editable.isEditable = true;
  }

  public disableUpdate(): SmzBaseEditableBuilder<T, TColumn, TData> {

    this.tableRef.tableState.editable.update.isButtonVisible = this.tableRef.tableState.columns.some(x => x.editable.type !== SmzEditableType.NONE);

    return this;
  }

  public disableCreation(): SmzBaseEditableBuilder<T, TColumn, TData> {

    this.tableRef.tableState.editable.creation.isButtonVisible = this.tableRef.tableState.columns.some(x => x.editable.type !== SmzEditableType.NONE);

    return this;
  }

  public removeRequirement(): SmzBaseEditableBuilder<T, TColumn, TData> {

    this.editableRef.validatorsPreset.isRequired = false;

    return this;
  }

  public setMinValidator(min: number): SmzBaseEditableBuilder<T, TColumn, TData> {

    this.editableRef.validatorsPreset.min = min;

    return this;
  }

  public setMinLengthValidator(minLength: number): SmzBaseEditableBuilder<T, TColumn, TData> {

    this.editableRef.validatorsPreset.minLength = minLength;

    return this;
  }

  public setMaxValidator(max: number): SmzBaseEditableBuilder<T, TColumn, TData> {

    this.editableRef.validatorsPreset.max = max;

    return this;
  }

  public setMaxLengthValidator(maxLength: number): SmzBaseEditableBuilder<T, TColumn, TData> {

    this.editableRef.validatorsPreset.maxLength = maxLength;

    return this;
  }

  public get column(): SmzBaseColumnBuilder<TColumn, TData> {
    return this.parentRef;
  }
}


export class SmzEditableCollectionBuilder<TColumn extends SmzBaseColumnBuilder<TColumn, TData>, TData> {
  constructor(protected tableRef: SmzTableBuilder<TData>, protected parentRef: SmzBaseColumnBuilder<TColumn, TData>) {

  }

  public text(property: string = this.parentRef.columnRef.field): SmzTextEditableBuilder<TColumn, TData> {
    return new SmzTextEditableBuilder(this.tableRef, this.parentRef, property);
  }

  public switch(property: string = this.parentRef.columnRef.field): SmzSwitchEditableBuilder<TColumn, TData> {
    return new SmzSwitchEditableBuilder(this.tableRef, this.parentRef, property);
  }

  public dropdown(property: string = this.parentRef.columnRef.field): SmzDropdownEditableBuilder<TColumn, TData> {
    return new SmzDropdownEditableBuilder(this.tableRef, this.parentRef, property);
  }

  public number(property: string = this.parentRef.columnRef.field): SmzNumberEditableBuilder<TColumn, TData> {
    return new SmzNumberEditableBuilder(this.tableRef, this.parentRef, property);
  }

  public get column(): SmzBaseColumnBuilder<TColumn, TData> {
    return this.parentRef;
  }
}

export class SmzTextEditableBuilder<TColumn extends SmzBaseColumnBuilder<TColumn, TData>, TData> extends SmzBaseEditableBuilder<SmzTextEditableBuilder<TColumn, TData>, TColumn, TData> {
  constructor(protected override tableRef: SmzTableBuilder<TData>, protected override parentRef: SmzBaseColumnBuilder<TColumn, TData>, property: string) {
    super(tableRef, parentRef, SmzEditableType.TEXT, property, {});
  }
}

export class SmzSwitchEditableBuilder<TColumn extends SmzBaseColumnBuilder<TColumn, TData>, TData> extends SmzBaseEditableBuilder<SmzSwitchEditableBuilder<TColumn, TData>, TColumn, TData> {
  constructor(protected override tableRef: SmzTableBuilder<TData>, protected override parentRef: SmzBaseColumnBuilder<TColumn, TData>, property: string) {
    super(tableRef, parentRef, SmzEditableType.SWITCH, property, {});
  }
}

export class SmzDropdownEditableBuilder<TColumn extends SmzBaseColumnBuilder<TColumn, TData>, TData> extends SmzBaseEditableBuilder<SmzDropdownEditableBuilder<TColumn, TData>, TColumn, TData> {
  constructor(protected override tableRef: SmzTableBuilder<TData>, protected override parentRef: SmzBaseColumnBuilder<TColumn, TData>, property: string, placeholder: string = 'Selecione uma opção') {
    super(tableRef, parentRef, SmzEditableType.DROPDOWN, property, {});

    (this.editableRef.data as SmzDropdownEditable).placeholder = placeholder;
  }

  public setOptions(options: unknown[]): SmzDropdownEditableBuilder<TColumn, TData> {
    const data: SmzDropdownEditable = this.editableRef.data as SmzDropdownEditable;

    data.sourceType = 'object';
    data.sourceData = options;

    return this;
  }

  /** NGXS selector (or any selector function) used to load dropdown options. */
  public setSelector(selector: unknown): SmzDropdownEditableBuilder<TColumn, TData> {
    const data: SmzDropdownEditable = this.editableRef.data as SmzDropdownEditable;

    data.sourceType = 'selector';
    data.sourceData = selector;

    return this;
  }
}

export class SmzNumberEditableBuilder<TColumn extends SmzBaseColumnBuilder<TColumn, TData>, TData> extends SmzBaseEditableBuilder<SmzNumberEditableBuilder<TColumn, TData>, TColumn, TData> {
  constructor(protected override tableRef: SmzTableBuilder<TData>, protected override parentRef: SmzBaseColumnBuilder<TColumn, TData>, property: string) {
    super(tableRef, parentRef, SmzEditableType.NUMBER, property, {
      mode: 'decimal',
      minFractionDigits: null,
      maxFractionDigits: null,
      currency: undefined,
      useGrouping: false,
      allowEmpty: true,
      showClear: false,
      showButtons: false,
      prefix: null,
      suffix: null
    });
  }

  public setDecimal(digits: number): SmzNumberEditableBuilder<TColumn, TData> {
    const data: SmzNumberEditable = this.editableRef.data as SmzNumberEditable;

    data.mode = 'decimal';
    data.minFractionDigits = digits;
    data.maxFractionDigits = digits;

    return this;
  }

  public setFraction(minFractionDigits: number, maxFractionDigits: number): SmzNumberEditableBuilder<TColumn, TData> {
    const data: SmzNumberEditable = this.editableRef.data as SmzNumberEditable;

    data.mode = 'decimal';
    data.minFractionDigits = minFractionDigits;
    data.maxFractionDigits = maxFractionDigits;

    return this;
  }

  public addPrefix(prefix: string): SmzNumberEditableBuilder<TColumn, TData> {
    const data: SmzNumberEditable = this.editableRef.data as SmzNumberEditable;
    data.prefix = prefix;

    return this;
  }

  public addSufix(suffix: string): SmzNumberEditableBuilder<TColumn, TData> {
    const data: SmzNumberEditable = this.editableRef.data as SmzNumberEditable;
    data.suffix = suffix;

    return this;
  }

  public showSpinners(): SmzNumberEditableBuilder<TColumn, TData> {
    const data: SmzNumberEditable = this.editableRef.data as SmzNumberEditable;
    data.showButtons = true;

    return this;
  }

  public showClear(): SmzNumberEditableBuilder<TColumn, TData> {
    const data: SmzNumberEditable = this.editableRef.data as SmzNumberEditable;
    data.showClear = true;

    return this;
  }

  public forbidEmpty(): SmzNumberEditableBuilder<TColumn, TData> {
    const data: SmzNumberEditable = this.editableRef.data as SmzNumberEditable;
    data.allowEmpty = false;

    return this;
  }

  public useGrouping(): SmzNumberEditableBuilder<TColumn, TData> {
    const data: SmzNumberEditable = this.editableRef.data as SmzNumberEditable;
    data.useGrouping = true;

    return this;
  }

}