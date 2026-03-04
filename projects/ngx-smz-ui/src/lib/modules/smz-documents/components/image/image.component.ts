/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Component, Input, OnInit, ChangeDetectorRef } from '@angular/core';
import { SmzDocumentConfig } from '../../models/smz-document-config';
import { SmzDocumentImage } from '../../models/smz-document-features';

@Component({
  selector: 'smz-document-image',
  templateUrl: 'image.component.html',
  standalone: false
})

export class SmzDocumentImageComponent implements OnInit {
  @Input() public data: SmzDocumentImage;
  @Input() public config: SmzDocumentConfig;
  public base64: string;
  constructor(private cdf: ChangeDetectorRef) { }
  ngOnInit() {
    this.toDataURL(this.data.image.src, (dataUrl) => {
      this.base64 = dataUrl;
      this.cdf.markForCheck();
    });
  }

  toDataURL(url, callback) {
    const xhr = new XMLHttpRequest();
    xhr.onload = function () {
      const reader = new FileReader();
      reader.onloadend = function () {
        callback(reader.result);
      };
      reader.readAsDataURL(xhr.response);
    };
    xhr.open('GET', url);
    xhr.responseType = 'blob';
    xhr.send();
  }
}
