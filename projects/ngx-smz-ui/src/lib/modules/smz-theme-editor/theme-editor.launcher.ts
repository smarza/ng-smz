import { DOCUMENT } from '@angular/common';
import { ApplicationRef, EnvironmentInjector, Injectable, Signal, computed, createComponent, inject, signal } from '@angular/core';
import { smzHasStoredThemeDraft, smzThemeEditorDraftKey } from './persistence/theme-editor-draft-key';
import type { SmzThemeEditorService } from './state/theme-editor.service';
import { SmzThemeEditorTabId } from './theme-editor.models';
import { smzResolveThemeEditorConfig, smzThemeEditorEnabled, smzThemeEditorStorageSuffix } from './theme-editor.options';

/**
 * Entry point of the theme editor that stays in the main bundle: knows whether the editor is enabled, and loads the
 * editor itself (state, serialization, panel) with a dynamic import the first time it is opened or when a stored
 * draft has to be applied. An app that does not enable the editor never downloads that code.
 */
@Injectable({ providedIn: 'root' })
export class SmzThemeEditorLauncher {
  private readonly injector = inject(EnvironmentInjector);
  private readonly appRef = inject(ApplicationRef);
  private readonly document = inject(DOCUMENT);
  private readonly config = smzResolveThemeEditorConfig();
  private readonly service = signal<SmzThemeEditorService | null>(null);
  private readonly inset = signal(0);
  private loading: Promise<SmzThemeEditorService> | null = null;
  private mounted = false;

  /** `false` when the app did not enable the editor, or in a production build without `allowInProduction`. */
  public readonly enabled: boolean = smzThemeEditorEnabled(this.config);
  /** `true` while the panel is open. */
  public readonly isOpen: Signal<boolean> = computed(() => this.service()?.isOpen() ?? false);
  /**
   * Width, in pixels, the panel docked to the side takes from the end edge of the viewport; `0` while it is closed
   * or shown as a bottom sheet. The panel already gives `<body>` a margin of this size, which elements with
   * `position: fixed` do not follow: a fixed header reads this to stay beside the panel (`@ngx-smz/layout` does).
   */
  public readonly dockedInset: Signal<number> = this.inset.asReadonly();

  constructor() {
    if (this.enabled && this.config.restoreDraft !== false && smzHasStoredThemeDraft(smzThemeEditorDraftKey(smzThemeEditorStorageSuffix(this.config)))) {
      void this.load().then((service) => service.restoreDraft());
    }
  }

  /** Opens the panel (on a given tab), loading the editor on first use. Does nothing when the editor is not enabled. */
  public async open(tab?: SmzThemeEditorTabId): Promise<void> {
    if (!this.enabled) return;
    const service = await this.load();
    await this.mount();
    service.openPanel(tab);
  }

  public close(): void {
    this.service()?.closePanel();
  }

  public toggle(): Promise<void> {
    if (!this.isOpen()) return this.open();
    this.close();

    return Promise.resolve();
  }

  /** Loads the editor without opening it and returns its state service (the same instance the panel uses). */
  public load(): Promise<SmzThemeEditorService> {
    this.loading ??= import('./theme-editor.lazy').then((editor) => {
      const service = this.injector.get(editor.SmzThemeEditorService);
      this.service.set(service);

      return service;
    });

    return this.loading;
  }

  /** Creates the panel once, as the last child of `<body>`. It hides itself while the editor is closed. */
  private async mount(): Promise<void> {
    if (this.mounted) return;
    this.mounted = true;
    const { SmzThemeEditorPanelComponent } = await import('./theme-editor.lazy');
    const panel = createComponent(SmzThemeEditorPanelComponent, { environmentInjector: this.injector });
    panel.setInput('docked', true);
    panel.instance.dockedInsetChange.subscribe((width) => this.inset.set(width));
    this.appRef.attachView(panel.hostView);
    this.document.body.appendChild(panel.location.nativeElement);
  }
}
