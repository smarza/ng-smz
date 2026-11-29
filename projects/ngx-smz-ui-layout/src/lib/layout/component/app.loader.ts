import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ApplicationSelectors } from '@ngx-smz/core';
import { Store } from '@ngxs/store';
import { Observable, catchError, distinctUntilChanged, map, of } from 'rxjs';
import { SMZ_UI_LAYOUT_CONFIG } from '../../config/provide';
import { LayoutLoaderService } from '../service/layout-loader.service';

/** Desenho do indicador do loader: grade de nove cubos ou quadrado girando. */
export type LayoutLoaderType = 'cube' | 'square';

/** Loader montado pela casca (`configureSmzUILayout().withLoader(...)`). */
export interface LayoutLoader {
  /** Desenho do indicador. Padrão: `cube`. */
  type?: LayoutLoaderType;
  /** Título ao lado do indicador. Padrão: `Carregando...`. */
  title?: string;
  /** Mensagem abaixo do título. Padrão: `Aguarde por favor`. */
  message?: string;
  /** Prazo (ms) para o loader inicial se esconder sozinho se a primeira navegação não terminar. Sem prazo por padrão. */
  timeout?: number;
}

const CUBES = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const SEGMENTS = [1, 2, 3, 4];

/**
 * Loader da casca: cobre a tela enquanto o app inicia (até a primeira navegação terminar), enquanto o carregamento
 * global do `@ngx-smz/core` está ligado (`ApplicationSelectors.globalIsLoading`) e sempre que o app chama
 * `LayoutLoaderService.show()`. As fontes somam: o loader fica visível enquanto qualquer uma o pede. Usa a tela de
 * pré-carregamento de `_preloading.scss` com uma caixa no centro: na carga inicial com `layout.preloader.background`
 * (`data-state="initial"`), depois dela com a camada translúcida `layout.preloader.overlay.background`
 * (`data-state="overlay"`), sempre bloqueando cliques.
 */
@Component({
  selector: 'app-loader',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (loaderService.visible()) {
      <div class="preloader preloader-shell" role="status" aria-live="polite" data-smz-part="loader" [attr.data-type]="type()" [attr.data-state]="loaderService.overlay() ? 'overlay' : 'initial'">
        <div class="preloader-box" data-smz-part="box">
          <div class="preloader-spinner" data-smz-part="spinner" aria-hidden="true">
            @if (type() === 'square') {
              <div class="preloader-square">
                @for (segment of segments; track segment) {
                  <div class="preloader-square-holder"><div class="preloader-square-segment"></div></div>
                }
              </div>
            }
            @else {
              <div class="preloader-cube-grid">
                @for (cube of cubes; track cube) {
                  <div class="preloader-cube"></div>
                }
              </div>
            }
          </div>
          <div class="preloader-text">
            <span class="preloader-title" data-smz-part="title">{{ title() }}</span>
            <span class="preloader-message" data-smz-part="message">{{ message() }}</span>
          </div>
        </div>
      </div>
    }
  `,
})
export class AppLoader {
  protected readonly loaderService = inject(LayoutLoaderService);

  protected readonly cubes = CUBES;

  protected readonly segments = SEGMENTS;

  private readonly config = inject(SMZ_UI_LAYOUT_CONFIG).loader;

  protected readonly type = computed<LayoutLoaderType>(() => (this.config?.().type === 'square' ? 'square' : 'cube'));

  protected readonly title = computed(() => this.config?.().title ?? 'Carregando...');

  protected readonly message = computed(() => this.config?.().message ?? 'Aguarde por favor');

  constructor() {
    this.loaderService.startInitial(this.config?.().timeout);
    this.followGlobalLoading();
  }

  /**
   * Segue o carregamento global do `@ngx-smz/core` (`ApplicationSelectors.globalIsLoading`, ligado por
   * `ApplicationActions.StartGlobalLoading` e desligado por `StopGlobalLoading`, que o interceptor de requisições
   * pendentes despacha para as requisições com `loadingBehavior: 'global'`). A inscrição vive só enquanto a casca monta
   * o loader. Sem a store do NGXS ou sem o estado `application` registrado, o loader segue só com as outras fontes.
   */
  private followGlobalLoading(): void {
    const destroyRef = inject(DestroyRef);

    let globalIsLoading: Observable<boolean> | undefined;
    try {
      globalIsLoading = inject(Store, { optional: true })?.select(ApplicationSelectors.globalIsLoading);
    }
    catch {
      // Store do NGXS sem `provideStore()`/`NgxsModule.forRoot()`: sem a fonte global.
      return;
    }
    if (globalIsLoading == null) return;

    destroyRef.onDestroy(() => this.loaderService.setGlobal(false));

    globalIsLoading
      .pipe(
        map((loading) => loading === true),
        catchError(() => of(false)),
        distinctUntilChanged(),
        takeUntilDestroyed(destroyRef),
      )
      .subscribe((loading) => this.loaderService.setGlobal(loading));
  }
}
