<script>
	import SplitFlap from '$lib/components/SplitFlap.svelte';
	import SplitFlapGrid from '$lib/components/SplitFlapGrid.svelte';
	import { playSplitFlapSound } from '$lib/components/modernAudio.js';
	import { onMount } from 'svelte';
	import { logger } from '$lib/logger.js';

	let PROVIDENCE = $state('PROVIDENCE');
	let NEW_HAVEN = $state('NEW HAVEN');
	let PRAGUE = $state('PRAGUE');
	let SAN_FRAN = $state('SAN FRANCISCO');
	let audioEnabled = $state(true);

	let currentText = $state('PROVIDENCE');
	let currentText2 = $state('PRAGUE');

	// Grid demo state - Airport Departure Board
	let gridTexts = $state([
		// Header row (static)
		// { text: 'FLIGHT', row: 0, col: 0 },
		// { text: 'TIME', row: 0, col: 7 },
		// { text: 'DESTINATION', row: 0, col: 12 },
		// { text: 'GATE', row: 0, col: 25 },
		// { text: 'REMARKS', row: 0, col: 30 },

		// Flight data
		{ text: 'AB 1234', row: 1, col: 0 },
		{ text: '09:15', row: 1, col: 9 },
		{ text: 'NEW YORK', row: 1, col: 15 },
		{ text: 'A01', row: 1, col: 29 },
		{ text: 'BOARDING', row: 1, col: 34 }
	]);

	let currentAnimationPattern = $state('simultaneous');
	let currentColor = $state('white');

	function changeColor() {
		const colors = [
			'white', // Default CSS color
			'yellow-400', // Tailwind class
			'#FFD700', // Hex value
			'red-500', // Tailwind class
			'#FF6B35', // Hex value
			'blue-400', // Tailwind class
			'rgb(76, 205, 196)', // RGB value
			'green-500', // Tailwind class
			'hsl(51, 100%, 50%)' // HSL value
		];
		const currentIndex = colors.indexOf(currentColor);
		const nextIndex = (currentIndex + 1) % colors.length;
		currentColor = colors[nextIndex];
	}

	function changeText() {
		currentText = currentText === PROVIDENCE ? NEW_HAVEN : PROVIDENCE;
	}
	function changeText2() {
		currentText2 = currentText2 === PRAGUE ? SAN_FRAN : PRAGUE;
	}

	function changeGridAnimation() {
		const patterns = [
			'cascade',
			'spiral',
			'hatch',
			'matrix',
			'right-to-left',
			'dissolve',
			'middle-out',
			'typewriter',
			'simultaneous'
		];
		const currentIndex = patterns.indexOf(currentAnimationPattern);
		const nextIndex = (currentIndex + 1) % patterns.length;
		currentAnimationPattern = patterns[nextIndex];
	}

	function triggerGridDemo() {
		// Cycle through different flight departure boards
		const demos = [
			// European destinations
			[
				// Header row (static)
				{ text: 'FLIGHT', row: 0, col: 0 },
				{ text: 'TIME', row: 0, col: 9 },
				{ text: 'DESTINATION', row: 0, col: 15 },
				{ text: 'GATE', row: 0, col: 29 },
				{ text: 'REMARKS', row: 0, col: 34 },

				// Flight data
				{ text: 'LH 5678', row: 1, col: 0 },
				{ text: '09:30', row: 1, col: 9 },
				{ text: 'PRAGUE', row: 1, col: 15 },
				{ text: 'B04', row: 1, col: 29 },
				{ text: 'ON TIME', row: 1, col: 34 },

				{ text: 'BA0012', row: 2, col: 0 },
				{ text: '09:55', row: 2, col: 9 },
				{ text: 'LONDON', row: 2, col: 15 },
				{ text: 'D20', row: 2, col: 29 },
				{ text: 'ON TIME', row: 2, col: 34 },

				{ text: 'AF0183', row: 3, col: 0 },
				{ text: '10:15', row: 3, col: 9 },
				{ text: 'PARIS', row: 3, col: 15 },
				{ text: 'A04', row: 3, col: 29 },
				{ text: 'ON TIME', row: 3, col: 34 },

				{ text: 'LH1090', row: 4, col: 0 },
				{ text: '10:20', row: 4, col: 9 },
				{ text: 'MUNICH', row: 4, col: 15 },
				{ text: 'C15', row: 4, col: 29 },
				{ text: 'DELAYED', row: 4, col: 34 }
			],

			// Long-haul destinations
			[
				// Header row (static)
				{ text: 'FLIGHT', row: 0, col: 0 },
				{ text: 'TIME', row: 0, col: 9 },
				{ text: 'DESTINATION', row: 0, col: 15 },
				{ text: 'GATE', row: 0, col: 29 },
				{ text: 'REMARKS', row: 0, col: 34 },

				// Flight data
				{ text: 'AA1234', row: 1, col: 0 },
				{ text: '09:15', row: 1, col: 9 },
				{ text: 'NEW YORK', row: 1, col: 15 },
				{ text: 'A01', row: 1, col: 29 },
				{ text: 'BOARDING', row: 1, col: 34 },

				{ text: 'QR0104', row: 2, col: 0 },
				{ text: '10:05', row: 2, col: 9 },
				{ text: 'DOHA', row: 2, col: 15 },
				{ text: 'A03', row: 2, col: 29 },
				{ text: 'DELAYED', row: 2, col: 34 },

				{ text: 'UA0183', row: 3, col: 0 },
				{ text: '10:15', row: 3, col: 9 },
				{ text: 'CHICAGO', row: 3, col: 15 },
				{ text: 'B15', row: 3, col: 29 },
				{ text: 'ON TIME', row: 3, col: 34 },

				{ text: 'SU1090', row: 4, col: 0 },
				{ text: '10:20', row: 4, col: 9 },
				{ text: 'MOSCOW', row: 4, col: 15 },
				{ text: 'G01', row: 4, col: 29 },
				{ text: 'ON TIME', row: 4, col: 34 }
			],

			// Asian and other destinations
			[
				// Header row (static)
				{ text: 'FLIGHT', row: 0, col: 0 },
				{ text: 'TIME', row: 0, col: 9 },
				{ text: 'DESTINATION', row: 0, col: 15 },
				{ text: 'GATE', row: 0, col: 29 },
				{ text: 'REMARKS', row: 0, col: 34 },

				// Flight data
				{ text: 'TG0219', row: 1, col: 0 },
				{ text: '10:55', row: 1, col: 9 },
				{ text: 'BANGKOK', row: 1, col: 15 },
				{ text: 'B04', row: 1, col: 29 },
				{ text: 'ON TIME', row: 1, col: 34 },

				{ text: 'CX1111', row: 2, col: 0 },
				{ text: '11:30', row: 2, col: 9 },
				{ text: 'HONG KONG', row: 2, col: 15 },
				{ text: 'A04', row: 2, col: 29 },
				{ text: 'ON TIME', row: 2, col: 34 },

				{ text: 'QF7037', row: 3, col: 0 },
				{ text: '11:00', row: 3, col: 9 },
				{ text: 'SYDNEY', row: 3, col: 15 },
				{ text: 'A10', row: 3, col: 29 },
				{ text: 'ON TIME', row: 3, col: 34 },

				{ text: 'AZ0335', row: 4, col: 0 },
				{ text: '11:05', row: 4, col: 9 },
				{ text: 'ROME', row: 4, col: 15 },
				{ text: 'E01', row: 4, col: 29 },
				{ text: 'BOARDING', row: 4, col: 34 }
			],

			// US and mixed destinations
			[
				// Header row (static)
				{ text: 'FLIGHT', row: 0, col: 0 },
				{ text: 'TIME', row: 0, col: 9 },
				{ text: 'DESTINATION', row: 0, col: 15 },
				{ text: 'GATE', row: 0, col: 29 },
				{ text: 'REMARKS', row: 0, col: 34 },

				// Flight data
				{ text: 'WN7037', row: 1, col: 0 },
				{ text: '11:00', row: 1, col: 9 },
				{ text: 'LAS VEGAS', row: 1, col: 15 },
				{ text: 'A10', row: 1, col: 29 },
				{ text: 'ON TIME', row: 1, col: 34 },

				{ text: 'UA0901', row: 2, col: 0 },
				{ text: '11:25', row: 2, col: 9 },
				{ text: 'SAN FRANCISCO', row: 2, col: 15 },
				{ text: 'B20', row: 2, col: 29 },
				{ text: 'DELAYED', row: 2, col: 34 },

				{ text: 'LH0335', row: 3, col: 0 },
				{ text: '11:05', row: 3, col: 9 },
				{ text: 'BERLIN', row: 3, col: 15 },
				{ text: 'E01', row: 3, col: 29 },
				{ text: 'ON TIME', row: 3, col: 34 },

				{ text: 'OA1456', row: 4, col: 0 },
				{ text: '11:45', row: 4, col: 9 },
				{ text: 'ATHENS', row: 4, col: 15 },
				{ text: 'C08', row: 4, col: 29 },
				{ text: 'BOARDING', row: 4, col: 34 }
			]
		];

		const currentDemo = gridTexts;
		let nextDemo;

		if (JSON.stringify(currentDemo) === JSON.stringify(demos[0])) {
			nextDemo = demos[1];
		} else if (JSON.stringify(currentDemo) === JSON.stringify(demos[1])) {
			nextDemo = demos[2];
		} else if (JSON.stringify(currentDemo) === JSON.stringify(demos[2])) {
			nextDemo = demos[3];
		} else {
			nextDemo = demos[0];
		}

		gridTexts = nextDemo;
	}
</script>

<div class="flex flex-col items-center justify-center rounded-lg bg-gray-100 p-8 shadow-md">
	<h2 class="py-4 font-din text-black">SplitFlap Components Demo</h2>

	<!-- New Grid SplitFlap Component -->
	<div class="w-full space-y-4"></div>
	<h3 class="text-lg font-semibold text-gray-800">Airport Departure Board</h3>
	<div class="rounded-lg bg-gray-50 p-4">
		<h4 class="mb-2 text-sm text-gray-600">
			International Departures (8x42) - Animation: {currentAnimationPattern}
		</h4>
		<div class="flex justify-center">
			<!-- <SplitFlapGrid
				rows={8}
				cols={42}
				animation={currentAnimationPattern}
				texts={gridTexts}
				timing={60}
				duration={300}
				easing="ease-in-out"
				size="large"
				charDelay={80}
			/> -->
			<div>
				<h3 class="mb-2 text-sm text-gray-400">Second SplitFlap (Fixed)</h3>
				<h3 class="mb-2 text-sm text-black">IBM</h3>
				<SplitFlap
					text={currentText2}
					timing={60}
					duration={300}
					easing="ease-in-out"
					size="large"
					length={14}
					fontFamily="mono"
					fontWeight="bold"
				/>
				<!-- fontFamily="ibm" -->
				<!-- yellow color="#fbd227" -->
			</div>
		</div>
	</div>
</div>

<!-- Controls -->
<div class="mt-6 flex flex-wrap justify-center gap-2">
	<button onclick={changeText} class="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600">
		Change Text
	</button>
	<button onclick={changeText2} class="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600">
		Change Text2
	</button>
	<button
		onclick={triggerGridDemo}
		class="rounded bg-green-500 px-4 py-2 text-white hover:bg-green-600"
	>
		Update Departures
	</button>
	<button
		onclick={changeGridAnimation}
		class="rounded bg-purple-500 px-4 py-2 text-white hover:bg-purple-600"
	>
		Change Animation: {currentAnimationPattern}
	</button>
	<button
		onclick={changeColor}
		class="rounded bg-orange-500 px-4 py-2 text-white hover:bg-orange-600"
	>
		Change Color: {currentColor}
	</button>
</div>

<!-- <div class="flex flex-col">
					<h3 class="mb-2 text-sm text-black">jetbrains</h3>
					<SplitFlap
						text={currentText2}
						timing={60}
						duration={300}
						easing="ease-in-out"
						size="large"
						length={14}
						fontFamily="jetbrains"
					/>
					<h3 class="mb-2 text-sm text-black">mono</h3>
					<SplitFlap
						text={currentText2}
						timing={60}
						duration={300}
						easing="ease-in-out"
						size="large"
						length={14}
						fontFamily="mono"
					/>
					<h3 class="mb-2 text-sm text-black">Mont</h3>

					<SplitFlap
						text={currentText2}
						timing={60}
						duration={300}
						easing="ease-in-out"
						size="large"
						length={14}
						fontFamily="mont"
					/>
					<h3 class="mb-2 text-sm text-black">Courier Prime</h3>

					<SplitFlap
						text={currentText2}
						timing={60}
						duration={300}
						easing="ease-in-out"
						size="large"
						length={14}
						fontFamily="cprime"
					/>
					<h3 class="mb-2 text-sm text-black">Din</h3>

					<SplitFlap
						text={currentText2}
						timing={60}
						duration={300}
						easing="ease-in-out"
						size="large"
						length={14}
						fontFamily="din"
					/>
					<h3 class="mb-2 text-sm text-black">Roboto mono</h3>

					<SplitFlap
						text={currentText2}
						timing={60}
						duration={300}
						easing="ease-in-out"
						size="large"
						length={14}
						fontFamily="roboto"
					/>
					<h3 class="mb-2 text-sm text-black">IBM</h3>
					<SplitFlap
						text={currentText2}
						timing={60}
						duration={300}
						easing="ease-in-out"
						size="large"
						length={14}
						fontFamily="ibm"
					/>
				</div>


 -->

<!-- Animation Descriptions -->
<!-- <div class="mt-6 max-w-4xl rounded-lg bg-gray-50 p-4">
	<h4 class="mb-3 text-sm font-semibold text-gray-700">Animation Patterns:</h4>
	<div class="grid grid-cols-1 gap-3 text-xs text-black md:grid-cols-2 lg:grid-cols-3">
		<div class="rounded bg-white p-2">
			<strong>cascade:</strong> Top-to-bottom, each row starts together
		</div>
		<div class="rounded bg-white p-2">
			<strong>spiral:</strong> Clockwise spiral from top-left corner
		</div>
		<div class="rounded bg-white p-2">
			<strong>hatch:</strong> Alternating rows go left→right, right→left
		</div>
		<div class="rounded bg-white p-2">
			<strong>matrix:</strong> Matrix rain effect - columns cascade down
		</div>
		<div class="rounded bg-white p-2">
			<strong>right-to-left:</strong> Right-to-left progression row by row
		</div>
		<div class="rounded bg-white p-2">
			<strong>dissolve:</strong> Completely random pixel-by-pixel
		</div>
		<div class="rounded bg-white p-2">
			<strong>middle-out:</strong> Expands from center outward
		</div>
		<div class="rounded bg-white p-2">
			<strong>typewriter:</strong> Left-to-right typewriter effect
		</div>
		<div class="rounded bg-white p-2">
			<strong>simultaneous:</strong> Everything flips at once
		</div>
	</div>
</div> -->
