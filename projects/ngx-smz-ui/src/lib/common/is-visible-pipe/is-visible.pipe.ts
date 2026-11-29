import { Injectable, Pipe, PipeTransform } from '@angular/core';

import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SmzUiMenuItem } from '@ngx-smz/ui-kit';

@Pipe({
  name: 'isVisible',
  standalone: false
})

@Injectable()
export class IsVisiblePipe implements PipeTransform {

  public transform(items: SmzUiMenuItem[]): SmzUiMenuItem[] {
    if (items == null || items.length === 0) return [];

    return items.filter(x => x.visible !== false);
  }

}

@NgModule({
  imports: [
    CommonModule
  ],
  declarations: [IsVisiblePipe],
  exports: [IsVisiblePipe],
})
export class IsVisiblePipeModule { }