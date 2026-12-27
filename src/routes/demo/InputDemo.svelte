<script>
	import SplitFlap from '$lib/split-flap/SplitFlap.svelte';
	import { Presets } from '$lib/split-flap/presets';
	import DemoSection from './DemoSection.svelte';

	// InputDemo — port of react-split-flap's InputDemo: free text input with
	// length / pad-mode / theme / size controls. On top of the react version
	// it also accepts a custom integer pixel size (numeric `size` sets
	// font-size inline; digits/flaps scale via ch/em).
	//
	// React's padMode maps onto the 2.0 `align` prop:
	// 'start' (left align) -> 'left', 'end' (right align) -> 'right',
	// 'auto' (number right, string left) -> 'auto'.
	/** @type {number[]} */
	const lengths = [4, 6, 8, 10, 12];

	/** @type {Array<{ value: import('$lib/split-flap/types.js').Align, label: string }>} */
	const aligns = [
		{ value: 'left', label: 'Start (left align)' },
		{ value: 'right', label: 'End (right align)' },
		{ value: 'auto', label: 'Auto (number right, string left)' }
	];

	/** @type {Array<{ value: import('$lib/split-flap/types.js').Size, label: string }>} */
	const sizes = [
		{ value: 'small', label: 'Small' },
		{ value: 'medium', label: 'Medium' },
		{ value: 'large', label: 'Large' },
		{ value: 'xlarge', label: 'XLarge' }
	];

	/** @type {Array<{ value: 'light' | 'dark', label: string }>} */
	const themes = [
		{ value: 'light', label: 'Light' },
		{ value: 'dark', label: 'Dark' }
	];

	// The `chars` prop decides the digit width (data-mode num=1.1ch /
	// alpha=1.7ch) and, via the stack key, triggers a full board re-roll
	// when it changes. Letters outside the active set land after a full
	// rotation through it (the extended-stack fallback in SplitFlap).
	/** @type {Array<{ key: 'num' | 'alphanum', label: string, chars: string[] }>} */
	const charSets = [
		{ key: 'num', label: 'Numeric (0–9)', chars: Presets.NUM },
		{ key: 'alphanum', label: 'Alphanumeric (0–9, A–Z)', chars: Presets.ALPHANUM }
	];

	const MIN_PX = 12;
	const MAX_PX = 96;

	let text = $state('DEMO');
	let length = $state(8);
	/** @type {import('$lib/split-flap/types.js').Align} */
	let align = $state('right');
	/** @type {'light' | 'dark'} */
	let theme = $state('light');
	/** @type {'num' | 'alphanum'} */
	let charSetKey = $state('alphanum');
	/** @type {import('$lib/split-flap/types.js').Size} */
	let preset = $state('large');
	let pxInput = $state('48');
	/** True once the px input takes over from the preset select. */
	let custom = $state(false);

	/** Clamp whatever is in the px input to the allowed range.
	 * @param {string} value
	 * @returns {number}
	 */
	const clampPx = (value) => {
		const n = Number.parseInt(value, 10);
		if (!Number.isFinite(n)) return 48;
		return Math.min(MAX_PX, Math.max(MIN_PX, n));
	};

	const size = $derived(custom ? clampPx(pxInput) : preset);

	// NB: lookup via find() — comparing charSetKey directly against the 'num'
	// literal trips svelte-check's literal-inference on $state initializers.
	const chars = $derived(charSets.find((c) => c.key === charSetKey)?.chars ?? Presets.ALPHANUM);

	// The board truncates overflow itself; slice the input like the react
	// demo does (maxLength also caps real typing/paste).
	/** @param {Event} e */
	const onTextInput = (e) => {
		text = /** @type {HTMLInputElement} */ (e.currentTarget).value.slice(0, length);
	};
</script>

<DemoSection>
	<h2 class="mb-4 flex items-center gap-2 text-2xl font-bold text-[#2d3748]">
		Interactive Input
	</h2>
	<p class="mb-6 text-[0.95rem] text-[#4a5568]">
		Type freely and see real-time split-flap effects. Length, padding, theme and size are live
		controls — the size accepts a preset or a custom integer pixel size ({MIN_PX}–{MAX_PX} px, out-of-range
		values are clamped).
	</p>

	<label class="mb-2 block text-[0.9rem] font-bold text-[#4a5568]" for="input-demo-text">
		Text input — enter up to {length} characters:
	</label>
	<input
		id="input-demo-text"
		type="text"
		maxlength={length}
		value={text}
		oninput={onTextInput}
		placeholder="Enter text..."
		class="mb-6 w-full max-w-[340px] rounded-md border-2 border-[#e2e8f0] bg-white px-3 py-2 text-[0.9rem] font-medium text-[#2d3748] transition-colors outline-none focus:border-[#667eea]"
	/>

	<div class="mb-6 grid gap-4 sm:grid-cols-2">
		<div>
			<label class="mb-1 block text-[0.9rem] font-bold text-[#4a5568]" for="input-demo-chars">
				Char set
			</label>
			<p class="mb-1 text-[0.8rem] text-[#718096]">
				Characters the flaps can land on — switching re-rolls the board; digits-only sets
				render slim flaps, letter sets render wide ones
			</p>
			<select
				id="input-demo-chars"
				value={charSetKey}
				onchange={(e) =>
					(charSetKey = /** @type {'num' | 'alphanum'} */ (e.currentTarget.value))}
				class="w-full rounded-md border-2 border-[#e2e8f0] bg-white px-3 py-2 text-[0.9rem] font-medium text-[#2d3748] transition-colors outline-none focus:border-[#667eea]"
			>
				{#each charSets as { key, label } (key)}
					<option value={key}>{label}</option>
				{/each}
			</select>
		</div>

		<div>
			<label
				class="mb-1 block text-[0.9rem] font-bold text-[#4a5568]"
				for="input-demo-length"
			>
				Length
			</label>
			<p class="mb-1 text-[0.8rem] text-[#718096]">Number of characters to display</p>
			<select
				id="input-demo-length"
				value={length}
				onchange={(e) => (length = Number(e.currentTarget.value))}
				class="w-full rounded-md border-2 border-[#e2e8f0] bg-white px-3 py-2 text-[0.9rem] font-medium text-[#2d3748] transition-colors outline-none focus:border-[#667eea]"
			>
				{#each lengths as n (n)}
					<option value={n}>{n}</option>
				{/each}
			</select>
		</div>

		<div>
			<label class="mb-1 block text-[0.9rem] font-bold text-[#4a5568]" for="input-demo-align">
				Pad mode
			</label>
			<p class="mb-1 text-[0.8rem] text-[#718096]">How to align text</p>
			<select
				id="input-demo-align"
				value={align}
				onchange={(e) =>
					(align = /** @type {import('$lib/split-flap/types.js').Align} */ (
						e.currentTarget.value
					))}
				class="w-full rounded-md border-2 border-[#e2e8f0] bg-white px-3 py-2 text-[0.9rem] font-medium text-[#2d3748] transition-colors outline-none focus:border-[#667eea]"
			>
				{#each aligns as { value, label } (value)}
					<option {value}>{label}</option>
				{/each}
			</select>
		</div>

		<div>
			<label class="mb-1 block text-[0.9rem] font-bold text-[#4a5568]" for="input-demo-theme">
				Theme
			</label>
			<p class="mb-1 text-[0.8rem] text-[#718096]">Visual appearance style</p>
			<select
				id="input-demo-theme"
				value={theme}
				onchange={(e) => (theme = /** @type {'light' | 'dark'} */ (e.currentTarget.value))}
				class="w-full rounded-md border-2 border-[#e2e8f0] bg-white px-3 py-2 text-[0.9rem] font-medium text-[#2d3748] transition-colors outline-none focus:border-[#667eea]"
			>
				{#each themes as { value, label } (value)}
					<option {value}>{label}</option>
				{/each}
			</select>
		</div>

		<div>
			<label class="mb-1 block text-[0.9rem] font-bold text-[#4a5568]" for="input-demo-size">
				Size
			</label>
			<p class="mb-1 text-[0.8rem] text-[#718096]">
				Display size of the flip panels — preset or custom px
			</p>
			<div class="flex flex-wrap items-center gap-2">
				<select
					id="input-demo-size"
					value={custom ? '' : preset}
					onchange={(e) => {
						custom = false;
						preset = /** @type {import('$lib/split-flap/types.js').Size} */ (
							e.currentTarget.value
						);
					}}
					class="w-[140px] rounded-md border-2 border-[#e2e8f0] bg-white px-3 py-2 text-[0.9rem] font-medium text-[#2d3748] transition-colors outline-none focus:border-[#667eea]"
				>
					{#if custom}
						<option value="" disabled>Custom…</option>
					{/if}
					{#each sizes as { value, label } (value)}
						<option {value}>{label}</option>
					{/each}
				</select>
				<input
					id="input-demo-px"
					type="number"
					min={MIN_PX}
					max={MAX_PX}
					step={1}
					value={pxInput}
					oninput={(e) => {
						custom = true;
						pxInput = e.currentTarget.value;
					}}
					aria-label="Custom size in pixels"
					class="w-[110px] rounded-md border-2 px-3 py-2 text-[0.9rem] font-medium text-[#2d3748] transition-colors outline-none {custom
						? 'border-[#667eea]'
						: 'border-[#e2e8f0] focus:border-[#667eea]'}"
				/>
				<span class="text-[0.8rem] text-[#718096]">
					{custom
						? `Rendering at ${clampPx(pxInput)}px`
						: `Type for a custom ${MIN_PX}–${MAX_PX}px size`}
				</span>
			</div>
		</div>
	</div>

	<div
		class="my-4 flex min-h-[140px] items-center justify-center overflow-x-auto rounded-lg border-2 border-dashed border-black/10 bg-black/5 p-8 max-[480px]:p-2 max-md:min-h-[110px] max-md:p-4"
	>
		<SplitFlap value={text} {chars} {length} {align} {theme} {size} timing={25} />
	</div>
</DemoSection>
