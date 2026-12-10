/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { NgStyle } from '@angular/common';
import { Component, Input, OnChanges, Self, ChangeDetectorRef, SimpleChanges } from '@angular/core';
import { SmzDocumentState } from '../../models/smz-document';
import { SmzDocumentFeatureDefinitions } from '../../models/smz-document-features';

@Component({
  selector: 'smz-ui-document',
  templateUrl: 'smz-document.component.html',
  providers: [NgStyle],
  standalone: false
})

export class SmzDocumentComponent implements OnChanges {
  @Input() public state: SmzDocumentState;
  public featureDefinitions = SmzDocumentFeatureDefinitions;
  constructor(@Self() private ngStyle: NgStyle, private cdr: ChangeDetectorRef) { }

  ngOnChanges(changes: SimpleChanges) {
    // Sem estado (por exemplo, o builder do app lançou antes do build) o componente não renderiza nada.
    if (changes['state'] && this.state?.globals?.font != null) {
      this.updateHostClasses({ 'font-size': this.state.globals.font.scale });
    }
  }

  private updateHostClasses(data: { [name: string]: string }): void {

    // Propaga a nova classe de estilos para o elemento html do component
    this.ngStyle.ngStyle = data;
    this.ngStyle.ngDoCheck();
  }

  public onFileSent(file: File): void {
    console.log('onFileSent', file);
  }

}