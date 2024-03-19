import { Injectable, Inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class UiInitializationService {
  constructor(@Inject(DOCUMENT) private document: Document) {
    this.addBodyClasses();
  }

  private addBodyClasses(): void {
    // Adiciona as classes ao body
    this.document.body.classList.add('mat-typography', 'mat-app-background');
  }
}
