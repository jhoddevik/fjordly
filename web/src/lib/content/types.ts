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
