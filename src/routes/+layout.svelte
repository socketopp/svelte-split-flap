<script>
	import '../app.css';
	import { env } from '$env/dynamic/public';
	import { logger } from '$lib/logger.js';

	const LOGGER_ENABLED = env.PUBLIC_LOGGER_ENABLED;

	logger.config.setEnabled(LOGGER_ENABLED === 'true');

	let { children } = $props();
</script>

{@render children()}
