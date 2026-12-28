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

Sida køyrer på http://localhost:5173. Sanity-prosjektet er `ottu0bcu`, dataset `production`. Når prosjektet er tomt, viser sida dømeinnhald som er merkt som døme.

Studio:

```bash
npm run dev:studio
```

Studio køyrer på http://localhost:3333.

## Sanity-prosjekt

Fjordly brukar prosjekt `ottu0bcu` og dataset `production`. Holmely-prosjektet `tl1nn62y` skal ikkje brukast.

1. Kopier `web/.env.example` til `web/.env` og `studio/.env.example` til `studio/.env`.
2. Lage ein API-token med skrivetilgang og setje `SANITY_API_TOKEN` i `web/.env` dersom bookingførespurnader skal lagrast i Sanity. Token skal ikkje inn i git.
3. Legge inn CORS-origins for lokal utvikling og den seinare produksjonsadressa.
4. Publisere skjemaet frå `studio/` og leggje inn godkjent innhald.

Til innhald er publisert, viser sida dømeinnhald. Det innhaldet er ikkje godkjent som publisert fakta.

## Det som framleis må stadfestast

- Kontaktnamn og personlege telefonnummer, før lansering
- Om gåvenummer og Profundo-lenkje framleis gjeld
- Godkjende bilete. Første versjon brukar plasshaldarar, ikkje leirbilete av barn
- Romplanen frå juni 2022 skal ikkje publiserast før Fjordly stadfestar at han gjeld
- Sengetal, dagleg leiar, Fjordlydag 2027 og Instagram er ikkje lagde inn som fakta
