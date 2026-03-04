/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Component, Input, OnInit } from '@angular/core';
import { ValidationErrors } from '@angular/forms';
import { ValidationMessage } from '../../../smz-forms/models/advanced';

@Component({
  selector: 'smz-table-validation-messages',
  templateUrl: './validation-messages.component.html',
  standalone: false
})
export class SmzTableValidationMessagesComponent implements OnInit {
    @Input() public errors: ValidationErrors;
    @Input() public messages: ValidationMessage[];
    @Input() public isFormInvalid: boolean;
    @Input() public isFormDirty: boolean;

    constructor() { }

    public ngOnInit(): void {
    }

}
