<script>
	import SplitFlap from '$lib/split-flap/SplitFlap.svelte';
	import { Presets } from '$lib/split-flap/presets';
	import DemoSection from './DemoSection.svelte';
	import SoundToggle from './SoundToggle.svelte';

	// CityFlipDemo — cycles through cities around the world on one board; the
	// button advances to the next city (wrapping). Sound is opt-in via the
	// section toggle and starts muted (browsers require a user gesture before
	// audio can play — flipping the toggle on is that gesture).
	/** @type {string[]} */
	const cities = ['TOKYO', 'NEW YORK', 'PARIS', 'SYDNEY', 'CAIRO'];

	let cityIndex = $state(0);
	let soundOn = $state(false);
</script>

<DemoSection>
	<div class="mb-4 flex flex-wrap items-center justify-between gap-3">
		<h2 class="flex items-center gap-2 text-2xl font-bold text-[#2d3748]">City Flip</h2>
		<SoundToggle bind:soundOn />
	</div>
	<p class="mb-6 text-[0.95rem] text-[#4a5568]">
		Cities around the world on one board — flip to the next destination, sound included.
	</p>
	<div
		class="my-4 flex min-h-[120px] items-center justify-center rounded-lg border-2 border-dashed border-black/10 bg-black/5 p-8 max-[480px]:p-2 max-md:min-h-[100px] max-md:p-4"
	>
		<SplitFlap
			value={cities[cityIndex]}
			chars={Presets.ALPHANUM}
			length={8}
			size="large"
			theme="dark"
			sound={soundOn}
		/>
	</div>
	<div class="mt-2 flex justify-center">
		<button
			type="button"
			onclick={() => (cityIndex = (cityIndex + 1) % cities.length)}
			class="rounded-md border-2 border-[#667eea] bg-[#667eea] px-6 py-2.5 text-[0.95rem] font-bold text-white shadow-[0_4px_8px_rgba(102,126,234,0.3)] transition-all duration-200 hover:-translate-y-px hover:shadow-[0_6px_12px_rgba(102,126,234,0.4)]"
		>
			Next city →
		</button>
	</div>
</DemoSection>
