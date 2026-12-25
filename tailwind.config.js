/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        zitlin: {
          sidebar: '#162534',
          sidebarHover: '#1c2e40',
          sidebarActive: '#23415c',
          bg: '#f5f7fa',
          navy: '#1e293b',
          blue: '#2d5a88',
          blueHover: '#23476d',
          green: '#5f7f58',
          greenDark: '#4a6844',
          purple: '#5b4a82',
          purpleDark: '#433268',
          terracotta: '#ba3c3c',
          warning: '#c27803',
          ota: '#be185d',
          otaBg: '#fee2e2',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
