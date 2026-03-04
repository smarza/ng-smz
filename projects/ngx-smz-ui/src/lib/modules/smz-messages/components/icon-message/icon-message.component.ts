/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'smz-icon-message',
  templateUrl: './icon-message.component.html',
  styleUrls: ['../../css/messages.css'],
  standalone: false
})
export class SmzIconMessageComponent implements OnInit {
    @Input() public icon: string;
    @Input() public message: string;
    @Input() public comment: string;
    constructor() { }

    public ngOnInit(): void {
    }

}
