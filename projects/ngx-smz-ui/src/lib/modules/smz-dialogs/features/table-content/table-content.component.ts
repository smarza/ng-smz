import { Component, ViewEncapsulation, Input, ChangeDetectionStrategy } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { SmzTableState } from '../../../smz-tables/models/table-state';

@Component({
  selector: 'smz-table-content',
  templateUrl: './table-content.component.html',
  styleUrls: ['./table-content.component.scss'],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class TableContentComponent {
    @Input() public items$: Observable<unknown[]>;
    @Input() public state: SmzTableState;
    /** Validade informada pela tabela (que pode trabalhar com uma copia de `state`); `null` ate a primeira mudanca. */
    public tableValid: boolean | null = null;
    public get isValid(): boolean {
      return this.state == null ? true : (this.tableValid ?? this.state.isValid);
    }
    public onValidationError$: BehaviorSubject<boolean | null> = new BehaviorSubject<boolean | null>(null);

}
