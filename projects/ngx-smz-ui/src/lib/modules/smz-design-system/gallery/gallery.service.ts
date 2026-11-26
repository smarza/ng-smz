import { Injectable, inject } from '@angular/core';
import { SmzGalleryEntry, SMZ_GALLERY_ENTRIES } from './gallery.models';
import { SMZ_CORE_GALLERY_ENTRIES } from './gallery.registry';

/** Reúne as entradas da galeria: as do core e as registradas por `SMZ_GALLERY_ENTRIES`. */
@Injectable({ providedIn: 'root' })
export class SmzGalleryService {
  private readonly extra = inject(SMZ_GALLERY_ENTRIES, { optional: true }) ?? [];

  public readonly entries: SmzGalleryEntry[] = [...SMZ_CORE_GALLERY_ENTRIES, ...this.extra.flat()];

  public find(id: string | null | undefined): SmzGalleryEntry | undefined {
    return this.entries.find((entry) => entry.id === id);
  }
}
