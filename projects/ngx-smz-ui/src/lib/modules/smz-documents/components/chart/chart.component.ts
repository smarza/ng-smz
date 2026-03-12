/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Component, Input, OnInit } from '@angular/core';
import { SmzDocumentState } from '../../models/smz-document';
import { SmzDocumentConfig } from '../../models/smz-document-config';
import { SmzDocumentChart } from '../../models/smz-document-features';


@Component({
  selector: 'smz-document-chart',
  templateUrl: 'chart.component.html',
  standalone: false
})

export class SmzDocumentChartComponent implements OnInit {
  @Input() public data: SmzDocumentChart;
  @Input() public config: SmzDocumentConfig;
  @Input() public state: SmzDocumentState;
  public plugins = [
    {
      afterRender: function (c) {
        const ctx = c.ctx;
        ctx.save();
        ctx.globalCompositeOperation = 'destination-over';
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, c.width, c.height);
        ctx.restore();
      }
    }
  ];
  constructor() { }
  ngOnInit() {
  }
}