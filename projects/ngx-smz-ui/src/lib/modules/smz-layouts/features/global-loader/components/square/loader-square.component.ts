/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'smz-ui-loader-square',
  templateUrl: './loader-square.component.html',
  styleUrls: ['./loader-square.component.scss'],
  standalone: false
})
export class LoaderSquareComponent implements OnInit {
  @Input() public title = '';
  @Input() public message = '';
  @Input() public width = '230px';
  constructor() { }

  public ngOnInit(): void {
    this.calculateWidth();
  }

  public calculateWidth(): void {

    const characters = this.message.length;

    if (characters <= 18) return;

    this.width = `${Math.round((characters * 160) / 18)}px`;
  }
}
