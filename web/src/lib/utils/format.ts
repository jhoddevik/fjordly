const MONTHS = [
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

type OsloParts = {
	day: number;
	month: number;
	year: number;
	hour: string;
	minute: string;
};

function osloParts(value: string): OsloParts {
	const parts = new Intl.DateTimeFormat('en-GB', {
		timeZone: 'Europe/Oslo',
		year: 'numeric',
		month: '2-digit',
		day: '2-digit',
		hour: '2-digit',
		minute: '2-digit',
		hourCycle: 'h23'
	}).formatToParts(new Date(value));
	const get = (type: string) => parts.find((part) => part.type === type)?.value || '';
	return {
		day: Number(get('day')),
		month: Number(get('month')),
		year: Number(get('year')),
		hour: get('hour'),
		minute: get('minute')
	};
}

function monthName(month: number): string {
	return MONTHS[month - 1] || '';
}

export function formatDateRange(start?: string, end?: string): string {
	if (!start) return '';
	const startD = osloParts(start);
	if (!end) return `${startD.day}. ${monthName(startD.month)}`;
	const endD = osloParts(end);
	if (startD.month === endD.month && startD.year === endD.year) {
		return `${startD.day}.–${endD.day}. ${monthName(startD.month)}`;
	}
	return `${startD.day}. ${monthName(startD.month)} – ${endD.day}. ${monthName(endD.month)}`;
}

export function formatDateTime(value?: string): string {
	if (!value) return '';
	const date = osloParts(value);
	return `${date.day}. ${monthName(date.month)} kl. ${date.hour}:${date.minute}`;
}

export function formatDate(value?: string): string {
	if (!value) return '';
	const date = osloParts(value);
	return `${date.day}. ${monthName(date.month)} ${date.year}`;
}

export function audienceLabel(item: {
	ageFrom?: number;
	ageTo?: number;
	gradeFrom?: number;
	gradeTo?: number;
	guardianRequired?: boolean;
}): string {
	const parts: string[] = [];
	if (item.ageFrom && item.gradeTo) {
		parts.push(`${item.ageFrom} år–${item.gradeTo}. klasse`);
	} else if (item.gradeFrom && item.gradeTo) {
		parts.push(`${item.gradeFrom}.–${item.gradeTo}. klasse`);
	} else if (item.gradeFrom) {
		parts.push(`${item.gradeFrom}. klasse og oppover`);
	} else if (item.ageFrom && item.ageTo) {
		parts.push(`${item.ageFrom}–${item.ageTo} år`);
	} else if (item.ageFrom) {
		parts.push(`frå ${item.ageFrom} år`);
	}
	if (item.guardianRequired) parts.push('med vaksen');
	return parts.join(' · ');
}

export function registrationOpen(deadline?: string, url?: string): boolean {
	if (!url) return false;
	if (!deadline) return true;
	return new Date(deadline).getTime() >= Date.now();
}

export function telHref(phone: string): string {
	return `tel:${phone.replace(/\s+/g, '')}`;
}
