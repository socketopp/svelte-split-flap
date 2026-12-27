<script>
	import SplitFlap from '$lib/split-flap/SplitFlap.svelte';
	import { Presets } from '$lib/split-flap/presets';
	import DemoSection from './DemoSection.svelte';
	import SoundToggle from './SoundToggle.svelte';

	// CarouselDemo — port of the React demo's CarouselDemo: a word list
	// rotating through one 6-character board every 2s.
	/** @type {string[]} */
	const carouselWords = ['HELLO', 'WORLD', 'REACT', 'SPLIT', 'FLAP', 'TOKYO', 'PARIS', 'LONDON'];

	let carouselIndex = $state(0);

	// Sound is opt-in and starts muted (browsers require a user gesture
	// before audio can play — flipping the toggle on is that gesture).
	let soundOn = $state(false);

	$effect(() => {
		const interval = setInterval(() => {
			carouselIndex = (carouselIndex + 1) % carouselWords.length;
		}, 2000);
		return () => clearInterval(interval);
	});

	const carouselText = $derived(carouselWords[carouselIndex]);
</script>

<DemoSection>
	<div class="mb-4 flex flex-wrap items-center justify-between gap-3">
		<h2 class="flex items-center gap-2 text-2xl font-bold text-[#2d3748]">Text Carousel</h2>
		<SoundToggle bind:soundOn />
	</div>
	<p class="mb-6 text-[0.95rem] text-[#4a5568]">
		Rotating city names demonstrating letter transition effects
	</p>
	<div
		class="my-4 flex min-h-[120px] items-center justify-center rounded-lg border-2 border-dashed border-black/10 bg-black/5 p-8 max-[480px]:p-2 max-md:min-h-[100px] max-md:p-4"
	>
		<SplitFlap
			value={carouselText}
			chars={Presets.ALPHANUM}
			length={6}
			size="medium"
			theme="dark"
			timing={20}
			sound={soundOn}
		/>
	</div>
</DemoSection>
