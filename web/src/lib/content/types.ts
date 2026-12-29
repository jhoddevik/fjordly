export type Leirgruppe = 'barn' | 'ungdom' | 'vaksen';

export type SiteSettings = {
	shortName: string;
	name: string;
	street: string;
	postalCode: string;
	city: string;
	phone: string;
	email: string;
	owner: string;
	facebookUrl: string;
	giftUrl: string;
	privacyUrl: string;
	volunteerHref: string;
	orgNr?: string;
	vipps?: string;
	tilkomst?: string;
	tilrettelegging?: string;
	batar?: string;
	bubil?: string;
};

export type NavLenkje = {
	tekst: string;
	href: string;
	knapp?: boolean;
};

export type Navigasjon = {
	hovudmeny: NavLenkje[];
	botnlenkjer: NavLenkje[];
};

export type Lenkje = {
	tekst: string;
	href: string;
	stil?: 'knapp' | 'beige' | 'rosa' | 'lenkje';
};

export type BiletRef = {
	sti?: string;
	alt?: string;
	url?: string;
	bilete?: { asset?: { _ref?: string } };
};

export type Seksjon = {
	_key?: string;
	_type: string;
	[key: string]: unknown;
};

export type Side = {
	_id?: string;
	tittel: string;
	slug: string;
	seksjoner: Seksjon[];
};

export type Leir = {
	id: string;
	namn: string;
	gruppe: Leirgruppe;
	fra: string;
	til: string;
	dag: string;
	manad: string;
	kven: string;
	url: string;
	knapp: string;
	framsidedato: string;
	framsidemanad: string;
	frammeinfo?: string;
	framme: boolean;
};

export type Hytte = {
	id: string;
	namn: string;
	tekst: string;
	senger: string;
};

export type SideData = {
	leirar: Leir[];
	hytter: Hytte[];
	periodar: import('#lib/data/opptatt').OpptattPeriode[];
	prisar: import('#lib/data/prisar').Prislinje[];
	settings: SiteSettings;
};
