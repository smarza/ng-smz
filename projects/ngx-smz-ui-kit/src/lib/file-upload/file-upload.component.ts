/* eslint-disable max-len -- classes Tailwind nos templates */
import { ChangeDetectionStrategy, Component, ElementRef, booleanAttribute, input, output, signal, viewChild } from '@angular/core';

export interface SmzFileSelectEvent {
  files: File[];
  originalEvent?: Event;
}

export interface SmzFileErrorEvent {
  file: File;
  reason: 'size' | 'type';
}

/**
 * Selecao de arquivos com area de arrastar e soltar e lista de escolhidos.
 * Substitui o `p-fileupload` (modo `basic`/`advanced` sem envio automatico): o envio ao servidor
 * fica a cargo do app (ex.: `HttpClient` no handler de `(selected)`).
 *
 * <ui-file-upload accept="image/*" [multiple]="true" [maxFileSize]="1000000" (selected)="enviar($event.files)" />
 */
@Component({
  selector: 'ui-file-upload',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block font-ui text-ui-file-upload-size text-ui-file-upload', 'data-smz-part': 'root' },
  template: `
    <input #picker type="file" class="sr-only" data-smz-part="input" [accept]="accept() ?? ''" [multiple]="multiple()" [disabled]="disabled()" (change)="onPick($event)" />
    <div
      data-smz-part="dropzone"
      class="flex flex-col items-center justify-center gap-ui-file-upload-dropzone rounded-ui-file-upload-dropzone border-2 border-dashed p-ui-file-upload-dropzone text-center transition-colors duration-ui-file-upload"
      [class]="dragging() ? 'border-ui-file-upload-dropzone-dragging bg-ui-file-upload-dropzone-dragging' : 'border-ui-file-upload-dropzone bg-ui-file-upload-dropzone'"
      [class.opacity-ui-file-upload-disabled]="disabled()"
      [attr.data-state]="dragging() ? 'dragging' : 'idle'"
      (dragover)="onDragOver($event)"
      (dragleave)="dragging.set(false)"
      (drop)="onDrop($event)"
    >
      <button type="button" data-smz-part="button" class="rounded-ui-file-upload-button border border-ui-file-upload-button px-ui-file-upload-button-x py-ui-file-upload-button-y font-ui-file-upload-button transition-colors duration-ui-file-upload hover:bg-ui-file-upload-button-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ui-file-upload-button-focus disabled:pointer-events-none" [disabled]="disabled()" (click)="picker.click()">{{ chooseLabel() }}</button>
      <span data-smz-part="hint" class="text-ui-file-upload-hint-size text-ui-file-upload-hint">{{ dropLabel() }}</span>
    </div>
    @if (files().length > 0) {
      <ul data-smz-part="list" class="m-0 mt-3 flex list-none flex-col gap-ui-file-upload-list p-0">
        @for (file of files(); track file) {
          <li data-smz-part="item" class="flex items-center justify-between gap-ui-file-upload-item rounded-ui-file-upload-item border border-ui-file-upload-item px-ui-file-upload-item-x py-ui-file-upload-item-y">
            <span class="min-w-0 flex-1 truncate">{{ file.name }} <span data-smz-part="meta" class="text-ui-file-upload-item-meta-size text-ui-file-upload-item-meta">({{ size(file) }})</span></span>
            <button type="button" data-smz-part="remove" class="inline-flex h-ui-file-upload-remove-size w-ui-file-upload-remove-size items-center justify-center rounded-ui-file-upload-remove text-ui-file-upload-remove hover:bg-ui-file-upload-remove-hover" aria-label="Remover" (click)="remove(file)">
              <svg viewBox="0 0 16 16" class="h-3 w-3" fill="none" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" /></svg>
            </button>
          </li>
        }
      </ul>
    }
  `,
})
export class SmzFileUploadComponent {
  public readonly accept = input<string | null | undefined>('');
  public readonly multiple = input(false, { transform: booleanAttribute });
  public readonly disabled = input(false, { transform: booleanAttribute });
  /** Tamanho maximo por arquivo, em bytes. */
  public readonly maxFileSize = input<number | null | undefined>(null);
  public readonly chooseLabel = input('Escolher arquivo');
  public readonly dropLabel = input('ou arraste aqui');

  public readonly selected = output<SmzFileSelectEvent>();
  public readonly removed = output<{ file: File }>();
  public readonly rejected = output<SmzFileErrorEvent>();

  public readonly files = signal<File[]>([]);
  protected readonly dragging = signal(false);
  private readonly fileInput = viewChild.required<ElementRef<HTMLInputElement>>('picker');

  /** Limpa a lista (equivale a `clear()` do `p-fileupload`). */
  public clear(): void {
    this.files.set([]);
    this.fileInput().nativeElement.value = '';
  }

  protected onPick(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.add(Array.from(target.files ?? []), event);
    target.value = '';
  }

  protected onDragOver(event: DragEvent): void {
    if (this.disabled()) return;
    event.preventDefault();
    this.dragging.set(true);
  }

  protected onDrop(event: DragEvent): void {
    event.preventDefault();
    this.dragging.set(false);
    if (this.disabled()) return;
    this.add(Array.from(event.dataTransfer?.files ?? []), event);
  }

  protected remove(file: File): void {
    this.files.update((list) => list.filter((entry) => entry !== file));
    this.removed.emit({ file });
  }

  protected size(file: File): string {
    return file.size < 1024 * 1024 ? `${Math.max(1, Math.round(file.size / 1024))} KB` : `${(file.size / 1024 / 1024).toFixed(1)} MB`;
  }

  private add(incoming: File[], event: Event): void {
    const accepted: File[] = [];
    for (const file of incoming) {
      if (!this.matchesAccept(file)) this.rejected.emit({ file, reason: 'type' });
      else if (this.maxFileSize() != null && file.size > (this.maxFileSize() as number)) this.rejected.emit({ file, reason: 'size' });
      else accepted.push(file);
    }
    if (accepted.length === 0) return;
    const next = this.multiple() ? [...this.files(), ...accepted] : [accepted[0]];
    this.files.set(next);
    this.selected.emit({ files: next, originalEvent: event });
  }

  private matchesAccept(file: File): boolean {
    const accept = (this.accept() ?? '').trim();
    if (!accept) return true;
    return accept.split(',').map((rule) => rule.trim().toLowerCase()).some((rule) => {
      if (rule.startsWith('.')) return file.name.toLowerCase().endsWith(rule);
      if (rule.endsWith('/*')) return file.type.toLowerCase().startsWith(rule.slice(0, -1));
      return file.type.toLowerCase() === rule;
    });
  }
}
