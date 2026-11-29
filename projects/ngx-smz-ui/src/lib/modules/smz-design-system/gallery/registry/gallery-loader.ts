import { Type } from '@angular/core';

/** Carregamento tardio do componente de uma entrada da galeria. */
export type SmzGalleryLoader = () => Promise<Type<unknown>>;
