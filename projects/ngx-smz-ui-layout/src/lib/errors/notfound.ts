import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ErrorPagesConfigService } from './errors-pages-service';
import { CommonModule } from '@angular/common';
import { SmzButtonComponent, SmzRippleDirective } from '@ngx-smz/ui-kit';

@Component({
  selector: 'app-notfound',
  standalone: true,
  imports: [CommonModule, RouterModule, SmzButtonComponent, SmzRippleDirective],
  template: `
  <div class="relative m-0 flex flex-wrap h-screen w-screen items-center justify-center overflow-hidden p-0">

    <div class="flex flex-wrap justify-center items-center w-full flex-none lg:w-6/12 h-full bg-surface-ground p-2">
      <div class="grid grid-cols-12 w-8/12 flex-none items-center gap-4 pb-2">
        <div class="col-span-12 p-0 text-[5em] font-bold leading-tight text-text-color min-w-0">{{ config.notfound.code }}</div>
        <div class="col-span-4 mb-[2em] w-[30%] rounded border-b-4 border-solid border-b-[#f44336] p-0 min-w-0"></div>
        <div class="col-span-12 mb-2 p-0 text-[1.4em] font-medium leading-relaxed text-text-color min-w-0">{{ config.notfound.title }}</div>
        <div class="col-span-12 mb-8 max-w-prose p-0 text-base font-medium leading-relaxed text-text-color min-w-0">{{ config.notfound.message }}</div>

        @for (link of config.notfound.links; track link.url) {
          <a
            [routerLink]="link.url"
            class="col-span-12 flex w-full items-center border-0 border-b border-solid border-surface-border py-6 last:border-b-0 no-underline min-w-0"
          >
            <span
              class="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border-2 border-solid border-primary-color text-primary-color"
            >
              <i class="text-2xl" [class]="link.icon"></i>
            </span>

            <span class="ml-6 flex min-w-0 flex-col">
              <span class="mb-0 block font-medium text-text-color lg:text-xl">{{ link.title }}</span>
              <span class="text-text-color-secondary lg:text-xl">{{ link.description }}</span>
            </span>
          </a>
        }

        <div class="col-span-12 flex flex-wrap items-center justify-start min-w-0 gap-2">
          @for (button of config.notfound.buttons; track button.url) {
            <button smzButton [label]="button.label" [routerLink]="button.url" (click)="button.command()" class="mt-8" [severity]="button.severity"></button>
          }
        </div>
      </div>
    </div>

    <div class="w-full flex-none m-0 p-0 lg:w-6/12">
      <img
        class="m-0 h-screen w-full object-cover p-0"
        [src]="config.notfound.backgroundPath"
        alt=""
      />
    </div>
  </div>
`
})
export class NotfoundPageComponent {
  public readonly config = inject(ErrorPagesConfigService).config();
}
