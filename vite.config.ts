import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({ plugins: [react()], base: '/aimijorneyv3rf/', build: { sourcemap: false } });
