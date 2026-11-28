// O diálogo e o select-button importam `@angular/common` e `@angular/forms`, que fora do build AOT pedem o compilador JIT.
import '@angular/compiler';
import { Injector, runInInjectionContext } from '@angular/core';
import { describe, expect, it } from 'vitest';
import { SMZ_CONFIRMATION_DEFAULTS, smzResolveConfirmationButtons } from '../confirm/confirmation.service';
import { SMZ_DIALOG_DEFAULTS, SmzDialogDefaults, smzDialogCloseButtonClass, smzResolveDialogCancelButton, smzResolveDialogCloseButtonVariant } from '../dialog/dialog-defaults';
import { smzNormalizeSelectButtonSize } from '../select-button/select-button.component';
import { SMZ_COMPONENT_DEFAULTS, smzComponentDefaults, smzSetComponentDefaults } from './component-defaults';
import { SmzComponentDefaults } from './engine/theme.models';

const BUILT_IN = { severity: 'primary', size: 'md', rounded: false };

function read(component: string, provided?: SmzComponentDefaults): typeof BUILT_IN {
  const injector = Injector.create({ providers: provided ? [{ provide: SMZ_COMPONENT_DEFAULTS, useValue: provided }] : [] });

  return runInInjectionContext(injector, () => smzComponentDefaults(component, BUILT_IN));
}

describe('smzComponentDefaults', () => {
  it('devolve as constantes do componente quando o tema não define nada', () => {
    expect(read('spec-none')).toEqual(BUILT_IN);
    expect(read('spec-none', { other: { severity: 'danger' } })).toEqual(BUILT_IN);
  });

  it('o tema fornecido sobrescreve só as props que define', () => {
    expect(read('spec-theme', { 'spec-theme': { severity: 'secondary' } })).toEqual({ severity: 'secondary', size: 'md', rounded: false });
  });

  it('SMZ_COMPONENT_DEFAULTS vence smzSetComponentDefaults, que vence as constantes', () => {
    smzSetComponentDefaults({ 'spec-global': { severity: 'success', size: 'sm' } });

    expect(read('spec-global')).toEqual({ severity: 'success', size: 'sm', rounded: false });
    expect(read('spec-global', { 'spec-global': { size: 'lg' } })).toEqual({ severity: 'success', size: 'lg', rounded: false });
  });
});

describe('smzResolveConfirmationButtons', () => {
  it('usa o padrão do componente', () => {
    expect(smzResolveConfirmationButtons({})).toEqual({ rejectSeverity: 'secondary', rejectVariant: 'outlined', acceptSeverity: 'primary' });
  });

  it('o padrão do tema vale quando a chamada não define, e a chamada vence', () => {
    const theme = { ...SMZ_CONFIRMATION_DEFAULTS, rejectVariant: 'text', acceptSeverity: 'success' } as const;

    expect(smzResolveConfirmationButtons({}, theme)).toEqual({ rejectSeverity: 'secondary', rejectVariant: 'text', acceptSeverity: 'success' });
    expect(smzResolveConfirmationButtons({ acceptSeverity: 'danger', rejectSeverity: 'primary', rejectVariant: 'solid' }, theme))
      .toEqual({ rejectSeverity: 'primary', rejectVariant: 'solid', acceptSeverity: 'danger' });
  });
});

describe('defaults.dialog', () => {
  function themed(provided?: SmzComponentDefaults): SmzDialogDefaults {
    const injector = Injector.create({ providers: provided ? [{ provide: SMZ_COMPONENT_DEFAULTS, useValue: provided }] : [] });

    return runInInjectionContext(injector, () => smzComponentDefaults<SmzDialogDefaults>('dialog', SMZ_DIALOG_DEFAULTS));
  }

  it('o padrão do componente reproduz o visual anterior: fechar só com ícone, cancelar outlined sem severidade própria', () => {
    expect(SMZ_DIALOG_DEFAULTS).toEqual({ closeButtonVariant: 'text', cancelButtonVariant: 'outlined' });
    expect(smzResolveDialogCloseButtonVariant(themed())).toBe('text');
    expect(smzDialogCloseButtonClass('text')).not.toContain('border');
    expect(smzResolveDialogCancelButton(undefined, themed())).toEqual({ variant: 'outlined', severity: undefined });
  });

  it('o tema troca a variante do botão fechar, e um valor desconhecido cai no padrão do componente', () => {
    expect(smzResolveDialogCloseButtonVariant(themed({ dialog: { closeButtonVariant: 'outlined' } }))).toBe('outlined');
    expect(smzResolveDialogCloseButtonVariant(themed({ dialog: { closeButtonVariant: 'solid' } }))).toBe('text');
    expect(smzDialogCloseButtonClass('outlined')).toContain('border border-ui-dialog-header');
    expect(smzDialogCloseButtonClass('outlined')).toContain(smzDialogCloseButtonClass('text'));
  });

  it('o tema define variante e severidade do botão Cancelar quando não há cancelClass', () => {
    const theme = themed({ dialog: { cancelButtonVariant: 'text', cancelButtonSeverity: 'secondary' } });

    expect(smzResolveDialogCancelButton(undefined, theme)).toEqual({ variant: 'text', severity: 'secondary' });
    expect(smzResolveDialogCancelButton('  ', theme)).toEqual({ variant: 'text', severity: 'secondary' });
    expect(smzResolveDialogCancelButton(null, { cancelButtonSeverity: 'danger' })).toEqual({ variant: 'outlined', severity: 'danger' });
  });

  it('cancelClass definido vence o tema: o rodapé não passa variante nem severidade ao botão', () => {
    const theme = themed({ dialog: { cancelButtonVariant: 'text', cancelButtonSeverity: 'secondary' } });

    expect(smzResolveDialogCancelButton('p-button-outlined', theme)).toEqual({});
    expect(smzResolveDialogCancelButton('smz-cancel-button', theme)).toEqual({});
  });
});

describe('smzSetComponentDefaults (desfazer)', () => {
  it('devolve uma função que restaura os padrões globais anteriores do componente', () => {
    smzSetComponentDefaults({ 'spec-undo': { severity: 'success' } });
    const undo = smzSetComponentDefaults({ 'spec-undo': { severity: 'danger', size: 'lg' }, 'spec-undo-new': { size: 'sm' } });

    expect(read('spec-undo')).toEqual({ severity: 'danger', size: 'lg', rounded: false });
    expect(read('spec-undo-new')).toEqual({ severity: 'primary', size: 'sm', rounded: false });

    undo();

    expect(read('spec-undo')).toEqual({ severity: 'success', size: 'md', rounded: false });
    expect(read('spec-undo-new')).toEqual(BUILT_IN);
  });
});

describe('smzNormalizeSelectButtonSize', () => {
  it('aceita o vocabulário novo e o antigo', () => {
    expect(smzNormalizeSelectButtonSize('sm')).toBe('sm');
    expect(smzNormalizeSelectButtonSize('small')).toBe('sm');
    expect(smzNormalizeSelectButtonSize('lg')).toBe('lg');
    expect(smzNormalizeSelectButtonSize('large')).toBe('lg');
    expect(smzNormalizeSelectButtonSize('md')).toBe('md');
    expect(smzNormalizeSelectButtonSize(undefined)).toBe('md');
  });
});
