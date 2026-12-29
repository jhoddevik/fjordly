/**
 * Demoside med alle 19 seksjonstypane.
 * Blir skriven som utkast drafts.side-demo. Ikkje publisert, ikkje i menyen.
 */
const bilete = (sti, alt) => ({_type: 'biletRef', sti, alt})
const knapp = (tekst, href, stil = 'knapp') => ({_type: 'lenkje', tekst, href, stil})
const key = (prefix, i) => `${prefix}-${i}`
const knappar = (...items) => items.map((item, i) => ({...item, _key: key('knapp', i)}))

export const demoSideVerdi = {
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

export const demoUtkast = {
  _id: 'drafts.side-demo',
  ...demoSideVerdi,
}

export function demoHarSeksjonar(doc) {
  return Array.isArray(doc?.seksjoner) && doc.seksjoner.length > 0
}
