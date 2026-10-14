import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ErrorPagesConfigService } from './errors-pages-service';
import { CommonModule } from '@angular/common';
import { SmzButtonComponent, SmzRippleDirective } from '@ngx-smz/ui-kit';

@Component({
  selector: 'app-access',
  standalone: true,
  imports: [CommonModule, SmzButtonComponent, RouterModule, SmzRippleDirective, SmzButtonComponent],
  template: `
  <div class="relative m-0 grid h-screen w-screen items-center justify-center overflow-hidden p-0">

    <div class="grid justify-center items-center col-12 lg:col-6 grid-nogutter h-full bg-surface-ground">
      <div class="grid col-8 items-center">
        <div class="col-12 p-0 text-[5em] font-bold leading-tight text-text-color">{{ config.access.title }}</div>
        <div class="col-4 mb-[2em] w-[30%] rounded border-b-4 border-solid border-b-[#f44336] p-0"></div>
        <div class="col-12 mb-[2em] max-w-prose p-0 text-[1.4em] font-medium leading-relaxed text-text-color">{{ config.access.message }}</div>
        <div class="grid grid-nogutter items-center justify-start gap-2">
          @for (button of config.access.buttons; track button) {
            <button smzButton [label]="button.label" [routerLink]="button.url" (click)="button.command()" class="mt-8" [severity]="button.severity"></button>
          }
        </div>
      </div>
    </div>

    <div class="col-12 m-0 p-0 lg:col-6">
      <img class="m-0 h-screen w-full object-cover p-0" [src]="config.access.backgroundPath" alt="" />
    </div>
  </div>
`
})
export class AccessPageComponent {
  public readonly config = inject(ErrorPagesConfigService).config();
}
