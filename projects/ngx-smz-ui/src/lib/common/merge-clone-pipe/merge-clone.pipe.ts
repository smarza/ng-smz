import { Injectable, Pipe, PipeTransform } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { mergeClone } from '../utils/deep-merge';

@Pipe({
  name: 'mergeClone',
  standalone: false
})

@Injectable()
export class MergeClonePipe implements PipeTransform {

  public transform<T>(data: T | null, defaultData: T): T | null {
    if (data == null) {
      return data;
    }

    return mergeClone(defaultData, data) as T;
  }

}

@NgModule({
  imports: [
    CommonModule
  ],
  declarations: [MergeClonePipe],
  exports: [MergeClonePipe],
})
export class MergeClonePipeModule { }