import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <h2 class="text-lg font-semibold mt-0 mb-2">Bem-vindo</h2>
    <p class="text-slate-600 m-0 mb-4">
      Esta aplicação é um demo de PWA usando apenas elementos e estilos nativos, com Tailwind CSS.
    </p>
    <p class="text-slate-500 text-sm m-0">
      O Service Worker está ativo em build de produção para cache e funcionamento offline.
    </p>
  `,
})
export class HomeComponent {}
