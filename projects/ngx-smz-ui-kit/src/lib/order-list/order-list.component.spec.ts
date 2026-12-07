// @vitest-environment jsdom
import '@angular/compiler';
import { ChangeDetectionStrategy, Component, ContentChildren, Input, Output, provideZonelessChangeDetection, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { beforeAll, describe, expect, it } from 'vitest';
import { SmzTemplateDirective } from '../core/template.directive';
import { SmzOrderListComponent } from './order-list.component';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzOrderListComponent, SmzTemplateDirective],
  template: `
    <ui-order-list [value]="items()" [(selection)]="selection">
      <ng-template smzTemplate="item" let-item><span>{{ item }}</span><input data-test="campo" /></ng-template>
    </ui-order-list>
  `,
})
class HostComponent {
  public readonly items = signal(['a', 'b', 'a', 'c']);
  public selection: string[] = [];
}

/**
 * O vitest compila em JIT, sem a transformação do compilador do Angular que declara inputs e queries de sinal.
 * Os decoradores abaixo fazem o que essa transformação faria (`isSignal: true`), só para este teste.
 */
function declararSinaisParaJit(): void {
  const proto = SmzOrderListComponent.prototype;
  const inputs = ['value', 'selection', 'selectionMode', 'header', 'dragdrop', 'showControls', 'disabled', 'listStyle', 'dataKey', 'optionLabel'];
  for (const name of inputs) (Input({ isSignal: true, alias: name, required: false } as Input) as PropertyDecorator)(proto, name);
  (Output('selectionChange') as PropertyDecorator)(proto, 'selection');
  (ContentChildren(SmzTemplateDirective, { isSignal: true, descendants: false } as ContentChildren) as PropertyDecorator)(proto, 'templates');
  (Input({ isSignal: true, alias: 'smzTemplate', required: true } as Input) as PropertyDecorator)(SmzTemplateDirective.prototype, 'name');
}

function render(): { host: HostComponent; element: HTMLElement; detect: () => void } {
  TestBed.resetTestingModule();
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  const fixture = TestBed.createComponent(HostComponent);
  fixture.detectChanges();

  return { host: fixture.componentInstance, element: fixture.nativeElement as HTMLElement, detect: (): void => fixture.detectChanges() };
}

const itemsOf = (element: HTMLElement): HTMLElement[] => Array.from(element.querySelectorAll<HTMLElement>('li[data-smz-part="item"]'));

describe('ui-order-list (smarza/ng-smz#143)', () => {
  beforeAll(() => {
    declararSinaisParaJit();
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });

  it('em string[] com itens iguais, seleciona e move só o item clicado', () => {
    const { host, element, detect } = render();
    itemsOf(element)[2].click();
    detect();

    expect(itemsOf(element).map((item) => item.getAttribute('aria-selected'))).toEqual(['false', 'false', 'true', 'false']);
    expect(host.selection).toEqual(['a']);

    element.querySelector<HTMLButtonElement>('[data-smz-action="top"]')?.click();
    detect();

    expect(host.items()).toEqual(['a', 'a', 'b', 'c']);
    expect(itemsOf(element).map((item) => item.getAttribute('aria-selected'))).toEqual(['true', 'false', 'false', 'false']);
  });

  it('não bloqueia as teclas de um campo dentro do template de item', () => {
    const { element } = render();
    const campo = element.querySelector<HTMLInputElement>('[data-test="campo"]');
    const espaco = new KeyboardEvent('keydown', { key: ' ', bubbles: true, cancelable: true });
    campo?.dispatchEvent(espaco);

    expect(espaco.defaultPrevented).toBe(false);

    const seta = new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true });
    itemsOf(element)[0].dispatchEvent(seta);
    expect(seta.defaultPrevented).toBe(true);
  });

  it('a lista que encolhe por fora continua na ordem do Tab', () => {
    const { host, element, detect } = render();
    itemsOf(element)[3].click();
    detect();
    host.items.set(['x']);
    detect();

    expect(itemsOf(element).map((item) => item.getAttribute('tabindex'))).toEqual(['0']);
  });
});
