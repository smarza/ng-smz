import { type SmzLayoutsConfig, SmzLoader } from '@ngx-smz/core';

export const smzLayoutsConfig: SmzLayoutsConfig = {
  debugMode: false,
  loader: {
    type: SmzLoader.CUBE,
    title: 'Carregando...',
    message: 'Aguarde.',
  },
};
