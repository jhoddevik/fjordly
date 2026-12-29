# Fjordly

Første lokale versjon av nettstaden og Sanity CMS for Fjordly Ungdomssenter.

- `web/` — SvelteKit-sida
- `studio/` — Sanity Studio for prosjekt `ottu0bcu`, dataset `production`

Heile den offentlege sida er på nynorsk. Acta-leirar blir viste her og lenkjer til pameldinger.no. Førespurnaden lovar ikkje ledig plass og tek ikkje imot betaling.

Sider, seksjonar og meny kjem frå Sanity. Redaktøren kan leggje til, fjerne og flytte kjende seksjonstypar. Nye typar kjem i koden først.

## Køyre lokalt

```bash
npm run install:all
cp web/.env.example web/.env
cp studio/.env.example studio/.env
```

Sida:

```bash
npm run dev
```

Studio, i eit eige vindauge:

```bash
npm run dev:studio
```

- Sida: http://localhost:5173
- Studio: http://localhost:3333
- Presentation i studioet peikar på http://localhost:5173

Første gong må `localhost:3333` og `localhost:5173` vere tillatne originar i Sanity-prosjektet `ottu0bcu`.

## Dele på Vercel

- Sida: https://fjordly-nine.vercel.app
- Studio: https://fjordly-studio.vercel.app

Studio krev innlogging i Sanity-prosjektet `ottu0bcu`. Dei som skal redigere, må inviterast dit. Vanleg lasting av `/demo` gjev 404.

Sida og studioet er opne for dei som har adressa, men `robots.txt`, `noindex` og `X-Robots-Tag` bed søkjemotorar om å ikkje indeksere dei.

Når Sanity ikkje har sider enno, viser sida dømeinnhald som er merkt som døme.

## Sanity

Fjordly brukar prosjekt `ottu0bcu` og dataset `production`. Holmely-prosjektet `tl1nn62y` skal ikkje brukast.

Opptatte periodar og prisar er eigne dokumenttypar. Prisfelt som står tomme blir viste som `[PRIS]`. Sengetal som ikkje er stadfesta står som `[TAL SENGER]`.

Skriving krev `SANITY_API_TOKEN`. Utkastvising krev `SANITY_VIEWER_TOKEN` med Viewer-rettar. Token skal ikkje inn i git, og Viewer-token skal berre liggje på tenaren.

```bash
SANITY_API_TOKEN=... node studio/scripts/seed-dummy.mjs
```

Utan Viewer-token viser Presentation publisert lokal side. Utkast blir ikkje lesne. Start sida på nytt etter at `SANITY_VIEWER_TOKEN` er lagt inn i `web/.env`.

Romplanen frå juni 2022 kan liggje som utkast i Sanity. Sida viser `[TAL SENGER]` til tala er stadfesta.

Demosida med alle seksjonstypane ligg som utkast `drafts.side-demo` med slug `demo`. Ho er ikkje publisert og skal ikkje inn i menyen. Køyr seed etter at koden er henta, slik at utkastet får alle 18 seksjonane. Tomt demoside-utkast blir fylt utan `--force`. Opne ho i Studio under **Demoside (utkast)**, eller i Presentasjon på `/demo` når utkastvising er på. Vanleg lasting av `/demo` skal gje 404.

## Det som framleis er døme

- Leirdatoar, kalenderperiodar, prisar og sengetal
- Sidetekst frå designfila
- Bileta er skjermbilete til utvikling
- Logoen må godkjennast av Normisjon
- Kalenderen viser ikkje alle bookingar
