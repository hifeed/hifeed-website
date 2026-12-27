/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './app/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-body)', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-body)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        hifeed: {
          canvas: '#F4F7F5',
          surface: '#FFFFFF',
          border: '#D8E3DD',
          pine: '#063B2D',
          'pine-soft': '#0C4F3D',
          cta: '#007A5A',
          'cta-hover': '#006348',
          green: '#00AB7E',
          mint: '#4ADEB5',
          'mint-soft': '#E3EFEA',
          ink: '#0F1F1A',
          muted: '#374C45',
          // Legacy aliases kept for /mrv/* backward compatibility
          light: '#E8F5F0',
          dark: '#006B4F',
          accent: '#007A5A',
          gray: '#F4F7F5',
        },
        'hifeed-green': '#00AB7E',
        'hifeed-light': '#E8F5F0',
        'hifeed-dark': '#006B4F',
        'hifeed-accent': '#007A5A',
        'hifeed-gray': '#F4F7F5',
      },
      boxShadow: {
        mineral: '0 12px 32px -12px rgba(6, 59, 45, 0.10)',
        'mineral-lg': '0 24px 48px -18px rgba(6, 59, 45, 0.14)',
      },
    },
  },
  plugins: [],
};
