# Svelte Split-Flap

A modern Svelte component library for creating realistic split-flap displays with smooth animations and sound effects. Perfect for creating retro mechanical displays with authentic flip animations.

## Features

- ✅ **Smooth Animations**: Realistic split-flap flip effects
- ✅ **Customizable Styling**: Support for colors, fonts, and sizes
- ✅ **Sound Effects**: Realistic split-flap audio with Web Audio API
- ✅ **Svelte 5 Ready**: Built with modern Svelte 5 runes

## Installation

```bash
npm install svelte-split-flap
```

## Quick Start

### Basic Split-Flap Display

```svelte
<script>
  import { SplitFlap } from 'svelte-split-flap';
  
  let currentText = 'HELLO WORLD';
</script>

<SplitFlap 
  text={currentText}
  color="#FFD700"
  fontFamily="mono"
  fontWeight="bold"
/>
```

### Dynamic Text Updates

```svelte
<script>
  import { SplitFlap } from 'svelte-split-flap';
  
  let messages = ['WELCOME', 'HELLO', 'GOODBYE'];
  let currentIndex = 0;
  
  function changeText() {
    currentIndex = (currentIndex + 1) % messages.length;
  }
</script>

<SplitFlap 
  text={messages[currentIndex]}
  size="large"
  color="yellow-400"
/>

<button on:click={changeText}>
  Change Text
</button>
```

## Component API

### SplitFlap

**Props:**
- `text` (string) - Text to display
- `color` (string) - Text color (CSS color or Tailwind class)
- `fontFamily` ('mono'|'din'|'ibm'|'roboto') - Font family
- `fontWeight` ('extralight'|'light'|'medium'|'semibold'|'bold') - Font weight
- `size` ('small'|'medium'|'large'|'xlarge') - Display size
- `length` (number, optional) - Fixed display length with padding
- `padChar` (string) - Character used for padding (default: ' ')
- `padMode` ('auto'|'start'|'end') - Padding alignment
- `timing` (number) - Animation timing in ms (default: 60)
- `duration` (number) - Flip duration in ms (default: 300)
- `easing` (string) - CSS easing function (default: 'ease-in-out')
- `chars` (string[]) - Available character set
- `soundUrl` (string) - Custom sound file URL

## Styling

### Colors
Supports both CSS colors and Tailwind classes:

```svelte
<!-- CSS Colors -->
<SplitFlap color="#FFD700" />
<SplitFlap color="rgb(255, 215, 0)" />
<SplitFlap color="hsl(51, 100%, 50%)" />

<!-- Tailwind Classes -->
<SplitFlap color="yellow-400" />
<SplitFlap color="red-500" />
<SplitFlap color="blue-600" />
```

### Fonts
Built-in font families:
- `mono` - Monospace (default)
- `din` - DIN font family  
- `ibm` - IBM Plex Mono
- `roboto` - Roboto Mono
- `jetbrains` - JetBrains Mono
- `mont` - Montserrat

### Sizes
Available sizes:
- `small` - Compact display
- `medium` - Standard size (default)
- `large` - Large display
- `xlarge` - Extra large display
- `custom` - number 

## Examples

### Airport-Style Display
```svelte
<SplitFlap 
  text="FLIGHT AB1234" 
  color="#FFD700"
  fontFamily="mono"
  fontWeight="semibold"
  size="large"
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
/>
```

## Development

To build the library:

```bash
npm run build
```

To run the development server:

```bash
npm run dev
```

## License

MIT

## Contributing

Contributions welcome! Please read our contributing guidelines and submit PRs to the main branch.
