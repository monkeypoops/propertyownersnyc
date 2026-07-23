import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: '#e31c5f',
          hover: '#d70466',
          light: '#fef1f6',
        },
        success: {
          DEFAULT: '#008a05',
          bg: '#f0fdf1',
        },
        warning: {
          DEFAULT: '#b86200',
          bg: '#fff8f0',
        },
        info: {
          DEFAULT: '#0066cc',
          bg: '#f0f7ff',
        },
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 8px rgba(0,0,0,0.08)',
        'card-lg': '0 6px 20px rgba(0,0,0,0.1)',
      },
    },
  },
  plugins: [],
}
export default config