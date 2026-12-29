# Fjordly Studio

Sanity Studio for Fjordly. Prosjekt `ottu0bcu`, dataset `production`.

Ikkje bruk Holmely-prosjektet `tl1nn62y`.

```bash
cp .env.example .env
npm run dev
```

Studio køyrer på http://localhost:3333. Presentation peikar på http://localhost:5173.

Dømeinnhald kan skrivast inn med `scripts/seed-dummy.mjs` når `SANITY_API_TOKEN` er sett. Token skal ikkje inn i git.

Utkastvising på sida krev `SANITY_VIEWER_TOKEN` i `web/.env`. Utan den tokenen viser Presentation publisert lokal side. Start `npm run dev` på nytt etter at tokenet er lagt inn.
