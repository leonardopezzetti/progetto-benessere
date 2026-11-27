/* Progetto Benessere: site data, edited by hand (the old generator is gone). Italian only.
   Readers: pb-menu.js (menu overlay), replica-scope.js (home bottom card), pb-head.js (ids only).
   treatments[0..5] are items I-VI of the menu; "about" is kept for links but is no longer a menu item.
   "price": "" shows labels.it.priceOnRequest. The shim at the end answers any reader still asking for "en" with the
   Italian values (the compiled app runs in its internal "en" slot). */
window.PB = {
 "v": 1,
 "labels": {
  "it": {
   "priceOnRequest": "Su richiesta",
   "price": "Prezzo",
   "onRequest": "Su richiesta"
  }
 },
 "treatments": [
  {
   "id": "treatment-1",
   "n": "I",
   "accent": "#98c3e6",
   "img": {
    "base": "/images/pb/t-acne-scars",
    "w": [
     360,
     600,
     900,
     1300
    ],
    "jpg": 900,
    "ratio": "3/4"
   },
   "it": {
    "name": "Cicatrici da acne",
    "title": "Cicatrici <br /><em>da acne</em>",
    "short": "Cicatrici",
    "line": "Per la pelle segnata dall’acne",
    "blurb": "Per una pelle dall’aspetto più uniforme dove l’acne ha lasciato il segno. Si parte da una consulenza.",
    "price": "da 120 €",
    "alt": "Donna che strizza un occhio, con piccoli punti di crema sul viso, su sfondo azzurro",
    "href": "/treatments/treatment-1/"
   }
  },
  {
   "id": "treatment-2",
   "n": "II",
   "accent": "#d6c2a9",
   "img": {
    "base": "/images/pb/t-wrinkles",
    "w": [
     360,
     600,
     900,
     1300
    ],
    "jpg": 900,
    "ratio": "3/4"
   },
   "it": {
    "name": "Rughe",
    "title": "<em>Rughe</em>",
    "short": "Rughe",
    "line": "Linee sottili e segni d’espressione",
    "blurb": "Trattamenti viso per attenuare l’aspetto di rughe e linee sottili, definiti insieme in consulenza.",
    "price": "da 110 €",
    "alt": "Ritratto di una donna dai capelli argento, con le linee sottili del viso ben visibili, su sfondo beige",
    "href": "/treatments/treatment-2/"
   }
  },
  {
   "id": "treatment-3",
   "n": "III",
   "accent": "#f3cdc1",
   "img": {
    "base": "/images/pb/t-dark-spots",
    "w": [
     360,
     600,
     900,
     1300
    ],
    "jpg": 900,
    "ratio": "3/4"
   },
   "it": {
    "name": "Discromie cutanee",
    "title": "Discromie <br /><em>cutanee</em>",
    "short": "Discromie",
    "line": "Macchie e tono non uniforme",
    "blurb": "Per un incarnato dall’aspetto più uniforme in presenza di macchie e differenze di tono.",
    "price": "da 95 €",
    "alt": "Donna con schiuma detergente sul viso che soffia una bolla di sapone, su sfondo pesca",
    "href": "/treatments/treatment-3/"
   }
  },
  {
   "id": "treatment-4",
   "n": "IV",
   "accent": "#edbea9",
   "img": {
    "base": "/images/pb/t-stretch-marks",
    "w": [
     360,
     600,
     900,
     1210
    ],
    "jpg": 900,
    "ratio": "3/4"
   },
   "it": {
    "name": "Smagliature",
    "title": "<em>Smagliature</em>",
    "short": "Smagliature",
    "line": "Trattamento corpo",
    "blurb": "Trattamenti corpo dedicati alle smagliature, per una pelle dall’aspetto più compatto e uniforme.",
    "price": "da 130 €",
    "alt": "Fianco e coscia di una donna di profilo, con smagliature chiare ben visibili, su sfondo rosa",
    "href": "/treatments/treatment-4/"
   }
  },
  {
   "id": "treatment-5",
   "n": "V",
   "accent": "#f7e3b2",
   "img": {
    "base": "/images/pb/t-cell-renewal",
    "w": [
     360,
     600,
     900,
     1280
    ],
    "jpg": 900,
    "ratio": "3/4"
   },
   "it": {
    "name": "Rigenerazione cellulare",
    "title": "Rigenerazione <br /><em>cellulare</em>",
    "short": "Rigenerazione",
    "line": "Rinnovamento e luminosità",
    "blurb": "Un percorso che accompagna il naturale rinnovamento della pelle, per un aspetto più fresco e luminoso.",
    "price": "da 85 €",
    "alt": "Donna con i capelli ricci raccolti e gli occhi chiusi, la pelle luminosa, su sfondo giallo",
    "href": "/treatments/treatment-5/"
   }
  },
  {
   "id": "treatment-6",
   "n": "VI",
   "accent": "#d0bee5",
   "img": {
    "base": "/images/pb/t-collagen",
    "w": [
     360,
     600,
     900,
     1300
    ],
    "jpg": 900,
    "ratio": "3/4"
   },
   "it": {
    "name": "Stimolazione del collagene",
    "title": "Stimolazione <br />del <br /><em>collagene</em>",
    "short": "Collagene",
    "line": "Tono e compattezza",
    "blurb": "Per tono e compattezza della pelle: in consulenza valutiamo insieme se e come iniziare.",
    "price": "da 140 €",
    "alt": "Donna con le mani che incorniciano il mento e l’ovale del viso, su sfondo lilla",
    "href": "/treatments/treatment-6/"
   }
  }
 ],
 "consultation": {
  "it": {
   "name": "Prima consulenza",
   "line": "Non sai da dove iniziare?"
  }
 },
 "about": {
  "id": "about",
  "accent": "#eae6e2",
  "img": {
   "base": "/images/pb/studio-hero",
   "w": [
    800,
    1280,
    1920
   ],
   "jpg": 1280,
   "ratio": "16/9"
  },
  "it": {
   "name": "Lo studio",
   "title": "Lo <br /><em>studio</em>",
   "blurb": "Chi siamo, come lavoriamo e dove ti accogliamo: a Milano dal 2006.",
   "alt": "Una cliente a occhi chiusi, con i capelli avvolti in un asciugamano, mentre una mano guantata le sfiora il mento",
   "href": "/about/"
  }
 },
 "book": {
  "id": "book",
  "it": {
   "name": "Prenota",
   "blurb": "Raccontaci cosa ti interessa e quando puoi: noi confermiamo giorno e orario.",
   "href": "/book/"
  }
 },
 "contact": {
  "id": "contact",
  "it": {
   "name": "Contatti",
   "blurb": "Corso di Porta Nuova 2, Milano. Telefono, Instagram e come arrivare.",
   "href": "/contact/"
  }
 }
};
(function (P) { function m(o) { if (o && o.it) o.en = o.it; } P.treatments.forEach(m); m(P.about); m(P.book); m(P.contact); m(P.consultation); P.labels.en = P.labels.it; })(window.PB);
