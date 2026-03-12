import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <h2 class="text-lg font-semibold mt-0 mb-2">Sobre</h2>
    <p class="text-slate-600 m-0">
      Demo de PWA com Angular, Tailwind e UI exclusivamente nativa (sem bibliotecas de componentes).
    </p>
  `,
})
export class AboutComponent {}
