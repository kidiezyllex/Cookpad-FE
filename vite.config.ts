import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
	plugins: [react()],
	resolve: {
		alias: {
			'@': path.resolve(__dirname, '.'),
			'@pages': path.resolve(__dirname, 'src/pages'),
			'next/image': path.resolve(__dirname, 'src/shims/next-image.tsx'),
			'next/link': path.resolve(__dirname, 'src/shims/next-link.tsx'),
			'next/navigation': path.resolve(__dirname, 'src/shims/next-navigation.ts')
		}
	},
	server: {
		host: true,
		port: 5173
	}
});

