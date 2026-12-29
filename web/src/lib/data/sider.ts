import type { Side } from '#lib/content/types';

const bilete = (sti: string, alt: string) => ({ sti, alt });
const knapp = (tekst: string, href: string, stil: 'knapp' | 'beige' | 'rosa' | 'lenkje' = 'knapp') => ({
	tekst,
	href,
	stil
});

export const dummySider: Record<string, Side> = {
	framside: {
		tittel: 'Fjordly, framside',
		slug: 'framside',
		seksjoner: [
			{
				_key: 'hero',
				_type: 'seksjonHero',
				variant: 'framside',
				tittel: 'Ein himmelsk leirstad i Nordfjord',
				ingress: 'Kom på leir, lei hytter til gruppa di, eller samle familien til dei store dagane.',
				knappar: [knapp('Send førespurnad', '/forespurnad'), knapp('Sjå leirane', '/leirar', 'beige')],
				bilete: bilete('/bilete/fly.jpg', 'Fjordly sett frå lufta, med hovudhuset, hyttene og Nordfjorden bak')
			},
			{
				_key: 'vegar',
				_type: 'seksjonVegar',
				tittel: 'Kva vil du bruke Fjordly til?',
				vegar: [
					{
						tittel: 'Vere med på leir',
						tekst: 'Acta har leirar for barn og unge her gjennom heile året, frå fireåringar med følgje til tenåringar.',
						lenkje: knapp('Sjå leirar og arrangement', '/leirar', 'lenkje'),
						bilete: bilete('/bilete/vinter.jpg', 'Snødekt holme og badebrygge ved fjorden'),
						hjorne: 'hogre'
					},
					{
						tittel: 'Overnatte med gruppa',
						tekst: 'Sju hytter. Sengetalet er [TAL SENGER]. Lag maten sjølve, eller la kjøkenet vårt gjere det.',
						lenkje: knapp('Sjå hyttene', '/overnatting', 'lenkje'),
						bilete: bilete('/bilete/hytter.jpg', 'Dei grå hyttene på Fjordly med plenen framfor'),
						hjorne: 'rett'
					},
					{
						tittel: 'Samle folk til selskap',
						tekst: 'Konfirmasjon, minnesamvær, kurs eller årsmøte. Vi dekkjer til, og fjorden ligg rett utanfor vindauget.',
						lenkje: knapp('Sjå lokala', '/selskap', 'lenkje'),
						bilete: bilete('/bilete/dekka.jpg', 'Langbord dekte til selskap, med utsikt mot fjorden'),
						hjorne: 'venstre'
					}
				]
			},
			{
				_key: 'neste',
				_type: 'seksjonLeirliste',
				tittel: 'Neste på Fjordly',
				knapp: knapp('Alle leirar og arrangement', '/leirar', 'rosa')
			},
			{
				_key: 'holme',
				_type: 'seksjonHolme',
				tittel: 'Ein holme å boltre seg på',
				avsnitt: [
					'Ute finn du kajakkar, kanoar, joller og steadybåtar, badebrygge, fotballbane, sandvolleyball og bålplass.',
					'Inne er det biljard, bordtennis, jakkolo, brettspel, piano og gitar. Og når det er nok lyd, er bønehytta open på kvardagar mellom 10 og 19.'
				],
				bilete: bilete('/bilete/holme.jpg', 'Flyfoto av holmen Fjordly ligg på, med skog rundt og veg inn til land')
			},
			{
				_key: 'band',
				_type: 'seksjonBand',
				farge: 'oransje',
				tittel: 'Bygd av folket i fjorden',
				tekst: 'Frivillige lagar mat, vaskar, snekrar, ber og leier leir. Bli med nokre timar i året, eller gje ei gåve på Vipps 506518.',
				knappar: [
					knapp('Bli frivillig', 'mailto:fjordly@normisjon.no'),
					knapp('Gje ei gåve', 'https://normisjon.profundo.no/gi_normisjonsof', 'beige')
				],
				symbol: 'hjarte'
			}
		]
	},
	leirar: {
		tittel: 'Leirar og arrangement',
		slug: 'leirar',
		seksjoner: [
			{
				_key: 'hero',
				_type: 'seksjonHero',
				variant: 'leir',
				tittel: 'Leirar og arrangement',
				ingress: 'Vener, bål, song og Bibel, og ein fjord som ventar utanfor døra.',
				bilete: bilete('/bilete/vinter.jpg', 'Vinterdag ved badebrygga på Fjordly')
			},
			{
				_key: 'liste',
				_type: 'seksjonLeirliste',
				tittel: 'Kommande arrangement',
				fotnote: 'Du kan alltid vere med som vaksenfølgje. Vi har gjerne bruk for ei hand på kjøkenet eller i leirlaget òg.'
			},
			{
				_key: 'sms',
				_type: 'seksjonBand',
				farge: 'oransje',
				tittel: 'Få SMS når påmeldinga opnar',
				tekst: 'Vel om du vil ha varsel om leirar for barn og unge, eller om Fjordlydagar, basar og anna som skjer.',
				knappar: [
					knapp('Varsel om leir', 'https://pameldinger.no/e/ucugfy'),
					knapp('Varsel om andre arrangement', 'https://pameldinger.no/e/nnoirs', 'beige')
				],
				symbol: 'folk'
			},
			{
				_key: 'gruppe',
				_type: 'seksjonTekstRad',
				tittel: 'Skal gruppa di ha eigen leir?',
				tekst: 'Konfirmantleir, kyrkjelydshelg eller skuletur: Fjordly har sengene, salane, maten og båtane. De kjem med programmet.',
				knapp: knapp('Sjå overnatting', '/overnatting')
			}
		]
	},
	overnatting: {
		tittel: 'Overnatting',
		slug: 'overnatting',
		seksjoner: [
			{
				_key: 'hero',
				_type: 'seksjonHero',
				variant: 'overnatting',
				tittel: 'Sju hytter og [TAL SENGER]',
				ingress: 'For leirar, kyrkjelydshelger, skuleturar og slektstreff. Lei ei hytte eller heile holmen.',
				knappar: [knapp('Sjå ledige datoar', '/ledige-datoar')],
				bilete: bilete('/bilete/hytter.jpg', 'Hyttene på Fjordly under stor himmel, med plen og furutre framfor')
			},
			{
				_key: 'hytter',
				_type: 'seksjonHytter',
				tittel: 'Hytter med eige kjøken',
				tekst: 'Her kan gruppa styre seg sjølv, med full kjøkenutrusting og eiga stove. Fem av hyttene på Fjordly er nye og moderne.',
				lenkje: knapp(
					'Sjå romfordelinga for alle hyttene',
					'https://www.dropbox.com/s/7g0zf4gz0puiusy/Romplan%20Fjordly%20Ungdomssenter%20%20-%20oppdatert%20juni%202022.docx?dl=0',
					'lenkje'
				)
			},
			{
				_key: 'stove',
				_type: 'seksjonBilete',
				variant: 'stove',
				bilete: bilete('/bilete/stove.jpg', 'Stova i Davik/Stad-hytta med grå sofa og trebord')
			},
			{
				_key: 'mat',
				_type: 'seksjonMatval',
				tittel: 'Kven lagar maten?',
				val: [
					{
						tittel: 'Vi gjer det',
						tekst: 'Heilpensjon eller halvpensjon i matsalen. Vi lagar vanleg husmannskost, og selskapsmat når det trengst.'
					},
					{
						tittel: 'De gjer det sjølve',
						tekst: 'Lag maten på kjøkenet i hytta. Vi hjelper gjerne til med å kjøpe inn varene, så dei er på plass når de kjem.'
					}
				]
			},
			{
				_key: 'vite',
				_type: 'seksjonVite',
				tittel: 'Godt å vite',
				rader: [
					{
						_key: 'tilkomst',
						tittel: 'Tilkomst',
						tekst: 'Fjordly ligg på ein holme med bilveg til fastlandet. Det er god parkering ved hovudhuset og ved innkøyrsla.'
					},
					{
						_key: 'tilrettelegging',
						tittel: 'Tilrettelegging',
						tekst: 'Anlegget er godt tilrettelagt for gjester med funksjonsnedsetjing.'
					},
					{
						_key: 'batar',
						tittel: 'Båtar',
						tekst: 'Kajakkar, kanoar, joller og steadybåtar ligg klare, med redningsvestar til alle.'
					},
					{
						_key: 'bubil',
						tittel: 'Bubil',
						tekst: 'Vi har ikkje bubilparkering. Fjordsight camping ligg ti minutt unna.'
					}
				]
			}
		]
	},
	selskap: {
		tittel: 'Selskap og møte',
		slug: 'selskap',
		seksjoner: [
			{
				_key: 'topp',
				_type: 'seksjonSelskapTopp',
				tittel: 'Samle folk ved fjorden',
				tekst: 'Frå eit minnesamvær for dei næraste til årsmøte med 250 stolar. Vi ordnar maten og dekkjer borda.',
				knapp: knapp('Sjå ledige datoar', '/ledige-datoar')
			},
			{
				_key: 'bilete',
				_type: 'seksjonBilete',
				variant: 'full',
				bilete: bilete('/bilete/dekka.jpg', 'Matsalen på Fjordly med kvite dukar og utsikt mot fjorden')
			},
			{
				_key: 'todelt',
				_type: 'seksjonTodelt',
				delar: [
					{
						symbolSti: '/bilete/blome-bu.png',
						tittel: 'Konfirmasjon og feiring',
						avsnitt: [
							'Konfirmasjon, dåp, jubileum eller slektstreff. Vi lagar selskapsmaten, og ungane har ein heil holme å springe på mellom rettane.',
							'Kjem gjestene langvegs frå, kan dei sove i hyttene.'
						],
						lenkje: knapp('Planlegg feiringa', '/forespurnad', 'lenkje')
					},
					{
						symbolSti: '/bilete/hjarte-bu.png',
						tittel: 'Minnesamvær',
						avsnitt: [
							'Etter ei gravferd skal de sleppe å tenkje på det praktiske. Ring oss, så finn vi ut av dato, mat og kor mange det skal dekkjast til.',
							'Lokala er tilrettelagde for gjester med funksjonsnedsetjing.'
						],
						lenkje: knapp('Ring 57 85 32 25', 'tel:+4757853225', 'lenkje')
					}
				]
			},
			{
				_key: 'kapasitet',
				_type: 'seksjonKapasitet',
				tittel: 'Kor mange blir de?',
				tekst: 'Skyvedørene mellom romma kan opnast, så hovudhuset veks med selskapet. Hovudhuset er på 650 m².',
				rader: [
					{ namn: 'Peisestova', tal: '25', stolpe: '10' },
					{ namn: 'Møtesalen', tal: '80', stolpe: '32' },
					{ namn: 'Matsalen', tal: '80', stolpe: '32' },
					{ namn: 'Alle romma opna', tal: 'ca. 250', stolpe: '100' }
				]
			},
			{
				_key: 'matband',
				_type: 'seksjonMatband',
				tittel: 'Husmannskost eller festmiddag',
				avsnitt: [
					'Kjøkenet lagar både kvardagsmat og selskapsmat. Sei kva de har lyst på, og kva gjestene ikkje toler, så får de eit forslag med pris.',
					'Av omsyn til hygienereglane leiger vi ikkje ut storkjøkenet til private selskap.'
				],
				bilete: bilete('/bilete/brod.jpg', 'Korg med rundstykke og nyskore brød')
			},
			{
				_key: 'steg',
				_type: 'seksjonSteg',
				tittel: 'Slik går det til',
				steg: [
					{ tittel: 'Send førespurnad', tekst: 'Fortel kva det gjeld, når det er, og om lag kor mange de blir.' },
					{ tittel: 'Få eit tilbod', tekst: 'Vi svarar med ledig dato, forslag til mat og pris.' },
					{ tittel: 'Kom til dekt bord', tekst: 'Vi gjer klart før de kjem og ryddar når de har gått.' }
				],
				knapp: knapp('Send førespurnad', '/forespurnad')
			}
		]
	},
	'ledige-datoar': {
		tittel: 'Ledige datoar og prisar',
		slug: 'ledige-datoar',
		seksjoner: [
			{
				_key: 'kalender',
				_type: 'seksjonKalender',
				tittel: 'Finn ein ledig dato',
				ingress: 'Vel datoar og sjå kva det kjem på, om lag. Datoen er dykkar når vi har stadfesta.',
				merknad:
					'Kalenderen viser ikkje alle bookingar. Berre kjende leirar og Fjordlydagen er merkte som opptekne i denne prototypen.'
			},
			{
				_key: 'prisar',
				_type: 'seksjonPrisliste',
				tittel: 'Prisar',
				tekst: 'Same prisar som i overslaget. Spør oss om selskapsmat, eller om de er ei stor gruppe.'
			}
		]
	},
	forespurnad: {
		tittel: 'Send førespurnad',
		slug: 'forespurnad',
		seksjoner: [
			{
				_key: 'skjema',
				_type: 'seksjonForespurnad',
				tittel: 'Send førespurnad',
				ingress: 'Fortel litt om planane, så får du eit tilbod frå oss. Du bind deg ikkje til noko.',
				regel: 'Fjordly stadfestar kvar førespurnad. Skjemaet lovar ikkje ledig plass og tek ikkje imot betaling.'
			}
		]
	}
};

export function dummySide(slug: string): Side | null {
	if (slug === 'demo') return null;
	return Object.hasOwn(dummySider, slug) ? dummySider[slug] : null;
}
