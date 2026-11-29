import { Pipe, PipeTransform } from '@angular/core';
import { SmzTableColumn } from '../models/table-column';
import { computeFooterValue, formatFooterValue } from '../models/table-footer';

@Pipe({
  name: 'tableFooter',
  standalone: false
})
export class SmzTableFooterPipe implements PipeTransform {
  public transform(column: SmzTableColumn, items: unknown[] | null | undefined): string {
    return formatFooterValue(column, computeFooterValue(column, items));
  }
}
