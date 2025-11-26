import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/beyond-reality-lab/', // ← この1行を追加（前後にスラッシュが必要です）
})