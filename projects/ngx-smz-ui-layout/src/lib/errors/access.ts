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
  <div class="relative m-0 flex flex-wrap h-screen w-screen items-center justify-center overflow-hidden p-0">

    <div class="flex flex-wrap justify-center items-center w-full flex-none lg:w-6/12 h-full bg-ui-layout-errors p-2">
      <div class="flex flex-wrap w-8/12 flex-none items-center -mt-2 -mx-2">
        <div class="w-full flex-none p-0 text-ui-layout-errors-title-size font-ui-layout-errors-title leading-tight text-ui-layout-errors">{{ config.access.title }}</div>
        <div class="w-4/12 flex-none mb-ui-layout-errors-accent w-ui-layout-errors-accent rounded-ui-layout-errors-accent border-b-ui-layout-errors-accent-width border-solid border-b-ui-layout-errors-accent p-0"></div>
        <div class="w-full flex-none mb-ui-layout-errors-subtitle max-w-prose p-0 text-ui-layout-errors-subtitle-size font-ui-layout-errors-subtitle leading-relaxed text-ui-layout-errors">{{ config.access.message }}</div>
        <div class="flex flex-wrap items-center justify-start gap-2">
          @for (button of config.access.buttons; track button) {
            <button smzButton [label]="button.label" [routerLink]="button.url" (click)="button.command()" class="mt-8" [severity]="button.severity"></button>
          }
        </div>
      </div>
    </div>

    <div class="w-full flex-none m-0 p-0 lg:w-6/12">
      <img class="m-0 h-screen w-full object-cover p-0" [src]="config.access.backgroundPath" alt="" />
    </div>
  </div>
`
})
export class AccessPageComponent {
  public readonly config = inject(ErrorPagesConfigService).config();
}
