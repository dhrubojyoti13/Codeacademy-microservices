import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [
      react(),
      federation({
        name: 'shell',
        remotes: {
          catalogMfe:
            env.VITE_CATALOG_REMOTE_URL ||
            'http://localhost:5174/assets/remoteEntry.js',
          authMfe:
            env.VITE_AUTH_REMOTE_URL ||
            'http://localhost:5175/assets/remoteEntry.js',
          studentMfe:
            env.VITE_STUDENT_REMOTE_URL ||
            'http://localhost:5176/assets/remoteEntry.js',
        },
        shared: ['react', 'react-dom', 'react-router-dom', 'axios'],
      }),
    ],
    build: {
      target: 'esnext',
      minify: false,
      cssCodeSplit: false,
    },
  };
});
