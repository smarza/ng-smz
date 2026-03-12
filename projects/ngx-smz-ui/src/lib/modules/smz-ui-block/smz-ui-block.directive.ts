/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type, @angular-eslint/directive-selector */
import { Directive, ElementRef, OnInit, Input, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { SmzUiBlockService } from './smz-ui-block.service';
import { generateGUID } from '../../common/utils/guid-generator';

@Directive({
  selector: '[smzUiBlock]',
  host: {},
  standalone: false
})
export class SmzUiBlockDirective implements OnInit, OnDestroy {
  public key: string = generateGUID();
  @Input() public component: any;

  constructor(public el: ElementRef, private service: SmzUiBlockService, private cdr: ChangeDetectorRef) {
  }

  public ngOnInit(): void {

    this.component['getBlockableElement'] = (): HTMLElement => this.el.nativeElement;

    this.component['block'] = this.service.add(this.key, this.component);

    this.cdr.markForCheck();
  }

  public ngOnDestroy(): void {
    this.service.remove(this.key);
  }

}