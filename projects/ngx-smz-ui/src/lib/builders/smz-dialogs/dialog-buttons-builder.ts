import { HttpClient } from '@angular/common/http';
import { GlobalInjector } from '../../common/services/global-injector';
import { SmzDialogCustomButton, SmzDialogFeature, SmzDialogTopbarButton } from '../../modules/smz-dialogs/models/smz-dialogs';
import { SmzDialogsService } from '../../modules/smz-dialogs/services/smz-dialogs.service';
import { SmzDialogBuilder } from './dialog-builder';
import { SmzBuilderUtilities } from '../common/smz-builder-utilities';
import { inject } from '@angular/core';
import { SmzEnvironment } from '../../config';

export class SmzDialogButtonsBuilder<TResponse> extends SmzBuilderUtilities<SmzDialogButtonsBuilder<TResponse>> {
  protected override that = this;
  constructor(public dialogBuilderRef: SmzDialogBuilder<TResponse>) {
    super();
  }

  public custom(name: string): SmzDialogCustomButtonBuilder<TResponse> {
    const button: SmzDialogCustomButton<TResponse> = { name, dependsOnValidation: false, closeDialog: false, tooltip: '', onClick: () => {} };
    this.dialogBuilderRef.dialogState.customButtons.push(button);
    return new SmzDialogCustomButtonBuilder(this, button);
  }

  public showCustomFirst(): SmzDialogButtonsBuilder<TResponse> {
    this.dialogBuilderRef.dialogState.customButtonsOrder = 'first';
    return this;
  }

  /**
   * Defines whether the custom buttons are rendered before ('first') or after ('last')
   * the built-in buttons (cancel, confirm, ok, ...).
   */
  public customButtonsOrder(order: 'first' | 'last'): SmzDialogButtonsBuilder<TResponse> {
    this.dialogBuilderRef.dialogState.customButtonsOrder = order;
    return this;
  }

  public confirm(name: string = null): SmzDialogConfirmButtonBuilder<TResponse> {
    if (name !== null && name !== undefined) {
      this.dialogBuilderRef.dialogState.builtInButtons.confirmName = name;
    }
    return new SmzDialogConfirmButtonBuilder(this);
  }

  public cancel(name: string = null): SmzDialogCancelButtonBuilder<TResponse> {
    if (name !== null && name !== undefined) {
      this.dialogBuilderRef.dialogState.builtInButtons.cancelName = name;
    }
    return new SmzDialogCancelButtonBuilder(this);
  }

  public ok(name: string = null): SmzDialogOkButtonBuilder<TResponse> {
    if (name !== null && name !== undefined) {
      this.dialogBuilderRef.dialogState.builtInButtons.okName = name;
    }
    return new SmzDialogOkButtonBuilder(this);
  }

  public close(): SmzDialogCloseButtonBuilder<TResponse> {
    return new SmzDialogCloseButtonBuilder(this);
  }

  public save(name: string = null): SmzDialogSaveButtonBuilder<TResponse> {
    if (name !== null && name !== undefined) {
      this.dialogBuilderRef.dialogState.builtInButtons.saveName = name;
    }
    return new SmzDialogSaveButtonBuilder(this);
  }

  public topbar(): SmzDialogTopbarButtonBuilder<TResponse> {
    return new SmzDialogTopbarButtonBuilder(this);
  }

  public help(): SmzDialogHelpButtonBuilder<TResponse> {
    return new SmzDialogHelpButtonBuilder(this);
  }

  public get dialog(): SmzDialogBuilder<TResponse> {
    return this.dialogBuilderRef;
  }
}

export class SmzDialogCustomButtonBuilder<TResponse> {
  constructor(public dialogButtonsBuilderRef: SmzDialogButtonsBuilder<TResponse>, private button: SmzDialogCustomButton<TResponse>) {
  }

  public dependsOnValidation(): SmzDialogCustomButtonBuilder<TResponse> {
    this.button.dependsOnValidation = true;
    return this;
  }

  public closeDialog(): SmzDialogCustomButtonBuilder<TResponse> {
    this.button.closeDialog = true;
    return this;
  }

  public hide(): SmzDialogCustomButtonBuilder<TResponse> {
    this.button.visible = false;
    return this;
  }

  public setIcon(icon: string): SmzDialogCustomButtonBuilder<TResponse> {
    this.button.icon = icon;
    return this;
  }

  public setTooltip(tooltip: string): SmzDialogCustomButtonBuilder<TResponse> {
    this.button.tooltip = tooltip;
    return this;
  }

  public disable(): SmzDialogCustomButtonBuilder<TResponse> {
    this.button.disabled = true;
    return this;
  }

  public setClass(className: string): SmzDialogCustomButtonBuilder<TResponse> {
    this.button.class = className;
    return this;
  }

  public callback(callback: (data: TResponse, features?: SmzDialogFeature[]) => void): SmzDialogCustomButtonBuilder<TResponse> {
    this.button.onClick = callback;
    return this;
  }

  /**
   * Sets a stable key for `data-testid` (`{dialogTestId}-custom-{testId}`).
   * Pass a blank string to clear a previously set id.
   */
  public withTestId(testId: string): SmzDialogCustomButtonBuilder<TResponse> {
    const trimmed = testId?.trim();

    if (trimmed === '' || trimmed === undefined) {
      this.button.testId = undefined;
    }
    else {
      this.button.testId = trimmed;
    }

    return this;
  }

  /**
   * NGXS action types listened via `ofActionSuccessful` / `ofActionErrored` while the button blocks the UI.
   * Pass action classes (constructors), not plain callbacks.
   */
  public blockUi(successAction: unknown, erroredAction: unknown): SmzDialogCustomButtonBuilder<TResponse> {
    this.button.blockUi = { successAction, erroredAction };
    return this;
  }

  public get buttons(): SmzDialogButtonsBuilder<TResponse> {
    return this.dialogButtonsBuilderRef;
  }
}

export class SmzDialogConfirmButtonBuilder<TResponse> {
  constructor(public dialogButtonsBuilderRef: SmzDialogButtonsBuilder<TResponse>) {
    this.dialogButtonsBuilderRef.dialogBuilderRef.dialogState.behaviors.showConfirmButton = true;
  }

  public hide(): SmzDialogConfirmButtonBuilder<TResponse> {
    this.dialogButtonsBuilderRef.dialogBuilderRef.dialogState.behaviors.showConfirmButton = false;
    return this;
  }

  public dependsOnValidation(): SmzDialogConfirmButtonBuilder<TResponse> {
    this.dialogButtonsBuilderRef.dialogBuilderRef.dialogState.builtInButtons.confirmDependsOnValidation = true;
    return this;
  }

  public setClass(className: string): SmzDialogConfirmButtonBuilder<TResponse> {
    this.dialogButtonsBuilderRef.dialogBuilderRef.dialogState.builtInButtons.confirmClass = className;
    return this;
  }

  public callback(callback: (data: TResponse) => void): SmzDialogConfirmButtonBuilder<TResponse> {
    this.dialogButtonsBuilderRef.dialogBuilderRef.dialogState.callbacks.onConfirm = callback;
    return this;
  }

  public get buttons(): SmzDialogButtonsBuilder<TResponse> {
    return this.dialogButtonsBuilderRef;
  }
}

export class SmzDialogCancelButtonBuilder<TResponse> {
  constructor(public dialogButtonsBuilderRef: SmzDialogButtonsBuilder<TResponse>) {
    this.dialogButtonsBuilderRef.dialogBuilderRef.dialogState.behaviors.showCancelButton = true;
  }

  public hide(): SmzDialogCancelButtonBuilder<TResponse> {
    this.dialogButtonsBuilderRef.dialogBuilderRef.dialogState.behaviors.showCancelButton = false;
    return this;
  }

  public setClass(className: string): SmzDialogCancelButtonBuilder<TResponse> {
    this.dialogButtonsBuilderRef.dialogBuilderRef.dialogState.builtInButtons.cancelClass = className;
    return this;
  }

  public callback(callback: () => void): SmzDialogCancelButtonBuilder<TResponse> {
    this.dialogButtonsBuilderRef.dialogBuilderRef.dialogState.callbacks.onCancel = callback;
    return this;
  }

  public get buttons(): SmzDialogButtonsBuilder<TResponse> {
    return this.dialogButtonsBuilderRef;
  }
}

export class SmzDialogOkButtonBuilder<TResponse> {
  constructor(public dialogButtonsBuilderRef: SmzDialogButtonsBuilder<TResponse>) {
    this.dialogButtonsBuilderRef.dialogBuilderRef.dialogState.behaviors.showOkButton = true;
  }

  public hide(): SmzDialogOkButtonBuilder<TResponse> {
    this.dialogButtonsBuilderRef.dialogBuilderRef.dialogState.behaviors.showOkButton = false;
    return this;
  }

  public setClass(className: string): SmzDialogOkButtonBuilder<TResponse> {
    this.dialogButtonsBuilderRef.dialogBuilderRef.dialogState.builtInButtons.okClass = className;
    return this;
  }

  public dependsOnValidation(): SmzDialogOkButtonBuilder<TResponse> {
    this.dialogButtonsBuilderRef.dialogBuilderRef.dialogState.builtInButtons.okDependsOnValidation = true;
    return this;
  }

  public callback(callback: (data: TResponse) => void): SmzDialogOkButtonBuilder<TResponse> {
    this.dialogButtonsBuilderRef.dialogBuilderRef.dialogState.callbacks.onOk = callback;
    return this;
  }

  public get buttons(): SmzDialogButtonsBuilder<TResponse> {
    return this.dialogButtonsBuilderRef;
  }
}

export class SmzDialogCloseButtonBuilder<TResponse> {
  constructor(public dialogButtonsBuilderRef: SmzDialogButtonsBuilder<TResponse>) {
    this.dialogButtonsBuilderRef.dialogBuilderRef.dialogState.behaviors.showCloseButton = true;
  }

  public hide(): SmzDialogCloseButtonBuilder<TResponse> {
    this.dialogButtonsBuilderRef.dialogBuilderRef.dialogState.behaviors.showCloseButton = false;
    return this;
  }

  public callback(callback: () => void): SmzDialogCloseButtonBuilder<TResponse> {
    this.dialogButtonsBuilderRef.dialogBuilderRef.dialogState.callbacks.onClose = callback;
    return this;
  }

  public get buttons(): SmzDialogButtonsBuilder<TResponse> {
    return this.dialogButtonsBuilderRef;
  }
}

export class SmzDialogSaveButtonBuilder<TResponse> {
  constructor(public dialogButtonsBuilderRef: SmzDialogButtonsBuilder<TResponse>) {
    this.dialogButtonsBuilderRef.dialogBuilderRef.dialogState.behaviors.showSaveButton = true;
  }

  public setClass(className: string): SmzDialogSaveButtonBuilder<TResponse> {
    this.dialogButtonsBuilderRef.dialogBuilderRef.dialogState.builtInButtons.saveClass = className;
    return this;
  }

  public dependsOnValidation(): SmzDialogSaveButtonBuilder<TResponse> {
    this.dialogButtonsBuilderRef.dialogBuilderRef.dialogState.builtInButtons.saveDependsOnValidation = true;
    return this;
  }

  public get buttons(): SmzDialogButtonsBuilder<TResponse> {
    return this.dialogButtonsBuilderRef;
  }
}

export class SmzDialogTopbarButtonBuilder<TResponse> {
  private buttonConfig: SmzDialogTopbarButton = {
    class: '',
    onClick: () => {},
    visible: true,
    tooltip: null
  };
  constructor(public dialogButtonsBuilderRef: SmzDialogButtonsBuilder<TResponse>) {

  }

  public hide(): SmzDialogTopbarButtonBuilder<TResponse> {
    this.buttonConfig.visible = false;
    return this;
  }

  public setCallback(callback: () => void): SmzDialogTopbarButtonBuilder<TResponse> {
    this.buttonConfig.onClick = callback;
    return this;
  }

  public setIcon(icon: string): SmzDialogTopbarButtonBuilder<TResponse> {
    this.buttonConfig.class = `${icon} ${this.buttonConfig.class}`;
    return this;
  }

  public setClass(styleClass: string): SmzDialogTopbarButtonBuilder<TResponse> {
    this.buttonConfig.class = `${styleClass} ${this.buttonConfig.class}`;
    return this;
  }

  public setTooltip(tooltip: string): SmzDialogTopbarButtonBuilder<TResponse> {
    this.buttonConfig.tooltip = tooltip;
    return this;
  }

  /**
   * Sets a stable key for `data-testid` (`{dialogTestId}-topbar-{testId}`).
   * Pass a blank string to clear a previously set id.
   */
  public withTestId(testId: string): SmzDialogTopbarButtonBuilder<TResponse> {
    const trimmed = testId?.trim();

    if (trimmed === '' || trimmed === undefined) {
      this.buttonConfig.testId = undefined;
    }
    else {
      this.buttonConfig.testId = trimmed;
    }

    return this;
  }

  public get buttons(): SmzDialogButtonsBuilder<TResponse> {
    this.dialogButtonsBuilderRef.dialog.dialogState.topbarButtons.push(this.buttonConfig);
    return this.dialogButtonsBuilderRef;
  }
}

export class SmzDialogHelpButtonBuilder<TResponse> {
  private buttonConfig: SmzDialogTopbarButton = {
    class: 'fa-solid fa-question',
    onClick: () => {},
    visible: true,
    tooltip: 'Ajuda'
  };

  private helpPath: string | null = null;
  private helpData: string | null = null;
  private helpTitle = 'Ajuda';

  constructor(public dialogButtonsBuilderRef: SmzDialogButtonsBuilder<TResponse>) {
  }

  public addSourceFromServer(path: string): SmzDialogHelpButtonBuilder<TResponse> {
    this.helpPath = `${inject(SmzEnvironment).serverUrl}/${path}`;
    return this;
  }

  public addSourceFromAssets(path: string): SmzDialogHelpButtonBuilder<TResponse> {
    this.helpPath = `assets/${path}`;
    return this;
  }

  public addSourceFromCustomData(data: string): SmzDialogHelpButtonBuilder<TResponse> {
    this.helpData = data;
    return this;
  }

  public setClass(styleClass: string): SmzDialogHelpButtonBuilder<TResponse> {
    this.buttonConfig.class = `${styleClass} ${this.buttonConfig.class}`;
    return this;
  }

  public setTitle(title: string): SmzDialogHelpButtonBuilder<TResponse> {
    this.helpTitle = title;
    return this;
  }

  public setTooltip(tooltip: string): SmzDialogHelpButtonBuilder<TResponse> {
    this.buttonConfig.tooltip = tooltip;
    return this;
  }

  public get buttons(): SmzDialogButtonsBuilder<TResponse> {
    this.buttonConfig.onClick = (): void => {
      const dialogs = GlobalInjector.instance.get(SmzDialogsService);

      if (this.helpPath !== null) {
        const http = GlobalInjector.instance.get(HttpClient);
        http.get(this.helpPath, { responseType: 'text' }).subscribe((data: string) => {
          dialogs.open(new SmzDialogBuilder()
            .setTitle(this.helpTitle)
            .allowMaximize()
            .html([data])
            .setLayout('EXTRA_SMALL', 12)
            .setLayout('EXTRA_LARGE', 6)
            .hideFooter()
            .build());
        });
      }
      else if (this.helpData !== null) {
        dialogs.open(new SmzDialogBuilder()
          .setTitle(this.helpTitle)
          .allowMaximize()
          .html([this.helpData])
          .setLayout('EXTRA_SMALL', 12)
          .setLayout('EXTRA_LARGE', 6)
          .hideFooter()
          .build());
      }
      else {
        throw new Error('No source added!');
      }
    };

    this.dialogButtonsBuilderRef.dialog.dialogState.topbarButtons.push(this.buttonConfig);
    return this.dialogButtonsBuilderRef;
  }
}
