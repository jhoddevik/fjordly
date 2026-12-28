# Fjordly

Første versjon av nettstaden og Sanity CMS for Fjordly Ungdomssenter.

- `web/` — SvelteKit-sida
- `studio/` — Sanity Studio (eige prosjekt, ikkje Holmely `tl1nn62y`)

Heile den offentlege sida er på nynorsk. Acta-leirar blir viste her og lenkjer til pameldinger.no. Fjordly tek ikkje imot påmelding eller betaling i denne versjonen.

## Køyre lokalt

```bash
npm run install:all
cp web/.env.example web/.env
cp studio/.env.example studio/.env
npm run dev
```

Sida køyrer på http://localhost:5173. Utan Sanity-prosjekt brukar ho dømeinnhald som er merkt som døme.

Studio:

```bash
npm run dev:studio
```

Studio køyrer på http://localhost:3333 når `SANITY_STUDIO_PROJECT_ID` er sett.

## Sanity-prosjekt

Dette repoet opprettar ikkje Sanity-prosjektet. Brukaren må:

1. Logge inn på [sanity.io/manage](https://www.sanity.io/manage) og opprette eit nytt prosjekt, til dømes «Fjordly».
2. Ikkje bruke Holmely-prosjektet `tl1nn62y`.
3. Setje `SANITY_STUDIO_PROJECT_ID` og `SANITY_STUDIO_DATASET` i `studio/.env`.
4. Setje `PUBLIC_SANITY_PROJECT_ID` og `PUBLIC_SANITY_DATASET` i `web/.env`.
5. Lage ein API-token med skrivetilgang og setje `SANITY_API_TOKEN` i `web/.env` dersom bookingførespurnader skal lagrast i Sanity.
6. Legge inn CORS-origins for lokal utvikling og den seinare produksjonsadressa.

Til prosjekt-ID er sett, viser sida dømeinnhald. Det innhaldet er ikkje godkjent som publisert fakta.

## Det som framleis må stadfestast

- Kontaktnamn og personlege telefonnummer, før lansering
- Om gåvenummer og Profundo-lenkje framleis gjeld
- Godkjende bilete. Første versjon brukar plasshaldarar, ikkje leirbilete av barn
- Romplanen frå juni 2022 skal ikkje publiserast før Fjordly stadfestar at han gjeld
- Sengetal, dagleg leiar, Fjordlydag 2027 og Instagram er ikkje lagde inn som fakta
