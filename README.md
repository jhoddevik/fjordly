# Fjordly

Prototype av nettstaden og Sanity CMS for Fjordly Ungdomssenter.

- `web/` — SvelteKit-sida
- `studio/` — Sanity Studio for prosjekt `ottu0bcu`, dataset `production`

Heile den offentlege sida er på nynorsk. Acta-leirar blir viste her og lenkjer til pameldinger.no. Førespurnaden lovar ikkje ledig plass og tek ikkje imot betaling.

## Køyre lokalt

```bash
npm run install:all
cp web/.env.example web/.env
cp studio/.env.example studio/.env
npm run dev
```

Sida køyrer på http://localhost:5173. Når Sanity er tomt eller ikkje kan lesast, viser sida dømeinnhald som er merkt som døme.

Studio:

```bash
npm run dev:studio
```

## Sanity

Fjordly brukar prosjekt `ottu0bcu` og dataset `production`. Holmely-prosjektet `tl1nn62y` skal ikkje brukast.

Opptatte periodar og prisar er eigne dokumenttypar. Prisfelt som står tomme blir viste som `[PRIS]`. Sengetal som ikkje er stadfesta står som `[TAL SENGER]`.

Skriving krev `SANITY_API_TOKEN`. Token skal ikkje inn i git.

```bash
SANITY_API_TOKEN=... node studio/scripts/seed-dummy.mjs
```

Utan token viser sida dømeinnhald frå kodebasen.

## Det som framleis er døme

- Leirdatoar, kalenderperiodar, prisar og sengetal
- Bileta er skjermbilete til utvikling
- Logoen må godkjennast av Normisjon
- Kalenderen viser ikkje alle bookingar
