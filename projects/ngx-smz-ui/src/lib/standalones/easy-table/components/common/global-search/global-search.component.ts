/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { ChangeDetectionStrategy, Component, inject, DestroyRef, Input, OnInit } from '@angular/core';
import { debounceTime, Subject } from 'rxjs';
import { SmzEasyTableState } from '../../../models/smz-easy-table-state';
import { TableDataSourceService } from '../../../services/table-data-source.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'et-global-search',
  template: `
  <ui-icon-field class="p-input-icon-left w-full p-input-icon-right">
    <ui-input-icon styleClass="fa-solid fa-magnifying-glass"></ui-input-icon>
    <input class="w-full" type="text" smzInputText [placeholder]="state.locale.globalSearch.placeholder" [(ngModel)]="value" (ngModelChange)="onSearchChange($event)"/>
    @if (value != null && value !== '') {
      <i class="fa-solid fa-xmark cursor-pointer" (click)="clear()"></i>
    }
    @if (value == null || value === '') {
      <i class=""></i>
    }
  </ui-icon-field>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})

export class GlobalSearchComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  @Input() public state: SmzEasyTableState;
  @Input() public dataSource: TableDataSourceService;
  public value: string;
  private dataChanged = new Subject<string>();

  public ngOnInit(): void {
    this.dataChanged
      .pipe(takeUntilDestroyed(this.destroyRef), debounceTime(this.state.globalSearch.interval))
      .subscribe((value) => {
        this.dataSource.executeGlobalSearch(value, true);
      });
  }

  public onSearchChange(event: any): void {
    this.dataChanged.next(event);
  }

  public clear(): void {
    this.value = '';
    this.onSearchChange('');
  }


}