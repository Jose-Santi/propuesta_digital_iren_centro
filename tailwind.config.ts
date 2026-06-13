import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './context/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          azul: '#023E73',
          celeste: '#0FAEBF',
          light: '#E8F7FA',
          dark: '#012A4F',
        },
        estado: {
          completado: '#16A34A',
          actual: '#023E73',
          pendiente: '#94A3B8',
          alerta: '#D97706',
          riesgo: '#DC2626',
        },
      },
      boxShadow: {
        soft: '0 10px 30px rgba(2, 62, 115, 0.10)',
      },
    },
  },
  plugins: [],
};

export default config;
