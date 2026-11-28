/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        coy: {
          pink: '#FF3D81',
          ink: '#15121D',
          darkBg: '#000000',
          canvasBg: '#F6F4FA',
          lavender: '#E7E0FF',
          mint: '#CBF4E0',
          peach: '#FFE1CF',
          cream: '#FFF4EE',
          muted: '#6D6979',
          border: '#15121D',
          like: '#10B981',
          pass: '#EF4444',
        },
      },
      fontFamily: {
        primary: ['"Bricolage Grotesque"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'coy-sm': '3px 3px 0px 0px #15121D',
        'coy': '4px 4px 0px 0px #15121D',
        'coy-lg': '6px 6px 0px 0px #15121D',
        'coy-xl': '8px 8px 0px 0px #15121D',
        'coy-pink': '4px 4px 0px 0px #FF3D81',
      },
      borderRadius: {
        'coy-sm': '18px',
        'coy-md': '22px',
        'coy-card': '28px',
        'coy-lg': '32px',
      },
    },
  },
  plugins: [],
};
