import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ThemeManagerComponent } from './theme-manager.component';
import { SmzTemplateDirective } from '@ngx-smz/ui-kit';

/** @deprecated Troca de tema por folha de estilo do PrimeNG, fora do contrato de tema do Design System (ADR 0001). Use o arquivo de tema (`defineSmzTheme`, `SmzThemeService`). Sai na 22.0. */
@NgModule({
  declarations: [ThemeManagerComponent],
  imports: [
    CommonModule,
    SmzTemplateDirective,
  ],
  exports: [ThemeManagerComponent]
})
export class SmzThemeManagerModule { }
