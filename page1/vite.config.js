import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [ tailwindcss(),react()],
   optimizeDeps: {
    include: [
      'react',
      'react-dom/client',
      'react-icons/go'
    ],
    exclude: [
      // Si tu veux que certaines libs ne soient jamais précompilées
    ]
  }
})
