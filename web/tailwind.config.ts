import type {Config} from 'tailwindcss';

export default {
	content: ['./src/**/*.{html,js,svelte,ts}'],
	theme: {
		extend: {
			fontFamily: {
				heading: ['Platypi', 'serif'],
				sans: ['Source Sans 3', 'Source Sans Pro', 'sans-serif'],
				serif: ['Source Serif 4', 'Source Serif Pro', 'serif']
			},
			colors: {
				oransje: '#f1662c',
				rodbrun: '#ba4b1d',
				burgunder: '#6c2422',
				beige: '#f2e2d4',
				rosa: '#f3b6fb',
				'lys-bla': '#a9b6f3',
				'mork-bla': '#15337c',
				'mork-gronn': '#254f38',
				'lys-gronn': '#dbf177',
				gray: '#5a5550',
				sort: '#000000',
				hvit: '#ffffff'
			}
		}
	},
	plugins: []
} satisfies Config;
