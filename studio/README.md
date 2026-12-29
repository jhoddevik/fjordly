# Fjordly Studio

Sanity Studio for Fjordly. Prosjekt `ottu0bcu`, dataset `production`.

Ikkje bruk Holmely-prosjektet `tl1nn62y`.

```bash
cp .env.example .env
npm run dev
```

Studio køyrer på http://localhost:3333. Presentation peikar på http://localhost:5173.

Dømeinnhald kan skrivast inn med `scripts/seed-dummy.mjs` når `SANITY_API_TOKEN` er sett. Token skal ikkje inn i git.

Demosida med alle seksjonstypane blir skriven som utkast `drafts.side-demo`. Køyr `node scripts/seed-dummy.mjs` med skrivetoken etter at koden er henta. Utan seed opnar Studio eit tomt dokument. Tomt utkast blir fylt utan `--force`. Opne Presentasjon og gå til `/demo` for å sjå kva kvar seksjon blir.

Utkastvising på sida krev `SANITY_VIEWER_TOKEN` i `web/.env`. Utan den tokenen viser Presentation publisert lokal side. Start `npm run dev` på nytt etter at tokenet er lagt inn.
