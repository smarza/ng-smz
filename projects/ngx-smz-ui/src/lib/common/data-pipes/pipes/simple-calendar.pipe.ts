import { Injectable, Pipe, PipeTransform } from '@angular/core';
import moment from 'moment';

@Pipe({
  name: 'simpleCalendar',
  standalone: false
})

@Injectable()
export class SimpleCalendarPipe implements PipeTransform {

  public transform(data: Date, method: 'fromNow' | 'calendar'): string {
    switch (method) {
    case 'fromNow':
      return moment(data).fromNow();

    case 'calendar':
      return moment(data).calendar();

    default:
      return '-';
    }
  }

}
