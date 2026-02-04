import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { nodePolyfills } from 'vite-plugin-node-polyfills'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    nodePolyfills({
      // This adds the missing Node.js tools (Buffer, Global, Process)
      // that simple-peer needs to work.
      global: true,
      process: true,
      buffer: true,
    }),
  ],
  // 🔒 SECURITY: This prevents the browser from showing your original code
  build: {
    sourcemap: false, 
  },
  define: {
    // Some libraries look for 'global' instead of 'window'
    global: 'window', 
  },
})