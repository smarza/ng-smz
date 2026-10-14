/** @type {import('tailwindcss').Config} */
export default {
  presets: [
    require('../../dist/ngx-smz-ui/tailwind.preset.js'),
    require('../ngx-smz-ui-kit/tailwind.preset.js'),
  ],
  content: [
    'projects/e2e-builder-harness/src/**/*.{html,ts}',
    'projects/ngx-smz-ui-layout/src/**/*.{html,ts}',
    'projects/ngx-smz-ui/src/**/*.{html,ts}',
    'projects/ngx-smz-ui-kit/src/**/*.{html,ts}',
  ],
};
