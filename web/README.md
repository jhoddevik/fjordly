# Fjordly nettstad

SvelteKit-sida for Fjordly. Sjå rot-README for oppsett.

Sida les frå Sanity-prosjekt `ottu0bcu`, dataset `production`. Sider og meny kjem frå dokumenttypane `side` og `navigasjon`. Når sidene manglar, brukar ho dømeinnhald.

Utkastvising krev `SANITY_VIEWER_TOKEN` i `web/.env`. Token skal ikkje inn i git. Presentation kan vise publisert innhald utan token. Utan token viser lokal førehandsvising publisert innhald.

Presentation lastar sida i ei ramme. Sida må køyre på http://localhost:5173, og `npm run dev` må startast på nytt etter at tokenet er lagt inn. I ramma blir publisert tekst merkt for klikk-og-rediger. Utkast krev framleis Viewer-token.

Demosida `/demo` viser alle seksjonstypane når utkastvising er på og utkastet `drafts.side-demo` er seeda. Utan førehandsvising svarar `/demo` med 404.
