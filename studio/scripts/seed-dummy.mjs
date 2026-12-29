/**
 * Seed dummy content into Fjordly Sanity project ottu0bcu.
 * Requires SANITY_API_TOKEN with write access. Do not commit the token.
 *
 *   SANITY_API_TOKEN=... node studio/scripts/seed-dummy.mjs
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

const docs = [
  {
    _id: 'siteSettings',
    _type: 'siteSettings',
    shortName: 'Fjordly',
    name: 'Fjordly Ungdomssenter',
    address: {street: 'Holmevegen 28', postalCode: '6711', city: 'Bryggja'},
    phone: '57 85 32 25',
    email: 'fjordly@normisjon.no',
    owner: 'Fjordly er eigd av Normisjon region Sogn og Fjordane.',
    facebookUrl: 'https://www.facebook.com/Fjordlyungdomssenter',
    giftUrl: 'https://normisjon.profundo.no/gi_normisjonsof',
    privacyUrl: 'https://www.normisjon.no/personvern/',
    volunteerHref: 'mailto:fjordly@normisjon.no',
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
]

const tx = client.transaction()
for (const doc of docs) tx.createOrReplace(doc)
await tx.commit()
console.log(`Skreiv ${docs.length} dømedokument til ${projectId}/${dataset}.`)
