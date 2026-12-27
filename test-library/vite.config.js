import tailwindcss from '@tailwindcss/vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';

export default defineConfig({
	// Tailwind backs the demo-section components copied from the demo page
	// (their markup uses utility classes); the library itself ships plain
	// .sf-* CSS and never needs it.
	plugins: [svelte(), tailwindcss()]
});
