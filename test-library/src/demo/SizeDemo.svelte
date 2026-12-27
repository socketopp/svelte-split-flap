<script>
	// JSDoc type names (StyleOverrides, Align, Size, LongFlapEntry, FontFamilyKey…) are the library's typedefs — the published package does not re-export them.
	import { SplitFlap } from 'svelte-split-flap';
	import { Presets } from 'svelte-split-flap';
	import DemoSection from './DemoSection.svelte';

	// SizeDemo — the size prop: preset variants plus a custom pixel size
	// (numeric `size` sets font-size inline; digits/flaps scale via ch/em).
	/** @type {Array<{ key: Size, label: string }>} */
	const presets = [
		{ key: 'small', label: 'Small' },
		{ key: 'medium', label: 'Medium' },
		{ key: 'large', label: 'Large' },
		{ key: 'xlarge', label: 'XL' }
	];

	const MIN_PX = 12;
	const MAX_PX = 96;

	/** @type {Size} */
	let preset = $state('medium');
	let pxInput = $state('48');
	/** True once the numeric input takes over from the preset buttons. */
	let custom = $state(false);

	/** Clamp whatever is in the input to the allowed px range.
	 * @param {string} value
	 * @returns {number}
	 */
	const clampPx = (value) => {
		const n = Number.parseInt(value, 10);
		if (!Number.isFinite(n)) return 48;
		return Math.min(MAX_PX, Math.max(MIN_PX, n));
	};

	const size = $derived(custom ? clampPx(pxInput) : preset);
</script>

<DemoSection>
	<h2 class="mb-4 flex items-center gap-2 text-2xl font-bold text-[#2d3748]">Sizes</h2>
	<p class="mb-6 text-[0.95rem] text-[#4a5568]">
		Pick a preset variant, or type a custom font size — the board's digits and flaps scale with
		it. Custom sizes accept {MIN_PX}–{MAX_PX} px; out-of-range values are clamped.
	</p>

	<p class="mb-2 text-[0.9rem] font-bold text-[#4a5568]">Preset:</p>
	<div class="mb-4 flex flex-wrap gap-2">
		{#each presets as { key, label } (key)}
			<button
				type="button"
				onclick={() => {
					custom = false;
					preset = key;
				}}
				class="rounded-md border-2 px-3 py-1.5 text-[0.85rem] font-medium transition-all duration-200 {!custom &&
				preset === key
					? '-translate-y-px border-[#667eea] bg-[#667eea] text-white shadow-[0_4px_8px_rgba(102,126,234,0.3)]'
					: 'border-[#e2e8f0] bg-white text-[#4a5568] hover:-translate-y-px hover:border-[#667eea] hover:bg-[#f7fafc]'}"
			>
				{label}
			</button>
		{/each}
	</div>

	<label class="mb-2 block text-[0.9rem] font-bold text-[#4a5568]" for="size-demo-px">
		Custom size (px, {MIN_PX}–{MAX_PX}):
	</label>
	<div class="mb-4 flex flex-wrap items-center gap-2">
		<input
			id="size-demo-px"
			type="number"
			min={MIN_PX}
			max={MAX_PX}
			step={1}
			value={pxInput}
			oninput={(e) => {
				custom = true;
				pxInput = e.currentTarget.value;
			}}
			class="w-[120px] rounded-md border-2 px-3 py-2 text-[0.9rem] font-medium text-[#2d3748] transition-colors outline-none {custom
				? 'border-[#667eea]'
				: 'border-[#e2e8f0] focus:border-[#667eea]'}"
		/>
		<span class="text-[0.85rem] text-[#718096]">
			{custom ? `Rendering at ${clampPx(pxInput)}px` : 'Type to switch to a custom size'}
		</span>
	</div>

	<div
		class="my-4 flex min-h-[140px] items-center justify-center overflow-x-auto rounded-lg border-2 border-dashed border-black/10 bg-black/5 p-8 max-[480px]:p-2 max-md:min-h-[110px] max-md:p-4"
	>
		<SplitFlap value="123456" chars={Presets.NUM} length={6} {size} theme="dark" />
	</div>
</DemoSection>
