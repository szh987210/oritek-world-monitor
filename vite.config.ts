import { defineConfig } from 'vite'
import { resolve } from 'path'
import fs from 'fs'

function copyDataPlugin() {
  return {
    name: 'copy-data-to-dist',
    closeBundle() {
      const srcDir = resolve(__dirname, 'data')
      const destDir = resolve(__dirname, 'dist', 'data')
      if (!fs.existsSync(destDir)) fs.mkdirSync(destDir, { recursive: true })
      for (const file of fs.readdirSync(srcDir)) {
        const srcPath = resolve(srcDir, file)
        const destPath = resolve(destDir, file)
        if (fs.statSync(srcPath).isFile()) {
          fs.copyFileSync(srcPath, destPath)
        }
      }
      console.log(`[copyDataPlugin] Copied data/ files to dist/data/`)
    },
  }
}

export default defineConfig(({ mode }) => ({
  base: '/oritek-world-monitor/',
  plugins: [copyDataPlugin()],
  define: {
    // #10: 生产模式关闭详细日志，开发模式保留
    __DEBUG__: mode === 'development',
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        bigscreen: resolve(__dirname, 'bigscreen.html'),
      },
    },
  },
}))
