import { Overlay } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { Injectable, Injector, Type, inject } from '@angular/core';
import { filter } from 'rxjs';
import { SmzZIndex } from '../core/zindex';
import { SMZ_DIALOG_CONTENT, SmzDialogFrameComponent } from './dialog-frame.component';
import { SmzDialogConfig, SmzDialogRef } from './dialog-ref';
import { smzSplitDialogSize } from './dialog-size';
import { smzInheritThemeScope } from '../theme/theme-scope';

/**
 * Abre um componente dentro de um dialog modal (CDK Overlay). Substitui o `DialogService` do PrimeNG.
 * Requer o CSS do CDK Overlay no app (`@angular/cdk/overlay-prebuilt.css`).
 *
 * const ref = dialogs.open(MeuComponente, { header: 'Titulo', width: '50%', data: { ... } });
 * ref.onClose.subscribe((resultado) => ...);
 */
@Injectable({ providedIn: 'root' })
export class SmzDialogService {
  private readonly overlay = inject(Overlay);
  private readonly injector = inject(Injector);

  public open<TResult = unknown>(content: Type<unknown>, config: Partial<SmzDialogConfig> = {}): SmzDialogRef<TResult> {
    const resolved = Object.assign(new SmzDialogConfig(), config);
    const ref = new SmzDialogRef<TResult>();
    const modal = resolved.modal !== false;

    // Porcentagens (ex.: `width: '60%'`) sao relativas a viewport quando aplicadas ao painel do overlay.
    const pane = smzSplitDialogSize(resolved.style, { width: resolved.width, height: resolved.height }).pane;

    const overlayRef = this.overlay.create({
      hasBackdrop: modal,
      positionStrategy: this.overlay.position().global().centerHorizontally().centerVertically(),
      scrollStrategy: this.overlay.scrollStrategies.block(),
      ...pane,
      maxWidth: pane.maxWidth ?? '95vw',
    });

    // Sem elemento de origem: o diálogo herda o tema de onde está o foco (o gatilho que o abriu).
    smzInheritThemeScope(overlayRef, overlayRef.overlayElement.ownerDocument.activeElement);

    if (resolved.baseZIndex != null) {
      overlayRef.hostElement.style.zIndex = String(resolved.baseZIndex + 1);
      if (overlayRef.backdropElement) overlayRef.backdropElement.style.zIndex = String(resolved.baseZIndex);
    }
    else {
      SmzZIndex.set('modal', overlayRef.hostElement, 1100);
      if (overlayRef.backdropElement) overlayRef.backdropElement.style.zIndex = String(SmzZIndex.get(overlayRef.hostElement) - 1);
    }

    ref.bind(() => {
      SmzZIndex.clear(overlayRef.hostElement);
      overlayRef.dispose();
    });

    if (resolved.closeOnEscape !== false) {
      overlayRef.keydownEvents().pipe(filter((event) => event.key === 'Escape')).subscribe(() => ref.close());
    }
    if (modal && resolved.dismissableMask) {
      overlayRef.backdropClick().subscribe(() => ref.close());
    }

    const injector = Injector.create({
      parent: this.injector,
      providers: [
        { provide: SmzDialogConfig, useValue: resolved },
        { provide: SmzDialogRef, useValue: ref },
        { provide: SMZ_DIALOG_CONTENT, useValue: content },
      ],
    });
    overlayRef.attach(new ComponentPortal(SmzDialogFrameComponent, null, injector));

    return ref;
  }
}
