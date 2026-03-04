/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Component, OnInit, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'smz-info-date',
  templateUrl: './smz-info-date.component.html',
  styleUrls: ['./smz-info-date.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class SmzInfoDateComponent implements OnInit {
    @Input() public date: Date;
    @Input() public checkForDue = false;
    @Input() public checkForNew = false;
    @Input() public daysCount = 0;
    @Input() public format: 'shortDate' | 'short' = 'shortDate';

    constructor() { }

    public ngOnInit(): void {
    }

}
