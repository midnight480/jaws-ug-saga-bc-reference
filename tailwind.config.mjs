/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        aws: {
          compute: '#ed7100',
          storage: '#7aa116',
          database: '#c925d1',
          network: '#8c4fff',
          integration: '#e7157b',
          analytics: '#3b48cc',
          management: '#555f6d',
          security: '#dd344c',
          devtools: '#4d27aa',
          financial: '#1d8102',
        },
      },
    },
  },
  plugins: [],
};
