import { describe, expect, it } from 'vitest';
import { SMZ_BUTTON_DEFAULTS, smzResolveButtonProps } from './button.component';

describe('smzResolveButtonProps', () => {
  it('usa o padrão do componente quando nada é informado', () => {
    expect(smzResolveButtonProps({})).toEqual({ severity: 'primary', variant: 'solid', size: 'md', rounded: false, raised: false, extra: '' });
  });

  it('usa o padrão do tema quando o input não é informado', () => {
    const theme = { ...SMZ_BUTTON_DEFAULTS, severity: 'secondary', variant: 'outlined', size: 'sm', rounded: true } as const;

    expect(smzResolveButtonProps({}, theme)).toMatchObject({ severity: 'secondary', variant: 'outlined', size: 'sm', rounded: true });
  });

  it('o input explícito vence o padrão do tema', () => {
    const theme = { ...SMZ_BUTTON_DEFAULTS, severity: 'secondary', variant: 'outlined', size: 'sm', rounded: true } as const;

    expect(smzResolveButtonProps({ severity: 'danger', variant: 'text', size: 'lg', rounded: false }, theme))
      .toMatchObject({ severity: 'danger', variant: 'text', size: 'lg', rounded: false });
  });

  it('o vocabulário antigo em styleClass vence o padrão do tema e perde para o input', () => {
    const theme = { ...SMZ_BUTTON_DEFAULTS, severity: 'secondary', variant: 'text', size: 'lg' } as const;
    const styleClass = 'p-button-outlined p-button-sm p-button-danger p-button-rounded px-3';

    expect(smzResolveButtonProps({ styleClass }, theme))
      .toEqual({ severity: 'danger', variant: 'outlined', size: 'sm', rounded: true, raised: false, extra: 'px-3' });
    expect(smzResolveButtonProps({ styleClass, severity: 'success', variant: 'solid', size: 'md' }, theme))
      .toMatchObject({ severity: 'success', variant: 'solid', size: 'md' });
  });

  it('os atalhos text e outlined vencem styleClass e o padrão do tema', () => {
    const theme = { ...SMZ_BUTTON_DEFAULTS, variant: 'outlined' } as const;

    expect(smzResolveButtonProps({ text: true, styleClass: 'p-button-outlined' }, theme).variant).toBe('text');
    expect(smzResolveButtonProps({ outlined: true }, SMZ_BUTTON_DEFAULTS).variant).toBe('outlined');
  });

  it('severidade antiga define a variante só quando nada mais a define, antes do padrão do tema', () => {
    const theme = { ...SMZ_BUTTON_DEFAULTS, variant: 'outlined' } as const;

    expect(smzResolveButtonProps({ severity: 'plain' }, theme)).toMatchObject({ severity: 'secondary', variant: 'text' });
    expect(smzResolveButtonProps({ severity: 'warn' }, theme)).toMatchObject({ severity: 'warning', variant: 'outlined' });
  });

  it('raised liga a variante elevada só pelo input; p-button-raised em styleClass é descartada', () => {
    expect(smzResolveButtonProps({ raised: true }).raised).toBe(true);
    expect(smzResolveButtonProps({ styleClass: 'p-button-raised px-3' })).toMatchObject({ raised: false, extra: 'px-3' });
    expect(smzResolveButtonProps({ raised: true, styleClass: 'p-button-raised' }).raised).toBe(true);
    expect(smzResolveButtonProps({ styleClass: 'p-button-outlined' }).raised).toBe(false);
  });

  it('aceita severidade antiga como padrão do tema', () => {
    expect(smzResolveButtonProps({}, { severity: 'error' }).severity).toBe('danger');
  });
});
