<script>
	import SplitFlap from '$lib/split-flap/SplitFlap.svelte';
	import { Presets } from '$lib/split-flap/presets';
	import DemoSection from './DemoSection.svelte';

	// ClockDemo — port of the React demo's ClockDemo (and of the svelte-test
	// replica). Real-time clock HHMMSS; the colons are static spans between
	// the boards, refreshed every second. The board uses the library defaults:
	// timing 60ms, duration 300ms, dark theme, large size.
	/** @param {Date} date */
	const formatClock = (date) =>
		[
			String(date.getHours()).padStart(2, '0'),
			String(date.getMinutes()).padStart(2, '0'),
			String(date.getSeconds()).padStart(2, '0')
		].join('');

	let clockText = $state(formatClock(new Date()));

	$effect(() => {
		const timer = setInterval(() => {
			clockText = formatClock(new Date());
		}, 1000);
		return () => clearInterval(timer);
	});

	const clockHours = $derived(clockText.slice(0, 2));
	const clockMinutes = $derived(clockText.slice(2, 4));
	const clockSeconds = $derived(clockText.slice(4, 6));
</script>

<DemoSection>
	<h2 class="mb-4 flex items-center gap-2 text-2xl font-bold text-[#2d3748]">Real-time Clock</h2>
	<div
		class="my-4 flex min-h-[120px] items-center justify-center rounded-lg border-2 border-dashed border-black/10 bg-black/5 p-8 max-[480px]:p-2 max-md:min-h-[100px] max-md:p-4"
	>
		<div class="flex items-center gap-1">
			<SplitFlap
				value={clockHours}
				chars={Presets.NUM}
				length={2}
				size="large"
				theme="dark"
			/>
			<span class="text-[48px] font-bold text-[#333]">:</span>
			<SplitFlap
				value={clockMinutes}
				chars={Presets.NUM}
				length={2}
				size="large"
				theme="dark"
			/>
			<span class="text-[48px] font-bold text-[#333]">:</span>
			<SplitFlap
				value={clockSeconds}
				chars={Presets.NUM}
				length={2}
				size="large"
				theme="dark"
			/>
		</div>
	</div>
</DemoSection>
