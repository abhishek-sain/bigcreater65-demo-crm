import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Deployed at https://abhishek-sain.github.io/bigcreater65-demo-crm/
export default defineConfig({
  base: '/bigcreater65-demo-crm/',
  plugins: [react(), tailwindcss()],
})
