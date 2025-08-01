import fs from 'fs'
import path from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'


// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(),],

  server:{
    https:{
       key: fs.readFileSync(path.resolve('../cert/frontend-key.pem')),
      cert: fs.readFileSync(path.resolve('../cert/frontend-cert.pem'))
    },
    port:5173,
    cors:{origin: 'https://localhost:3000', credentials:true}
  }
})
