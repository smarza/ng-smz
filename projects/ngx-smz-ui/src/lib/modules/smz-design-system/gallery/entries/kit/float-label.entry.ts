import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SmzFloatLabelComponent, SmzFloatLabelVariant, SmzInputTextDirective, SmzTextareaDirective } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

/**
 * Galeria: rótulo flutuante nas três variantes (`over`, `in`, `on`), em repouso e flutuando.
 * A margem superior dos casos reserva o espaço do rótulo da variante `over`, que flutua acima do campo.
 */
@Component({
  selector: 'smz-gallery-float-label-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzFloatLabelComponent, SmzInputTextDirective, SmzTextareaDirective, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    @for (variant of variants; track variant) {
      <smz-gallery-section [label]="'Variante ' + variant + ' · campo de texto'" [columns]="4">
        <smz-gallery-case label="em repouso (vazio)">
          <div class="mt-6 w-full">
            <ui-float-label [variant]="variant">
              <input smzInputText type="text" [id]="'fl-' + variant + '-rest'" />
              <label [for]="'fl-' + variant + '-rest'">Nome</label>
            </ui-float-label>
          </div>
        </smz-gallery-case>
        <smz-gallery-case label="hover" force="hover">
          <div class="mt-6 w-full">
            <ui-float-label [variant]="variant">
              <input smzInputText type="text" [id]="'fl-' + variant + '-hover'" />
              <label [for]="'fl-' + variant + '-hover'">Nome</label>
            </ui-float-label>
          </div>
        </smz-gallery-case>
        <smz-gallery-case label="foco (vazio)" force="focus">
          <div class="mt-6 w-full">
            <ui-float-label [variant]="variant">
              <input smzInputText type="text" [id]="'fl-' + variant + '-focus'" />
              <label [for]="'fl-' + variant + '-focus'">Nome</label>
            </ui-float-label>
          </div>
        </smz-gallery-case>
        <smz-gallery-case label="preenchido">
          <div class="mt-6 w-full">
            <ui-float-label [variant]="variant">
              <input smzInputText type="text" value="Maria Silva" [id]="'fl-' + variant + '-filled'" />
              <label [for]="'fl-' + variant + '-filled'">Nome</label>
            </ui-float-label>
          </div>
        </smz-gallery-case>
        <smz-gallery-case label="preenchido · foco" force="focus">
          <div class="mt-6 w-full">
            <ui-float-label [variant]="variant">
              <input smzInputText type="text" value="Maria Silva" [id]="'fl-' + variant + '-filled-focus'" />
              <label [for]="'fl-' + variant + '-filled-focus'">Nome</label>
            </ui-float-label>
          </div>
        </smz-gallery-case>
        <smz-gallery-case label="filled forçado (vazio)">
          <div class="mt-6 w-full">
            <ui-float-label [variant]="variant" [filled]="true">
              <input smzInputText type="text" [id]="'fl-' + variant + '-forced'" />
              <label [for]="'fl-' + variant + '-forced'">Nome</label>
            </ui-float-label>
          </div>
        </smz-gallery-case>
        <smz-gallery-case label="filled false (com valor)">
          <div class="mt-6 w-full">
            <ui-float-label [variant]="variant" [filled]="false">
              <input smzInputText type="text" value="Maria Silva" [id]="'fl-' + variant + '-unforced'" />
              <label [for]="'fl-' + variant + '-unforced'">Nome</label>
            </ui-float-label>
          </div>
        </smz-gallery-case>
        <smz-gallery-case label="inválido · vazio">
          <div class="mt-6 w-full">
            <ui-float-label [variant]="variant">
              <input smzInputText type="text" invalid [id]="'fl-' + variant + '-invalid'" />
              <label [for]="'fl-' + variant + '-invalid'">Nome</label>
            </ui-float-label>
          </div>
        </smz-gallery-case>
        <smz-gallery-case label="inválido · preenchido">
          <div class="mt-6 w-full">
            <ui-float-label [variant]="variant">
              <input smzInputText type="text" value="Maria Silva" invalid [id]="'fl-' + variant + '-invalid-filled'" />
              <label [for]="'fl-' + variant + '-invalid-filled'">Nome</label>
            </ui-float-label>
          </div>
        </smz-gallery-case>
        <smz-gallery-case label="desabilitado · vazio">
          <div class="mt-6 w-full">
            <ui-float-label [variant]="variant">
              <input smzInputText type="text" disabled [id]="'fl-' + variant + '-disabled'" />
              <label [for]="'fl-' + variant + '-disabled'">Nome</label>
            </ui-float-label>
          </div>
        </smz-gallery-case>
        <smz-gallery-case label="desabilitado · preenchido">
          <div class="mt-6 w-full">
            <ui-float-label [variant]="variant">
              <input smzInputText type="text" value="Maria Silva" disabled [id]="'fl-' + variant + '-disabled-filled'" />
              <label [for]="'fl-' + variant + '-disabled-filled'">Nome</label>
            </ui-float-label>
          </div>
        </smz-gallery-case>
        <smz-gallery-case label="somente leitura · preenchido">
          <div class="mt-6 w-full">
            <ui-float-label [variant]="variant">
              <input smzInputText type="text" value="Maria Silva" readonly [id]="'fl-' + variant + '-readonly'" />
              <label [for]="'fl-' + variant + '-readonly'">Nome</label>
            </ui-float-label>
          </div>
        </smz-gallery-case>
      </smz-gallery-section>

      <smz-gallery-section [label]="'Variante ' + variant + ' · tamanhos do campo e área de texto'" [columns]="4">
        <smz-gallery-case label="campo sm · preenchido">
          <div class="mt-6 w-full">
            <ui-float-label [variant]="variant">
              <input smzInputText type="text" size="sm" value="Maria Silva" [id]="'fl-' + variant + '-sm'" />
              <label [for]="'fl-' + variant + '-sm'">Nome</label>
            </ui-float-label>
          </div>
        </smz-gallery-case>
        <smz-gallery-case label="campo lg · preenchido">
          <div class="mt-6 w-full">
            <ui-float-label [variant]="variant">
              <input smzInputText type="text" size="lg" value="Maria Silva" [id]="'fl-' + variant + '-lg'" />
              <label [for]="'fl-' + variant + '-lg'">Nome</label>
            </ui-float-label>
          </div>
        </smz-gallery-case>
        <smz-gallery-case label="área de texto · em repouso">
          <div class="mt-6 w-full">
            <ui-float-label [variant]="variant">
              <textarea smzTextarea rows="3" [id]="'fl-' + variant + '-area-rest'"></textarea>
              <label [for]="'fl-' + variant + '-area-rest'">Observação</label>
            </ui-float-label>
          </div>
        </smz-gallery-case>
        <smz-gallery-case label="área de texto · preenchida">
          <div class="mt-6 w-full">
            <ui-float-label [variant]="variant">
              <textarea smzTextarea rows="3" [id]="'fl-' + variant + '-area-filled'" [value]="note"></textarea>
              <label [for]="'fl-' + variant + '-area-filled'">Observação</label>
            </ui-float-label>
          </div>
        </smz-gallery-case>
      </smz-gallery-section>
    }
  `,
})
export class FloatLabelGalleryEntryComponent {
  protected readonly variants: SmzFloatLabelVariant[] = ['over', 'in', 'on'];
  protected readonly note = 'Entrega confirmada pelo cliente.';
}
