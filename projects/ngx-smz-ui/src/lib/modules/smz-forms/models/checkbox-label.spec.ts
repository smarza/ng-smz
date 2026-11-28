import { describe, expect, it } from 'vitest';

import { smzResolveCheckboxLabel } from './checkbox-label';
import { SmzCheckBoxControl } from './control-types';

function campo(extra: Partial<SmzCheckBoxControl> = {}): SmzCheckBoxControl {
  return { propertyName: 'windows', name: 'Usar autenticação do windows *', ...extra } as SmzCheckBoxControl;
}

describe('smzResolveCheckboxLabel', () => {
  it('sem opção nenhuma, o nome fica ao lado da caixa', () => {
    expect(smzResolveCheckboxLabel(campo())).toEqual({ nameAbove: false, sideText: null });
  });

  it('o padrão do tema "above" leva o nome para cima', () => {
    expect(smzResolveCheckboxLabel(campo(), 'above')).toEqual({ nameAbove: true, sideText: null });
  });

  it('a opção do campo vence o tema', () => {
    expect(smzResolveCheckboxLabel(campo({ labelPosition: 'inline' }), 'above').nameAbove).toBe(false);
    expect(smzResolveCheckboxLabel(campo({ labelPosition: 'above' }), 'inline').nameAbove).toBe(true);
  });

  it('hideLabel põe o nome ao lado da caixa mesmo com o tema "above"', () => {
    expect(smzResolveCheckboxLabel(campo({ hideLabel: true, labelPosition: 'above' }), 'above')).toEqual({ nameAbove: false, sideText: null });
  });

  it('useLabel mostra o texto próprio ao lado e o nome em cima', () => {
    expect(smzResolveCheckboxLabel(campo({ showLabel: true, label: 'Sim' }), 'inline')).toEqual({ nameAbove: true, sideText: 'Sim' });
  });

  it('um valor desconhecido no tema é ignorado', () => {
    expect(smzResolveCheckboxLabel(campo(), 'left').nameAbove).toBe(false);
  });
});
