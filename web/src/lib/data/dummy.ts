import type { Hytte, Leir, SiteSettings } from '#lib/content/types';

export const dummySettings: SiteSettings = {
	shortName: 'Fjordly',
	name: 'Fjordly Ungdomssenter',
	street: 'Holmevegen 28',
	postalCode: '6711',
	city: 'Bryggja',
	phone: '57 85 32 25',
	email: 'fjordly@normisjon.no',
	owner: 'Fjordly er eigd av Normisjon region Sogn og Fjordane.',
	facebookUrl: 'https://www.facebook.com/Fjordlyungdomssenter',
	giftUrl: 'https://normisjon.profundo.no/gi_normisjonsof',
	privacyUrl: 'https://www.normisjon.no/personvern/',
	volunteerHref: 'mailto:fjordly@normisjon.no',
	orgNr: '929 735 587',
	vipps: '506518',
	tilkomst: 'Fjordly ligg på ein holme med bilveg til fastlandet. Det er god parkering ved hovudhuset og ved innkøyrsla.',
	tilrettelegging: 'Anlegget er godt tilrettelagt for gjester med funksjonsnedsetjing.',
	batar: 'Kajakkar, kanoar, joller og steadybåtar ligg klare, med redningsvestar til alle.',
	bubil: 'Vi har ikkje bubilparkering. Fjordsight camping ligg ti minutt unna.'
};

export const dummyLeirar: Leir[] = [
	{
		id: 'minileir',
		namn: 'Minileir',
		gruppe: 'barn',
		fra: '2027-02-05',
		til: '2027-02-07',
		dag: '5.–7.',
		manad: 'februar 2027',
		kven: '4 år til 3. klasse, med følgje',
		url: 'https://actasof.pameldinger.no/nb',
		knapp: 'Meld på',
		framsidedato: '5.–7.',
		framsidemanad: 'februar',
		framme: true
	},
	{
		id: 'tweensleir',
		namn: 'Tweensleir',
		gruppe: 'barn',
		fra: '2027-02-20',
		til: '2027-02-22',
		dag: '20.–22.',
		manad: 'februar 2027',
		kven: '4. til 7. klasse',
		url: 'https://actasof.pameldinger.no/nb',
		knapp: 'Meld på',
		framsidedato: '20.–22.',
		framsidemanad: 'februar',
		framme: true
	},
	{
		id: 'tenleir',
		namn: 'Tenleir',
		gruppe: 'ungdom',
		fra: '2027-02-25',
		til: '2027-02-28',
		dag: '25.–28.',
		manad: 'februar 2027',
		kven: '13 til 19 år',
		url: 'https://actasof.pameldinger.no/nb',
		knapp: 'Meld på',
		framsidedato: '25.–28.',
		framsidemanad: 'februar',
		framme: true
	},
	{
		id: 'fjordlydag',
		namn: 'Fjordlydag',
		gruppe: 'vaksen',
		fra: '2027-01-28',
		til: '2027-01-28',
		dag: 'Torsdag',
		manad: 'siste i månaden',
		kven: 'Middag, møte og kaffi for alle som vil',
		url: 'https://pameldinger.no/e/nnoirs',
		knapp: 'Få varsel',
		framsidedato: 'Torsdag',
		framsidemanad: 'kvar månad',
		frammeinfo: 'Siste torsdagen i månaden, med middag og møte',
		framme: true
	}
];

export const dummyHytter: Hytte[] = [
	{ id: 'innfjord', namn: 'Innfjord', tekst: 'Kjøken og opphaldsrom.', senger: '[TAL SENGER]' },
	{ id: 'selje', namn: 'Selje', tekst: 'Kjøken og opphaldsrom.', senger: '[TAL SENGER]' },
	{
		id: 'davik-stad',
		namn: 'Davik/Stad',
		tekst: 'Kjøken og vinkelstove med sofakrok.',
		senger: '[TAL SENGER]'
	}
];
