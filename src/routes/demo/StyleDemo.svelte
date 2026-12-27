<script>
	import SplitFlap from '$lib/split-flap/SplitFlap.svelte';
	import { Presets } from '$lib/split-flap/presets';
	import DemoSection from './DemoSection.svelte';
	// Google-Fonts families used by two boards below; dDin/dinish are bundled
	// with the package (@font-face rules in styles.css), barlow/ibm are not.
	import '$lib/google-fonts/barlow.css';
	import '$lib/google-fonts/ibm.css';

	// StyleDemo — the `styles` override bag in action. The sets below are the
	// six examples from this library's original (1.x) README plus the two
	// from the test-library consumer app, ported to the 2.0 API:
	// `value` replaces `text`, there is no `easing` prop (the flip curves are
	// stylesheet-owned, matching the react original), `size` accepts numbers,
	// and fontFamily uses the current keys ('dDin' replaces the old 'din').
	//
	// Each value is a raw CSS declaration string appended to that part's
	// inline style, so it wins over the .sf-* rules in styles.css. Where an
	// example leaves a key out, the stylesheet's defaults (including the 1px
	// flap borders the glyph split assumes) still apply.

	/** @type {import('$lib/split-flap/types.js').StyleOverrides} */
	const twoToneStyles = {
		flapTop:
			'background: linear-gradient(145deg, #4f46e5, #3730a3); border-bottom: 1px solid #1e1b4b;',
		flapBottom:
			'background: linear-gradient(145deg, #dc2626, #991b1b); border-top: 1px solid #7f1d1d;',
		text: 'color: white; font-weight: bold; text-shadow: 0 1px 2px rgba(0,0,0,0.5);',
		hinge: 'background: #1f2937; height: 2px; box-shadow: 0 1px 3px rgba(0,0,0,0.8);'
	};

	/** @type {import('$lib/split-flap/types.js').StyleOverrides} */
	const airportSplitStyles = {
		container: 'background: #1a1a1a; padding: 20px; border-radius: 8px;',
		flapTop:
			'background: linear-gradient(145deg, #2d2d2d, #1e1e1e); border-bottom: 1px solid #000;',
		flapBottom:
			'background: linear-gradient(145deg, #404040, #2d2d2d); border-top: 1px solid #555;',
		text: 'color: #ffd700; font-weight: bold; text-shadow: 0 0 8px rgba(255,215,0,0.5);',
		hinge: 'background: linear-gradient(90deg, #666, #888, #666); height: 2px;'
	};

	/** @type {import('$lib/split-flap/types.js').StyleOverrides} */
	const customStyles = {
		container:
			'background: linear-gradient(45deg, #ff6b35, #f7931e); padding: 20px; border-radius: 12px;',
		digit: 'border: 2px solid #fff; border-radius: 8px; margin: 4px;',
		flap: 'background: linear-gradient(145deg, #2c3e50, #34495e); border: 1px solid #3498db;',
		text: 'color: #ecf0f1; text-shadow: 0 1px 2px rgba(0,0,0,0.5);',
		hinge: 'background: #e74c3c; height: 3px; box-shadow: 0 0 5px rgba(0,0,0,0.3);'
	};

	/** @type {import('$lib/split-flap/types.js').StyleOverrides} */
	const neonStyles = {
		container: 'filter: drop-shadow(0 0 10px #00ff41);',
		flap: 'background: linear-gradient(145deg, #000, #111); border: 1px solid #00ff41; box-shadow: inset 0 1px 1px rgba(0,255,65,0.1);',
		text: 'color: #00ff41; text-shadow: 0 0 10px #00ff41, 0 0 20px #00ff41;',
		hinge: 'background: #00ff41; height: 2px; box-shadow: 0 0 5px #00ff41;'
	};

	/** @type {import('$lib/split-flap/types.js').StyleOverrides} */
	const vintageStyles = {
		container:
			'background: #8b4513; padding: 16px; border: 4px solid #654321; border-radius: 4px;',
		flap: 'background: linear-gradient(145deg, #f4a460, #daa520); border: 1px solid #8b4513; box-shadow: inset 0 1px 2px rgba(255,255,255,0.2);',
		text: 'color: #2f1b14; font-weight: bold; text-shadow: 0 1px 1px rgba(255,255,255,0.3);',
		hinge: 'background: #654321; height: 3px;'
	};

	/** @type {import('$lib/split-flap/types.js').StyleOverrides} */
	const minimalStyles = {
		container: 'background: #f8f9fa; padding: 12px; border-radius: 8px;',
		flap: 'background: #ffffff; border: 1px solid #e9ecef; box-shadow: 0 1px 3px rgba(0,0,0,0.1);',
		text: 'color: #212529; font-weight: 500;',
		hinge: 'background: #dee2e6; height: 1px;'
	};

	// From test-library/src/App.svelte — the black/grey two-tone board. The
	// `color` on flapBottom tints the bottom glyph slice grey: a quirk of
	// setting text color on a flap half (each half centers a full glyph and
	// clips its slice), kept here as-is.
	/** @type {import('$lib/split-flap/types.js').StyleOverrides} */
	const barlowTwoToneStyles = {
		flapTop: 'background: black; border-bottom: 1px solid #1e1b4b;',
		flapBottom: 'background: #3d3d3d; color: #7c7271; border-top: 1px solid #7f1d1d;',
		text: 'color: white; font-weight: bold; text-shadow: 0 1px 2px rgba(0,0,0,0.5);',
		hinge: 'background: #757575; height: 1px; box-shadow: 0 1px 2px rgba(0,0,0,0.8);'
	};

	// From test-library/src/App.svelte — the "realistic board" experiment:
	// near-black leaves with per-leaf sheen gradients and a dark hinge groove,
	// mimicking photos of old mechanical departure boards. What inline styles
	// cannot fake: global light across the board (per-leaf gradients repeat),
	// motion blur mid-flip, dust/wear textures, leaf thickness.
	/** @type {import('$lib/split-flap/types.js').StyleOverrides} */
	const realisticStyles = {
		container:
			'gap: 2px; padding: 10px; background: #050505; border-radius: 3px; box-shadow: 0 10px 30px rgba(0,0,0,0.7), inset 0 0 18px rgba(0,0,0,0.9);',
		digit: 'margin: 0; background-color: #0a0a0a; border-radius: 1px; box-shadow: inset 0 0 5px rgba(0,0,0,0.85);',
		flapTop:
			'background: linear-gradient(170deg, #2a2a2a 0%, #171717 45%, #0b0b0b 100%); border: 1px solid #000; border-top-color: #3a3a3a; border-radius: 1px 1px 0 0; box-shadow: inset 0 1px 0 rgba(255,255,255,0.12), inset 0 -2px 3px rgba(0,0,0,0.6);',
		flapBottom:
			'background: linear-gradient(70deg, #1f1f1f 0%, #101010 55%, #090909 100%); border: 1px solid #000; border-bottom-color: #2a2a2a; border-radius: 0 0 1px 1px; box-shadow: inset 0 1px 0 rgba(255,255,255,0.7), inset 0 -1px 0 rgba(255,255,255,0.06);',
		text: 'color: #f4f2ec; text-shadow: 0 0 4px rgba(255,255,255,0.35), 0 1px 1px rgba(0,0,0,0.9);',
		hinge: 'height: 2px; background: #000; box-shadow: 0 1px 2px rgba(0,0,0,0.9), 0 -1px 0 rgba(255,255,255,0.07);'
	};

	// New set: the Two-Tone Black & Grey board's config and text/hinge, with
	// the Realistic Mechanical Board's per-leaf sheen gradients on the flaps
	// (leaves verbatim from realisticStyles.flapTop/flapBottom). Note this
	// drops the grey bottom-slice glyph quirk, which lived in the two-tone's
	// own flapBottom `color` declaration and so is not part of the leaf sheen.
	/** @type {import('$lib/split-flap/types.js').StyleOverrides} */
	const twoToneSheenStyles = {
		flapTop:
			'background: linear-gradient(170deg, #2a2a2a 0%, #171717 45%, #0b0b0b 100%); border: 1px solid #000; border-top-color: #3a3a3a; border-radius: 1px 1px 0 0; box-shadow: inset 0 1px 0 rgba(255,255,255,0.12), inset 0 -2px 3px rgba(0,0,0,0.6);',
		flapBottom:
			'background: linear-gradient(70deg, #1f1f1f 0%, #101010 55%, #090909 100%); border: 1px solid #000; border-bottom-color: #2a2a2a; border-radius: 0 0 1px 1px; box-shadow: inset 0 1px 0 rgba(255,255,255,0.7), inset 0 -1px 0 rgba(255,255,255,0.06);',
		text: 'color: white; font-weight: bold; text-shadow: 0 1px 2px rgba(0,0,0,0.5);',
		hinge: 'background: #757575; height: 1px; box-shadow: 0 1px 2px rgba(0,0,0,0.8);'
	};

	// The original snippet interpolated two values from a config object
	// (`config.digitWidth` / `config.flapPadding`) that does not live in this
	// repo; resolved here. digitWidth needs units for valid CSS (the template
	// drops it straight into `width:`); flapPadding is a zero-padding reset —
	// padding is a no-op in the 2.0 geometry anyway, because the glyph span
	// is absolutely positioned against the padding box.
	const fallConfig = {
		digitWidth: '44px',
		flapPadding: 'padding: 0px;'
	};

	/** @type {import('$lib/split-flap/types.js').StyleOverrides} */
	const gradientFallStyles = {
		digit: `width: ${fallConfig.digitWidth};`,
		flap: fallConfig.flapPadding,
		container: 'gap: 1px;',
		flapTop:
			'background: linear-gradient(180deg,rgba(28, 28, 28, 1) 0%, rgba(105, 105, 105, 1) 100%);',
		flapBottom:
			'background: linear-gradient(180deg,rgba(28, 28, 28, 1) 0%, rgba(105, 105, 105, 1) 100%);',
		text: 'color: white; text-shadow: 0 1px 2px rgba(0,0,0,0.5);',
		hinge: 'background: #757575; height: 1px; box-shadow: 0 1px 2px rgba(0,0,0,0.8);'
	};
</script>

<DemoSection>
	<h2 class="mb-4 flex items-center gap-2 text-2xl font-bold text-[#2d3748]">Style Overrides</h2>
	<p class="mb-6 text-[0.95rem] text-[#4a5568]">
		The <code class="rounded bg-black/5 px-1.5 py-0.5 text-[0.85em]">styles</code> prop injects raw
		CSS declarations per part — container, digit, flap (including per half), text and hinge. Inline
		declarations win over the .sf-* rules. Flip easing is not overridable: the top folds with ease-in
		and the bottom unfolds with ease-out, straight from the react original. The sets below are the
		examples from this library's original README plus the two from the test-library app.
	</p>

	<div class="mb-8">
		<p class="mb-1 text-[1.05rem] font-bold text-[#2d3748]">Two-Tone Flaps</p>
		<p class="mb-3 text-[0.85rem] text-[#718096]">
			keys: <code class="rounded bg-black/5 px-1 py-0.5">flapTop</code>,
			<code class="rounded bg-black/5 px-1 py-0.5">flapBottom</code>,
			<code class="rounded bg-black/5 px-1 py-0.5">text</code>,
			<code class="rounded bg-black/5 px-1 py-0.5">hinge</code> — indigo top halves over red bottoms
			with white glyphs (fontFamily dDin, size large)
		</p>
		<div
			class="flex min-h-[120px] items-center justify-center overflow-x-auto rounded-lg border-2 border-dashed border-black/10 bg-black/5 p-8 max-[480px]:p-2 max-md:min-h-[100px] max-md:p-4"
		>
			<SplitFlap
				value="DEPARTURE"
				chars={Presets.ALPHANUM}
				fontFamily="dDin"
				size="large"
				styles={twoToneStyles}
			/>
		</div>
	</div>

	<div class="mb-8">
		<p class="mb-1 text-[1.05rem] font-bold text-[#2d3748]">
			Classic Airport Style with Split Colors
		</p>
		<p class="mb-3 text-[0.85rem] text-[#718096]">
			keys: <code class="rounded bg-black/5 px-1 py-0.5">container</code>,
			<code class="rounded bg-black/5 px-1 py-0.5">flapTop</code>,
			<code class="rounded bg-black/5 px-1 py-0.5">flapBottom</code>,
			<code class="rounded bg-black/5 px-1 py-0.5">text</code>,
			<code class="rounded bg-black/5 px-1 py-0.5">hinge</code> — glowing gold glyphs on dark split-colour
			flaps in a rounded chassis (fontFamily dDin, size large)
		</p>
		<div
			class="flex min-h-[140px] items-center justify-center overflow-x-auto rounded-lg border-2 border-dashed border-black/10 bg-black/5 p-8 max-[480px]:p-2 max-md:min-h-[120px] max-md:p-4"
		>
			<SplitFlap
				value="FLIGHT 1234"
				chars={Presets.ALPHANUM}
				fontFamily="dDin"
				fontWeight="bold"
				size="large"
				styles={airportSplitStyles}
			/>
		</div>
	</div>

	<div class="mb-8">
		<p class="mb-1 text-[1.05rem] font-bold text-[#2d3748]">Complete Customization</p>
		<p class="mb-3 text-[0.85rem] text-[#718096]">
			keys: <code class="rounded bg-black/5 px-1 py-0.5">container</code>,
			<code class="rounded bg-black/5 px-1 py-0.5">digit</code>,
			<code class="rounded bg-black/5 px-1 py-0.5">flap</code>,
			<code class="rounded bg-black/5 px-1 py-0.5">text</code>,
			<code class="rounded bg-black/5 px-1 py-0.5">hinge</code> — orange gradient tray, white ringed
			digits with margin, blue-bordered slate flaps and a red hinge (default size)
		</p>
		<div
			class="flex min-h-[120px] items-center justify-center overflow-x-auto rounded-lg border-2 border-dashed border-black/10 bg-black/5 p-8 max-[480px]:p-2 max-md:min-h-[100px] max-md:p-4"
		>
			<SplitFlap value="CUSTOM" chars={Presets.ALPHANUM} styles={customStyles} />
		</div>
	</div>

	<div class="mb-8">
		<p class="mb-1 text-[1.05rem] font-bold text-[#2d3748]">Neon / Cyberpunk</p>
		<p class="mb-3 text-[0.85rem] text-[#718096]">
			keys: <code class="rounded bg-black/5 px-1 py-0.5">container</code>,
			<code class="rounded bg-black/5 px-1 py-0.5">flap</code>,
			<code class="rounded bg-black/5 px-1 py-0.5">text</code>,
			<code class="rounded bg-black/5 px-1 py-0.5">hinge</code> — black flaps edged in neon green
			with glowing glyphs and a drop-shadowed chassis (fontFamily mono, size large)
		</p>
		<div
			class="flex min-h-[140px] items-center justify-center overflow-x-auto rounded-lg border-2 border-dashed border-black/10 bg-black/5 p-8 max-[480px]:p-2 max-md:min-h-[120px] max-md:p-4"
		>
			<SplitFlap
				value="CYBER 2077"
				chars={Presets.ALPHANUM}
				fontFamily="mono"
				size="large"
				styles={neonStyles}
			/>
		</div>
	</div>

	<div class="mb-8">
		<p class="mb-1 text-[1.05rem] font-bold text-[#2d3748]">Vintage / Retro</p>
		<p class="mb-3 text-[0.85rem] text-[#718096]">
			keys: <code class="rounded bg-black/5 px-1 py-0.5">container</code>,
			<code class="rounded bg-black/5 px-1 py-0.5">flap</code>,
			<code class="rounded bg-black/5 px-1 py-0.5">text</code>,
			<code class="rounded bg-black/5 px-1 py-0.5">hinge</code> — sandy gradient flaps in a wooden
			frame with dark-brown glyphs; the ':' is not in ALPHANUM, so it lands via the extended-stack
			fallback (fontFamily dDin, size medium)
		</p>
		<div
			class="flex min-h-[110px] items-center justify-center overflow-x-auto rounded-lg border-2 border-dashed border-black/10 bg-black/5 p-8 max-[480px]:p-2 max-md:min-h-[100px] max-md:p-4"
		>
			<SplitFlap
				value="DEPARTURE 15:42"
				chars={Presets.ALPHANUM}
				fontFamily="dDin"
				size="medium"
				styles={vintageStyles}
			/>
		</div>
	</div>

	<div class="mb-8">
		<p class="mb-1 text-[1.05rem] font-bold text-[#2d3748]">Minimalist</p>
		<p class="mb-3 text-[0.85rem] text-[#718096]">
			keys: <code class="rounded bg-black/5 px-1 py-0.5">container</code>,
			<code class="rounded bg-black/5 px-1 py-0.5">flap</code>,
			<code class="rounded bg-black/5 px-1 py-0.5">text</code>,
			<code class="rounded bg-black/5 px-1 py-0.5">hinge</code> — near-white flaps with a hairline
			border and charcoal glyphs on a pale chassis (fontFamily ibm, size medium)
		</p>
		<div
			class="flex min-h-[110px] items-center justify-center overflow-x-auto rounded-lg border-2 border-dashed border-black/10 bg-black/5 p-8 max-[480px]:p-2 max-md:min-h-[100px] max-md:p-4"
		>
			<SplitFlap
				value="MINIMAL"
				chars={Presets.ALPHANUM}
				fontFamily="ibm"
				size="medium"
				styles={minimalStyles}
			/>
		</div>
	</div>

	<div class="mb-8">
		<p class="mb-1 text-[1.05rem] font-bold text-[#2d3748]">Two-Tone Black &amp; Grey</p>
		<p class="mb-3 text-[0.85rem] text-[#718096]">
			keys: <code class="rounded bg-black/5 px-1 py-0.5">flapTop</code>,
			<code class="rounded bg-black/5 px-1 py-0.5">flapBottom</code>,
			<code class="rounded bg-black/5 px-1 py-0.5">text</code>,
			<code class="rounded bg-black/5 px-1 py-0.5">hinge</code> — from the test-library app:
			black top halves over grey ones. The
			<code class="rounded bg-black/5 px-1 py-0.5">color</code>
			on flapBottom tints the bottom glyph slice grey — a quirk of setting text color on a flap
			half (fontFamily barlow, weight medium, size 64)
		</p>
		<div
			class="flex min-h-[120px] items-center justify-center overflow-x-auto rounded-lg border-2 border-dashed border-black/10 bg-black/5 p-8 max-[480px]:p-2 max-md:min-h-[100px] max-md:p-4"
		>
			<SplitFlap
				value="PRAGUE SK 0001"
				chars={Presets.ALPHANUM}
				fontFamily="barlow"
				fontWeight="medium"
				size={64}
				styles={barlowTwoToneStyles}
			/>
		</div>
	</div>

	<div class="mb-8">
		<p class="mb-1 text-[1.05rem] font-bold text-[#2d3748]">Realistic Mechanical Board</p>
		<p class="mb-3 text-[0.85rem] text-[#718096]">
			keys: <code class="rounded bg-black/5 px-1 py-0.5">container</code>,
			<code class="rounded bg-black/5 px-1 py-0.5">digit</code>,
			<code class="rounded bg-black/5 px-1 py-0.5">flapTop</code>,
			<code class="rounded bg-black/5 px-1 py-0.5">flapBottom</code>,
			<code class="rounded bg-black/5 px-1 py-0.5">text</code>,
			<code class="rounded bg-black/5 px-1 py-0.5">hinge</code> — from the test-library app: near-black
			leaves with per-leaf sheen gradients and a dark hinge groove, mimicking photos of old mechanical
			departure boards. What inline styles cannot fake: global light across the board, motion blur
			mid-flip, dust and wear textures (fontFamily dinish, size 64)
		</p>
		<div
			class="flex min-h-[130px] items-center justify-center overflow-x-auto rounded-lg border-2 border-dashed border-black/10 bg-black/5 p-8 max-[480px]:p-2 max-md:min-h-[110px] max-md:p-4"
		>
			<SplitFlap
				value="KOELN HBF"
				chars={Presets.ALPHANUM}
				length={12}
				fontFamily="dinish"
				fontWeight="bold"
				size={64}
				timing={70}
				duration={280}
				styles={realisticStyles}
			/>
		</div>
	</div>

	<div class="mb-8">
		<p class="mb-1 text-[1.05rem] font-bold text-[#2d3748]">
			Two-Tone Black &amp; Grey, Realistic Sheen
		</p>
		<p class="mb-3 text-[0.85rem] text-[#718096]">
			keys: <code class="rounded bg-black/5 px-1 py-0.5">flapTop</code>,
			<code class="rounded bg-black/5 px-1 py-0.5">flapBottom</code>,
			<code class="rounded bg-black/5 px-1 py-0.5">text</code>,
			<code class="rounded bg-black/5 px-1 py-0.5">hinge</code> — the Two-Tone Black &amp;
			Grey board's text, hinge and config (barlow medium, size 64) on the Realistic Mechanical
			Board's per-leaf sheen gradients. The grey bottom-slice quirk is gone: it lived in the
			two-tone's own flapBottom <code class="rounded bg-black/5 px-1 py-0.5">color</code>, not
			in the leaf sheen
		</p>
		<div
			class="flex min-h-[120px] items-center justify-center overflow-x-auto rounded-lg border-2 border-dashed border-black/10 bg-black/5 p-8 max-[480px]:p-2 max-md:min-h-[100px] max-md:p-4"
		>
			<SplitFlap
				value="PRAGUE SK 0001"
				chars={Presets.ALPHANUM}
				fontFamily="barlow"
				fontWeight="medium"
				size={64}
				styles={twoToneSheenStyles}
			/>
		</div>
	</div>

	<div>
		<p class="mb-1 text-[1.05rem] font-bold text-[#2d3748]">Dark-to-Grey Fall</p>
		<p class="mb-3 text-[0.85rem] text-[#718096]">
			keys: <code class="rounded bg-black/5 px-1 py-0.5">digit</code>,
			<code class="rounded bg-black/5 px-1 py-0.5">flap</code>,
			<code class="rounded bg-black/5 px-1 py-0.5">container</code>,
			<code class="rounded bg-black/5 px-1 py-0.5">flapTop</code>,
			<code class="rounded bg-black/5 px-1 py-0.5">flapBottom</code>,
			<code class="rounded bg-black/5 px-1 py-0.5">text</code>,
			<code class="rounded bg-black/5 px-1 py-0.5">hinge</code> — the same dark-to-grey
			vertical fall on both halves, so the seam inverts (each half's grey lower edge meets the
			next half's dark top edge); 1px gaps and fixed 44px leaves. The
			<code class="rounded bg-black/5 px-1 py-0.5">flap</code> padding key is a no-op in the 2.0
			geometry — the glyph span is absolutely positioned against the padding box
		</p>
		<div
			class="flex min-h-[120px] items-center justify-center overflow-x-auto rounded-lg border-2 border-dashed border-black/10 bg-black/5 p-8 max-[480px]:p-2 max-md:min-h-[100px] max-md:p-4"
		>
			<SplitFlap
				value="SPLIT FLAP"
				chars={Presets.ALPHANUM}
				size="large"
				styles={gradientFallStyles}
			/>
		</div>
	</div>
</DemoSection>
