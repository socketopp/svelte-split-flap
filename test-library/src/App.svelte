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
		flapTop: 'background: black; border-bottom: 1px solid #1e1b4b;',
		flapBottom: 'background: #3d3d3d; color: #7c7271; border-top: 1px solid #7f1d1d;',
		text: 'color: white; font-weight: bold; text-shadow: 0 1px 2px rgba(0,0,0,0.5);',
		hinge: 'background: #757575; height: 1px; box-shadow: 0 1px 2px rgba(0,0,0,0.8);'
	}}
/>

<button onclick={changeText} class="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600">
	Change Text
</button>
