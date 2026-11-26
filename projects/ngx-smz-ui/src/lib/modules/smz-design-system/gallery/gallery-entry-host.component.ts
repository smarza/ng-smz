import { NgComponentOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, ElementRef, Injector, Type, computed, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { SMZ_GALLERY_SCENE } from './gallery.models';
import { SmzGalleryService } from './gallery.service';
import { SMZ_GALLERY_DEFAULT_SCENE } from './manifest/gallery-manifest.models';

/**
 * Página de uma entrada da galeria (`/<id>?scene=<cena>`).
 *
 * Depois de renderizar a entrada, clica em cada `[data-smz-auto-click]` (abre os overlays da cena) e marca
 * `data-smz-gallery-ready`, que é o sinal que a captura automática espera.
 */
const ROUND_MS = 50;
const QUIET_ROUNDS = 3;
const MAX_ROUNDS = 40;

@Component({
  selector: 'smz-gallery-entry-host',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgComponentOutlet],
  host: {
    class: 'flex flex-col gap-6 font-ui text-ui-fg',
    'data-smz-gallery-entry': '',
    '[attr.data-smz-gallery-id]': 'id()',
    '[attr.data-smz-gallery-scene]': 'scene()',
    '[attr.data-smz-gallery-ready]': 'ready() ? "" : null',
    '[attr.data-smz-gallery-missing]': 'ready() && entry() == null ? "" : null',
  },
  template: `
    @if (entry(); as current) {
      <h2 class="m-0 text-ui-lg">{{ current.label }}</h2>
      @if (component(); as type) {
        <ng-container [ngComponentOutlet]="type" [ngComponentOutletInjector]="entryInjector" />
      }
    } @else {
      <p class="m-0 text-ui-sm text-ui-fg-muted">Entrada não encontrada: {{ id() }}</p>
    }
  `,
})
export class SmzGalleryEntryHostComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly gallery = inject(SmzGalleryService);
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly params = toSignal(this.route.paramMap);
  private readonly query = toSignal(this.route.queryParamMap);

  protected readonly id = computed(() => this.params()?.get('id') ?? '');
  protected readonly scene = computed(() => this.query()?.get('scene') ?? SMZ_GALLERY_DEFAULT_SCENE);
  protected readonly entry = computed(() => this.gallery.find(this.id()));
  protected readonly component = signal<Type<unknown> | null>(null);
  protected readonly ready = signal(false);
  protected readonly entryInjector = Injector.create({
    providers: [{ provide: SMZ_GALLERY_SCENE, useValue: this.scene }],
    parent: inject(Injector),
  });

  constructor() {
    effect(() => {
      const entry = this.entry();
      this.scene();
      this.ready.set(false);
      this.component.set(null);
      if (entry == null) {
        this.ready.set(true);

        return;
      }
      void entry.load().then((type) => {
        this.component.set(type);
        this.settle(0, 0);
      });
    });
  }

  /**
   * Clica em cada `[data-smz-auto-click]` ainda não clicado e marca a entrada como pronta quando passam
   * `QUIET_ROUNDS` voltas sem alvo novo. Os alvos podem aparecer depois da primeira renderização (tabela que
   * monta as linhas a partir do estado, alvo interno marcado pela entrada em `afterEveryRender`).
   * setTimeout e não requestAnimationFrame, que não dispara em aba em segundo plano.
   */
  private settle(round: number, quiet: number): void {
    setTimeout(() => {
      const targets = this.element.nativeElement.querySelectorAll<HTMLElement>('[data-smz-auto-click]:not([data-smz-auto-clicked])');
      targets.forEach((target) => {
        target.setAttribute('data-smz-auto-clicked', '');
        target.click();
      });
      const nextQuiet = targets.length === 0 ? quiet + 1 : 0;
      if (nextQuiet >= QUIET_ROUNDS || round >= MAX_ROUNDS) this.ready.set(true);
      else this.settle(round + 1, nextQuiet);
    }, ROUND_MS);
  }
}
