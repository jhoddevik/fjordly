export type Leigeval = 'Hus og hytter' | 'Hovudhuset' | 'Hyttene';
export type OpptattOmfang = 'hovudhus' | 'hytter' | 'begge';

export type OpptattPeriode = {
	fra: string;
	til: string;
	gjeld: OpptattOmfang;
	merknad: string;
};

/** Dømeperiodar. Kalenderen viser ikkje alle bookingar. */
export const opptattePeriodar: OpptattPeriode[] = [
	{
		fra: '2027-01-28',
		til: '2027-01-28',
		gjeld: 'hovudhus',
		merknad: 'Fjordlydagen'
	},
	{
		fra: '2027-02-05',
		til: '2027-02-07',
		gjeld: 'begge',
		merknad: 'Minileir'
	},
	{
		fra: '2027-02-20',
		til: '2027-02-22',
		gjeld: 'begge',
		merknad: 'Tweensleir'
	},
	{
		fra: '2027-02-25',
		til: '2027-02-28',
		gjeld: 'begge',
		merknad: 'Tenleir'
	}
];
