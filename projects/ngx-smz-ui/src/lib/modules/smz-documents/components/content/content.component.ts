/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Component, Input, OnInit, ViewEncapsulation } from '@angular/core';
import { SmzDocumentContent, SmzDocumentState } from '../../models/smz-document';
import { SmzDocumentConfig } from '../../models/smz-document-config';
import { SmzDocumentFeatureDefinitions } from '../../models/smz-document-features';

@Component({
  selector: 'smz-document-content',
  templateUrl: 'content.component.html',
  styleUrls: ['content.component.scss'],
  encapsulation: ViewEncapsulation.None,
  standalone: false
})

export class SmzDocumentContentComponent implements OnInit {
  @Input() public data: SmzDocumentContent;
  @Input() public config: SmzDocumentConfig;
  @Input() public state: SmzDocumentState;
  @Input() public isDebug: boolean;
  public featureDefinitions = SmzDocumentFeatureDefinitions;
  constructor() { }
  ngOnInit() { }

}