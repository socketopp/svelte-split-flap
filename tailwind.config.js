/** @type {import('tailwindcss').Config} */
export default {
	content: [
		'./src/lib/**/*.{html,js,svelte,ts}' // Only scan lib components
	],
	theme: {
		extend: {
			fontFamily: {
				brains: [
					'JetBrains Mono',
					'ui-monospace',
					'SFMono-Regular',
					'Menlo',
					'Monaco',
					'Consolas',
					'Liberation Mono',
					'Courier New',
					'monospace'
				],
				mono: [
					'ui-monospace',
					'SFMono-Regular',
					'Menlo',
					'Monaco',
					'Consolas',
					'Liberation Mono',
					'Courier New',
					'monospace'
				],
				roboto: ['Roboto Mono', 'monospace'],
				mont: ['Montserrat', 'sans-serif'],
				cprime: ['Courier Prime', 'sans-serif'],
				ibm: ['IBM Plex Mono', 'sans-serif'],
				euro: ['euro', 'sans-serif'],
				din: ['din', 'sans-serif'],
				din2014: ['din-2014', 'sans-serif'],
				nimbus: ['nimbus', 'sans-serif']
			},
			animation: {
				'flap-down-top': 'flapDownTop var(--duration, 300ms) ease-in forwards',
				'flap-down-bottom': 'flapDownBottom var(--duration, 300ms) ease-out forwards'
			},
			keyframes: {
				flapDownTop: {
					from: {
						transform: 'rotateX(0deg) translateZ(0)'
					},
					'50%, to': {
						transform: 'rotateX(90deg) translateZ(0)'
					}
				},
				flapDownBottom: {
					'from, 50%': {
						transform: 'rotateX(90deg) translateZ(0)'
					},
					'90%': {
						transform: 'rotateX(20deg) translateZ(0)'
					},
					to: {
						transform: 'rotateX(0deg) translateZ(0)'
					}
				}
			}
		}
	},
	plugins: []
};
