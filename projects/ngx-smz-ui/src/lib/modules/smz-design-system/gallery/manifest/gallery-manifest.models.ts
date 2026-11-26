/**
 * Manifesto da galeria de referência do Design System: dado puro, sem dependência de Angular,
 * para ser lido também pelos testes (e2e/design-system) e por ferramentas.
 */
export type SmzGalleryGroup = 'kit' | 'core' | 'layout';

export interface SmzGalleryManifestEntry {
  /** Identificador estável, usado na rota (`/design-system/gallery/<id>`) e no nome das capturas. */
  id: string;
  label: string;
  group: SmzGalleryGroup;
  /**
   * Cenas além da padrão (`default`), cada uma capturada separadamente. Use para estados que ocupam a tela
   * ou se sobrepõem: painel de overlay aberto, diálogo, gaveta.
   */
  scenes?: string[];
}

export const SMZ_GALLERY_DEFAULT_SCENE = 'default';
