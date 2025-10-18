# Svelte Split-Flap

A modern Svelte component library for creating realistic split-flap displays with smooth animations and sound effects. Perfect for creating retro mechanical displays with authentic flip animations.

## Features

- ✅ **Smooth Animations**: Realistic split-flap flip effects
- ✅ **Customizable Styling**: Support for colors, fonts, and sizes
- ✅ **Sound Effects**: Realistic split-flap audio with Web Audio API
- ✅ **Svelte 5 Ready**: Built with modern Svelte 5 runes
- ✅ **Self-contained**: No external dependencies required

## Installation

```bash
npm install svelte-split-flap
```

## Quick Start

### Basic Usage

```svelte
<script>
	import { SplitFlap } from 'svelte-split-flap';
	import 'svelte-split-flap/styles.css';

	let currentText = 'HELLO WORLD';
</script>

<SplitFlap text={currentText} />
```

### Dynamic Text Updates

```svelte
<script>
	import { SplitFlap } from 'svelte-split-flap';
	import 'svelte-split-flap/styles.css';

	let messages = ['TOKYO SK07', 'BERLIN 12', 'ATHENS 97'];
	let currentIndex = 0;

	function changeText() {
		currentIndex = (currentIndex + 1) % messages.length;
	}
</script>

<SplitFlap text={messages[currentIndex]} size="large" fontFamily="din" />

<button onclick={changeText}>Change Text</button>
```

## Component API

### SplitFlap Props

| Prop           | Type                                                            | Default                                             | Description                        |
| -------------- | --------------------------------------------------------------- | --------------------------------------------------- | ---------------------------------- |
| `text`         | `string`                                                        | `''`                                                | Text to display                    |
| `chars`        | `string[]`                                                      | `'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 '.split('')` | Available character set            |
| `length`       | `number \| undefined`                                           | `undefined`                                         | Fixed display length with padding  |
| `padChar`      | `string`                                                        | `' '`                                               | Character used for padding         |
| `padMode`      | `'auto' \| 'start' \| 'end'`                                    | `'auto'`                                            | Padding alignment                  |
| `timing`       | `number`                                                        | `60`                                                | Animation timing in milliseconds   |
| `duration`     | `number`                                                        | `300`                                               | Flip duration in milliseconds      |
| `easing`       | `string`                                                        | `'ease-in-out'`                                     | CSS easing function                |
| `size`         | `number \| string`                                              | `'medium'`                                          | Size variant or custom pixel size  |
| `color`        | `string`                                                        | `'white'`                                           | Text color (CSS or Tailwind class) |
| `fontFamily`   | `'din' \| 'jetbrains' \| 'mono' \| 'ibm' \| 'roboto' \| 'mont'` | `'din'`                                             | Font family                        |
| `fontWeight`   | `'extralight' \| 'light' \| 'medium' \| 'semibold' \| 'bold'`   | `'medium'`                                          | Font weight                        |
| `soundEnabled` | `boolean`                                                       | `true`                                              | Enable sound effects               |
| `soundUrl`     | `string`                                                        | `'default'`                                         | Custom sound file URL              |

### Size Options

- `'xsmall'` - 16px
- `'small'` - 24px
- `'medium'` - 48px (default)
- `'large'` - 72px
- `'xlarge'` - 96px
- `'2xlarge'` - 120px
- `'3xlarge'` - 144px
- `number` - Custom pixel size (e.g., `64`)

## Examples

### Airport-Style Display

```svelte
<SplitFlap
	text="FLIGHT AB1234"
	color="#FFD700"
	fontFamily="din"
	fontWeight="semibold"
	size="large"
	length={16}
	padMode="end"
/>
```

### Retro Counter

```svelte
<SplitFlap
	text="000042"
	color="green-400"
	fontFamily="mono"
	fontWeight="bold"
	length={6}
	padMode="start"
	padChar="0"
/>
```

### Train Station Display

```svelte
<SplitFlap
	text="PLATFORM 9¾"
	color="white"
	fontFamily="din"
	fontWeight="medium"
	timing={80}
	duration={250}
	soundEnabled={true}
/>
```

### Sound Configuration

```svelte
<!-- Default bundled sound -->
<SplitFlap text="HELLO" />

<!-- External URL - uses HTML Audio Element (CORS-friendly) -->
<SplitFlap text="HELLO" soundUrl="https://www.soundjay.com/communication/typewriter-2.wav" />

<!-- Custom local file in user's public folder -->
<SplitFlap text="HELLO" soundUrl="/my-custom-sound.mp3" />

<!-- Silent mode -->
<SplitFlap text="HELLO" soundEnabled={false} />
```

**Sound Loading Strategy:**

- **Default**: Uses bundled split-flap audio with full features (HTML Audio Element + Web Audio API for advanced features)
- **External URLs**: Uses HTML Audio Element only (basic playback, no panning/advanced features due to CORS)
- **Fallback**: Gracefully falls back to silent mode if audio fails to load

**Note**: External URLs have limited audio features due to browser CORS restrictions. For full feature support, use local files or the bundled sound.

## Font Configuration

### Using Built-in Web Fonts (Default)

The library uses web fonts by default for maximum compatibility:

```svelte
<SplitFlap text="HELLO" fontFamily="jetbrains" />
<!-- JetBrains Mono -->
<SplitFlap text="HELLO" fontFamily="ibm" />
<!-- IBM Plex Mono -->
<SplitFlap text="HELLO" fontFamily="roboto" />
<!-- Roboto Mono -->
<SplitFlap text="HELLO" fontFamily="mont" />
<!-- Montserrat -->
```

## Development

### Prerequisites

- Node.js 20+
- npm or pnpm

### Setup

```bash
# Clone the repository
git clone https://github.com/socketopp/svelte-split-flap.git
cd svelte-split-flap

# Install dependencies
npm install

# Start development server
npm run dev
```

### Building the Library

```bash
# Build CSS and package the library
npm run build

# This runs:
# 1. npm run build:css - Generates Tailwind CSS from components
# 2. npm run prepack - Runs svelte-package and publint
```

### Testing Changes

The project includes a test environment to verify library functionality:

#### Method 1: Automated Testing (Recommended)

```bash
# Build library, pack it, and install in test project
npm run test-local

# This will:
# 1. Build the library (CSS + packaging)
# 2. Create svelte-split-flap-1.0.5.tgz
# 3. Install it in test-library/
# 4. Update dependencies

# Run the test project
cd test-library
npm run dev
```

#### Method 2: Manual Testing

```bash
# Build and pack the library
npm run build
npm pack

# Navigate to test project
cd test-library

# Remove old version and install new tarball
npm uninstall svelte-split-flap
npm install ../svelte-split-flap-[X.Y.Z].tgz

# Start test server
npm run dev
```

### Test Project Structure

The `test-library/` folder contains a minimal Svelte 5 application for testing:

```
test-library/
├── package.json          # Svelte 5 + Vite setup
├── vite.config.js        # Vite configuration
├── index.html            # Entry HTML
└── src/
    ├── main.js           # Svelte 5 mount syntax
    └── App.svelte        # Test component usage
```

### Testing Different Scenarios

Modify `test-library/src/App.svelte` to test various configurations:

```svelte
<script>
	import { SplitFlap } from 'svelte-split-flap';
	import 'svelte-split-flap/styles.css';

	// Test different scenarios
	let scenarios = [
		{ text: 'HELLO WORLD', size: 'medium' },
		{ text: 'FLIGHT AB1234', size: 'large', fontFamily: 'din' },
		{ text: '000042', size: 64, fontFamily: 'mono', padMode: 'start' },
		{ text: 'CUSTOM SOUND', soundUrl: 'https://www.soundjay.com/misc/beep-07a.wav' }
	];

	let currentScenario = $state(0);
</script>

{#each scenarios as scenario, i}
	<div class="mb-4">
		<h3>Scenario {i + 1}</h3>
		<SplitFlap {...scenario} />
	</div>
{/each}
```

### Verifying the Build

After building, check that these files exist:

- `dist/styles.css` - Generated Tailwind CSS
- `dist/components/` - Compiled Svelte components
- `dist/sounds/` - Audio files
- `svelte-split-flap-1.0.5.tgz` - Packaged library

### Publishing

```bash
# Ensure everything builds correctly
npm run build

# Publish to npm (requires npm login)
npm publish
```

## Troubleshooting

### Common Issues

**CSS not loading**: Make sure to import the CSS file:

```javascript
import 'svelte-split-flap/styles.css';
```

**Component not rendering**: Ensure you're using Svelte 5 syntax:

```javascript
import { mount } from 'svelte';
import App from './App.svelte';

mount(App, { target: document.getElementById('app') });
```

**Audio not playing**: Check browser console for audio loading errors. The component will fallback gracefully if audio files are unavailable.

**Build errors**: Ensure Node.js 20+ and compatible npm version.

**Custom sounds not working**:

- **External URLs**: Should work with any publicly accessible audio file. The library uses HTML Audio Element which doesn't have CORS restrictions.
- **Local Files**: Place audio files in your `public` folder (e.g., `/my-sound.mp3`)
- **File Formats**: Ensure the audio format is supported by browsers (MP3, WAV, OGG recommended)
- **HTTPS**: Some browsers require HTTPS for audio playback in production

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+

## License

MIT

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Test using the test-library project
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

### Development Workflow

1. Make changes to components in `src/lib/`
2. Test changes: `npm run test-local`
3. Verify in browser at `http://localhost:5173`
4. Update documentation if needed
5. Submit PR with clear description of changes

## Credits

Credits to original creators

- akira02 - [react-split-flap](https://github.com/akira02/react-split-flap)
- jayKayEss - [react-split-flap-effect](https://github.com/jayKayEss/react-split-flap-effect)

## Roadmap

- [ ] Custom styles parameter for all components
- [ ] Grid/multi-line displays
    - [ ] Animation patterns
- [ ] More font options
- [ ] Custom sound effects
- [ ] Accessibility improvements
- [ ] Implement LongFlap
- [ ] Implement Emojis/Numbers
- [ ] Improve fonts, add capability for using fonts from fontsource
- [ ] Setup UI testing
