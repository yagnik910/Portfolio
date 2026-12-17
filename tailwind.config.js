/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#FFFFFF',
          surface: '#F7F8FC',
          card: '#FFFFFF',
          ink: '#171923',
          muted: '#667085',
          indigo: '#635BFF',
          violet: '#8B5CF6',
          blue: '#3182F6',
          pink: '#F9A8D4',
          orange: '#FDBA74',
          border: '#E8EAF0',
          success: '#16A34A',
        },
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Space Grotesk"', '"Sora"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        card: '0 4px 24px -4px rgba(23, 25, 35, 0.06), 0 1px 3px rgba(23, 25, 35, 0.04)',
        'card-hover': '0 20px 40px -12px rgba(99, 91, 255, 0.14), 0 4px 12px rgba(23, 25, 35, 0.06)',
        glow: '0 10px 30px -6px rgba(99, 91, 255, 0.35)',
      },
    },
  },
  plugins: [],
}
