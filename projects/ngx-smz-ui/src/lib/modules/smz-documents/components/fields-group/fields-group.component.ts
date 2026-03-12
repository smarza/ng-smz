/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Component, Input, OnInit } from '@angular/core';
import { SmzDocumentConfig } from '../../models/smz-document-config';
import { SmzDocumentFieldsGroup } from '../../models/smz-document-features';

@Component({
  selector: 'smz-document-fields-group',
  templateUrl: 'fields-group.component.html',
  standalone: false
})

export class SmzDocumentFieldsGroupComponent implements OnInit {
  @Input() public data: SmzDocumentFieldsGroup;
  @Input() public config: SmzDocumentConfig;
  constructor() { }
  ngOnInit() { }
}