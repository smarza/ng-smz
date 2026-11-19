/* eslint-disable @typescript-eslint/no-explicit-any -- control/form types */
/* eslint-disable @typescript-eslint/no-unsafe-assignment -- form/control access */
/* eslint-disable @typescript-eslint/no-unsafe-member-access -- control methods */
/* eslint-disable @typescript-eslint/no-unsafe-call -- control/splice */
/* eslint-disable @typescript-eslint/explicit-function-return-type -- moveItem */
/* eslint-disable @typescript-eslint/typedef -- moveItem params */
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, DestroyRef, inject, Input, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { Actions, ofActionDispatched, Store } from '@ngxs/store';
import { take } from 'rxjs/operators';
import { Confirmable } from '../../../smz-dialogs/decorators/confirmable.decorator';
import { DialogsActions } from '../../../smz-dialogs/state/dialogs/dialogs.actions';
import { SmzFormsBehaviorsConfig } from '../../models/behaviors';
import { SmzListControl } from '../../models/control-types';
import { SimpleEntity } from '../../../../../lib/common/models/simple-named-entity';
import { MustBeUnique } from '../../../../common/utils/custom-validations';
import { generateGUID } from '../../../../common/utils/guid-generator';
import { SmzListboxClickEvent } from '@ngx-smz/ui-kit';

@Component({
  selector: 'smz-input-list',
  templateUrl: './input-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class InputListComponent implements OnInit {
  @Input() public input: SmzListControl;
  @Input() public control: any;
  @Input() public behaviors: SmzFormsBehaviorsConfig;
  public current: string = null;
  public isInlineEditingEnabled = false;
  public editForm: UntypedFormGroup = null;
  private readonly destroyRef = inject(DestroyRef);
  constructor(private cdf: ChangeDetectorRef, private store: Store, private actions$: Actions, public fb: UntypedFormBuilder) {
  }

  public ngOnInit(): void {
    // A lista e desenhada a partir de `input.listBoxOptions`, nao do controle. Quando o valor do controle muda
    // por fora (descartar alteracoes, limpar, updateInputValue), reconstroi o estado interno para nao divergir.
    this.control?.valueChanges?.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((value: unknown) => {
      this.syncFromControl(value);
    });
  }

  private syncFromControl(value: unknown): void {
    const values: any[] = Array.isArray(value) ? value : [];

    if (JSON.stringify(values) === JSON.stringify(this.input.options ?? [])) return;

    this.input.options = [...values];
    this.input.listBoxOptions = values.map(x => ({ id: generateGUID(), name: x }));
    this.current = null;
    this.isInlineEditingEnabled = false;
    this.editForm = null;
    this.cdf.markForCheck();
  }

  public onClick(event: SmzListboxClickEvent): void {
    this.isInlineEditingEnabled = false;
    this.editForm = null;

    this.activateActions(event.option);
  }

  public refreshOptions(): void {
    this.input.options = this.input.listBoxOptions.map(x => x.name);
  }

  @Confirmable('Deseja realmente excluir esse item ?', 'Exclusão')
  public askBeforeRemove(option: SimpleEntity<any>): void {
    this.remove(option);
  }

  public remove(option: SimpleEntity<any>): void {
    // remove element from options
    this.input.listBoxOptions = this.input.listBoxOptions.filter(x => x !== option);

    // update new list to control
    this.updateControl();
  }

  public onSort(): void {
    this.input.listBoxOptions = this.input.listBoxOptions.sort((a, b) => (a.name > b.name) ? 1 : -1);

    // update new list to control
    this.updateControl();
  }

  @Confirmable('Deseja realmente excluir todos os itens da lista ?', 'Exclusão')
  public onClear(): void {
    this.input.listBoxOptions = [];

    // update new list to control
    this.updateControl();
  }

  public activateActions(option: SimpleEntity<any>): void {

    if (this.current != null) {
      this.editForm = this.createEditForm(option.name);
    }
    else {
      this.editForm = null;
    }

    // update interface
    this.cdf.markForCheck();
  }

  public moveUp(option: SimpleEntity<any>): void {
    const currentIndex = this.input.listBoxOptions.findIndex(x => x.id === option.id);

    if (currentIndex > 0) {
      // move element one position up
      move(this.input.listBoxOptions, currentIndex, currentIndex - 1);

      // update new list to control
      this.updateControl();
    }
  }

  public moveDown(option: SimpleEntity<any>): void {
    const currentIndex = this.input.listBoxOptions.findIndex(x => x.id === option.id);

    if (currentIndex < this.input.listBoxOptions.length) {
      // move element one position up
      move(this.input.listBoxOptions, currentIndex, currentIndex + 1);

      // update new list to control
      this.updateControl();
    }
  }

  public updateControl(): void {
    this.refreshOptions();
    this.control.setValue(this.input.options);

    // update interface
    this.cdf.markForCheck();
  }

  public onEdit(option: SimpleEntity<any>): void {
    switch (this.input.editMode) {
    case 'dialog':
      this.editWithDialog(option);
      break;

    case 'inline':
      // Monta o estado aqui: nao depende de `onClick` ter rodado antes nem da ordem de eventos do listbox.
      this.current = option as any;
      this.editForm = this.createEditForm(option.name);
      this.isInlineEditingEnabled = true;
      this.cdf.markForCheck();
      break;

    default:
      break;
    }
  }

  public editWithDialog(option: SimpleEntity<any>): void {

    this.actions$.pipe(ofActionDispatched(DialogsActions.ShowInputListCreationCrudDialogSuccess), take(1)).subscribe((event: { isValid: boolean, option?: string, value?: string }) => {
      if (event.isValid) {
        this.confirmEdit(option, event.value);
      }
    });

    this.store.dispatch(new DialogsActions.ShowInputListCreationCrudDialog('Editar', this.input, option.name));

  }

  public onConfirmInlineEditing(option: SimpleEntity<any>): void {

    const value = this.editForm.get('value').value;

    this.confirmEdit(option, value);
    this.isInlineEditingEnabled = false;
    this.editForm = null;
  }

  public onInlineEditorEnter(event: Event, option: SimpleEntity<any>): void {
    event.preventDefault();

    if (this.editForm?.valid) {
      this.onConfirmInlineEditing(option);
    }
  }

  public confirmEdit(old: SimpleEntity<any>, newName: string): void {
    // add new item
    const index = this.input.listBoxOptions.findIndex(x => x.name === old.name);
    this.input.listBoxOptions[index].name = newName;

    this.input.listBoxOptions = [...this.input.listBoxOptions];
    this.current = newName;

    // update new list to control
    this.updateControl();
  }

  public cancelEdit(): void {
    this.isInlineEditingEnabled = false;
    this.editForm = null;
  }

  public onAdd(): void {

    this.actions$.pipe(ofActionDispatched(DialogsActions.ShowInputListCreationCrudDialogSuccess), take(1)).subscribe((event: { isValid: boolean, option?: string, value?: any }) => {
      if (event.isValid) {
        // add new item
        if (this.input.crud?.insertAtBeginning) {
          this.input.listBoxOptions = [{ id: generateGUID(), name: event.value }, ...this.input.listBoxOptions];
        }
        else {
          this.input.listBoxOptions = [...this.input.listBoxOptions, { id: generateGUID(), name: event.value }];
        }

        this.current = event.value;
        // update new list to control
        this.updateControl();
      }
    });

    this.store.dispatch(new DialogsActions.ShowInputListCreationCrudDialog('Criar', this.input, ''));

  }

  public onAddInBatch(): void {

    this.actions$.pipe(ofActionDispatched(DialogsActions.ShowInputListBatchCreationCrudDialogSuccess), take(1)).subscribe((event: { isValid: boolean, values?: string[] }) => {
      if (event.isValid) {
        // add new item
        if (this.input.crud?.insertAtBeginning) {
          this.input.listBoxOptions = [...event.values.map(x => ({ id: generateGUID(), name: x })), ...this.input.listBoxOptions];
        }
        else {
          this.input.listBoxOptions = [...this.input.listBoxOptions, ...event.values.map(x => ({ id: generateGUID(), name: x }))];
        }

        this.current = event.values[0];
        // update new list to control
        this.updateControl();
      }
    });

    this.store.dispatch(new DialogsActions.ShowInputListBatchCreationCrudDialog('Criar Multiplos', this.input));

  }

  public createEditForm(defaultValue: string): UntypedFormGroup {

    const form: UntypedFormGroup = new UntypedFormGroup({
      value: new UntypedFormControl(defaultValue, [Validators.required, MustBeUnique(this.input.options)]),
    });

    return form;
  }

}

function move(input, from, to) {
  let numberOfDeletedElm = 1;

  const elm = input.splice(from, numberOfDeletedElm)[0];

  numberOfDeletedElm = 0;

  input.splice(to, numberOfDeletedElm, elm);
}

