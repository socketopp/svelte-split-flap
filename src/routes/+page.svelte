<script>
	import ClockDemo from './demo/ClockDemo.svelte';
	import FlightDemo from './demo/FlightDemo.svelte';
	import CarouselDemo from './demo/CarouselDemo.svelte';
	import CityFlipDemo from './demo/CityFlipDemo.svelte';
	import FontDemo from './demo/FontDemo.svelte';
	import SizeDemo from './demo/SizeDemo.svelte';
	import InputDemo from './demo/InputDemo.svelte';
	import StyleDemo from './demo/StyleDemo.svelte';
	import LongFlapDemo from './demo/LongFlapDemo.svelte';
</script>

<!--
	Demo page shell — Tailwind translation of the React demo's App.css, ported
	from the svelte-test reference implementation (demo-only Tailwind; the
	published library ships plain .sf-* CSS in src/lib/styles.css). Each demo
	section is its own component in src/routes/demo/.
-->
<div
	class="min-h-screen w-full bg-[linear-gradient(135deg,#667eea_0%,#764ba2_100%)] px-4 py-8 font-sans leading-relaxed text-white max-md:px-2 max-md:py-4"
>
	<div
		class="mx-auto max-w-[1200px] rounded-2xl bg-white/95 p-8 shadow-[0_10px_30px_rgba(0,0,0,0.2)] backdrop-blur-[10px] max-md:mx-2 max-md:p-6"
	>
		<h1
			class="mb-2 bg-[linear-gradient(135deg,#667eea,#764ba2)] bg-clip-text text-center text-[2.5rem] font-extrabold text-transparent max-[480px]:text-[1.5rem] max-md:text-[2rem]"
		>
			Svelte Split Flap Display
		</h1>
		<p class="mb-12 text-center text-[1.1rem] text-[#718096]">
			Classic split-flap display effect inspired by train stations and airport displays — a
			Svelte port of
			<a
				href="https://github.com/chiakich/react-split-flap"
				class="text-[#667eea] no-underline hover:underline">chiakich/react-split-flap</a
			>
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
</div>
