/* eslint-disable no-console -- optional logResult logging */
import { ValidatorFn, Validators } from '@angular/forms';
import { Store } from '@ngxs/store';
import { SmzDialog, SmzDialogSaveAction } from '../models/smz-dialogs';
import { SmzPresets } from '../models/smz-presets';
import { SmzDialogsService } from '../services/smz-dialogs.service';
import { convertFormFeature, InputConfig, InputConversionOptions } from '../../../builders/smz-dialogs/dialog-input-conversion';
import { GlobalInjector } from '../../../common/services/global-injector';
import { SmzDialogBuilder } from '../../../builders/smz-dialogs/dialog-builder';
import { PrettyJsonPipe } from '../../../common/data-pipes/pipes/pretty-json.pipe';

/**
 * Diálogo de edição persistente (botão salvar) para uma entidade da UI definition. `action` é a classe da ação NGXS
 * que o salvar despacha com `new action(payload)`; `TPayload` é o tipo do parâmetro do construtor, então uma classe
 * com payload tipado é aceita sem cast.
 */
export function showPersistentDialog<TPayload = unknown>(
  entity: Record<string, unknown>,
  entityName: string,
  title: string,
  action: SmzDialogSaveAction<TPayload>,
  options: InputConversionOptions = null,
): void {

  const store = GlobalInjector.instance.get(Store);
  if (store == null) throw new Error('Could not get an instance of the Store');

  const dialogsService = GlobalInjector.instance.get(SmzDialogsService);
  if (dialogsService == null) throw new Error('Could not get an instance of the dialogs service');

  const inputs = convertFormFeature(entityName, store, entity, options);

  dialogsService.open({
    title: title,
    features: [
      inputs
    ],
    behaviors: {
      showCancelButton: false,
      showConfirmButton: false,
      showCloseButton: true,
      showOkButton: false,
      showSaveButton: true,
      showHeader: true,
      showFooter: true,
    },
    builtInButtons: {
      confirmDependsOnValidation: true,
      saveDependsOnValidation: true, // Habilita salvar somente se o form estiver validado
    },
    callbacks: {
      // O diálogo entrega o payload do formulário (`unknown` para ele); o tipo do payload é contrato do chamador.
      onSaveAction: action as SmzDialogSaveAction
    }
  });
}

export function showDialog<TEntity, TResponse>(
  entity: TEntity,
  entityName: string,
  title: string,
  confirmCallback: (data: TResponse) => void,
  options: InputConversionOptions = null,
  logResult: boolean = false
): void {

  const store = GlobalInjector.instance.get(Store);
  if (store == null) throw new Error('Could not get an instance of the Store');

  const dialogsService = GlobalInjector.instance.get(SmzDialogsService);
  if (dialogsService == null) throw new Error('Could not get an instance of the dialogs service');

  const inputs = convertFormFeature(entityName, store, entity, options);

  dialogsService.open({
    title: title,
    features: [
      inputs
    ],
    behaviors: {
      showCancelButton: true,
      showConfirmButton: true,
      showCloseButton: true,
      showOkButton: false,
      showSaveButton: false,
      showHeader: true,
      showFooter: true,
    },
    builtInButtons: {
      confirmDependsOnValidation: true,
      saveDependsOnValidation: true, // Habilita salvar somente se o form estiver validado
    },
    callbacks: {
      onConfirm: (data: TResponse): void => {
        if (logResult) {
          console.log(data);
        }
        confirmCallback(data);
      }
    }
  } as SmzDialog<TResponse>);
}


export function showConfirmation(title: string, messages: string[], confirmCallback: () => void): void {

  const dialogsService = GlobalInjector.instance.get(SmzDialogsService);
  if (dialogsService == null) throw new Error('Could not get an instance of the dialogs service');

  dialogsService.open(({
    presetId: SmzPresets.Confirmation,
    title: title,
    features: [{ type: 'message', data: messages }],
    callbacks: {
      onConfirm: confirmCallback
    }
  }));
}

export function showMessage(title: string, message: string, confirmCallback: () => void): void {

  const dialogsService = GlobalInjector.instance.get(SmzDialogsService);
  if (dialogsService == null) throw new Error('Could not get an instance of the dialogs service');

  dialogsService.open(({
    presetId: SmzPresets.Message,
    title: title,
    features: [{ type: 'message', data: message }],
    callbacks: {
      onConfirm: confirmCallback
    }
  }));
}

export function showObjectDialog(title: string, event: unknown, confirmCallback: () => void = () => {}): void {

  GlobalInjector.instance.get(SmzDialogsService)
    .open(new SmzDialogBuilder()
      .setTitle(title)
      .setLayout('EXTRA_SMALL', 12)
      .setLayout('MEDIUM', 6)
      .setLayout('LARGE', 6)
      .setLayout('EXTRA_LARGE', 6)
      .closeOnEscape()
      .html([new PrettyJsonPipe().transform(JSON.stringify(event), [true, 3])])
      .buttons()
        .cancel().hide().buttons
        .confirm().hide().buttons
        .ok().callback(() => confirmCallback()).buttons
        .close().callback(() => confirmCallback()).buttons
        .dialog
      .build()
    );
}

export function showMarkdownDialog(title: string, message: string): void {

  GlobalInjector.instance.get(SmzDialogsService)
    .open(new SmzDialogBuilder()
      .setTitle(title)
      .setLayout('EXTRA_SMALL', 12)
      .setLayout('MEDIUM', 6)
      .setLayout('LARGE', 6)
      .setLayout('EXTRA_LARGE', 6)
      .closeOnEscape()
      .markdown(message)
      .hideFooter()
      .build()
    );
}

export function getValidatorsForInput(entityName: string, propertyName: string): ValidatorFn {
  const store = GlobalInjector.instance.get(Store);
  if (store == null) {
    throw new Error('Could not get an instance of the Store');
  }

  interface GroupWithControls { controls: InputConfig[] }
  interface EntityUiDef { create?: GroupWithControls[]; update?: GroupWithControls[] }
  interface SnapshotWithDb { database?: { uiDefinitions?: { data?: Record<string, EntityUiDef> } } }
  const uiDefinitions = store.selectSnapshot((x: SnapshotWithDb) => x.database?.uiDefinitions?.data) as Record<string, EntityUiDef> | undefined;
  if (uiDefinitions == null) {
    throw new Error('Ui Definitions seems to be not loaded');
  }

  const entityData = uiDefinitions[entityName];
  if (entityData == null) {
    throw new Error(`There are no Ui Definitions data for the entity ${entityName}`);
  }

  const createData = entityData?.create ?? [];
  const updateData = entityData?.update ?? [];

  let input: InputConfig | undefined;
  for (const groupConfig of createData) {
    input = groupConfig.controls.find(x => x.propertyName === propertyName);
  }

  if (input != null) {
    for (const groupConfig of updateData) {
      input = groupConfig.controls.find(x => x.propertyName === propertyName);
    }
  }

  if (input != null) {
    const validators = [];

    if (input.required) {
      validators.push(Validators.required);
    }

    if (input.minLength != null) {
      validators.push(Validators.minLength(input.minLength));
    }

    if (input.maxLength != null) {
      validators.push(Validators.maxLength(input.maxLength));
    }

    return Validators.compose(validators);
  }
  else {
    return Validators.compose([]);
  }
}
