<script>
	import { SplitFlap } from 'svelte-split-flap';
	import 'svelte-split-flap/styles.css';
	let currentText = $state('PRAGUE SK 0001');

	function changeText() {
		currentText = currentText === 'PRAGUE SK 0001' ? 'SAN FRAN SK 0001' : 'PRAGUE SK 0001';
	}
</script>

<h1>Testing Split Flap</h1>
<SplitFlap
	text={currentText}
	timing={60}
	duration={300}
	easing="ease-in-out"
	size={64}
	length={14}
	fontFamily="barlow"
	fontWeight="medium"
	styles={{
		text: 'font-variant-numeric: slashed-zero;'
	}}
/>

<button onclick={changeText} class="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600">
	Change Text
</button>
