/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220, 24%, 11%)',
        accent: 'hsl(10, 90%, 55%)',
        primary: 'hsl(225, 71%, 51%)',
        surface: 'hsl(220, 24%, 15%)',
        textPrimary: 'hsl(0, 0%, 95%)',
        textSecondary: 'hsl(0, 0%, 70%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
        'full': '9999px',
      },
      boxShadow: {
        'lg': '0 16px 48px hsla(0, 0%, 0%, 0.16)',
        'md': '0 8px 24px hsla(0, 0%, 0%, 0.12)',
        'sm': '0 2px 4px hsla(0, 0%, 0%, 0.08)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
    },
  },
  plugins: [],
}