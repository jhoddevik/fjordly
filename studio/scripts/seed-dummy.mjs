/**
 * Seed dummy content into Fjordly Sanity project ottu0bcu.
 * Requires SANITY_API_TOKEN with write access. Do not commit the token.
 *
 *   SANITY_API_TOKEN=... node studio/scripts/seed-dummy.mjs
 *   SANITY_API_TOKEN=... node studio/scripts/seed-dummy.mjs --force
 *
 * Romplanen frå juni 2022 blir skriven som utkast (drafts.romplan).
 * Sengetal blir ikkje publiserte. Sida viser [TAL SENGER].
 * Demosida med alle seksjonstypane blir skriven som utkast (drafts.side-demo).
 * Ho blir ikkje publisert og skal ikkje inn i navigasjonen.
 */
import {createClient} from '@sanity/client'

const projectId = process.env.SANITY_STUDIO_PROJECT_ID || 'ottu0bcu'
const dataset = process.env.SANITY_STUDIO_DATASET || 'production'
const token = process.env.SANITY_API_TOKEN

if (projectId === 'tl1nn62y') {
  throw new Error('Fjordly skal ikkje bruke Holmely-prosjektet tl1nn62y.')
}

if (!token) {
  console.error('Manglar SANITY_API_TOKEN. Dummyinnhald blir ikkje skrive til Sanity.')
  process.exit(1)
}

const client = createClient({projectId, dataset, apiVersion: '2024-01-01', token, useCdn: false})

const bilete = (sti, alt) => ({_type: 'biletRef', sti, alt})
const knapp = (tekst, href, stil = 'knapp') => ({_type: 'lenkje', tekst, href, stil})
const key = (prefix, i) => `${prefix}-${i}`
const knappar = (...items) => items.map((item, i) => ({...item, _key: key('knapp', i)}))
const force = process.argv.includes('--force')

const docs = [
  {
    _id: 'siteSettings',
    _type: 'siteSettings',
    shortName: 'Fjordly',
    name: 'Fjordly Ungdomssenter',
    address: {street: 'Holmevegen 28', postalCode: '6711', city: 'Bryggja'},
    orgNr: '929 735 587',
    phone: '57 85 32 25',
    email: 'fjordly@normisjon.no',
    owner: 'Fjordly er eigd av Normisjon region Sogn og Fjordane.',
    facebookUrl: 'https://www.facebook.com/Fjordlyungdomssenter',
    giftUrl: 'https://normisjon.profundo.no/gi_normisjonsof',
    vipps: '506518',
    privacyUrl: 'https://www.normisjon.no/personvern/',
    volunteerHref: 'mailto:fjordly@normisjon.no',
    tilkomst: 'Fjordly ligg på ein holme med bilveg til fastlandet. Det er god parkering ved hovudhuset og ved innkøyrsla.',
    tilrettelegging: 'Anlegget er godt tilrettelagt for gjester med funksjonsnedsetjing.',
    batar: 'Kajakkar, kanoar, joller og steadybåtar ligg klare, med redningsvestar til alle.',
    bubil: 'Vi har ikkje bubilparkering. Fjordsight camping ligg ti minutt unna.',
  },
  {
    _id: 'navigasjon',
    _type: 'navigasjon',
    hovudmeny: [
      {_key: 'leirar', _type: 'navigasjonLenkje', tekst: 'Leirar og arrangement', href: '/leirar', knapp: false},
      {_key: 'overnatting', _type: 'navigasjonLenkje', tekst: 'Overnatting', href: '/overnatting', knapp: false},
      {_key: 'selskap', _type: 'navigasjonLenkje', tekst: 'Selskap og møte', href: '/selskap', knapp: false},
      {_key: 'datoar', _type: 'navigasjonLenkje', tekst: 'Ledige datoar', href: '/ledige-datoar', knapp: false},
      {_key: 'fores', _type: 'navigasjonLenkje', tekst: 'Send førespurnad', href: '/forespurnad', knapp: true},
    ],
    botnlenkjer: [
      {_key: 'frivillig', _type: 'navigasjonLenkje', tekst: 'Bli frivillig', href: 'mailto:fjordly@normisjon.no'},
      {_key: 'gave', _type: 'navigasjonLenkje', tekst: 'Gje ei gåve', href: 'https://normisjon.profundo.no/gi_normisjonsof'},
      {_key: 'personvern', _type: 'navigasjonLenkje', tekst: 'Personvern', href: 'https://www.normisjon.no/personvern/'},
    ],
  },
  {
    _id: 'prisar',
    _type: 'prisar',
  },
  {
    _id: 'leir-minileir',
    _type: 'arrangement',
    title: 'Minileir',
    gruppe: 'barn',
    startDate: '2027-02-05',
    endDate: '2027-02-07',
    datoTekst: '5.–7.',
    manadTekst: 'februar 2027',
    kven: '4 år til 3. klasse, med følgje',
    externalRegistrationUrl: 'https://actasof.pameldinger.no/nb',
    knapp: 'Meld på',
    visPaFramsida: true,
  },
  {
    _id: 'leir-tweensleir',
    _type: 'arrangement',
    title: 'Tweensleir',
    gruppe: 'barn',
    startDate: '2027-02-20',
    endDate: '2027-02-22',
    datoTekst: '20.–22.',
    manadTekst: 'februar 2027',
    kven: '4. til 7. klasse',
    externalRegistrationUrl: 'https://actasof.pameldinger.no/nb',
    knapp: 'Meld på',
    visPaFramsida: true,
  },
  {
    _id: 'leir-tenleir',
    _type: 'arrangement',
    title: 'Tenleir',
    gruppe: 'ungdom',
    startDate: '2027-02-25',
    endDate: '2027-02-28',
    datoTekst: '25.–28.',
    manadTekst: 'februar 2027',
    kven: '13 til 19 år',
    externalRegistrationUrl: 'https://actasof.pameldinger.no/nb',
    knapp: 'Meld på',
    visPaFramsida: true,
  },
  {
    _id: 'leir-fjordlydag',
    _type: 'arrangement',
    title: 'Fjordlydag',
    gruppe: 'vaksen',
    startDate: '2027-01-28',
    endDate: '2027-01-28',
    datoTekst: 'Torsdag',
    manadTekst: 'siste i månaden',
    kven: 'Middag, møte og kaffi for alle som vil',
    externalRegistrationUrl: 'https://pameldinger.no/e/nnoirs',
    knapp: 'Få varsel',
    visPaFramsida: true,
  },
  {_id: 'hytte-innfjord', _type: 'hytte', namn: 'Innfjord', tekst: 'Kjøken og opphaldsrom.', senger: '[TAL SENGER]'},
  {_id: 'hytte-selje', _type: 'hytte', namn: 'Selje', tekst: 'Kjøken og opphaldsrom.', senger: '[TAL SENGER]'},
  {
    _id: 'hytte-davik-stad',
    _type: 'hytte',
    namn: 'Davik/Stad',
    tekst: 'Kjøken og vinkelstove med sofakrok.',
    senger: '[TAL SENGER]',
  },
  {_id: 'opptatt-fjordlydag', _type: 'opptattPeriode', fra: '2027-01-28', til: '2027-01-28', gjeld: 'hovudhus', merknad: 'Fjordlydagen'},
  {_id: 'opptatt-minileir', _type: 'opptattPeriode', fra: '2027-02-05', til: '2027-02-07', gjeld: 'begge', merknad: 'Minileir'},
  {_id: 'opptatt-tweensleir', _type: 'opptattPeriode', fra: '2027-02-20', til: '2027-02-22', gjeld: 'begge', merknad: 'Tweensleir'},
  {_id: 'opptatt-tenleir', _type: 'opptattPeriode', fra: '2027-02-25', til: '2027-02-28', gjeld: 'begge', merknad: 'Tenleir'},
  {
    _id: 'side-framside',
    _type: 'side',
    tittel: 'Framside',
    slug: {_type: 'slug', current: 'framside'},
    seksjoner: [
      {
        _key: 'hero',
        _type: 'seksjonHero',
        variant: 'framside',
        tittel: 'Ein himmelsk leirstad i Nordfjord',
        ingress: 'Kom på leir, lei hytter til gruppa di, eller samle familien til dei store dagane.',
        knappar: knappar(knapp('Send førespurnad', '/forespurnad'), knapp('Sjå leirane', '/leirar', 'beige')),
        bilete: bilete('/bilete/fly.jpg', 'Fjordly sett frå lufta, med hovudhuset, hyttene og Nordfjorden bak'),
      },
      {
        _key: 'vegar',
        _type: 'seksjonVegar',
        tittel: 'Kva vil du bruke Fjordly til?',
        vegar: [
          {
            _key: 'leir',
            tittel: 'Vere med på leir',
            tekst: 'Acta har leirar for barn og unge her gjennom heile året, frå fireåringar med følgje til tenåringar.',
            lenkje: knapp('Sjå leirar og arrangement', '/leirar', 'lenkje'),
            bilete: bilete('/bilete/vinter.jpg', 'Snødekt holme og badebrygge ved fjorden'),
            hjorne: 'hogre',
          },
          {
            _key: 'overnatting',
            tittel: 'Overnatte med gruppa',
            tekst: 'Sju hytter. Sengetalet er [TAL SENGER]. Lag maten sjølve, eller la kjøkenet vårt gjere det.',
            lenkje: knapp('Sjå hyttene', '/overnatting', 'lenkje'),
            bilete: bilete('/bilete/hytter.jpg', 'Dei grå hyttene på Fjordly med plenen framfor'),
            hjorne: 'rett',
          },
          {
            _key: 'selskap',
            tittel: 'Samle folk til selskap',
            tekst: 'Konfirmasjon, minnesamvær, kurs eller årsmøte. Vi dekkjer til, og fjorden ligg rett utanfor vindauget.',
            lenkje: knapp('Sjå lokala', '/selskap', 'lenkje'),
            bilete: bilete('/bilete/dekka.jpg', 'Langbord dekte til selskap, med utsikt mot fjorden'),
            hjorne: 'venstre',
          },
        ],
      },
      {
        _key: 'neste',
        _type: 'seksjonNeste',
        tittel: 'Neste på Fjordly',
        knapp: knapp('Alle leirar og arrangement', '/leirar', 'rosa'),
      },
      {
        _key: 'holme',
        _type: 'seksjonHolme',
        tittel: 'Ein holme å boltre seg på',
        avsnitt: [
          'Ute finn du kajakkar, kanoar, joller og steadybåtar, badebrygge, fotballbane, sandvolleyball og bålplass.',
          'Inne er det biljard, bordtennis, jakkolo, brettspel, piano og gitar. Og når det er nok lyd, er bønehytta open på kvardagar mellom 10 og 19.',
        ],
        bilete: bilete('/bilete/holme.jpg', 'Flyfoto av holmen Fjordly ligg på, med skog rundt og veg inn til land'),
      },
      {
        _key: 'band',
        _type: 'seksjonBand',
        farge: 'oransje',
        tittel: 'Bygd av folket i fjorden',
        tekst: 'Frivillige lagar mat, vaskar, snekrar, ber og leier leir. Bli med nokre timar i året, eller gje ei gåve på Vipps 506518.',
        knappar: knappar(
          knapp('Bli frivillig', 'mailto:fjordly@normisjon.no'),
          knapp('Gje ei gåve', 'https://normisjon.profundo.no/gi_normisjonsof', 'beige'),
        ),
        symbol: 'hjarte',
      },
    ],
  },
  {
    _id: 'side-leirar',
    _type: 'side',
    tittel: 'Leirar og arrangement',
    slug: {_type: 'slug', current: 'leirar'},
    seksjoner: [
      {
        _key: 'hero',
        _type: 'seksjonHero',
        variant: 'leir',
        tittel: 'Leirar og arrangement',
        ingress: 'Vener, bål, song og Bibel, og ein fjord som ventar utanfor døra.',
        bilete: bilete('/bilete/vinter.jpg', 'Vinterdag ved badebrygga på Fjordly'),
      },
      {
        _key: 'liste',
        _type: 'seksjonLeirliste',
        tittel: 'Kven skal på leir?',
        fotnote: 'Du kan alltid vere med som vaksenfølgje. Vi har gjerne bruk for ei hand på kjøkenet eller i leirlaget òg.',
      },
      {
        _key: 'sms',
        _type: 'seksjonBand',
        farge: 'oransje',
        tittel: 'Få SMS når påmeldinga opnar',
        tekst: 'Vel om du vil ha varsel om leirar for barn og unge, eller om Fjordlydagar, basar og anna som skjer.',
        knappar: knappar(
          knapp('Varsel om leir', 'https://pameldinger.no/e/ucugfy'),
          knapp('Varsel om andre arrangement', 'https://pameldinger.no/e/nnoirs', 'beige'),
        ),
        symbol: 'folk',
      },
      {
        _key: 'gruppe',
        _type: 'seksjonTekstRad',
        tittel: 'Skal gruppa di ha eigen leir?',
        tekst: 'Konfirmantleir, kyrkjelydshelg eller skuletur: Fjordly har sengene, salane, maten og båtane. De kjem med programmet.',
        knapp: knapp('Sjå overnatting', '/overnatting'),
      },
    ],
  },
  {
    _id: 'side-overnatting',
    _type: 'side',
    tittel: 'Overnatting',
    slug: {_type: 'slug', current: 'overnatting'},
    seksjoner: [
      {
        _key: 'hero',
        _type: 'seksjonHero',
        variant: 'overnatting',
        tittel: 'Sju hytter og [TAL SENGER]',
        ingress: 'For leirar, kyrkjelydshelger, skuleturar og slektstreff. Lei ei hytte eller heile holmen.',
        knappar: knappar(knapp('Sjå ledige datoar', '/ledige-datoar')),
        bilete: bilete('/bilete/hytter.jpg', 'Hyttene på Fjordly under stor himmel, med plen og furutre framfor'),
      },
      {
        _key: 'hytter',
        _type: 'seksjonHytter',
        tittel: 'Hytter med eige kjøken',
        tekst: 'Her kan gruppa styre seg sjølv, med full kjøkenutrusting og eiga stove. Fem av hyttene på Fjordly er nye og moderne.',
        lenkje: knapp(
          'Sjå romfordelinga for alle hyttene',
          'https://www.dropbox.com/s/7g0zf4gz0puiusy/Romplan%20Fjordly%20Ungdomssenter%20%20-%20oppdatert%20juni%202022.docx?dl=0',
          'lenkje',
        ),
      },
      {
        _key: 'stove',
        _type: 'seksjonBilete',
        variant: 'stove',
        bilete: bilete('/bilete/stove.jpg', 'Stova i Davik/Stad-hytta med grå sofa og trebord'),
      },
      {
        _key: 'mat',
        _type: 'seksjonMatval',
        tittel: 'Kven lagar maten?',
        val: [
          {
            _key: 'vi',
            tittel: 'Vi gjer det',
            tekst: 'Heilpensjon eller halvpensjon i matsalen. Vi lagar vanleg husmannskost, og selskapsmat når det trengst.',
          },
          {
            _key: 'de',
            tittel: 'De gjer det sjølve',
            tekst: 'Lag maten på kjøkenet i hytta. Vi hjelper gjerne til med å kjøpe inn varene, så dei er på plass når de kjem.',
          },
        ],
      },
      {
        _key: 'vite',
        _type: 'seksjonVite',
        tittel: 'Godt å vite',
        rader: [
          {
            _key: 'tilkomst',
            tittel: 'Tilkomst',
            tekst: 'Fjordly ligg på ein holme med bilveg til fastlandet. Det er god parkering ved hovudhuset og ved innkøyrsla.',
          },
          {
            _key: 'tilrettelegging',
            tittel: 'Tilrettelegging',
            tekst: 'Anlegget er godt tilrettelagt for gjester med funksjonsnedsetjing.',
          },
          {
            _key: 'batar',
            tittel: 'Båtar',
            tekst: 'Kajakkar, kanoar, joller og steadybåtar ligg klare, med redningsvestar til alle.',
          },
          {
            _key: 'bubil',
            tittel: 'Bubil',
            tekst: 'Vi har ikkje bubilparkering. Fjordsight camping ligg ti minutt unna.',
          },
        ],
      },
    ],
  },
  {
    _id: 'side-selskap',
    _type: 'side',
    tittel: 'Selskap og møte',
    slug: {_type: 'slug', current: 'selskap'},
    seksjoner: [
      {
        _key: 'topp',
        _type: 'seksjonSelskapTopp',
        tittel: 'Samle folk ved fjorden',
        tekst: 'Frå eit minnesamvær for dei næraste til årsmøte med 250 stolar. Vi ordnar maten og dekkjer borda.',
        knapp: knapp('Sjå ledige datoar', '/ledige-datoar'),
      },
      {
        _key: 'bilete',
        _type: 'seksjonBilete',
        variant: 'full',
        bilete: bilete('/bilete/dekka.jpg', 'Matsalen på Fjordly med kvite dukar og utsikt mot fjorden'),
      },
      {
        _key: 'todelt',
        _type: 'seksjonTodelt',
        delar: [
          {
            _key: 'feiring',
            symbolSti: '/bilete/blome-bu.png',
            tittel: 'Konfirmasjon og feiring',
            avsnitt: [
              'Konfirmasjon, dåp, jubileum eller slektstreff. Vi lagar selskapsmaten, og ungane har ein heil holme å springe på mellom rettane.',
              'Kjem gjestene langvegs frå, kan dei sove i hyttene.',
            ],
            lenkje: knapp('Planlegg feiringa', '/forespurnad', 'lenkje'),
          },
          {
            _key: 'minne',
            symbolSti: '/bilete/hjarte-bu.png',
            tittel: 'Minnesamvær',
            avsnitt: [
              'Etter ei gravferd skal de sleppe å tenkje på det praktiske. Ring oss, så finn vi ut av dato, mat og kor mange det skal dekkjast til.',
              'Lokala er tilrettelagde for gjester med funksjonsnedsetjing.',
            ],
            lenkje: knapp('Ring 57 85 32 25', 'tel:+4757853225', 'lenkje'),
          },
        ],
      },
      {
        _key: 'kapasitet',
        _type: 'seksjonKapasitet',
        tittel: 'Kor mange blir de?',
        tekst: 'Skyvedørene mellom romma kan opnast, så hovudhuset veks med selskapet. Hovudhuset er på 650 m².',
        rader: [
          {_key: 'peis', namn: 'Peisestova', tal: '25', stolpe: '10'},
          {_key: 'mote', namn: 'Møtesalen', tal: '80', stolpe: '32'},
          {_key: 'mat', namn: 'Matsalen', tal: '80', stolpe: '32'},
          {_key: 'alle', namn: 'Alle romma opna', tal: 'ca. 250', stolpe: '100'},
        ],
      },
      {
        _key: 'matband',
        _type: 'seksjonMatband',
        tittel: 'Husmannskost eller festmiddag',
        avsnitt: [
          'Kjøkenet lagar både kvardagsmat og selskapsmat. Sei kva de har lyst på, og kva gjestene ikkje toler, så får de eit forslag med pris.',
          'Av omsyn til hygienereglane leiger vi ikkje ut storkjøkenet til private selskap.',
        ],
        bilete: bilete('/bilete/brod.jpg', 'Korg med rundstykke og nyskore brød'),
      },
      {
        _key: 'steg',
        _type: 'seksjonSteg',
        tittel: 'Slik går det til',
        steg: [
          {_key: '1', tittel: 'Send førespurnad', tekst: 'Fortel kva det gjeld, når det er, og om lag kor mange de blir.'},
          {_key: '2', tittel: 'Få eit tilbod', tekst: 'Vi svarar med ledig dato, forslag til mat og pris.'},
          {_key: '3', tittel: 'Kom til dekt bord', tekst: 'Vi gjer klart før de kjem og ryddar når de har gått.'},
        ],
        knapp: knapp('Send førespurnad', '/forespurnad'),
      },
    ],
  },
  {
    _id: 'side-ledige-datoar',
    _type: 'side',
    tittel: 'Ledige datoar',
    slug: {_type: 'slug', current: 'ledige-datoar'},
    seksjoner: [
      {
        _key: 'kalender',
        _type: 'seksjonKalender',
        tittel: 'Finn ein ledig dato',
        ingress: 'Vel datoar og sjå kva det kjem på, om lag. Datoen er dykkar når vi har stadfesta.',
        merknad:
          'Kalenderen viser ikkje alle bookingar. Berre kjende leirar og Fjordlydagen er merkte som opptekne i denne prototypen.',
      },
      {
        _key: 'prisar',
        _type: 'seksjonPrisliste',
        tittel: 'Prisar',
        tekst: 'Same prisar som i overslaget. Spør oss om selskapsmat, eller om de er ei stor gruppe.',
      },
    ],
  },
  {
    _id: 'side-forespurnad',
    _type: 'side',
    tittel: 'Send førespurnad',
    slug: {_type: 'slug', current: 'forespurnad'},
    seksjoner: [
      {
        _key: 'skjema',
        _type: 'seksjonForespurnad',
        tittel: 'Send førespurnad',
        ingress: 'Fortel litt om planane, så får du eit tilbod frå oss. Du bind deg ikkje til noko.',
        regel: 'Fjordly stadfestar kvar førespurnad. Skjemaet lovar ikkje ledig plass og tek ikkje imot betaling.',
      },
    ],
  },
]

const demoUtkast = {
  _id: 'drafts.side-demo',
  _type: 'side',
  tittel: 'Demoside: alle seksjonstypar',
  slug: {_type: 'slug', current: 'demo'},
  seksjoner: [
    {
      _key: 'hero',
      _type: 'seksjonHero',
      variant: 'framside',
      tittel: 'Døme: Hero',
      ingress:
        'Dette er ei demoside for redaktørar. Kvar seksjon er merkt med typenamn. Sida er ikkje publisert og ligg ikkje i menyen.',
      knappar: knappar(knapp('Sjå ledige datoar', '/ledige-datoar'), knapp('Send førespurnad', '/forespurnad', 'beige')),
      bilete: bilete('/bilete/fly.jpg', 'Dømebilete: Fjordly sett frå lufta'),
    },
    {
      _key: 'vegar',
      _type: 'seksjonVegar',
      tittel: 'Døme: Vegkort',
      vegar: [
        {
          _key: 'leir',
          tittel: 'Døme på vegkort',
          tekst: 'Kort med bilete, tittel, tekst og tekstlenkje. Avrunda hjørne nede til høgre.',
          lenkje: knapp('Sjå leirar og arrangement', '/leirar', 'lenkje'),
          bilete: bilete('/bilete/vinter.jpg', 'Dømebilete: vinterdag ved badebrygga'),
          hjorne: 'hogre',
        },
        {
          _key: 'overnatting',
          tittel: 'Døme på vegkort',
          tekst: 'Sengetalet er [TAL SENGER]. Dette kortet har rette hjørne.',
          lenkje: knapp('Sjå hyttene', '/overnatting', 'lenkje'),
          bilete: bilete('/bilete/hytter.jpg', 'Dømebilete: hyttene på Fjordly'),
          hjorne: 'rett',
        },
        {
          _key: 'selskap',
          tittel: 'Døme på vegkort',
          tekst: 'Dette kortet har avrunda hjørne nede til venstre.',
          lenkje: knapp('Sjå lokala', '/selskap', 'lenkje'),
          bilete: bilete('/bilete/dekka.jpg', 'Dømebilete: dekte langbord'),
          hjorne: 'venstre',
        },
      ],
    },
    {
      _key: 'neste',
      _type: 'seksjonNeste',
      tittel: 'Døme: Nesteliste',
      knapp: knapp('Alle leirar og arrangement', '/leirar', 'rosa'),
    },
    {
      _key: 'holme',
      _type: 'seksjonHolme',
      tittel: 'Døme: Holme',
      avsnitt: [
        'Holme-seksjonen har bilete til venstre og tittel med avsnitt til høgre.',
        'Teksten her er døme, ikkje stadfesta sidetekst.',
      ],
      bilete: bilete('/bilete/holme.jpg', 'Dømebilete: flyfoto av holmen'),
    },
    {
      _key: 'band',
      _type: 'seksjonBand',
      farge: 'oransje',
      tittel: 'Døme: Band',
      tekst: 'Bandet kan vere oransje, rosa eller kvitt, med symbol for hjarte, folk eller ingen.',
      knappar: knappar(knapp('Sjå overnatting', '/overnatting'), knapp('Send førespurnad', '/forespurnad', 'beige')),
      symbol: 'hjarte',
    },
    {
      _key: 'leirliste',
      _type: 'seksjonLeirliste',
      tittel: 'Døme: Leirliste',
      fotnote: 'Leirlista hentar arrangement frå eigne dokument. Datoane er døme.',
    },
    {
      _key: 'tekstrad',
      _type: 'seksjonTekstRad',
      tittel: 'Døme: Tekst og knapp',
      tekst: 'Kort tekst ved sida av ein knapp. Brukast når sida treng ei enkel oppmoding.',
      knapp: knapp('Sjå overnatting', '/overnatting'),
    },
    {
      _key: 'hytter',
      _type: 'seksjonHytter',
      tittel: 'Døme: Hytter',
      tekst: 'Hyttekorta kjem frå hyttedokumenta. Sengetalet er [TAL SENGER].',
      lenkje: knapp('Sjå ledige datoar', '/ledige-datoar', 'lenkje'),
    },
    {
      _key: 'bilete',
      _type: 'seksjonBilete',
      variant: 'full',
      bilete: bilete('/bilete/dekka.jpg', 'Døme: Bilete i full breidde'),
    },
    {
      _key: 'matval',
      _type: 'seksjonMatval',
      tittel: 'Døme: Matval',
      val: [
        {_key: 'vi', tittel: 'Dømeval A', tekst: 'Kort tekst under tittelen i første kolonne.'},
        {_key: 'de', tittel: 'Dømeval B', tekst: 'Kort tekst under tittelen i andre kolonne.'},
      ],
    },
    {
      _key: 'vite',
      _type: 'seksjonVite',
      tittel: 'Døme: Godt å vite',
      rader: [
        {
          _key: 'tilkomst',
          tittel: 'Tilkomst',
          tekst: 'Fjordly ligg på ein holme med bilveg til fastlandet. Det er god parkering ved hovudhuset og ved innkøyrsla.',
        },
        {
          _key: 'tilrettelegging',
          tittel: 'Tilrettelegging',
          tekst: 'Anlegget er godt tilrettelagt for gjester med funksjonsnedsetjing.',
        },
        {
          _key: 'batar',
          tittel: 'Båtar',
          tekst: 'Kajakkar, kanoar, joller og steadybåtar ligg klare, med redningsvestar til alle.',
        },
        {
          _key: 'bubil',
          tittel: 'Bubil',
          tekst: 'Vi har ikkje bubilparkering. Fjordsight camping ligg ti minutt unna.',
        },
      ],
    },
    {
      _key: 'selskapstopp',
      _type: 'seksjonSelskapTopp',
      tittel: 'Døme: Selskapstopp',
      tekst: 'Selskapstoppen har stor tittel, kort tekst og ein knapp.',
      knapp: knapp('Sjå ledige datoar', '/ledige-datoar'),
    },
    {
      _key: 'todelt',
      _type: 'seksjonTodelt',
      delar: [
        {
          _key: 'venstre',
          symbolSti: '/bilete/blome-bu.png',
          tittel: 'Døme: Todelt',
          avsnitt: ['Venstre del har symbol, tittel, avsnitt og tekstlenkje.', 'Dette er dømetekst.'],
          lenkje: knapp('Send førespurnad', '/forespurnad', 'lenkje'),
        },
        {
          _key: 'hogre',
          symbolSti: '/bilete/hjarte-bu.png',
          tittel: 'Døme: Todelt, del to',
          avsnitt: ['Høgre del har same oppsett.', 'Dette er dømetekst.'],
          lenkje: knapp('Sjå lokala', '/selskap', 'lenkje'),
        },
      ],
    },
    {
      _key: 'kapasitet',
      _type: 'seksjonKapasitet',
      tittel: 'Døme: Kapasitet',
      tekst: 'Stolpane viser relative dømetal. Dette er ikkje stadfesta kapasitet.',
      rader: [
        {_key: 'a', namn: 'Dømerad A', tal: '[TAL]', stolpe: '10'},
        {_key: 'b', namn: 'Dømerad B', tal: '[TAL]', stolpe: '32'},
        {_key: 'c', namn: 'Dømerad C', tal: '[TAL]', stolpe: '100'},
      ],
    },
    {
      _key: 'matband',
      _type: 'seksjonMatband',
      tittel: 'Døme: Matband',
      avsnitt: ['Matbandet har tekst til venstre og bilete til høgre.', 'Dette er dømetekst.'],
      bilete: bilete('/bilete/brod.jpg', 'Dømebilete: brød'),
    },
    {
      _key: 'steg',
      _type: 'seksjonSteg',
      tittel: 'Døme: Steg',
      steg: [
        {_key: '1', tittel: 'Fyrste steg', tekst: 'Kort dømetekst under steget.'},
        {_key: '2', tittel: 'Andre steg', tekst: 'Kort dømetekst under steget.'},
        {_key: '3', tittel: 'Tredje steg', tekst: 'Kort dømetekst under steget.'},
      ],
      knapp: knapp('Send førespurnad', '/forespurnad'),
    },
    {
      _key: 'kalender',
      _type: 'seksjonKalender',
      tittel: 'Døme: Kalender',
      ingress: 'Kalenderen viser dømeperiodar. Prisoverslaget brukar [PRIS] når prisen ikkje er fastsett.',
      merknad:
        'Kalenderen viser ikkje alle bookingar. Berre kjende leirar og Fjordlydagen er merkte som opptekne i denne prototypen.',
    },
    {
      _key: 'prisar',
      _type: 'seksjonPrisliste',
      tittel: 'Døme: Prisliste',
      tekst: 'Prisane er ikkje fastsette. Tomme felt blir viste som [PRIS].',
    },
    {
      _key: 'skjema',
      _type: 'seksjonForespurnad',
      tittel: 'Døme: Førespurnadsskjema',
      ingress: 'Skjemaet er det same som på førespurnadssida. Dette er døme, og du bind deg ikkje til noko.',
      regel: 'Fjordly stadfestar kvar førespurnad. Skjemaet lovar ikkje ledig plass og tek ikkje imot betaling.',
    },
  ],
}

const romplanUtkast = {
  _id: 'drafts.romplan',
  _type: 'romplan',
  kjelde: 'Romplan Fjordly Ungdomssenter, oppdatert juni 2022',
  stadfesta: false,
  samlaSengerUtkast: '96',
  merknad:
    'Fjordly har 96 sengeplassar med mulighet for å legge ekstra gjestemadrasser på fleire rom. Alle rom har eige bad, unntatt Gloppen. Gloppen rom 12 og 13 deler bad på gongen. Familiekøye betyr at det er ei dobbelseng med overkøye. Tala er ikkje stadfesta for 2026 og skal ikkje visast på sida.',
  hytter: [
    {
      _key: 'gloppen',
      _type: 'hytteIPlan',
      namn: 'Gloppen',
      sengerUtkast: '15',
      standard: 'Eldre hytte, middels standard',
      kjoken: 'Tekjøken, kjøleskap. Rom 12 og 13 deler bad på gang.',
      rom: [
        {_key: '11', _type: 'romIPlan', nummer: '11', sengerUtkast: '6', merknad: '2 køyesenger + 2 enkeltsenger'},
        {_key: '12', _type: 'romIPlan', nummer: '12', sengerUtkast: '2', merknad: '1 køyeseng'},
        {_key: '13', _type: 'romIPlan', nummer: '13', sengerUtkast: '2', merknad: '1 køyeseng'},
        {_key: '14', _type: 'romIPlan', nummer: '14', sengerUtkast: '5', merknad: '1 familiekøye (120-madrass) + 1 køyeseng'},
      ],
    },
    {
      _key: 'innfjord',
      _type: 'hytteIPlan',
      namn: 'Innfjord',
      sengerUtkast: '12',
      standard: 'Moderne hytte, høg standard',
      kjoken: 'Kjøkkenhjørne med spisekrok til 4 og sofakrok',
      rom: [
        {_key: '21', _type: 'romIPlan', nummer: '21', sengerUtkast: '5', merknad: 'HC. 1 familiekøye (120-madrass) + 1 køyeseng'},
        {_key: '22', _type: 'romIPlan', nummer: '22', sengerUtkast: '3', merknad: '1 familiekøye'},
        {_key: '23', _type: 'romIPlan', nummer: '23', sengerUtkast: '4', merknad: '2 køysenger'},
      ],
    },
    {
      _key: 'davik',
      _type: 'hytteIPlan',
      namn: 'Davik',
      sengerUtkast: '17',
      standard: 'Moderne hytte, høg standard',
      kjoken: 'Stort kjøkken i eget rom med spisebord til 12 og sofakrok. Kan sette inn max 2 ekstra bord.',
      rom: [
        {_key: '31', _type: 'romIPlan', nummer: '31', sengerUtkast: '7', merknad: 'HC. 1 familiekøye + 2 køysenger (mulighet for 2 ekstra madrasser)'},
        {_key: '32', _type: 'romIPlan', nummer: '32', sengerUtkast: '3', merknad: '1 familiekøye'},
        {_key: '33', _type: 'romIPlan', nummer: '33', sengerUtkast: '7', merknad: '1 familiekøye + 2 køysenger (mulighet for 2 ekstra madrasser)'},
      ],
    },
    {
      _key: 'stadt',
      _type: 'hytteIPlan',
      namn: 'Stadt',
      sengerUtkast: '16',
      standard: 'Moderne hytte, høg standard. Hytten er sammenbygt med Davik.',
      kjoken: '',
      rom: [
        {_key: '41', _type: 'romIPlan', nummer: '41', sengerUtkast: '7', merknad: '1 familiekøye + 2 køysenger (mulighet for 2 ekstra madrasser)'},
        {_key: '42', _type: 'romIPlan', nummer: '42', sengerUtkast: '3', merknad: '1 familiekøye'},
        {_key: '43', _type: 'romIPlan', nummer: '43', sengerUtkast: '6', merknad: '2 køysenger + 2 rammemadrasser (mulighet for 1 ekstra madrass)'},
      ],
    },
    {
      _key: 'maloy',
      _type: 'hytteIPlan',
      namn: 'Måløy',
      sengerUtkast: '8',
      standard: 'Middels / låg standard',
      kjoken: 'Tekjøkken og kjøleskap',
      rom: [
        {_key: '51', _type: 'romIPlan', nummer: '51', sengerUtkast: '4', merknad: '2 køyesenger'},
        {_key: '52', _type: 'romIPlan', nummer: '52', sengerUtkast: '2', merknad: '2 enkeltsenger'},
        {_key: '53', _type: 'romIPlan', nummer: '53', sengerUtkast: '2', merknad: '2 enkeltsenger'},
      ],
    },
    {
      _key: 'selje',
      _type: 'hytteIPlan',
      namn: 'Selje',
      sengerUtkast: '19',
      standard: 'Moderne hytte, høg standard',
      kjoken: 'Kjøkken i eget rom med spisebord til 4 og sofa',
      rom: [
        {_key: '61', _type: 'romIPlan', nummer: '61', sengerUtkast: '6', merknad: '2 rammemadrasser + 2 køysenger (mulighet for 2 ekstra madrasser)'},
        {_key: '62', _type: 'romIPlan', nummer: '62', sengerUtkast: '2', merknad: '2 rammemadrasser'},
        {_key: '63', _type: 'romIPlan', nummer: '63', sengerUtkast: '4', merknad: '2 køysenger (mulighet for 1 ekstra madrass)'},
        {_key: '64', _type: 'romIPlan', nummer: '64', sengerUtkast: '2', merknad: '2 enkeltsenger (mulighet for 1 ekstra madrass)'},
        {_key: '65', _type: 'romIPlan', nummer: '65', sengerUtkast: '5', merknad: '5 rammemadrasser (mulighet for 1 ekstra madrass)'},
      ],
    },
    {
      _key: 'eid',
      _type: 'hytteIPlan',
      namn: 'Eid',
      sengerUtkast: '9',
      standard: 'Moderne hytte, høg standard',
      kjoken: '',
      rom: [
        {_key: '71', _type: 'romIPlan', nummer: '71', sengerUtkast: '3', merknad: '3 rammemadrasser (mulighet for 1 ekstra madrass)'},
        {_key: '72', _type: 'romIPlan', nummer: '72', sengerUtkast: '2', merknad: '2 rammemadrasser (mulighet for 1 ekstra madrass)'},
        {_key: '73', _type: 'romIPlan', nummer: '73', sengerUtkast: '4', merknad: '2 rammemadrasser og 1 køyseng (mulighet for 1 ekstra madrass)'},
      ],
    },
  ],
}

const tx = client.transaction()
for (const doc of docs) {
  if (force) tx.createOrReplace(doc)
  else tx.createIfNotExists(doc)
}
if (force) tx.createOrReplace(romplanUtkast)
else tx.createIfNotExists(romplanUtkast)
if (force) tx.createOrReplace(demoUtkast)
else tx.createIfNotExists(demoUtkast)
await tx.commit()
console.log(
  force
    ? `Erstatta ${docs.length} publiserte dømedokument, romplan som utkast og demoside som utkast i ${projectId}/${dataset}.`
    : `Skreiv ${docs.length} publiserte dømedokument, romplan som utkast og demoside som utkast til ${projectId}/${dataset} når dei mangla.`,
)
console.log('Sengetal frå 2022 ligg berre i utkastet drafts.romplan. Sida viser [TAL SENGER].')
console.log('Demosida ligg som utkast drafts.side-demo med slug demo. Ho er ikkje publisert og ikkje i menyen.')
if (!force) console.log('Køyr med --force berre når du vil overskrive eksisterande redaktørinnhald.')
