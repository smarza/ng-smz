import { defineSmzTheme, smzHephaestusPreset } from '@ngx-smz/ui-kit';

/**
 * Arquivo de tema do Hephaestus: parte do preset `smzHephaestusPreset` (âmbar sobre superfícies cinza-azuladas).
 * Substitui o antigo `theme.css`. O que o app quiser mudar de aparência das libs muda aqui, em `components`.
 */
export const hephaestusTheme = defineSmzTheme({
  name: 'hephaestus-app',
  extends: smzHephaestusPreset,
  // Diferença conhecida: o layout antigo escrevia o título da página em maiúsculas. A casca nova não tem token de
  // caixa do texto (ver "O que muda de propósito" em docs/design-system/migracao-layout.md).
});
