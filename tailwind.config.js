/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 古风色系 - 参考古村遗韵设计系统
        vermilion: {
          DEFAULT: '#C53D43',
          dark: '#9B2D32',
          light: '#E87477',
        },
        indigo: {
          DEFAULT: '#2E5C85',
          dark: '#1E3D5A',
          light: '#4A7BAF',
        },
        bamboo: {
          DEFAULT: '#789262',
          light: '#A3B894',
        },
        ochre: {
          DEFAULT: '#A0522D',
          light: '#C4784E',
        },
        ink: {
          DEFAULT: '#2B2B2B',
          light: '#4A4A4A',
          muted: '#6B6B6B',
        },
        'rice-paper': {
          DEFAULT: '#F5F0E8',
          warm: '#FAF6EE',
          dim: '#EDE6DA',
        },
        mist: '#D4CFC2',
        gold: '#C9A962',
      },
      fontFamily: {
        title: ['"ZCOOL XiaoWei"', '"Noto Serif SC"', 'serif'],
        body: ['"Noto Serif SC"', '"PingFang SC"', '"Microsoft YaHei"', 'serif'],
        brush: ['"Ma Shan Zheng"', 'cursive'],
      },
      fontSize: {
        'xs': '0.75rem',
        'sm': '0.875rem',
        'base': '1rem',
        'lg': '1.125rem',
        'xl': '1.25rem',
        '2xl': '1.5rem',
        '3xl': '1.875rem',
        '4xl': '2.25rem',
        '5xl': '3rem',
        '6xl': '3.75rem',
        'display': '5.5rem',
      },
      spacing: {
        'xs': '0.25rem',
        'sm': '0.5rem',
        'md': '0.75rem',
        'base': '1rem',
        'lg': '1.5rem',
        'xl': '2rem',
        '2xl': '3rem',
        '3xl': '4rem',
        '4xl': '6rem',
        '5xl': '8rem',
      },
      boxShadow: {
        'sm': '0 1px 3px rgba(43, 43, 43, 0.08)',
        'md': '0 4px 16px rgba(43, 43, 43, 0.10)',
        'lg': '0 8px 30px rgba(43, 43, 43, 0.12)',
        'ink': '0 4px 20px rgba(43, 43, 43, 0.15)',
        'glow': '0 0 40px rgba(197, 61, 67, 0.15)',
      },
      borderRadius: {
        'sm': '2px',
        'md': '4px',
        'lg': '8px',
      },
      transitionTimingFunction: {
        'out': 'cubic-bezier(0.22, 1, 0.36, 1)',
        'in-out': 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
      transitionDuration: {
        'normal': '400ms',
        'slow': '700ms',
      },
    },
  },
  plugins: [],
}
