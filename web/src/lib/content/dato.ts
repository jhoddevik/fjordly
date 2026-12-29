const MANADER = [
	'januar',
	'februar',
	'mars',
	'april',
	'mai',
	'juni',
	'juli',
	'august',
	'september',
	'oktober',
	'november',
	'desember'
];

/** Vis arrangementsdato på nynorsk ut frå ISO-datofelt. */
export function dagManad(
	fra: string,
	til: string
): { dag: string; manad: string; framsidedato: string; framsidemanad: string } {
	const fraDag = Number(fra.slice(8));
	const tilDag = Number(til.slice(8));
	const manad = MANADER[Number(fra.slice(5, 7)) - 1] || '';
	const ar = fra.slice(0, 4);
	if (fra === til) {
		return { dag: `${fraDag}.`, manad: `${manad} ${ar}`, framsidedato: `${fraDag}.`, framsidemanad: manad };
	}
	return {
		dag: `${fraDag}.–${tilDag}.`,
		manad: `${manad} ${ar}`,
		framsidedato: `${fraDag}.–${tilDag}.`,
		framsidemanad: manad
	};
}
