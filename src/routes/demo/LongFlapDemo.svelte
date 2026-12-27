<script>
	import LongFlap from '$lib/split-flap/LongFlap.svelte';
	import DemoSection from './DemoSection.svelte';
	import { flapContent } from './flapContent.js';

	// LongFlapDemo — port of the React demo's LongFlapDemo: one wide flap
	// switching between arbitrary content (emoji + label) by id — the
	// flagship LongFlap use case. The original's demo gradient goes through
	// the `background` prop and its rounded/overflow-clipped digits through
	// arbitrary variants on className.
	/** @type {import('$lib/split-flap/types.js').LongFlapEntry[]} */
	const weatherFlaps = [
		{
			id: 'weather-sunny',
			content: flapContent(
				'<div style="display:flex;align-items:center;gap:8px;font-size:32px"><span>☀️</span><span>Sunny</span></div>'
			)
		},
		{
			id: 'weather-cloudy',
			content: flapContent(
				'<div style="display:flex;align-items:center;gap:8px;font-size:32px"><span>☁️</span><span>Cloudy</span></div>'
			)
		},
		{
			id: 'weather-rainy',
			content: flapContent(
				'<div style="display:flex;align-items:center;gap:8px;font-size:32px"><span>🌧️</span><span>Rainy</span></div>'
			)
		},
		{
			id: 'weather-snowy',
			content: flapContent(
				'<div style="display:flex;align-items:center;gap:8px;font-size:32px"><span>❄️</span><span>Snowy</span></div>'
			)
		}
	];

	let weatherId = $state('weather-sunny');

	/** @param {string} id */
	const weatherLabel = (id) => {
		const name = id.replace('weather-', '');
		return name.charAt(0).toUpperCase() + name.slice(1);
	};
</script>

<DemoSection>
	<h2 class="mb-4 flex items-center gap-2 text-2xl font-bold text-[#2d3748]">LongFlap</h2>
	<p class="mb-6 text-[0.95rem] text-[#4a5568]">
		&lt;LongFlap&gt; supports using custom components in flaps with ID-based switching, perfect
		for complex content like icons with text or images.
	</p>

	<div class="my-8 flex justify-center">
		<LongFlap
			flaps={weatherFlaps}
			displayId={weatherId}
			digitWidth={300}
			timing={80}
			size="large"
			theme="dark"
			className="weather-flap [&_.sf-digit]:rounded-lg [&_.sf-digit]:overflow-hidden"
		/>
	</div>

	<p class="text-center text-[0.95rem] font-medium text-[#4a5568]">Manual Control:</p>
	<div class="mt-2 flex flex-wrap justify-center gap-2">
		{#each weatherFlaps as flap (flap.id)}
			<button
				type="button"
				onclick={() => (weatherId = flap.id)}
				class="rounded-md border-2 px-4 py-2 text-[0.9rem] font-medium transition-all duration-200 {weatherId ===
				flap.id
					? '-translate-y-px border-[#667eea] bg-[#667eea] text-white shadow-[0_4px_8px_rgba(102,126,234,0.3)]'
					: 'border-[#e2e8f0] bg-white text-[#4a5568] hover:-translate-y-px hover:border-[#667eea] hover:bg-[#f7fafc]'}"
			>
				{weatherLabel(flap.id)}
			</button>
		{/each}
	</div>
</DemoSection>
