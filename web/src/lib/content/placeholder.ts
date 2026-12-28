import type {AktueltSak, Arrangement, PageContent, SiteSettings, Stilling} from './types';

export const usingExampleContent = true;

export const siteSettings: SiteSettings = {
	shortName: 'Fjordly',
	name: 'Fjordly Ungdomssenter',
	street: 'Holmevegen 28',
	postalCode: '6711',
	city: 'Bryggja',
	phone: '57 85 32 25',
	email: 'fjordly@normisjon.no',
	owner: 'Normisjon region Sogn og Fjordane',
	organizationNumber: '929 735 587',
	vippsNumber: '506518',
	facebookUrl: 'https://www.facebook.com/Fjordlyungdomssenter',
	holmelyUrl: 'https://holmely.no',
	smsAlertUrl: 'https://pameldinger.no/e/nnoirs',
	privacyUrl: 'https://www.normisjon.no/personvern/',
	giftUrl: 'https://normisjon.profundo.no/gi_normisjonsof'
};

export const mainMenu = [
	{title: 'Leirar', href: '/leirar'},
	{title: 'Praktisk info', href: '/praktisk'},
	{title: 'Booking', href: '/booking'},
	{title: 'Om Fjordly', href: '/om-fjordly'},
	{title: 'Kontakt', href: '/kontakt'}
];

export const moreMenu = [
	{title: 'Aktuelt', href: '/aktuelt'},
	{title: 'Bli frivillig', href: '/bli-frivillig'},
	{title: 'Gi gåve', href: '/gi-gave'}
];

const paymentInfo = 'Betaling skjer hos Acta, slik leiren seier. Fjordly tek ikkje imot betaling.';

export const arrangements: Arrangement[] = [
	{
		slug: 'minileir-vinter-2027',
		title: 'Minileir vinter 2027',
		arrangor: 'acta',
		arrangementType: 'leir',
		startDate: '2027-02-05T17:00:00+01:00',
		endDate: '2027-02-07T16:00:00+01:00',
		registrationDeadline: '2027-01-29T12:00:00+01:00',
		ageFrom: 4,
		gradeTo: 3,
		guardianRequired: true,
		guardianMinAge: 17,
		priceInfo:
			'Døme frå Acta si påmeldingsside: 1300 kr per deltakar, 1400 kr per ledsagar. Yngre søsken gratis. Makspris familie 3800 kr. Stadfest før lansering.',
		externalRegistrationUrl: 'https://pameldinger.no/e/nb/6p8g57',
		paymentInfo,
		image: '/placeholders/hytter.svg',
		imageAlt: 'Plasshaldar: hytter ved fjorden',
		description: [
			'Døme, ikkje godkjent som publisert leirtekst. Minileir er for barn frå 4 år til og med 3. klasse, i følgje med ein vaksen over 17 år.',
			'Påmelding skjer hos Acta på pameldinger.no. Fjordly har ikkje eige påmeldingsskjema.'
		],
		practicalInfo: [
			'Døme på pakkeliste frå Acta-sida: innesko, bibel, toalettsaker, klede til leik, uteklede og kioskpengar.',
			'Alder, pris og leiartelefon skal stå på kvar leir når innhaldet er godkjent. Leiartelefon er ikkje lagd inn her.'
		],
		example: true
	},
	{
		slug: 'tweensleir-vinter-2027',
		title: 'Tweensleir vinter 2027',
		arrangor: 'acta',
		arrangementType: 'leir',
		startDate: '2027-02-19T17:00:00+01:00',
		endDate: '2027-02-21T17:00:00+01:00',
		registrationDeadline: '2027-02-12T12:00:00+01:00',
		gradeFrom: 4,
		gradeTo: 7,
		priceInfo:
			'Døme frå Acta si påmeldingsside: 1800 kr, eller 1300 kr å betale. Stadfest før lansering.',
		firstTimeFree: true,
		externalRegistrationUrl: 'https://pameldinger.no/e/nb/2s0qd2',
		paymentInfo,
		image: '/placeholders/fjord.svg',
		imageAlt: 'Plasshaldar: fjord og himmel',
		description: [
			'Døme, ikkje godkjent som publisert leirtekst. Tweensleir er for 4.–7. klasse.',
			'Påmelding skjer hos Acta på pameldinger.no.'
		],
		practicalInfo: [
			'Døme på pakkeliste frå Acta-sida: innesko, skrivesaker, bibel, toalettsaker, gymklede og kioskpengar.',
			'Leiartelefon er ikkje lagd inn før nummeret er stadfesta.'
		],
		example: true
	},
	{
		slug: 'tenleir-vinter-2027',
		title: 'Tenleir vinter 2027',
		arrangor: 'acta',
		arrangementType: 'leir',
		startDate: '2027-02-25T18:00:00+01:00',
		endDate: '2027-02-28T14:30:00+01:00',
		registrationDeadline: '2027-02-19T12:00:00+01:00',
		gradeFrom: 8,
		priceInfo: 'Døme frå Acta si påmeldingsside: 1400 kr. Stadfest før lansering.',
		firstTimeFree: true,
		externalRegistrationUrl: 'https://pameldinger.no/e/nb/jlimbl',
		paymentInfo,
		image: '/placeholders/aktivitet.svg',
		imageAlt: 'Plasshaldar: uteområde ved leirstaden',
		description: [
			'Døme, ikkje godkjent som publisert leirtekst. Tenleir er for 8. klasse og oppover.',
			'Påmelding skjer hos Acta på pameldinger.no.'
		],
		practicalInfo: [
			'Døme på pakkeliste frå Acta-sida: innesko, skrivesaker, bibel, toalettsaker, gymklede, uteklede og kioskpengar.',
			'Leiartelefon er ikkje lagd inn før nummeret er stadfesta.'
		],
		example: true
	}
];

export const aktuelt: AktueltSak[] = [
	{
		slug: 'dome-aktuelt',
		title: 'Døme: slik kan ei aktuell sak sjå ut',
		ingress: 'Dette er dømeinnhald. Det er ikkje ei publisert melding frå Fjordly.',
		publishedAt: '2026-12-28T10:00:00+01:00',
		image: '/placeholders/fjord.svg',
		imageAlt: 'Plasshaldar: fjord',
		content: [
			'Denne saka viser korleis Aktuelt kan sjå ut. Basar, Fjordlydag og andre meldingar blir lagde inn når Fjordly har godkjent teksten.',
			'Fjordlydag 2027 er ikkje stadfesta og er difor ikkje lagd inn som arrangement.'
		],
		example: true
	}
];

export const stilling: Stilling | null = null;

export const pages: Record<string, PageContent> = {
	praktisk: {
		title: 'Praktisk for føresette',
		example: true,
		paragraphs: [
			'Denne sida har det som er felles for leirane. Alder, pris og leiartelefon står på kvar leir.',
			'Innsjekk, henting og felles telefon må godkjennast av Fjordly før lansering. Til då står dømetekst her.',
			'Felles kontakt: 57 85 32 25 og fjordly@normisjon.no.',
			'Betaling skjer hos Acta, slik leiren seier. Fjordly tek ikkje imot betaling på denne sida.',
			'SMS-varsel om leir ligg på pameldinger.no.'
		]
	},
	om: {
		title: 'Om Fjordly',
		example: true,
		paragraphs: [
			'Fjordly Ungdomssenter ligg på Holmevegen 28, 6711 Bryggja, ved Nordfjorden.',
			'Fjordly ungdomssenter er eigd av Normisjon region Sogn og Fjordane.',
			'Acta, barn og unge i Normisjon, har leirar her. Plassen blir òg brukt til konfirmantleir, kyrkjelydshelg, skuletur, kurs og andre samlingar. Grupper kan leige hytter.',
			'Teksten over byggjer på offentleg informasjon frå fjordly.no og må godkjennast før lansering. Sengetal er ikkje stadfesta og er difor ikkje teke med.'
		]
	},
	booking: {
		title: 'Booking for grupper',
		example: true,
		paragraphs: [
			'Fjordly Ungdomssenter kan leigast av grupper. Send førespurnad. Vi tek kontakt.',
			'Dette er ikkje ei stadfesting av ledig plass.',
			'Grupper kan leige hytter og hus til leir, helg eller samling. Mat og overnatting blir avklart etter førespurnad.',
			'Romplanen frå juni 2022 er ikkje publisert. Han blir ikkje vist før Fjordly stadfestar at han framleis gjeld.'
		]
	},
	frivillig: {
		title: 'Bli frivillig',
		example: true,
		paragraphs: [
			'Fjordly blir driven med mange frivillige. Du kan vere med på leir, kjøkken, dugnad eller anna praktisk arbeid.',
			'Teksten om roller og alder må godkjennast før lansering. Kontakt Fjordly på 57 85 32 25 eller fjordly@normisjon.no.',
			'Leiarpåmelding til Acta-leir skjer på pameldinger.no, ikkje i eit Fjordly-skjema.'
		]
	},
	gave: {
		title: 'Gi gåve',
		example: true,
		paragraphs: [
			'Dagens fjordly.no oppgir Vipps #506518 og gåve via Profundo for Normisjon region Sogn og Fjordane, med øyremerking Fjordly.',
			'Nummer og lenkje må stadfestast før lansering. Fjordly tek ikkje imot leirbetaling på denne sida.'
		]
	},
	vilkar: {
		title: 'Vilkår for påmelding',
		example: true,
		paragraphs: [
			'Påmelding til Acta-leir skjer på pameldinger.no. Vilkåra for påmeldinga står der.',
			'Acta sine reglar på pameldinger.no avgjer kven som kan sende inn påmeldinga, og om fleire kan meldast på saman. Fjordly set ikkje eiga aldersgrense og har ikkje familieskjema.',
			'Betaling skjer hos Acta, slik leiren seier. Fjordly tek ikkje imot betaling i første versjon.',
			'Sjå vilkåra på pameldinger.no: https://pameldinger.no/vilkar-for-deltakere'
		]
	}
};
