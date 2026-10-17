import { CommonModule } from '@angular/common';
import { Pipe, PipeTransform, NgModule } from '@angular/core';
import { SmzTemplate } from '../models/templates';
import { SetTemplateClasses } from './template-classes';

export { SetTemplateClasses } from './template-classes';

@Pipe({
  name: 'setTemplateClasses',
  standalone: false
})
export class SetTemplateClassesPipe implements PipeTransform {

  public transform(template: SmzTemplate, properties: string[], append: string[] = []): string {
    const stylesToAppend = append == null ? '' : append.filter(x => x != null).join(' ');
    return `${SetTemplateClasses(template, properties)} ${stylesToAppend}`;
  }
}

@NgModule({
  imports: [CommonModule],
  declarations: [SetTemplateClassesPipe],
  exports: [SetTemplateClassesPipe],
})
export class SmzTemplatesPipeModule { }
