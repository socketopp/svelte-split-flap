# Svelte Split-Flap

A Svelte 5 component library for realistic split-flap displays — the train-station
/ airport board effect. The flip mechanism is a faithful port of
[`chiakich/react-split-flap`](https://github.com/chiakich/react-split-flap): a
shared rAF ticker drives every digit, each character rolls one flap-step per
tick until it lands, and the two-stage flip (top half folds down with `ease-in`,
bottom half unfolds into place with `ease-out`) matches the original's
choreography frame for frame.

## Features

- ✅ **Authentic mechanism**: shared ticker, per-character cursors, phase-alternating
  keyframe restarts, settle promotion (the Safari stale-underlay fix)
- ✅ **Zero runtime dependencies**, plain hand-written CSS (`.sf-*` classes), Svelte 5 runes
- ✅ **Themes** (default / light / dark), **sizes**, words mode, custom character sets,
  `LongFlap` for arbitrary markup on a single flap
- ✅ **Accessible**: `role="img"` with an `aria-label`, reduced-motion support
- ✅ **Performance mode** for dense boards (`className="performance-mode"`)
- ⚠️ **2.0 is a breaking rewrite** — the API changed; legacy features
  (`SplitFlapGrid`, font-family props, style overrides) live in
  `src/lib/legacy/` and will be re-integrated later (sound already has)

## Installation

```bash
npm install svelte-split-flap
```

Then import the stylesheet once in your app:

```svelte
<script>
	import 'svelte-split-flap/styles.css';
</script>
```

The stylesheet is plain, self-contained CSS: it ships only the library's own
rules (self-hosted fonts, flap animations, and `sf-`-prefixed component
classes). It contains **no Tailwind, no preflight/global resets, no cascade
layers and no CDN imports**, so it won't clash with your app's own Tailwind or
design system.

## Quick Start

```svelte
<script>
	import { SplitFlap, Presets } from 'svelte-split-flap';
	import 'svelte-split-flap/styles.css';

	let currentText = $state('HELLO WORLD');
</script>

<SplitFlap value={currentText} chars={Presets.ALPHANUM} length={12} />

<button onclick={() => (currentText = 'BONJOUR PARIS')}>Change Text</button>
```

The default character set is `Presets.NUM` (`0`–`9`), which renders compact
numeric cells. Pass `chars={Presets.ALPHANUM}` or `Presets.SPECIAL` for text.

## Component API

### SplitFlap Props

| Prop             | Type                                         | Default           | Description                                                               |
| ---------------- | -------------------------------------------- | ----------------- | ------------------------------------------------------------------------- |
| `value`          | `string`                                     | —                 | The value to display (required)                                           |
| `chars`          | `string[]`                                   | `Presets.NUM`     | Characters available for display                                          |
| `length`         | `number \| undefined`                        | `value.length`    | Number of digits to display; ignored in words mode                        |
| `mode`           | `'chars' \| 'words'`                         | `'chars'`         | `'words'` shows the whole value on a single flap                          |
| `padChar`        | `string`                                     | `' '`             | Character used for padding                                                |
| `align`          | `'auto' \| 'left' \| 'right'`                | `'auto'`          | Padding side; `auto` right-aligns numbers, left-aligns text               |
| `animateOnMount` | `boolean`                                    | `true`            | Roll from blank to the initial value on mount                             |
| `digitWidth`     | `number \| undefined`                        | —                 | Custom width per digit, in pixels                                         |
| `timing`         | `number`                                     | `60`              | Interval between flap steps in milliseconds                               |
| `duration`       | `number \| undefined`                        | `300`             | Flip animation duration in milliseconds (`160` in performance mode)       |
| `hinge`          | `boolean`                                    | `true`            | Show the hinge line                                                       |
| `theme`          | `'default' \| 'light' \| 'dark'`             | `'default'`       | Theme variant                                                             |
| `size`           | `Size \| number`                             | `'medium'`        | Size variant, or a custom font size in pixels                             |
| `className`      | `string`                                     | `''`              | Extra CSS classes on the root element                                     |
| `style`          | `string \| Record<string, string \| number>` | —                 | Inline styles (string or object; use a string for custom properties)      |
| `background`     | `string \| undefined`                        | —                 | Custom background color/gradient for the flaps                            |
| `fontColor`      | `string \| undefined`                        | —                 | Custom font color for the flap text                                       |
| `sound`          | `boolean`                                    | `false`           | Play the split-flap sound while the flaps roll                            |
| `soundUrl`       | `string`                                     | `'default'`       | Sound file URL — `'default'` uses the mp3 bundled with the package        |
| `fontFamily`     | `FontFamilyKey \| undefined`                 | Ubuntu Mono stack | Named font family — see [Fonts](#fonts)                                   |
| `fontWeight`     | `FontWeightKey \| undefined`                 | `'bold'`          | Named font weight `'extralight'`–`'bold'` — see [Fonts](#fonts)           |
| `styles`         | `StyleOverrides \| undefined`                | `{}`              | Per-part inline style overrides — see [Style overrides](#style-overrides) |

### Sizes

| Size     | Font size |
| -------- | --------- |
| `small`  | 20px      |
| `medium` | 36px      |
| `large`  | 54px      |
| `xlarge` | 84px      |

A number sets a custom font size in pixels (e.g. `size={48}`) and replaces the
preset — digits and flaps scale with it, since they are sized in `ch`/`em`
units.

### Themes

`theme="dark"` and `theme="light"` switch the leaf surface, digit background
and hinge colors (the dark theme is the one used by
[chiaki.uk's demo](https://chiaki.uk/react-split-flap/)). Adding
`className="performance-mode"` drops the default duration to 160ms and strips
shadows/sheen for dense boards.

### CSS custom properties

The component sets these on its root; you can also set them yourself via the
`style` prop or a parent stylesheet:

| Property                       | Set by            | Effect                                    |
| ------------------------------ | ----------------- | ----------------------------------------- |
| `--sf-flap-animation-duration` | `duration` prop   | Flip animation duration (default `300ms`) |
| `--sf-flap-background`         | `background` prop | Leaf surface (color or gradient)          |
| `--sf-flap-font-color`         | `fontColor` prop  | Glyph color                               |

### Style overrides

The `styles` prop injects raw CSS declaration strings into each part's inline
style — handy for one-off looks without writing a stylesheet:

```svelte
<SplitFlap
	value="NEON"
	styles={{
		text: 'color: #7cffb2; text-shadow: 0 0 8px rgba(124, 255, 178, 0.85)',
		flap: 'background: linear-gradient(180deg, #16233b 0%, #0c1524 100%)',
		hinge: 'background: rgba(124, 255, 178, 0.45)'
	}}
/>
```

| Key          | Target element                               |
| ------------ | -------------------------------------------- |
| `container`  | The display root (`.sf-display`)             |
| `digit`      | Each digit (`.sf-digit`)                     |
| `flap`       | Every flap half — all four `.sf-part` faces  |
| `flapTop`    | Top flap halves only (`.sf-part--top`)       |
| `flapBottom` | Bottom flap halves only (`.sf-part--bottom`) |
| `text`       | The glyph span (`.sf-part-char`)             |
| `hinge`      | The hinge line (`.sf-hinge`)                 |

Inline declarations win over the `.sf-*` rules in `styles.css`; `container`
lands last, so it also wins over the declarations the component sets from
`style`/`background`/`fontColor`. Flip **easing is deliberately not
overridable**: the two-stage curves (top folds with `ease-in`, bottom unfolds
with `ease-out`) are stylesheet-owned react-parity behavior — the react
package has no easing override either. For finer control, target the `.sf-*`
classes from your own stylesheet instead.

### Character sets and fallback

Digits use `Presets.NUM`, `Presets.ALPHANUM` or `Presets.SPECIAL` (or any
custom `string[]`). A character missing from the set gets an extended stack:
the digit performs a full rotation through all chars before landing on the
fallback — no blank frames, no clipping.

### Words mode

`mode="words"` renders the entire value on a single wide flap (useful for
short labels). Note: `length === 1` without an explicit `mode` is treated as
words mode, matching the original library's legacy behavior.

### LongFlap

`LongFlap` shows **arbitrary markup** (Svelte snippets) on a single wide flap —
status labels, icons, multi-line content. It's the port of the original
package's `LongFlap` and drives the same flip machinery (the words-mode
cursor); the "stack" is a list of `{ id, content }` entries and `displayId`
selects which face is shown.

| Prop             | Type                                         | Default           | Description                                                                                         |
| ---------------- | -------------------------------------------- | ----------------- | --------------------------------------------------------------------------------------------------- |
| `flaps`          | `LongFlapEntry[]`                            | —                 | Available faces: `{ id: string; content: Snippet }` (required)                                      |
| `displayId`      | `string`                                     | —                 | Face to show; falls back to the first entry when unknown                                            |
| `animateOnMount` | `boolean`                                    | `true`            | Roll from blank on mount                                                                            |
| `digitWidth`     | `number \| undefined`                        | —                 | Custom flap width, in pixels                                                                        |
| `digitHeight`    | `number \| undefined`                        | 50                | Custom flap height, in pixels (flap halves are absolutely positioned, so an unset height collapses) |
| `timing`         | `number`                                     | `60`              | Interval between flap steps in milliseconds                                                         |
| `duration`       | `number \| undefined`                        | `300`             | Flip animation duration in milliseconds (`160` in performance mode)                                 |
| `hinge`          | `boolean`                                    | `true`            | Show the hinge line                                                                                 |
| `theme`          | `'default' \| 'light' \| 'dark'`             | `'default'`       | Theme variant                                                                                       |
| `size`           | `Size \| number`                             | `'medium'`        | Size variant, or a custom font size in pixels                                                       |
| `className`      | `string`                                     | `''`              | Extra CSS classes on the root element                                                               |
| `style`          | `string \| Record<string, string \| number>` | —                 | Inline styles (string or object; use a string for custom properties)                                |
| `background`     | `string \| undefined`                        | —                 | Custom background color/gradient for the flaps                                                      |
| `fontColor`      | `string \| undefined`                        | —                 | Custom font color for the flap text                                                                 |
| `sound`          | `boolean`                                    | `false`           | Play the split-flap sound while the flap rolls                                                      |
| `soundUrl`       | `string`                                     | `'default'`       | Sound file URL — `'default'` uses the mp3 bundled with the package                                  |
| `fontFamily`     | `FontFamilyKey \| undefined`                 | Ubuntu Mono stack | Named font family — see [Fonts](#fonts)                                                             |
| `fontWeight`     | `FontWeightKey \| undefined`                 | `'bold'`          | Named font weight `'extralight'`–`'bold'` — see [Fonts](#fonts)                                     |
| `styles`         | `StyleOverrides \| undefined`                | `{}`              | Per-part inline style overrides — see [Style overrides](#style-overrides)                           |

```svelte
<script>
	import { LongFlap } from 'svelte-split-flap';
	import { createRawSnippet } from 'svelte';

	const flaps = [
		{
			id: 'boarding',
			content: createRawSnippet(() => ({ render: () => '<b>BOARDING</b>' }))
		},
		{ id: 'delay', content: createRawSnippet(() => ({ render: () => '<b>DELAY</b>' })) }
	];

	let status = $state('boarding');
</script>

<LongFlap {flaps} displayId={status} digitWidth={150} digitHeight={35} timing={30} />

<button onclick={() => (status = 'delay')}>Delay it</button>
```

`content` is any Svelte snippet, so it can reference component state and
markup. The React original also accepts a `render` callback wrapping its
output; in Svelte, wrap `<LongFlap>` in your own markup instead.

## Examples

### Real-time clock

```svelte
<script>
	import { SplitFlap, Presets } from 'svelte-split-flap';

	let time = $state('');

	$effect(() => {
		const update = () => {
			const now = new Date();
			time = [now.getHours(), now.getMinutes(), now.getSeconds()]
				.map((n) => String(n).padStart(2, '0'))
				.join('');
		};
		update();
		const timer = setInterval(update, 1000);
		return () => clearInterval(timer);
	});
</script>

<div style="display: flex; align-items: center; gap: 4px">
	<SplitFlap value={time.slice(0, 2)} chars={Presets.NUM} length={2} size="large" theme="dark" />
	<span style="font-size: 48px; font-weight: bold; color: #333">:</span>
	<SplitFlap value={time.slice(2, 4)} chars={Presets.NUM} length={2} size="large" theme="dark" />
	<span style="font-size: 48px; font-weight: bold; color: #333">:</span>
	<SplitFlap value={time.slice(4, 6)} chars={Presets.NUM} length={2} size="large" theme="dark" />
</div>
```

### Airport board

```svelte
<SplitFlap value="NEW YORK JFK" chars={Presets.ALPHANUM} length={14} size="large" />
```

### Custom surface

```svelte
<SplitFlap
	value="DEPARTURES"
	chars={Presets.ALPHANUM}
	background="linear-gradient(184deg, #2b2b2b 0%, #141414 25%)"
	fontColor="#ffd54a"
/>
```

## Sound

`SplitFlap` and `LongFlap` can play a split-flap clacking sound while they
roll. Sound is **off by default** — enable it per component:

```svelte
<SplitFlap value="123456" sound />
```

- The default sound is the mp3 bundled with the package; point `soundUrl` at
  your own file to replace it (any URL the browser can fetch).
- The bundled mp3 is resolved relative to the package's module. Dev servers
  that pre-bundle dependencies (Vite does, in dev) move the module and can
  break that relative URL; the engine then notices the load failure and falls
  back to an inlined copy of the mp3 on its own — lazily loaded, so apps
  without sound never fetch it. No configuration needed; production builds
  and non-bundler consumers keep using the file URL.
- Audio starts with the animation and fades out when the flaps settle.
- **One voice, not one per instance**: playing the same file from many
  components in parallel comb-filters into an audible echo, so displays share
  a single voice per _sound group_. Wrap a board in `<SplitFlapSoundGroup>`
  to give it its own voice, independent of other boards on the page:

    ```svelte
    <script>
    	import { SplitFlapSoundGroup } from 'svelte-split-flap';
    </script>

    <SplitFlapSoundGroup>
    	<FlightBoardRows />
    </SplitFlapSoundGroup>
    ```

    Ungrouped displays share one page-wide default voice — sound always works
    without any grouping, but boards outside a group sound simultaneously as
    one shared texture.

- **Autoplay policy**: browsers only allow audio after a user gesture on the
  page, so flips that happen before the first interaction stay silent.
- Each group's engine is created lazily on its first roll (client-side only)
  and all groups share one `AudioContext` — safe for dense boards.
- `getBundledSoundUrl()` (exported from the package root) returns the URL of
  the bundled mp3 if you want to play it yourself or reference it in markup.

```svelte
<script>
	import { getBundledSoundUrl } from 'svelte-split-flap';
</script>

<audio src={getBundledSoundUrl()} preload="auto" />
```

## Fonts

Digits default to your system's **Ubuntu Mono**, falling back to Monaco/Menlo
and then the generic monospace — the default look downloads no fonts at all
(bold weight).

Pick a family and weight per display:

```svelte
<SplitFlap value="123456" fontFamily="dDin" fontWeight="bold" />
```

`fontFamily` values (the no-prop default behaves like `'ubuntuMono'`):

| Value            | Source       | Notes                                                                                     |
| ---------------- | ------------ | ----------------------------------------------------------------------------------------- |
| `mono`           | local        | react-split-flap's original stack (Monaco/Menlo first)                                    |
| `ubuntuMono`     | local        | default: `'Ubuntu Mono', 'Monaco', 'Menlo', monospace`                                    |
| `nimbusSans`     | local        | URW Nimbus Sans — Helvetica clone, not bundled; falls back to Helvetica/Arial when absent |
| `dDin`           | bundled      | Datto D-DIN (OFL 1.1) — regular + bold, no import needed                                  |
| `dinish`         | bundled      | DINish (OFL 1.1) — regular + bold, no import needed                                       |
| `heros`          | bundled      | TeX Gyre Heros (GUST license) — Helvetica clone, regular + bold, no import needed         |
| `herosCondensed` | bundled      | TeX Gyre Heros Cn (GUST license) — condensed cut, regular + bold, no import needed        |
| `brains`         | Google Fonts | JetBrains Mono                                                                            |
| `ibm`            | Google Fonts | IBM Plex Mono                                                                             |
| `roboto`         | Google Fonts | Roboto Mono                                                                               |
| `mont`           | Google Fonts | Montserrat                                                                                |
| `barlow`         | Google Fonts | Barlow Condensed                                                                          |
| `cabin`          | Google Fonts | Cabin                                                                                     |
| `cabinCondensed` | Google Fonts | Cabin Condensed                                                                           |

The Google-Fonts families are not bundled — import an opt-in sheet for the
family you use (per family, or all at once):

```js
import 'svelte-split-flap/google-fonts/roboto.css';
// or
import 'svelte-split-flap/google-fonts.css';
```

Font binaries are lazy-loaded by the browser per unicode-range subset, so
only the glyphs you actually render are ever downloaded.

`fontWeight` accepts `'extralight' | 'light' | 'medium' | 'semibold' |
'bold'` (CSS 200–700; default `'bold'`). Families lacking the requested
weight (Ubuntu Mono ships 400/700 only, for example) render with the nearest
available one.

The bundled DIN-style faces are licensed under the SIL OFL 1.1 — see
`LICENSES.md`; commercial DIN cuts are not shipped. For anything outside the
list, set the custom property directly:

```svelte
<SplitFlap value="123456" style="--sf-flap-font-family: Georgia, serif" />
```

## Legacy features (pending re-integration)

The 2.0 rewrite replaced the component core with the react-split-flap port.
Features that predate it still exist in the repo but are not yet wired into
the public API:

- **`SplitFlapGrid`** (multi-row boards) and its animation patterns

(Sound effects, font selection and the `styles` per-part override bag were
re-integrated in 2.0 — see [Sound](#sound), [Fonts](#fonts) and
[Style overrides](#style-overrides). The legacy `easing` prop was dropped on
purpose: the react original has no easing override either, and the flip
curves stay with the stylesheet.)

The old implementations live in `src/lib/legacy/` (they reference the
pre-2.0 stylesheet classes, which were replaced) and will be re-styled and
re-integrated feature by feature.

## Development

### Prerequisites

- Node.js 20+
- npm

### Setup

```bash
git clone https://github.com/socketopp/svelte-split-flap.git
cd svelte-split-flap
npm install
npm run dev
```

The demo (`src/routes/+page.svelte`) renders the real-time clock ported from
the reference implementation's ClockDemo. Note: the SvelteKit demo runs on
whichever port Vite prints (5173 is often taken by other projects).

### Building the Library

```bash
npm run prepack   # svelte-kit sync && svelte-package && publint
npm run check     # svelte-check (JSDoc type checking)
npm run lint      # prettier --check && eslint
```

### Testing Changes

The project includes a test environment (`test-library/`) that installs the
packed `.tgz` — not the source — so you smoke-test the real published output.

```bash
npm run test-dev   # build + pack + install into test-library/
cd test-library && npm run dev
```

> ⚠️ `test-library/` still targets the 1.x API and will be updated for 2.0.

### Verifying the Build

After building, check that these exist:

- `dist/styles.css` — the library stylesheet
- `dist/split-flap/` — compiled Svelte components
- `dist/fonts/` — self-hosted fonts
- `svelte-split-flap-<version>.tgz` — packaged library

### Publishing

```bash
npm run build
npm publish
```

## Browser Support

Modern evergreen browsers (Chrome, Firefox, Safari, Edge). Relies on CSS 3D
transforms, CSS custom properties, `contain`, and `@keyframes` — all widely
supported.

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

## Credits

The flip mechanism, keyframe choreography and demo design are a port of:

- [chiakich/react-split-flap](https://github.com/chiakich/react-split-flap) — originally
  published under the `akira02` handle; the old URL redirects to the renamed account.

Other split-flap implementations that inspired the ecosystem:

- jayKayEss - [react-split-flap-effect](https://github.com/jayKayEss/react-split-flap-effect)

## Roadmap

- [x] react-split-flap mechanism port (2.0)
- [x] Re-integrate sound effects (`sound` / `soundUrl` props)
- [x] Re-integrate font selection (`fontFamily` / `fontWeight`)
- [x] Re-integrate per-part style overrides (`styles` prop; easing intentionally dropped)
- [ ] Re-integrate `SplitFlapGrid` (multi-row displays)
- [x] Update `test-library/` for the 2.0 API
- [ ] Accessibility improvements (focus states, high-contrast mode)
- [x] Implement LongFlap
