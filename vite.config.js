
import { defineConfig, loadEnv } from 'vite'
import mkcert from 'vite-plugin-mkcert'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  const isLocal = command === 'serve'
  const env = loadEnv(mode, '.', '')
  const useHttps = env.VITE_USE_HTTPS === 'true'

  return {
    server: {
      host: true,
      https: isLocal && useHttps
    },
    plugins: [
      react(),
      isLocal && useHttps && mkcert(),
      babel({ presets: [reactCompilerPreset()] })
    ].filter(Boolean)
  }
})
