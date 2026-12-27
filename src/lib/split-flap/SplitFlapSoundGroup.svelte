<script>
	import { setContext, onDestroy } from 'svelte';
	import { SOUND_GROUP_KEY, createSoundGroup } from './sound.js';

	/**
	 * SplitFlapSoundGroup — gives every `<SplitFlap>`/`<LongFlap>` inside the
	 * group ONE shared split-flap sound voice.
	 *
	 * Why: playing the same sound file from many components in parallel
	 * comb-filters the copies into an audible echo. Wrap a board (e.g. a
	 * flight board's rows) in this group and its displays collapse to a
	 * single clack texture — like one physical board in one room.
	 *
	 * Grouping is optional: displays without a group above them share the
	 * page-wide default group instead (one voice for the whole page). The
	 * group disposes its voice when it is destroyed.
	 *
	 * @type {{ children: import('svelte').Snippet }}
	 */
	let { children } = $props();

	const group = createSoundGroup();
	setContext(SOUND_GROUP_KEY, group);

	onDestroy(() => group.dispose());
</script>

{@render children()}
