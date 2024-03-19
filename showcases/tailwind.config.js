/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./projects/material-demo/src/**/*.{html,ts}",
    "./projects/primeng-demo/src/**/*.{html,ts}",
    "../packages/core/dist/**/*.{html,ts,tsx,js,jsx,mjs}",
    "../packages/material/dist/**/*.{html,ts,tsx,js,jsx,mjs}",
    "../packages/primeng/dist/**/*.{html,ts,tsx,js,jsx,mjs}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}

