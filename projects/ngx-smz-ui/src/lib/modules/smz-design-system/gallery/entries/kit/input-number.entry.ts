import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { SmzInputNumberComponent } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

/** Galeria: campo numérico em todos os estados, formatos e complementos (botões e limpar). */
@Component({
  selector: 'smz-gallery-input-number-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, SmzInputNumberComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Estados" [columns]="4">
      <smz-gallery-case label="padrão"><ui-input-number class="w-full" locale="pt-BR" /></smz-gallery-case>
      <smz-gallery-case label="placeholder"><ui-input-number class="w-full" locale="pt-BR" placeholder="Quantidade" /></smz-gallery-case>
      <smz-gallery-case label="preenchido"><ui-input-number class="w-full" locale="pt-BR" [formControl]="quantity" /></smz-gallery-case>
      <smz-gallery-case label="hover" force="hover"><ui-input-number class="w-full" locale="pt-BR" [formControl]="quantity" /></smz-gallery-case>
      <smz-gallery-case label="foco" force="focus"><ui-input-number class="w-full" locale="pt-BR" [formControl]="focusQuantity" /></smz-gallery-case>
      <smz-gallery-case label="foco · vazio" force="focus"><ui-input-number class="w-full" locale="pt-BR" placeholder="Quantidade" /></smz-gallery-case>
      <smz-gallery-case label="somente leitura"><ui-input-number class="w-full" locale="pt-BR" readonly [formControl]="quantity" /></smz-gallery-case>
      <smz-gallery-case label="somente leitura · foco" force="focus"><ui-input-number class="w-full" locale="pt-BR" readonly [formControl]="quantity" /></smz-gallery-case>
      <smz-gallery-case label="desabilitado"><ui-input-number class="w-full" locale="pt-BR" disabled /></smz-gallery-case>
      <smz-gallery-case label="desabilitado · placeholder"><ui-input-number class="w-full" locale="pt-BR" placeholder="Quantidade" disabled /></smz-gallery-case>
      <smz-gallery-case label="desabilitado · preenchido"><ui-input-number class="w-full" locale="pt-BR" [formControl]="disabledQuantity" /></smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Formatos" [columns]="4">
      <smz-gallery-case label="decimal com agrupamento"><ui-input-number class="w-full" locale="pt-BR" [formControl]="large" /></smz-gallery-case>
      <smz-gallery-case label="sem agrupamento"><ui-input-number class="w-full" locale="pt-BR" [useGrouping]="false" [formControl]="large" /></smz-gallery-case>
      <smz-gallery-case label="2 casas decimais"><ui-input-number class="w-full" locale="pt-BR" [minFractionDigits]="2" [maxFractionDigits]="2" [formControl]="decimal" /></smz-gallery-case>
      <smz-gallery-case label="moeda BRL"><ui-input-number class="w-full" locale="pt-BR" mode="currency" currency="BRL" [formControl]="decimal" /></smz-gallery-case>
      <smz-gallery-case label="moeda USD · en-US"><ui-input-number class="w-full" locale="en-US" mode="currency" currency="USD" [formControl]="decimal" /></smz-gallery-case>
      <smz-gallery-case label="prefixo"><ui-input-number class="w-full" locale="pt-BR" prefix="R$ " [formControl]="quantity" /></smz-gallery-case>
      <smz-gallery-case label="sufixo"><ui-input-number class="w-full" locale="pt-BR" suffix=" kg" [formControl]="quantity" /></smz-gallery-case>
      <smz-gallery-case label="negativo"><ui-input-number class="w-full" locale="pt-BR" [formControl]="negative" /></smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Botões de incremento" [columns]="4">
      <smz-gallery-case label="showButtons"><ui-input-number class="w-full" locale="pt-BR" showButtons [formControl]="quantity" /></smz-gallery-case>
      <smz-gallery-case label="showButtons · vazio"><ui-input-number class="w-full" locale="pt-BR" showButtons placeholder="Quantidade" /></smz-gallery-case>
      <smz-gallery-case label="aumentar · hover" force="hover" target="button[aria-label='Aumentar']"><ui-input-number class="w-full" locale="pt-BR" showButtons [formControl]="quantity" /></smz-gallery-case>
      <smz-gallery-case label="diminuir · hover" force="hover" target="button[aria-label='Diminuir']"><ui-input-number class="w-full" locale="pt-BR" showButtons [formControl]="quantity" /></smz-gallery-case>
      <smz-gallery-case label="showButtons · foco" force="focus"><ui-input-number class="w-full" locale="pt-BR" showButtons [formControl]="focusButtonsQuantity" /></smz-gallery-case>
      <smz-gallery-case label="showButtons · somente leitura"><ui-input-number class="w-full" locale="pt-BR" showButtons readonly [formControl]="quantity" /></smz-gallery-case>
      <smz-gallery-case label="showButtons · desabilitado"><ui-input-number class="w-full" locale="pt-BR" showButtons [formControl]="disabledQuantity" /></smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Limpar" [columns]="4">
      <smz-gallery-case label="showClear · preenchido"><ui-input-number class="w-full" locale="pt-BR" showClear [formControl]="quantity" /></smz-gallery-case>
      <smz-gallery-case label="showClear · vazio"><ui-input-number class="w-full" locale="pt-BR" showClear placeholder="Quantidade" /></smz-gallery-case>
      <smz-gallery-case label="limpar · hover" force="hover" target="button[aria-label='Limpar']"><ui-input-number class="w-full" locale="pt-BR" showClear [formControl]="quantity" /></smz-gallery-case>
      <smz-gallery-case label="showClear · desabilitado"><ui-input-number class="w-full" locale="pt-BR" showClear [formControl]="disabledQuantity" /></smz-gallery-case>
      <smz-gallery-case label="showClear + showButtons"><ui-input-number class="w-full" locale="pt-BR" showClear showButtons [formControl]="quantity" /></smz-gallery-case>
      <smz-gallery-case label="showClear + showButtons · limpar hover" force="hover" target="button[aria-label='Limpar']"><ui-input-number class="w-full" locale="pt-BR" showClear showButtons [formControl]="quantity" /></smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class InputNumberGalleryEntryComponent {
  protected readonly quantity = new FormControl<number | null>(42);
  protected readonly focusQuantity = new FormControl<number | null>(42);
  protected readonly focusButtonsQuantity = new FormControl<number | null>(42);
  protected readonly disabledQuantity = new FormControl<number | null>({ value: 42, disabled: true });
  protected readonly large = new FormControl<number | null>(1234567);
  protected readonly decimal = new FormControl<number | null>(1234.5);
  protected readonly negative = new FormControl<number | null>(-15);
}
