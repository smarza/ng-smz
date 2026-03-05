import { Component, Input, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { SmzFormsBehaviorsConfig } from '../../models/behaviors';
import { SmzCalendarControl } from '../../models/control-types';

@Component({
  selector: 'smz-calendar',
  templateUrl: './calendar.component.html',
  standalone: false
})
export class CalendarComponent implements OnInit {
    @Input() public input: SmzCalendarControl;
    @Input() public control: FormControl;
    @Input() public behaviors: SmzFormsBehaviorsConfig;

    public ngOnInit(): void {
    }

}
