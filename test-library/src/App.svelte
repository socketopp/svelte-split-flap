<script>
	import { SplitFlap, Presets } from 'svelte-split-flap';
	import 'svelte-split-flap/styles.css';
	// Test app covers every Google-Fonts-based family, so import the combined
	// sheet. (A real app should import only the per-family sheets it needs.)
	import 'svelte-split-flap/google-fonts.css';
	// Tailwind backs the demo-section components copied from the demo page.
	import './app.css';
	import ClockDemo from './demo/ClockDemo.svelte';
	import FlightDemo from './demo/FlightDemo.svelte';
	import CarouselDemo from './demo/CarouselDemo.svelte';
	import CityFlipDemo from './demo/CityFlipDemo.svelte';
	import FontDemo from './demo/FontDemo.svelte';
	import SizeDemo from './demo/SizeDemo.svelte';
	import InputDemo from './demo/InputDemo.svelte';
	import StyleDemo from './demo/StyleDemo.svelte';
	import LongFlapDemo from './demo/LongFlapDemo.svelte';

	let currentText = $state('PRAGUE SK 0001');

	function changeText() {
		currentText = currentText === 'PRAGUE SK 0001' ? 'SAN FRAN SK 0001' : 'PRAGUE SK 0001';
	}

	// Every fontFamily value the library supports (see FONT_FAMILIES in the
	// package's fonts.js).
	const fonts = [
		'barlow',
		'dDin',
		'dinish',
		'heros',
		'herosCondensed',
		'nimbusSans',
		'brains',
		'ibm',
		'mono',
		'ubuntuMono',
		'roboto',
		'mont',
		'cabin',
		'cabinCondensed'
	];

	// Words each showcase board cycles through (all ≤14 chars; the boards use
	// length={14} so the width stays stable while flipping).
	const words = [
		'MÜNCHEN',
		'PRAGUE SK 0001',
		'SAN FRAN SK 0001',
		'ARRIVALS',
		'TERMINAL',
		'BOARDING',
		'GATE 42'
	];
	let wordIndex = $state(fonts.map(() => 0));

	function nextWord(i) {
		wordIndex[i] = (wordIndex[i] + 1) % words.length;
	}

	// --- Realistic-board experiment -------------------------------------
	// Aimed at photos of old mechanical departure boards: near-black leaves,
	// per-leaf sheen gradients, a dark hinge groove, glowing white characters.
	const realisticTexts = ['KOELN HBF', 'BERLIN TEGEL', 'DORTMUND', 'BERGAMO', 'ROM FIUMICINO'];
	let realisticIndex = $state(0);

	const realisticStyles = {
		container:
			'gap: 2px; padding: 10px; background: #050505; border-radius: 3px; ' +
			'box-shadow: 0 10px 30px rgba(0,0,0,0.7), inset 0 0 18px rgba(0,0,0,0.9);',
		digit:
			'margin: 0; background-color: #0a0a0a; border-radius: 1px; ' +
			'box-shadow: inset 0 0 5px rgba(0,0,0,0.85);',
		flapTop:
			'background: linear-gradient(170deg, #2a2a2a 0%, #171717 45%, #0b0b0b 100%); ' +
			'border: 1px solid #000; border-top-color: #3a3a3a; border-radius: 1px 1px 0 0; ' +
			'box-shadow: inset 0 1px 0 rgba(255,255,255,0.12), inset 0 -2px 3px rgba(0,0,0,0.6);',
		flapBottom:
			'background: linear-gradient(70deg, #1f1f1f 0%, #101010 55%, #090909 100%); ' +
			'border: 1px solid #000; border-bottom-color: #2a2a2a; border-radius: 0 0 1px 1px; ' +
			'box-shadow: inset 0 1px 0 rgba(255,255,255,0.7), inset 0 -1px 0 rgba(255,255,255,0.06);',
		text: 'color: #f4f2ec; text-shadow: 0 0 4px rgba(255,255,255,0.35), 0 1px 1px rgba(0,0,0,0.9);',
		hinge:
			'height: 2px; background: #000; ' +
			'box-shadow: 0 1px 2px rgba(0,0,0,0.9), 0 -1px 0 rgba(255,255,255,0.07);'
	};
</script>

<div class="mx-auto max-w-6xl px-6 py-10">
	<h1>Testing Split Flap (keep this one)</h1>
	<SplitFlap
		value={currentText}
		chars={Presets.ALPHANUM}
		timing={60}
		duration={300}
		size={64}
		length={14}
		className="rounded-md"
		fontFamily="barlow"
		fontWeight="medium"
		styles={{
			flapTop: 'background: black; border-bottom: 1px solid #1e1b4b;',
			flapBottom: 'background: #3d3d3d; color: #7c7271; border-top: 1px solid #7f1d1d;',
			text: 'color: white; font-weight: bold; text-shadow: 0 1px 2px rgba(0,0,0,0.5);',
			hinge: 'background: #757575; height: 1px; box-shadow: 0 1px 2px rgba(0,0,0,0.8);'
		}}
	/>
	<h1>Testing Split Flap ubuntuMono</h1>
	<SplitFlap
		value={currentText}
		chars={Presets.ALPHANUM}
		timing={60}
		duration={300}
		size={64}
		length={14}
		className="rounded-md"
		fontFamily="ubuntuMono"
		fontWeight="bold"
	/>

	<button onclick={changeText} class="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600">
		Change Text
	</button>

	<h2>Realistic board experiment</h2>
	<p class="hint">
		Styled purely via the <code>styles</code> prop to mimic photos of old mechanical departure boards:
		near-black leaves with a per-leaf sheen gradient, dark hinge groove, glowing white characters
		in DINish on a black chassis.
	</p>
	<div class="realistic-row">
		<SplitFlap
			value={realisticTexts[realisticIndex]}
			chars={Presets.ALPHANUM}
			className="realistic-board"
			fontFamily="dinish"
			fontWeight="bold"
			size={64}
			length={12}
			timing={70}
			duration={280}
			styles={realisticStyles}
		/>
		<button
			class="next-word"
			onclick={() => (realisticIndex = (realisticIndex + 1) % realisticTexts.length)}
		>
			Next word
		</button>
	</div>
	<p class="hint limits">
		What inline styles <em>cannot</em> fake: global light across the whole board (per-leaf gradients
		repeat), motion blur / leaf cast-shadows mid-flip, dust &amp; wear textures, leaf thickness,
		and photographic perspective tilt.
	</p>

	<h2>Font Showcase — all {fonts.length} families</h2>
	<p class="hint">
		One board per fontFamily value, all styled the same. Press "Next word" to flip a board to
		the next word (length is fixed at 14 so the width stays stable). Sound is off by default in
		2.0 (the demo sections below cover the sound path); timings are staggered so nothing
		clashes. The Google-based families load via the combined google-fonts.css import above.
	</p>

	<div class="font-grid">
		{#each fonts as name, i (name)}
			<div class="font-card">
				<code>fontFamily="{name}"</code>
				<div class="board-row">
					<SplitFlap
						value={words[wordIndex[i]]}
						chars={Presets.ALPHANUM}
						fontFamily={name}
						size={64}
						timing={60}
						duration={300}
						length={14}
					/>
					<button class="next-word" onclick={() => nextWord(i)}> Next word </button>
				</div>
			</div>
		{/each}
	</div>

	<h2>Demo-page sections — smoke-tested against the packed output</h2>
	<p class="hint">
		The nine sections from the demo page, copied verbatim with their imports rewritten to the
		package exports (<code>svelte-split-flap</code>), so everything the demo exercises — ticker
		clocks, words/chars modes, shared sound groups, font selection, sizes, the interactive
		input, the styles override bag and LongFlap snippets — runs here against the installed .tgz.
	</p>

	<ClockDemo />
	<FlightDemo />
	<CarouselDemo />
	<CityFlipDemo />
	<FontDemo />
	<SizeDemo />
	<InputDemo />
	<StyleDemo />
	<LongFlapDemo />
</div>

<style>
	h1 {
		margin: 1.5rem 0 0.75rem;
		font-family: sans-serif;
	}

	h2 {
		margin: 2.5rem 0 0.25rem;
		font-family: sans-serif;
	}

	.hint {
		margin: 0 0 1rem;
		font-family: sans-serif;
		font-size: 0.85rem;
		color: #666;
	}

	.font-grid {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 1rem;
	}

	.font-card {
		padding: 0.75rem;
		border: 1px solid #ddd;
		border-radius: 8px;
		background: #fafafa;
	}

	.font-card code {
		display: block;
		margin-bottom: 0.5rem;
		font-family: monospace;
		font-size: 0.8rem;
		color: #444;
	}

	.board-row {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.next-word {
		padding: 0.4rem 0.75rem;
		border: 1px solid #bbb;
		border-radius: 6px;
		background: #fff;
		font-size: 0.8rem;
		cursor: pointer;
	}

	.next-word:hover {
		background: #f0f0f0;
	}

	.realistic-row {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.limits {
		max-width: 60ch;
	}
</style>
