<script>
	import { cn } from './cn.js';

	/**
	 * Component props - destructured from $props()
	 */
	let {
		/** @type {boolean} Whether this is the bottom half of a flap (affects clipping and rotation origin) */
		bottom = false,
		/** @type {boolean} Whether this flap is part of an animated transition */
		animated = false,
		/** @type {boolean} Whether this is the final frame of animation (triggers actual flip) */
		final = false,
		/** @type {number} Duration in milliseconds for flip animations */
		duration = 300,
		/** @type {string} CSS easing function for animations */
		easing = 'ease-in-out',
		/** @type {import('svelte').Snippet} Slot content to render inside the flap */
		children
	} = $props();
</script>

<div
	class={cn(
		'absolute flex h-full w-full items-center justify-center rounded-sm border border-gray-700',
		// Base z-index and positioning
		animated ? 'z-20' : 'z-10',
		// Bottom vs top positioning and clipping
		{
			'flap-clip-bottom origin-top-center items-end': bottom,
			'flap-clip-top origin-bottom-center items-start pb-1': !bottom
		},
		// Animation classes
		{
			'flap-animate-bottom': animated && final && bottom,
			'flap-animate-top': animated && final && !bottom,
			'opacity-40': animated && !final && !bottom
		}
	)}
	style={`
		animation-duration: ${duration}ms; 
		animation-timing-function: ${easing};
		background: linear-gradient(145deg, #1a1a1a 0%, #191919 15%);
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
		backface-visibility: hidden;
		animation-fill-mode: forwards;
		${animated && !final && !bottom ? 'transform: rotateX(50deg);' : ''}
	`}
>
	<span class="block leading-none text-inherit">
		{@render children?.()}
	</span>
</div>
