import { describe, expect, it } from 'vitest';
import { smzDialogPaddingStyles, smzPaddingSides } from './dialog-padding-styles';

describe('smzPaddingSides', () => {
  it('expande a forma abreviada em topo, direita, base e esquerda', () => {
    expect(smzPaddingSides('1em')).toEqual(['1em', '1em', '1em', '1em']);
    expect(smzPaddingSides('1em 2em')).toEqual(['1em', '2em', '1em', '2em']);
    expect(smzPaddingSides('1em 2em 3em')).toEqual(['1em', '2em', '3em', '2em']);
    expect(smzPaddingSides(' 1em 2em 3em 4em ')).toEqual(['1em', '2em', '3em', '4em']);
  });

  it('não separa valores dentro de parênteses', () => {
    expect(smzPaddingSides('calc(1em + 2px) 0')).toEqual(['calc(1em + 2px)', '0', 'calc(1em + 2px)', '0']);
  });
});

describe('smzDialogPaddingStyles (smarza/ng-smz#160)', () => {
  it('sem contentPadding não escreve estilo em linha: valem os tokens da folha de estilo', () => {
    expect(smzDialogPaddingStyles(undefined)).toEqual({ headerStyle: {}, contentStyle: {}, footerStyle: {} });
    expect(smzDialogPaddingStyles('')).toEqual({ headerStyle: {}, contentStyle: {}, footerStyle: {} });
  });

  it('com contentPadding, o cabeçalho e o rodapé leem o token e caem no padding do diálogo (base 0 / topo 0, como na 21.11.0)', () => {
    const styles = smzDialogPaddingStyles('1.5em');

    expect(styles.contentStyle).toEqual({ padding: '1.5em' });
    expect(styles.headerStyle).toEqual({ padding: 'var(--smz-dynamic-dialog-header-padding, 1.5em 1.5em 0 1.5em)' });
    expect(styles.footerStyle).toEqual({
      padding: '0 var(--smz-dynamic-dialog-footer-padding, 1.5em) var(--smz-dynamic-dialog-footer-padding, 1.5em) var(--smz-dynamic-dialog-footer-padding, 1.5em)',
    });
  });

  it('não escreve padding-bottom nem padding-top em linha', () => {
    const styles = smzDialogPaddingStyles('1em 2em');

    expect(Object.keys(styles.headerStyle)).toEqual(['padding']);
    expect(Object.keys(styles.footerStyle)).toEqual(['padding']);
    expect(styles.headerStyle['padding']).toBe('var(--smz-dynamic-dialog-header-padding, 1em 2em 0 2em)');
  });
});
