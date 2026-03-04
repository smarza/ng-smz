import { Store } from '@ngxs/store';
import { SmzDialogBuilder } from './dialog-builder';
import { convertFormCreationFeature, convertFormFeature, convertFormUpdateFeature } from './dialog-input-conversion';
import { SmzBaseUiDefinitionBuilder } from '../common/base-ui-definition-builder';
import { GlobalInjector } from '../../common/services/global-injector';

export class SmzDialogUiDefinitionBuilder<TResponse> extends SmzBaseUiDefinitionBuilder<SmzDialogUiDefinitionBuilder<TResponse>> {
  protected override that = this;

  constructor(public dialogBuilderRef: SmzDialogBuilder<TResponse>, private entityName: string) {
    super();
  }

  // public showPersistent(callback: any): void {
  //   showPersistentDialog(this.updateEntity, this.entityName, callback, this.uiDefinitionOptions);
  // }

  // public showConfirmation(title: string, message: string, confirmCallback: () => void): void {
  //   showConfirmation(title, message, confirmCallback);
  // }

  // public showMessage(title: string, message: string, confirmCallback: () => void): void {
  //   showMessage(title, message, confirmCallback);
  // }

  // public showDialog(title: string, confirmCallback: (data: TResponse) => void, logResult: boolean = false): void {
  //   showDialog(this.updateEntity, this.entityName, title, confirmCallback, this.uiDefinitionOptions, logResult )
  // }

  public get dialog(): SmzDialogBuilder<TResponse> {

    const store = GlobalInjector.instance.get(Store);

    switch (this.behavior) {
    case 'creation': {
      const creationInputs = convertFormCreationFeature(this.entityName, store, this.dataEntity, this.uiDefinitionOptions);
      this.dialogBuilderRef.dialogState.features.push(creationInputs);
      return this.dialogBuilderRef;
    }
    case 'update': {
      const updateInputs = convertFormUpdateFeature(this.entityName, store, this.dataEntity, this.uiDefinitionOptions);
      this.dialogBuilderRef.dialogState.features.push(updateInputs);
      return this.dialogBuilderRef;
    }
    default: {
      const inputs = convertFormFeature(this.entityName, store, this.dataEntity, this.uiDefinitionOptions);
      this.dialogBuilderRef.dialogState.features.push(inputs);
      return this.dialogBuilderRef;
    }
    }

  }

}

