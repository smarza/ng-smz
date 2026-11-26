import { InjectionToken, Signal, Type } from '@angular/core';
import { SmzGalleryManifestEntry } from './manifest/gallery-manifest.models';

/** Entrada da galeria: o item do manifesto mais o carregamento tardio do componente que a renderiza. */
export interface SmzGalleryEntry extends SmzGalleryManifestEntry {
  load: () => Promise<Type<unknown>>;
}

/**
 * Entradas adicionais da galeria (multi). `@ngx-smz/layout` e o próprio app registram aqui as suas:
 * `{ provide: SMZ_GALLERY_ENTRIES, multi: true, useValue: [...] }`.
 */
export const SMZ_GALLERY_ENTRIES = new InjectionToken<SmzGalleryEntry[][]>('SMZ_GALLERY_ENTRIES');

/** Cena ativa da entrada em exibição (`default` ou uma das declaradas no manifesto). */
export const SMZ_GALLERY_SCENE = new InjectionToken<Signal<string>>('SMZ_GALLERY_SCENE');
