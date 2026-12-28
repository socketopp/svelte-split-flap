/**
 * Font selection support — the `fontFamily` / `fontWeight` props of
 * SplitFlap/LongFlap.
 *
 * The digit reads the family/weight from the --sf-flap-font-family /
 * --sf-flap-font-weight custom properties (see .sf-digit in styles.css),
 * with the default stack as the var() fallback — so an unset fontFamily
 * renders the default with zero inline styles.
 *
 * Family sources:
 * - local/system: 'mono', 'ubuntuMono', 'nimbusSans' (nothing is downloaded;
 *   'nimbusSans' uses the URW base-35 face when the visitor has it installed)
 * - bundled faces: 'dDin', 'dinish' (SIL OFL 1.1), 'heros'/'herosCondensed'
 *   (GUST Font License) — @font-face rules ship in styles.css, no import needed
 * - Google Fonts: the rest — consumers import the opt-in sheet for the
 *   family they use ('svelte-split-flap/google-fonts/<family>.css' or the
 *   combined 'svelte-split-flap/google-fonts.css')
 */

/**
 * Named font families for the `fontFamily` prop (see FONT_FAMILIES below).
 * @typedef {'mono' | 'ubuntuMono' | 'nimbusSans' | 'dDin' | 'dinish' | 'heros' | 'herosCondensed' | 'brains' | 'ibm' | 'roboto' | 'mont' | 'barlow' | 'cabin' | 'cabinCondensed'} FontFamilyKey
 */

/**
 * Named font weights for the `fontWeight` prop (see FONT_WEIGHTS below).
 * @typedef {'extralight' | 'light' | 'medium' | 'semibold' | 'bold'} FontWeightKey
 */

/**
 * Family stacks, mirroring the legacy 1.x `fontFamily` values.
 * @type {Record<FontFamilyKey, string>}
 */
export const FONT_FAMILIES = {
	// react-split-flap's original stack — kept as an explicit value for parity
	mono: "'Monaco', 'Menlo', 'Ubuntu Mono', monospace, sans-serif",
	// The library default (also the .sf-digit var() fallback): local Ubuntu
	// Mono first, degrading gracefully on machines without it.
	ubuntuMono: "'Ubuntu Mono', 'Monaco', 'Menlo', monospace",
	// URW base-35 Nimbus Sans (Helvetica clone). Deliberately NOT bundled
	// (upstream is AGPL-3.0): resolves only when the visitor has it installed.
	nimbusSans: "'Nimbus Sans', 'Nimbus Sans L', Helvetica, Arial, sans-serif",
	// Self-hosted OFL 1.1 faces (styles.css @font-face; regular + bold only)
	dDin: "'dDin', sans-serif",
	dinish: "'DINish', sans-serif",
	// Self-hosted TeX Gyre Heros (GUST Font License; regular + bold only).
	// Falls back to the system Nimbus Sans / Helvetica / Arial when the
	// bundled face hasn't loaded.
	heros: "'TeX Gyre Heros', 'Nimbus Sans', 'Nimbus Sans L', Helvetica, Arial, sans-serif",
	// Condensed cut — CSS family is the fonts' internal name ("TeX Gyre
	// Heros Cn"); see LICENSES.md.
	herosCondensed: "'TeX Gyre Heros Cn', 'Arial Narrow', sans-serif",
	// Google Fonts families (opt-in sheets)
	brains: "'JetBrains Mono', monospace",
	ibm: "'IBM Plex Mono', ui-monospace, 'SF Mono', SFMono-Regular, Consolas, 'Liberation Mono', Menlo, monospace",
	roboto: "'Roboto Mono', ui-monospace, 'SF Mono', SFMono-Regular, Consolas, 'Liberation Mono', Menlo, monospace",
	mont: "'Montserrat', sans-serif",
	barlow: "'Barlow Condensed', sans-serif",
	cabin: "'Cabin', sans-serif",
	cabinCondensed: "'Cabin Condensed', sans-serif"
};

/**
 * Weight names → numeric CSS weights (legacy 1.x naming). Families that lack
 * the requested weight (e.g. Ubuntu Mono has 400/700 only) render with the
 * nearest available one — the browser's font matching decides.
 * @type {Record<FontWeightKey, string>}
 */
export const FONT_WEIGHTS = {
	extralight: '200',
	light: '300',
	medium: '500',
	semibold: '600',
	bold: '700'
};
