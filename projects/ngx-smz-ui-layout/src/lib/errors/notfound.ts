import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';
import { ErrorPagesConfigService } from './errors-pages-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-notfound',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonModule, RippleModule],
  template: `
  <div class="relative m-0 grid h-screen w-screen items-center justify-center overflow-hidden p-0">

    <div class="grid justify-center items-center col-12 lg:col-6 grid-nogutter h-full bg-surface-ground">
      <div class="grid col-8 items-center">
        <div class="col-12 p-0 text-[5em] font-bold leading-tight text-text-color">{{ config.notfound.code }}</div>
        <div class="col-4 mb-[2em] w-[30%] rounded border-b-4 border-solid border-b-[#f44336] p-0"></div>
        <div class="col-12 mb-2 p-0 text-[1.4em] font-medium leading-relaxed text-text-color">{{ config.notfound.title }}</div>
        <div class="col-12 mb-8 max-w-prose p-0 text-base font-medium leading-relaxed text-text-color">{{ config.notfound.message }}</div>

        @for (link of config.notfound.links; track link.url) {
          <a
            [routerLink]="link.url"
            class="col-12 flex w-full items-center border-0 border-b border-solid border-surface-border py-6 last:border-b-0 no-underline"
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

        <div class="col-12 grid grid-nogutter items-center justify-start gap-2">
          @for (button of config.notfound.buttons; track button.url) {
            <p-button
              [label]="button.label"
              [routerLink]="button.url"
              (onClick)="button.command()"
              class="mt-8"
              [severity]="button.severity"
            />
          }
        </div>
      </div>
    </div>

    <div class="col-12 m-0 p-0 lg:col-6">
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
