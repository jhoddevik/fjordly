export type Prisnokkel = 'hus' | 'seng' | 'mat' | 'vask';

export type Prislinje = {
	nokkel: Prisnokkel;
	namn: string;
	eining: string;
	/** null tyder at prisen ikkje er fastsett. Vis [PRIS]. */
	kroner: number | null;
};

/** Prisane er ikkje fastsette. Ikkje fyll inn tal før Fjordly har stadfesta dei. */
export const prisar: Prislinje[] = [
	{ nokkel: 'hus', namn: 'Hovudhuset', eining: 'per dag, med alle romma', kroner: null },
	{ nokkel: 'seng', namn: 'Overnatting', eining: 'per person per natt, i hytte', kroner: null },
	{ nokkel: 'mat', namn: 'Mat frå kjøkenet', eining: 'per person per dag', kroner: null },
	{ nokkel: 'vask', namn: 'Sluttreingjering', eining: 'fast sum', kroner: null }
];

export function prisTekst(kroner: number | null | undefined): string {
	if (kroner == null) return '[PRIS]';
	return `${String(kroner).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} kr`;
}
