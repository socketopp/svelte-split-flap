export {
	SplitFlap,
	LongFlap,
	SplitFlapSoundGroup,
	FlapBoard,
	FlapStack,
	FlapDigit,
	Flap
} from './split-flap/index.js';
export { Presets } from './split-flap/presets';

// Resolves the mp3 bundled with the package (dist/sounds/), relative to the
// installed module so it works under any install layout.
export { getBundledSoundUrl } from './split-flap/sound.js';
