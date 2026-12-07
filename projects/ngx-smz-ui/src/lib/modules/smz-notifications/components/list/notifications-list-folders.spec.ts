import '@angular/compiler';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { AsyncPipe, NgClass } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ContentChild,
  ContentChildren,
  Directive,
  Input,
  Output,
  TemplateRef,
  provideZonelessChangeDetection,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { of } from 'rxjs';
import { beforeAll, describe, expect, it } from 'vitest';
import { SmzSelectButtonComponent, SmzTemplateDirective } from '@ngx-smz/ui-kit';

/** O seletor de pasta exatamente como está no template do painel (`notifications-list.component.html`). */
// eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call -- o tsconfig da core não carrega os tipos do Node; o teste roda no Node.
const PANEL_HTML: string = readFileSync(join(__dirname, 'notifications-list.component.html'), 'utf8');
const FOLDER_SELECTOR = /<ui-select-button[\s\S]*?<\/ui-select-button>/.exec(PANEL_HTML)?.[0] ?? '';

/** O tooltip do kit não é o assunto do teste: um substituto aceita o mesmo input. */
@Directive({ selector: '[smzTooltip]' })
class TooltipStubDirective {
  @Input() public smzTooltip: string;
}

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzSelectButtonComponent, FormsModule, NgClass, AsyncPipe, TooltipStubDirective],
  template: FOLDER_SELECTOR,
})
class FolderSelectorHostComponent {
  public folders = [
    { icon: 'fa-solid fa-inbox', tooltip: 'Caixa de Entrada', count$: of(4), rebuild: (): void => undefined },
    { icon: 'fa-solid fa-box-archive', tooltip: 'Arquivados', count$: of(12), rebuild: (): void => undefined },
  ];
  public currentFolder = this.folders[0];
}

/**
 * O vitest compila em JIT, sem a transformação do compilador do Angular que declara inputs, outputs e queries de
 * sinal. Os decoradores abaixo fazem o que essa transformação faria (`isSignal: true`), só para este teste.
 */
function declararSinaisParaJit(): void {
  const proto = SmzSelectButtonComponent.prototype;
  const inputs = ['options', 'optionLabel', 'optionValue', 'optionDisabled', 'dataKey', 'multiple', 'allowEmpty', 'size', 'styleClass', 'appendTo', 'disabled'];
  for (const name of inputs) (Input({ isSignal: true, alias: name, required: false } as Input) as PropertyDecorator)(proto, name);
  (Output('changed') as PropertyDecorator)(proto, 'changed');
  (ContentChildren(SmzTemplateDirective, { isSignal: true, descendants: false } as ContentChildren) as PropertyDecorator)(proto, 'templates');
  (ContentChild('item', { isSignal: true, read: TemplateRef, descendants: true } as ContentChild) as PropertyDecorator)(proto, 'itemRef');
}

describe('painel de notificações: seletor de pasta (smarza/ng-smz#156)', () => {
  beforeAll(() => {
    declararSinaisParaJit();
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });

  it('mostra ícone e contador de cada pasta, não a classe do ícone como texto', () => {
    expect(FOLDER_SELECTOR).not.toBe('');
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    const fixture = TestBed.createComponent(FolderSelectorHostComponent);
    fixture.detectChanges();

    const buttons = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll<HTMLButtonElement>('[data-smz-part="option"]'));
    expect(buttons).toHaveLength(2);

    expect(buttons[0].querySelector('i')?.classList.contains('fa-inbox')).toBe(true);
    expect(buttons[1].querySelector('i')?.classList.contains('fa-box-archive')).toBe(true);
    expect(buttons.map((button) => button.querySelector('span:not(.sr-only)')?.textContent?.trim())).toEqual(['(4)', '(12)']);
    expect(buttons.some((button) => button.textContent?.includes('fa-solid'))).toBe(false);

    // Nome acessível de cada botão: o nome da pasta e a contagem, pelo conteúdo (sem aria-label por cima).
    expect(buttons.map((button) => button.hasAttribute('aria-label'))).toEqual([false, false]);
    expect(buttons.map((button) => button.textContent?.replace(/\s+/g, ' ').trim())).toEqual(['Caixa de Entrada (4)', 'Arquivados (12)']);
  });
});
