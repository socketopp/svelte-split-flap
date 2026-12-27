<script>
	/**
	 * Shared section shell for the demo page — the Tailwind translation of
	 * the React demo's `.demo-section` card. Demo-only styling (the published
	 * library ships plain `.sf-*` CSS instead).
	 *
	 * @type {{ children: import('svelte').Snippet }}
	 */
	let { children } = $props();
</script>

<div
	class="mb-12 rounded-xl border-2 border-[rgba(102,126,234,0.2)] bg-[linear-gradient(135deg,rgba(102,126,234,0.1),rgba(118,75,162,0.1))] p-8 shadow-[0_4px_15px_rgba(0,0,0,0.1)] max-md:p-6"
>
	{@render children()}
</div>
