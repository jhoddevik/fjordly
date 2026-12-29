import { stegaClean } from '@sanity/client/stega';
import { tryggLenkje as sjekkLenkje } from '../../../shared/trygg-lenkje.mjs';

/** Reins stega og godtek berre trygge CMS- og innstillingsadresser. */
export function tryggLenkje(verdi: string | null | undefined): string | null {
	if (!verdi) return null;
	return sjekkLenkje(stegaClean(verdi));
}
