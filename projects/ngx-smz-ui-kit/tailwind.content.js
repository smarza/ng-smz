const path = require('path');

/**
 * Globs que o Tailwind do app consumidor deve escanear para gerar as classes usadas
 * pelos componentes do ui-kit. O Tailwind v3 ignora `content` vindo de presets,
 * entao o app precisa incluir isso no proprio tailwind.config:
 *
 *   content: [ 'src/**\/*.{html,ts}', ...require('@ngx-smz/ui-kit/tailwind.content') ]
 */
module.exports = [
  path.join(__dirname, 'fesm2022', '**', '*.mjs').replace(/\\/g, '/'),
];
