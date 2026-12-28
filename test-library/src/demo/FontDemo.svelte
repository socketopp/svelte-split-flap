<script>
	// JSDoc type names (StyleOverrides, Align, Size, LongFlapEntry, FontFamilyKey…) are the library's typedefs — the published package does not re-export them.
	import { SplitFlap } from 'svelte-split-flap';
	import { Presets } from 'svelte-split-flap';
	import DemoSection from './DemoSection.svelte';
	// The demo showcases every bundled and Google-Fonts family, so it pulls
	// the combined opt-in sheet (the per-family sheets are the lightweight
	// alternative). dDin, DINish and TeX Gyre Heros are self-hosted in
	// styles.css and need no import; nimbusSans uses a system-installed copy.
	import 'svelte-split-flap/google-fonts.css';

	// Font selection demo — the fontFamily/fontWeight props of SplitFlap.
	/** @type {FontFamilyKey[]} */
	const families = [
		'mono',
		'ubuntuMono',
		'nimbusSans',
		'dDin',
		'dinish',
		'heros',
		'herosCondensed',
		'brains',
		'ibm',
		'roboto',
		'mont',
		'barlow',
		'cabin',
		'cabinCondensed'
	];

	/** @type {Record<string, string>} */
	const familyLabels = {
		mono: 'mono',
		ubuntuMono: 'Ubuntu Mono',
		nimbusSans: 'Nimbus Sans',
		dDin: 'D-DIN',
		dinish: 'DINish',
		heros: 'TeX Gyre Heros',
		herosCondensed: 'TeX Gyre Heros Cn',
		brains: 'JetBrains Mono',
		ibm: 'IBM Plex Mono',
		roboto: 'Roboto Mono',
		mont: 'Montserrat',
		barlow: 'Barlow Condensed',
		cabin: 'Cabin',
		cabinCondensed: 'Cabin Condensed'
	};

	/** @type {FontWeightKey[]} */
	const weights = ['extralight', 'light', 'medium', 'semibold', 'bold'];

	/** @type {FontFamilyKey} */
	let family = $state('ubuntuMono');
	/** @type {FontWeightKey} */
	let weight = $state('bold');
	// Free-text test input, capped at 16 characters. maxlength covers real
	// typing/paste; the handler clamp also covers programmatic value sets.
	const MAX_TEXT_LENGTH = 16;
	let text = $state('SPLITFLAP');
</script>

<DemoSection>
	<h2 class="mb-4 flex items-center gap-2 text-2xl font-bold text-[#2d3748]">Fonts</h2>
	<p class="mb-6 text-[0.95rem] text-[#4a5568]">
		Pick a family and weight — the default is your system's Ubuntu Mono (nothing is downloaded).
		D-DIN, DINish and TeX Gyre Heros ship with the package; Nimbus Sans uses your system copy
		when installed; the Google-Fonts families load from their opt-in sheets. Families lacking
		the chosen weight render with the nearest available one.
	</p>

	<p class="mb-2 text-[0.9rem] font-bold text-[#4a5568]">Family:</p>
	<div class="mb-4 flex flex-wrap gap-2">
		{#each families as key (key)}
			<button
				type="button"
				onclick={() => (family = key)}
				class="rounded-md border-2 px-3 py-1.5 text-[0.85rem] font-medium transition-all duration-200 {family ===
				key
					? '-translate-y-px border-[#667eea] bg-[#667eea] text-white shadow-[0_4px_8px_rgba(102,126,234,0.3)]'
					: 'border-[#e2e8f0] bg-white text-[#4a5568] hover:-translate-y-px hover:border-[#667eea] hover:bg-[#f7fafc]'}"
			>
				{familyLabels[key]}
			</button>
		{/each}
	</div>

	<p class="mb-2 text-[0.9rem] font-bold text-[#4a5568]">Weight:</p>
	<div class="mb-4 flex flex-wrap gap-2">
		{#each weights as key (key)}
			<button
				type="button"
				onclick={() => (weight = key)}
				class="rounded-md border-2 px-3 py-1.5 text-[0.85rem] font-medium transition-all duration-200 {weight ===
				key
					? '-translate-y-px border-[#667eea] bg-[#667eea] text-white shadow-[0_4px_8px_rgba(102,126,234,0.3)]'
					: 'border-[#e2e8f0] bg-white text-[#4a5568] hover:-translate-y-px hover:border-[#667eea] hover:bg-[#f7fafc]'}"
			>
				{key.charAt(0).toUpperCase() + key.slice(1)}
			</button>
		{/each}
	</div>

	<label class="mb-2 block text-[0.9rem] font-bold text-[#4a5568]" for="font-demo-text">
		Test text (max 16 characters):
	</label>
	<input
		id="font-demo-text"
		type="text"
		maxlength={MAX_TEXT_LENGTH}
		value={text}
		oninput={(e) => {
			text = e.currentTarget.value.slice(0, MAX_TEXT_LENGTH);
		}}
		placeholder="Type to test…"
		class="mb-4 w-full max-w-[340px] rounded-md border-2 border-[#e2e8f0] bg-white px-3 py-2 text-[0.9rem] font-medium text-[#2d3748] transition-colors outline-none focus:border-[#667eea]"
	/>

	<div
		class="my-4 flex min-h-[120px] items-center justify-center overflow-x-auto rounded-lg border-2 border-dashed border-black/10 bg-black/5 p-8 max-[480px]:p-2 max-md:min-h-[100px] max-md:p-4"
	>
		<SplitFlap
			value={text}
			chars={Presets.ALPHANUM}
			length={Math.max(text.length, 1)}
			size="large"
			theme="dark"
			fontFamily={family}
			fontWeight={weight}
		/>
	</div>
</DemoSection>
