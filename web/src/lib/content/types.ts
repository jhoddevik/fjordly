export type Arrangor = 'fjordly' | 'acta';

export type Arrangement = {
	slug: string;
	title: string;
	arrangor: Arrangor;
	arrangementType: string;
	startDate: string;
	endDate?: string;
	registrationDeadline?: string;
	ageFrom?: number;
	ageTo?: number;
	gradeFrom?: number;
	gradeTo?: number;
	guardianRequired?: boolean;
	guardianMinAge?: number;
	priceInfo?: string;
	firstTimeFree?: boolean;
	leaderPhone?: string;
	externalRegistrationUrl?: string;
	paymentInfo?: string;
	image: string;
	imageAlt: string;
	description: string[];
	practicalInfo: string[];
	example?: boolean;
};

export type AktueltSak = {
	slug: string;
	title: string;
	ingress: string;
	publishedAt: string;
	image: string;
	imageAlt: string;
	content: string[];
	example?: boolean;
};

export type Stilling = {
	title: string;
	ingress?: string;
	content: string[];
	applyUrl?: string;
	applyEmail?: string;
};

export type SiteSettings = {
	shortName: string;
	name: string;
	street: string;
	postalCode: string;
	city: string;
	phone: string;
	email: string;
	owner: string;
	organizationNumber: string;
	vippsNumber?: string;
	facebookUrl: string;
	holmelyUrl: string;
	smsAlertUrl: string;
	privacyUrl: string;
	giftUrl: string;
};

export type PageContent = {
	title: string;
	paragraphs: string[];
	example?: boolean;
};
