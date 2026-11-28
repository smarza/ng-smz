/* eslint-disable max-len -- Tailwind classes in the template */
import { DOCUMENT } from '@angular/common';
import { ApplicationRef, ChangeDetectionStrategy, Component, ComponentRef, DestroyRef, ElementRef, EnvironmentInjector, Injector, computed, createComponent, effect, inject, signal, untracked } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SmzButtonComponent, SmzDensity, SmzSelectButtonComponent, SmzThemeMode, SmzThemeService, SmzTooltipDirective } from '@ngx-smz/ui-kit';
import { smzThemeEditorContrastFailures, smzThemeEditorContrastPairs } from '../shared/theme-editor-contrast';
import type { SmzThemeEditorGalleryPreviewComponent } from '../preview/theme-editor-gallery-preview.component';
import { SmzThemeEditorService } from '../state/theme-editor.service';

/** Where the theme in edit is looked at: the app itself, or the reference gallery in light and dark side by side. */
export type SmzThemeEditorPreviewTarget = 'app' | 'gallery';

interface ToolbarOption<T> {
  value: T;
  label: string;
}

const SCALE_MIN = 0.8;
const SCALE_MAX = 1.3;
const SCALE_STEP = 0.05;

/**
 * Bar between the header and the tabs of the theme editor: mode, preset, density, base scale and preview target,
 * each label on the same line as its control (three rows in the docked panel).
 * Mode goes to `SmzThemeService`; density and scale go through the editor service, so they are part of the draft.
 * The "Galeria" preview is a separate component, loaded on demand and placed under `<body>`, outside the panel.
 */
@Component({
  selector: 'smz-theme-editor-toolbar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, SmzButtonComponent, SmzSelectButtonComponent, SmzTooltipDirective],
  host: { class: 'contents' },
  template: `
    <div data-smz-part="toolbar" role="toolbar" aria-label="Modo, densidade, escala e prévia" class="flex flex-none flex-wrap items-center gap-ui-theme-editor-toolbar border-b border-ui-theme-editor-toolbar bg-ui-theme-editor-toolbar px-ui-theme-editor-toolbar-x py-ui-theme-editor-toolbar-y">
      <div role="group" aria-label="Modo" data-smz-part="toolbar-mode" class="flex flex-none items-center gap-2">
        <span aria-hidden="true" class="flex-none whitespace-nowrap text-ui-xs uppercase tracking-wide text-ui-fg-muted">Modo</span>
        <ui-select-button size="sm" optionLabel="label" optionValue="value" [allowEmpty]="false" [options]="modes" [ngModel]="mode()" (ngModelChange)="setMode($event)" />
      </div>

      <div data-smz-part="toolbar-preset" class="flex min-w-0 flex-none items-center gap-2">
        <span aria-hidden="true" class="flex-none whitespace-nowrap text-ui-xs uppercase tracking-wide text-ui-fg-muted">Preset</span>
        <button smzButton type="button" outlined size="sm" severity="secondary" smzTooltip="Trocar de preset" [attr.aria-label]="'Preset ' + preset() + ': trocar de preset'" [label]="preset()" (click)="editor.selectTab('presets')"></button>
      </div>

      <div role="group" aria-label="Densidade" data-smz-part="toolbar-density" class="flex flex-none items-center gap-2">
        <span aria-hidden="true" class="flex-none whitespace-nowrap text-ui-xs uppercase tracking-wide text-ui-fg-muted">Densidade</span>
        <ui-select-button size="sm" optionLabel="label" optionValue="value" [allowEmpty]="false" [options]="densities" [ngModel]="density()" (ngModelChange)="setDensity($event)" />
      </div>

      <label data-smz-part="toolbar-scale" class="flex h-control-sm min-w-44 max-w-72 flex-1 items-center gap-2">
        <span class="flex-none whitespace-nowrap text-ui-xs uppercase tracking-wide text-ui-fg-muted">Escala base</span>
        <input type="range" class="min-w-0 flex-1 accent-ui-primary" aria-label="Escala base" [min]="scaleMin" [max]="scaleMax" [step]="scaleStep" [value]="scale()" (input)="previewScale($event)" (change)="commitScale($event)" />
        <output class="min-w-8 flex-none font-ui-mono text-ui-xs text-ui-fg">{{ scaleText() }}</output>
      </label>

      <div role="group" aria-label="Prévia" data-smz-part="toolbar-preview" class="flex flex-none items-center gap-2">
        <span aria-hidden="true" class="flex-none whitespace-nowrap text-ui-xs uppercase tracking-wide text-ui-fg-muted">Prévia</span>
        <ui-select-button size="sm" optionLabel="label" optionValue="value" [allowEmpty]="false" [options]="previews" [ngModel]="preview()" (ngModelChange)="setPreview($event)" />
      </div>
    </div>
  `,
})
export class SmzThemeEditorToolbarComponent {
  protected readonly editor = inject(SmzThemeEditorService);
  private readonly theme = inject(SmzThemeService);
  private readonly document = inject(DOCUMENT);
  private readonly appRef = inject(ApplicationRef);
  private readonly environment = inject(EnvironmentInjector);
  private readonly injector = inject(Injector);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private gallery: ComponentRef<SmzThemeEditorGalleryPreviewComponent> | null = null;

  protected readonly modes: ToolbarOption<SmzThemeMode>[] = [{ value: 'light', label: 'Claro' }, { value: 'dark', label: 'Escuro' }];
  protected readonly densities: ToolbarOption<SmzDensity>[] = [{ value: 'compact', label: 'Compacta' }, { value: 'normal', label: 'Normal' }, { value: 'comfortable', label: 'Confortável' }];
  protected readonly previews: ToolbarOption<SmzThemeEditorPreviewTarget>[] = [{ value: 'app', label: 'App' }, { value: 'gallery', label: 'Galeria' }];
  protected readonly scaleMin = SCALE_MIN;
  protected readonly scaleMax = SCALE_MAX;
  protected readonly scaleStep = SCALE_STEP;

  protected readonly mode = this.theme.mode;
  protected readonly density = computed(() => this.editor.theme().density);
  protected readonly scale = computed(() => this.editor.theme().base.scale);
  protected readonly scaleText = computed(() => this.scale().toFixed(2).replace('.', ','));
  protected readonly preset = computed(() => this.editor.base().name || 'default');
  protected readonly preview = signal<SmzThemeEditorPreviewTarget>('app');

  constructor() {
    // Counter of the "Contraste" tab: pairs below AA in the mode in edit. It lives here because the bar is on screen
    // whatever the active tab is, and the tab itself exists only while it is selected.
    effect(() => {
      const failures = smzThemeEditorContrastFailures(smzThemeEditorContrastPairs(this.editor.theme()), this.theme.mode()).length;
      untracked(() => this.editor.setTabBadge('contrast', failures));
    });
    // The gallery preview belongs to the open editor: closing the panel brings the app back.
    effect(() => {
      if (!this.editor.isOpen()) untracked(() => this.setPreview('app'));
    });
    inject(DestroyRef).onDestroy(() => {
      // Also cancels a gallery preview still being loaded.
      this.preview.set('app');
      this.closeGallery();
    });
  }

  protected setMode(mode: SmzThemeMode | null): void {
    if (mode != null && mode !== this.theme.mode()) this.theme.setMode(mode);
  }

  protected setDensity(density: SmzDensity | null): void {
    if (density != null && density !== this.density()) this.editor.setDensity(density);
  }

  /** While the slider is dragged the scale is applied live, without a history entry. */
  protected previewScale(event: Event): void {
    const value = this.scaleOf(event);
    if (value != null) this.editor.previewScale(value);
  }

  /** On release the scale becomes one history entry. */
  protected commitScale(event: Event): void {
    const value = this.scaleOf(event);
    if (value != null) this.editor.setScale(value);
  }

  protected setPreview(target: SmzThemeEditorPreviewTarget | null): void {
    if (target == null || target === this.preview()) return;
    this.preview.set(target);
    if (target === 'gallery') void this.openGallery();
    else this.closeGallery();
  }

  private scaleOf(event: Event): number | null {
    const value = Number((event.target as HTMLInputElement).value);

    return Number.isFinite(value) && value > 0 ? value : null;
  }

  private async openGallery(): Promise<void> {
    const { SmzThemeEditorGalleryPreviewComponent: component } = await import('../preview/theme-editor-gallery-preview.component');
    // The choice may have changed while the component was loading.
    if (this.preview() !== 'gallery' || this.gallery != null) return;
    const gallery = createComponent(component, { environmentInjector: this.environment, elementInjector: this.injector });
    gallery.setInput('anchor', this.host.nativeElement.closest<HTMLElement>('smz-theme-editor-panel'));
    gallery.instance.closed.subscribe(() => this.setPreview('app'));
    this.appRef.attachView(gallery.hostView);
    this.document.body.appendChild(gallery.location.nativeElement);
    this.gallery = gallery;
  }

  private closeGallery(): void {
    const gallery = this.gallery;
    if (gallery == null) return;
    this.gallery = null;
    this.appRef.detachView(gallery.hostView);
    gallery.destroy();
  }
}
