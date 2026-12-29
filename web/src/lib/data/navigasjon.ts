import type { Navigasjon } from '#lib/content/types';

export const dummyNavigasjon: Navigasjon = {
	hovudmeny: [
		{ tekst: 'Leirar og arrangement', href: '/leirar' },
		{ tekst: 'Overnatting', href: '/overnatting' },
		{ tekst: 'Selskap og møte', href: '/selskap' },
		{ tekst: 'Ledige datoar', href: '/ledige-datoar' },
		{ tekst: 'Send førespurnad', href: '/forespurnad', knapp: true }
	],
	botnlenkjer: [
		{ tekst: 'Bli frivillig', href: 'mailto:fjordly@normisjon.no' },
		{ tekst: 'Gje ei gåve', href: 'https://normisjon.profundo.no/gi_normisjonsof' },
		{ tekst: 'Personvern', href: 'https://www.normisjon.no/personvern/' }
	]
};
