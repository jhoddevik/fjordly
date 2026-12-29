import arrangement from './arrangement'
import bookingForespurnad from './bookingForespurnad'
import hytte from './hytte'
import navigasjon from './navigasjon'
import {biletRef, hytteIPlan, lenkje, navigasjonLenkje, romIPlan} from './objects'
import opptattPeriode from './opptattPeriode'
import prisar from './prisar'
import romplan from './romplan'
import {seksjonDokumentTypar} from './seksjonar'
import side from './side'
import siteSettings from './siteSettings'

export const schemaTypes = [
  siteSettings,
  navigasjon,
  side,
  romplan,
  arrangement,
  hytte,
  opptattPeriode,
  prisar,
  bookingForespurnad,
  lenkje,
  biletRef,
  navigasjonLenkje,
  romIPlan,
  hytteIPlan,
  ...seksjonDokumentTypar,
]
