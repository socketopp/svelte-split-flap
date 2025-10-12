<script>
	import SplitFlap from '$lib/components/SplitFlap.svelte';

	let PRAGUE = $state('PRAGUE SK 0001');
	let SAN_FRAN = $state('SAN FRANCISCO CA 9410');

	let currentText = $state('PRAGUE SK 0001');

	function changeText() {
		currentText = currentText === PRAGUE ? SAN_FRAN : PRAGUE;
	}
</script>

<div class="flex flex-col items-center justify-center rounded-lg bg-gray-100 p-8 shadow-md">
	<h2 class="py-4 font-din text-black">SplitFlap Components Demo</h2>

	<div class="w-full space-y-4"></div>
	<h3 class="text-lg font-semibold text-gray-800">Airport Departure Board</h3>
	<div class="rounded-lg bg-gray-50 p-4">
		<h4 class="mb-2 text-sm text-gray-600">SplitFlap</h4>
		<div class="flex justify-center">
			<div>
				<h3 class="mb-2 text-sm text-black">Consolas - 012345</h3>
				<SplitFlap
					text={currentText}
					timing={60}
					duration={300}
					easing="ease-in-out"
					size="large"
					length={14}
					fontFamily="mono"
					fontWeight="bold"
				/>
			</div>
		</div>
	</div>
</div>

<!-- Controls -->
<div class="mt-6 flex flex-wrap justify-center gap-2">
	<button onclick={changeText} class="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600">
		Change Text
	</button>
</div>
