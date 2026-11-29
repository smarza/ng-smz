/* eslint-disable max-len -- Tailwind classes in the template */
import { DOCUMENT, NgComponentOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, Injector, Type, computed, effect, inject, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SMZ_THEME_SCOPE_ATTRIBUTE, SmzButtonComponent, SmzSelectComponent, SmzTheme, SmzThemeMode, smzThemeCssBlocks } from '@ngx-smz/ui-kit';
import { SMZ_GALLERY_SCENE } from '../../smz-design-system/gallery/gallery.models';
import { SmzGalleryService } from '../../smz-design-system/gallery/gallery.service';
import { SmzThemeEditorService } from '../state/theme-editor.service';

interface PreviewColumn {
  mode: SmzThemeMode;
  label: string;
  scope: string;
}

interface PreviewInset {
  right: number;
  bottom: number;
}

const DEFAULT_ENTRY = 'button';

let nextPreview = 0;

/** CSS of one column: every variable of the theme in the mode of the column, whatever the mode of the page is. */
function columnCss(theme: SmzTheme, column: PreviewColumn): string {
  const blocks = smzThemeCssBlocks(theme, { full: true });
  const declarations = {
    ...blocks.light,
    ...(column.mode === 'dark' ? blocks.dark : {}),
    ...(theme.density === 'normal' ? {} : blocks.density[theme.density] ?? {}),
  };
  const lines = Object.entries(declarations).map(([name, value]) => `  ${name}: ${value};`);

  return `[${SMZ_THEME_SCOPE_ATTRIBUTE}="${column.scope}"] {\n${lines.join('\n')}\n}\n`;
}

/**
 * "Galeria" preview of the theme editor: one entry of the reference gallery (the one of the visual regression tests)
 * rendered twice with the theme in edit, light and dark side by side. It covers the app next to the panel; the
 * toolbar creates it under `<body>`, outside the panel, so it follows the theme in edit and not the pinned one.
 */
@Component({
  selector: 'smz-theme-editor-gallery-preview',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, NgComponentOutlet, SmzButtonComponent, SmzSelectComponent],
  host: {
    role: 'region',
    'aria-label': 'Prévia na galeria de referência',
    'data-smz-part': 'gallery-preview',
    class: 'fixed left-0 top-0 z-ui-theme-editor flex flex-col overflow-hidden bg-ui-surface-0 font-ui text-ui-fg',
    '[style.right.px]': 'inset().right',
    '[style.bottom.px]': 'inset().bottom',
  },
  template: `
    <header data-smz-theme-editor-ui="gallery-preview-header" class="flex flex-none flex-wrap items-center gap-3 border-b border-ui-line bg-ui-surface-1 px-4 py-2">
      <div class="mr-auto flex min-w-0 flex-col">
        <h2 class="m-0 text-ui-lg">Galeria de referência</h2>
        <p class="m-0 text-ui-sm text-ui-fg-muted">A mesma galeria dos testes de regressão visual, com o tema em edição, em claro e escuro.</p>
      </div>
      <ui-select class="w-64 max-w-full" ariaLabel="Componente da galeria" [filter]="true" filterPlaceholder="Buscar componente" optionLabel="label" optionValue="id" [options]="entries" [ngModel]="entryId()" (ngModelChange)="entryId.set($event)" />
      <button smzButton type="button" outlined size="sm" severity="secondary" icon="fa-solid fa-xmark" label="Voltar ao app" (click)="closed.emit()"></button>
    </header>

    <div class="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-2">
      @for (column of columns; track column.mode) {
        <section [attr.data-smz-theme-scope]="column.scope" [attr.data-smz-mode]="column.mode" [attr.data-smz-density]="density()" [attr.aria-label]="column.label" class="flex min-h-0 min-w-0 flex-col gap-4 overflow-auto border-r border-ui-line bg-ui-surface-0 p-4 text-ui-fg">
          <h3 class="m-0 text-ui-xs uppercase tracking-wide text-ui-fg-muted">{{ column.label }}</h3>
          @if (component(); as type) {
            <ng-container [ngComponentOutlet]="type" [ngComponentOutletInjector]="entryInjector" />
          } @else {
            <p class="m-0 text-ui-sm text-ui-fg-muted">{{ missing() ? 'Entrada não encontrada na galeria.' : 'Carregando a entrada da galeria…' }}</p>
          }
        </section>
      }
    </div>
  `,
})
export class SmzThemeEditorGalleryPreviewComponent {
  /** Panel of the editor: the preview takes the area of the viewport the panel leaves free. */
  public readonly anchor = input<HTMLElement | null>(null);
  public readonly closed = output<void>();

  protected readonly editor = inject(SmzThemeEditorService);
  private readonly gallery = inject(SmzGalleryService);
  private readonly document = inject(DOCUMENT);
  private readonly id = (nextPreview += 1);
  private readonly style: HTMLStyleElement = this.document.createElement('style');

  protected readonly columns: readonly PreviewColumn[] = [
    { mode: 'light', label: 'Claro', scope: `smz-gallery-preview-${this.id}-light` },
    { mode: 'dark', label: 'Escuro', scope: `smz-gallery-preview-${this.id}-dark` },
  ];
  protected readonly entries = this.gallery.entries.map((entry) => ({ id: entry.id, label: entry.label }));
  protected readonly entryId = signal<string>(this.gallery.find(DEFAULT_ENTRY)?.id ?? this.gallery.entries[0]?.id ?? '');
  protected readonly component = signal<Type<unknown> | null>(null);
  protected readonly missing = signal(false);
  protected readonly inset = signal<PreviewInset>({ right: 0, bottom: 0 });
  protected readonly density = computed(() => (this.editor.theme().density === 'normal' ? null : this.editor.theme().density));
  /** Entries read the scene from the gallery page; here it is always the default one (nothing opens over the page). */
  protected readonly entryInjector = Injector.create({
    providers: [{ provide: SMZ_GALLERY_SCENE, useValue: signal('default') }],
    parent: inject(Injector),
  });

  constructor() {
    this.style.setAttribute('data-smz-theme-editor-preview-style', String(this.id));
    this.document.head.appendChild(this.style);
    effect(() => {
      const theme = this.editor.theme();
      this.style.textContent = this.columns.map((column) => columnCss(theme, column)).join('\n');
    });
    effect(() => {
      const entry = this.gallery.find(this.entryId());
      this.component.set(null);
      this.missing.set(entry == null);
      if (entry == null) return;
      void entry.load().then((type) => {
        if (this.entryId() === entry.id) this.component.set(type);
      });
    });

    const view = this.document.defaultView;
    const measure = (): void => this.measure();
    let observer: ResizeObserver | null = null;
    effect((onCleanup) => {
      const anchor = this.anchor();
      this.measure();
      if (anchor == null || typeof ResizeObserver === 'undefined') return;
      observer = new ResizeObserver(measure);
      observer.observe(anchor);
      onCleanup(() => observer?.disconnect());
    });
    view?.addEventListener('resize', measure);
    inject(DestroyRef).onDestroy(() => {
      view?.removeEventListener('resize', measure);
      observer?.disconnect();
      this.style.remove();
    });
  }

  /** Leaves free the side (panel docked to the right) or the bottom (panel as a sheet) the editor panel occupies. */
  private measure(): void {
    const anchor = this.anchor();
    const view = this.document.defaultView;
    if (anchor == null || view == null || !anchor.isConnected) {
      this.inset.set({ right: 0, bottom: 0 });

      return;
    }
    const rect = anchor.getBoundingClientRect();
    const sheet = anchor.getAttribute('data-layout') === 'sheet';
    this.inset.set(sheet
      ? { right: 0, bottom: Math.max(0, view.innerHeight - rect.top) }
      : { right: Math.max(0, view.innerWidth - rect.left), bottom: 0 });
  }
}
