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
        // Couleurs du drapeau béninois
        'benin-green': '#008751',
        'benin-yellow': '#FCD116',
        'benin-red': '#E8112D',
        // Couleurs des secteurs
        'sector-education': '#3B82F6',
        'sector-sante': '#10B981',
        'sector-agriculture': '#84CC16',
        'sector-infrastructure': '#F59E0B',
        'sector-securite': '#EF4444',
        'sector-economie': '#8B5CF6',
        'sector-social': '#EC4899',
        'sector-culture': '#06B6D4',
        'sector-gouvernance': '#6B7280',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
