import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'


// https://vite.dev/config/
export default defineConfig({
  server:{
    Proxy:{
      "api":"http://localhost:4000/api/jokes",

    }
  },
  plugins: [react(), tailwindcss(),],
})
