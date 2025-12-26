/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          dark: '#0f172a',    // Fondo muy oscuro
          panel: '#1e293b',   // Paneles un poco mas claros
          accent: '#06b6d4',  // Cyan neun para bordes/texto
          danger: '#ef4444',  // Rojo para alertas
          success: '#22c55e'  // Verde para online
        }
      }
    },
  },
  plugins: [],
}

