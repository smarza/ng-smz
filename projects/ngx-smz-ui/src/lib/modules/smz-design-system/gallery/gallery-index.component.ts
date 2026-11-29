import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SmzGalleryEntry } from './gallery.models';
import { SmzGalleryService } from './gallery.service';
import { SmzGalleryGroup } from './manifest/gallery-manifest.models';

const GROUP_LABELS: Record<SmzGalleryGroup, string> = { kit: '@ngx-smz/ui-kit', core: '@ngx-smz/core', layout: '@ngx-smz/layout' };

interface GalleryGroupView {
  id: SmzGalleryGroup;
  label: string;
  entries: SmzGalleryEntry[];
}

/** Índice da galeria de referência: todas as entradas, por biblioteca. */
@Component({
  selector: 'smz-gallery-index',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  host: { class: 'flex flex-col gap-6 font-ui text-ui-fg', 'data-smz-gallery-index': '' },
  template: `
    @for (group of groups; track group.id) {
      <section class="flex flex-col gap-2">
        <h2 class="m-0 text-ui-lg">{{ group.label }}</h2>
        <ul class="m-0 grid list-none grid-cols-2 gap-2 p-0 md:grid-cols-4">
          @for (entry of group.entries; track entry.id) {
            <li>
              <a class="block rounded-control border border-ui-line bg-ui-surface-1 px-3 py-2 text-ui-sm text-ui-fg no-underline hover:bg-ui-surface-3"
                [routerLink]="[entry.id]" [attr.data-smz-gallery-link]="entry.id">{{ entry.label }}</a>
            </li>
          }
        </ul>
      </section>
    }
  `,
})
export class SmzGalleryIndexComponent {
  private readonly gallery = inject(SmzGalleryService);

  protected readonly groups: GalleryGroupView[] = (Object.keys(GROUP_LABELS) as SmzGalleryGroup[])
    .map((id) => ({ id, label: GROUP_LABELS[id], entries: this.gallery.entries.filter((entry) => entry.group === id) }))
    .filter((group) => group.entries.length > 0);
}
