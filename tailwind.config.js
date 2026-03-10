/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  safelist: [
    { pattern: /bg-(indigo|cyan|violet|emerald)-(50|100|200|500|600|700)/ },
    { pattern: /text-(indigo|cyan|violet|emerald)-(500|600|700|800)/ },
    { pattern: /border-(indigo|cyan|violet|emerald)-(100|200|300|400|500)/ },
    { pattern: /ring-(indigo|cyan|violet|emerald)-(400|500|600)/ },
    { pattern: /from-(indigo|cyan|violet|emerald)-(500|600)/ },
    { pattern: /to-(indigo|cyan|violet|emerald)-(400|500|600)/ },
    { pattern: /divide-(indigo|cyan|violet|emerald)-(100|200)/ },
  ],
  theme: {
    extend: {
      animation: {
        'slide-up': 'slideUp 0.3s ease-out',
        'fade-in': 'fadeIn 0.2s ease-out',
        'progress-fill': 'progressFill 0.6s ease-out',
      },
      keyframes: {
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        progressFill: {
          '0%': { width: '0%' },
        },
      },
    },
  },
  plugins: [],
}
