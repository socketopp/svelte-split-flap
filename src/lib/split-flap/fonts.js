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
 * - local/system: 'mono', 'ubuntuMono' (nothing is downloaded)
 * - bundled OFL faces: 'dDin', 'dinish' (@font-face rules ship in
 *   styles.css — no import needed)
 * - Google Fonts: the rest — consumers import the opt-in sheet for the
 *   family they use ('svelte-split-flap/google-fonts/<family>.css' or the
 *   combined 'svelte-split-flap/google-fonts.css')
 */

/**
 * Named font families for the `fontFamily` prop (see FONT_FAMILIES below).
 * @typedef {'mono' | 'ubuntuMono' | 'dDin' | 'dinish' | 'brains' | 'ibm' | 'roboto' | 'mont' | 'barlow' | 'cabin' | 'cabinCondensed'} FontFamilyKey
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
	// Self-hosted OFL 1.1 faces (styles.css @font-face; regular + bold only)
	dDin: "'dDin', sans-serif",
	dinish: "'DINish', sans-serif",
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
