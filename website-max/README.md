# Progetto Benessere

Website of Progetto Benessere, Estetica Dermatologica, Corso di Porta Nuova 2, Milan.

This repository holds the site as published: static files, Italian only, at `/` (old `/fr/` addresses redirect).

## Preview

    python3 -m http.server 4173

Then open http://localhost:4173/ . The site's addresses start at `/`, so it has to be served from the root of a domain.

## Status

- Treatment names are the studio's six services. The treatment texts are written, but these details were invented on
  2026-11-26 and must be confirmed by the studio before publishing: the techniques named on each page (peeling,
  microneedling, radiofrequenza), session lengths, number of sessions, and every price ("da 85 €" to "da 140 €", in the
  page payloads, the pages' HTML and `pb/pb-data.js`).
- The Google rating quoted on the "Lo studio" page (4.9 from 105 reviews) was read from Google Maps on 2026-11-26.
- The site was built on the microsite "Essentiality of Beauty" (essentiality-of-beauty.loreal.com). The compiled
  code, the fonts, the photo and video on the home page and most pictures on the treatment pages come from that
  microsite and belong to their owners. They stand in until they are replaced or licensed.
