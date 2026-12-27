<script>
	/**
	 * Demo-only 🔇/🔊 sound toggle. Demos start muted: browsers require a
	 * user gesture before audio can play, so flipping the switch on IS the
	 * gesture that unlocks sound.
	 *
	 * @type {{ soundOn: boolean }}
	 */
	let { soundOn = $bindable(false) } = $props();
</script>

<button
	type="button"
	aria-pressed={soundOn}
	onclick={() => (soundOn = !soundOn)}
	class="rounded-lg border-2 px-4 py-2 text-sm font-bold transition-colors {soundOn
		? 'border-[#667eea] bg-[#667eea] text-white'
		: 'border-black/20 bg-white/60 text-[#4a5568] hover:border-black/40'}"
>
	{soundOn ? '🔊 Sound on' : '🔇 Sound off'}
</button>
