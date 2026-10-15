/** @type {import('tailwindcss').Config} */

export default {
    presets: [require('../ngx-smz-ui-kit/tailwind.preset.js')],
    darkMode: ['selector', '[class="app-dark"]'],
    content: [
        './projects/playground/src/**/*.{html,ts,scss,css}',
        './projects/ngx-smz-ui-layout/src/**/*.{html,ts,scss,css}',
        './projects/ngx-smz-ui/src/**/*.{html,ts,scss,css}',
        './projects/ngx-smz-ui-kit/src/**/*.{html,ts}',
    ],
    plugins: [],
    theme: {
        screens: {
            sm: '576px',
            md: '768px',
            lg: '992px',
            xl: '1200px',
            '2xl': '1920px'
        },
        extend: {
            colors: {
                'surface-border': 'var(--surface-border)'
            }
        }
    }
};
