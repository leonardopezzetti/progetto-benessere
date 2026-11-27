/* Progetto Benessere: landing "la pelle da vicino".
   Shared by minimal.html and pastello.html. Each page sets <body data-stroke="clean|hand">.

   Coordinates: every image is 16:9 and is addressed on a 1600 x 900 grid.
   c  = centre of the circle, r = its radius
   to = where the leader line ends and the label sits
   side = where the label text goes from that point: "r" right, "l" left, "b" below, "t" above
   When a generated photo replaces a placeholder, only these numbers need to follow the mark. */
(function () {
  var IMG = "../images/landing/";

  var CONCERNS = [
    {
      id: "cicatrici", n: 1, name: "Cicatrici da acne", img: "macro-cicatrici.jpg",
      hero: { c: [440, 630], r: 78, to: [440, 752], side: "b" },
      mark: { c: [1056, 450], r: 200, to: [760, 290], side: "l" },
      sign: "Piccoli avvallamenti e grana irregolare",
      lead: "L’acne può lasciare piccoli avvallamenti che restano anche quando gli sfoghi sono passati.",
      who: "Per chi ha la pelle segnata da un’acne ormai passata: piccoli avvallamenti, pori dilatati, grana irregolare, segni scuri rimasti dopo gli sfoghi. Se l’acne è ancora attiva partiamo da un percorso più delicato di pulizia e riequilibrio, e quando serve ti consigliamo di sentire un dermatologo.",
      how: "Alterniamo peeling esfolianti e microneedling estetico in base a come risponde la pelle: due tecniche che lavorano sulla grana, per renderla più uniforme alla vista e al tatto. Dopo la seduta la pelle può restare arrossata per uno o due giorni. Preferiamo lavorare tra ottobre e aprile, quando il sole è meno intenso.",
      tech: ["Peeling esfoliante", "Microneedling estetico"],
      session: "60 minuti", cycle: "6 sedute, una ogni 3 o 4 settimane", price: "da 120 €",
      href: "/treatments/treatment-1/"
    },
    {
      id: "rughe", n: 2, name: "Rughe", img: "macro-rughe.jpg",
      hero: { c: [1185, 665], r: 88, to: [1185, 540], side: "t" },
      mark: { c: [1090, 450], r: 215, to: [780, 290], side: "l" },
      sign: "Linee sottili e segni d’espressione",
      lead: "Rughe e linee sottili fanno parte della storia di ogni viso. Non le cancelliamo: ne attenuiamo l’aspetto.",
      who: "Per chi nota linee sottili intorno a occhi e labbra, segni d’espressione sulla fronte o una pelle che appare meno distesa. È un percorso adatto dai trent’anni in su, anche come mantenimento.",
      how: "Ogni seduta unisce detersione, peeling leggero, radiofrequenza viso e massaggio manuale, perché la pelle appaia più distesa e il viso resti il tuo. Non servono tempi di recupero: puoi tornare subito alle tue attività. Finito il ciclo, una seduta di mantenimento al mese.",
      tech: ["Radiofrequenza viso", "Peeling leggero", "Massaggio manuale"],
      session: "50 minuti", cycle: "6 sedute, una alla settimana", price: "da 110 €",
      href: "/treatments/treatment-2/"
    },
    {
      id: "discromie", n: 3, name: "Discromie cutanee", img: "macro-discromie.jpg",
      hero: { c: [992, 432], r: 150, to: [975, 628], side: "b" },
      mark: { c: [1070, 450], r: 250, to: [740, 280], side: "l" },
      sign: "Macchie e tono non uniforme",
      lead: "Sole, ormoni e segni lasciati dall’acne possono rendere l’incarnato meno uniforme.",
      who: "Per chi ha macchie solari, segni scuri rimasti dopo l’acne o un colorito non uniforme su viso, décolleté e mani. Se una macchia è nuova o ha cambiato forma o colore, prima di trattarla ti chiediamo di farla vedere a un dermatologo.",
      how: "Lavoriamo con peeling schiarenti e con un programma di prodotti da usare a casa, scelti in base alla tua pelle e al tuo fototipo. Si lavora da ottobre ad aprile, lontano dal sole forte. Per tutto il percorso la protezione solare quotidiana è indispensabile: senza, le macchie tendono a tornare.",
      tech: ["Peeling schiarente", "Programma a casa", "Protezione solare"],
      session: "45 minuti", cycle: "da 4 a 6 sedute, una ogni 2 o 3 settimane", price: "da 95 €",
      href: "/treatments/treatment-3/"
    },
    {
      id: "smagliature", n: 4, name: "Smagliature", img: "macro-smagliature.jpg",
      hero: { c: [400, 330], r: 88, to: [400, 458], side: "b" },
      mark: { c: [1056, 450], r: 235, to: [745, 280], side: "l" },
      sign: "Striature chiare, pelle meno compatta",
      lead: "Compaiono quando la pelle si distende più in fretta di quanto riesca ad adattarsi: in adolescenza, in gravidanza, con i cambi di peso.",
      who: "Per chi ha smagliature su addome, fianchi, glutei, cosce o seno. Quelle recenti, ancora rosate, rispondono meglio. Su quelle chiare e di vecchia data lavoriamo per attenuarle, senza promettere che spariscano.",
      how: "Le trattiamo con microneedling corpo e radiofrequenza, per una pelle dall’aspetto più compatto e striature meno evidenti. Dopo la seduta la zona può restare arrossata per un paio di giorni. Meglio iniziare in autunno: la pelle trattata non va esposta al sole.",
      tech: ["Microneedling corpo", "Radiofrequenza"],
      session: "60 minuti", cycle: "da 6 a 8 sedute, una ogni 3 settimane", price: "da 130 €",
      href: "/treatments/treatment-4/"
    },
    {
      id: "rigenerazione", n: 5, name: "Rigenerazione cellulare", img: "macro-rigenerazione.jpg",
      hero: { c: [770, 705], r: 92, to: [912, 762], side: "r" },
      mark: { c: [1056, 450], r: 250, to: [735, 280], side: "l" },
      sign: "Pelle spenta, ispessita, affaticata",
      lead: "La pelle si rinnova da sola, circa ogni quattro settimane. Con il tempo questo ritmo rallenta e l’incarnato appare più spento.",
      who: "Per chi vede la pelle spenta, ispessita o affaticata, dopo l’estate, un periodo di stress o un cambio di stagione. È anche il percorso da cui consigliamo di cominciare a chi non ha mai fatto un trattamento viso.",
      how: "Con peeling delicati, maschere e massaggio aiutiamo la pelle a liberarsi delle cellule in superficie e a ritrovare luminosità. Non richiede tempi di recupero: la pelle appare più luminosa già all’uscita.",
      tech: ["Peeling delicato", "Maschera", "Massaggio"],
      session: "50 minuti", cycle: "una seduta al mese", price: "da 85 €",
      href: "/treatments/treatment-5/"
    },
    {
      id: "collagene", n: 6, name: "Stimolazione del collagene", img: "macro-collagene.jpg",
      hero: { c: [650, 440], r: 86, to: [692, 566], side: "b" },
      mark: { c: [1056, 450], r: 240, to: [745, 280], side: "l" },
      sign: "Meno tono, contorni meno definiti",
      lead: "Il collagene è la fibra che sostiene la pelle dall’interno, e con gli anni l’organismo ne produce via via meno.",
      who: "Per chi nota una pelle meno tonica, l’ovale del viso meno definito o una perdita di compattezza su collo e décolleté. I risultati si costruiscono nel tempo: i primi cambiamenti si vedono dopo alcune settimane.",
      how: "Con radiofrequenza e microneedling estetico stimoliamo la pelle a rinnovarlo, per ritrovare tono e compattezza un passo alla volta. Tra una seduta e l’altra lasciamo il tempo che serve alla pelle per rispondere. Finito il ciclo consigliamo un richiamo ogni tre o quattro mesi.",
      tech: ["Radiofrequenza", "Microneedling estetico"],
      session: "60 minuti", cycle: "5 sedute, una ogni 3 o 4 settimane", price: "da 140 €",
      href: "/treatments/treatment-6/"
    }
  ];

  var NS = "http://www.w3.org/2000/svg";
  var hand = document.body.getAttribute("data-stroke") === "hand";

  function rnd(seed) {
    var s = seed * 9301 + 49297;
    return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  }
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function svgEl(tag, attrs) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }

  /* A loop drawn in one pass of the pen: slightly oval, never quite closed, the end overshoots the start. */
  function loopPath(cx, cy, r, seed) {
    var R = rnd(seed), pts = [], steps = 34, turn = Math.PI * 2 * 1.11;
    var a0 = -Math.PI * (0.55 + R() * 0.25), sq = 0.9 + R() * 0.14, tilt = (R() - 0.5) * 0.7;
    for (var i = 0; i <= steps; i++) {
      var t = i / steps, a = a0 + t * turn;
      var rr = r * (1 + 0.035 * Math.sin(a * 3 + seed) + 0.07 * (t - 0.5) + (R() - 0.5) * 0.02);
      var x = Math.cos(a) * rr, y = Math.sin(a) * rr * sq;
      pts.push([cx + x * Math.cos(tilt) - y * Math.sin(tilt), cy + x * Math.sin(tilt) + y * Math.cos(tilt)]);
    }
    var d = "M" + pts[0][0].toFixed(1) + " " + pts[0][1].toFixed(1);
    for (var j = 1; j < pts.length - 1; j++) {
      var mx = (pts[j][0] + pts[j + 1][0]) / 2, my = (pts[j][1] + pts[j + 1][1]) / 2;
      d += " Q" + pts[j][0].toFixed(1) + " " + pts[j][1].toFixed(1) + " " + mx.toFixed(1) + " " + my.toFixed(1);
    }
    return d;
  }

  function annotate(svg, spot, seed, order) {
    var cx = spot.c[0], cy = spot.c[1], r = spot.r, tx = spot.to[0], ty = spot.to[1];
    var dx = tx - cx, dy = ty - cy, len = Math.sqrt(dx * dx + dy * dy) || 1;
    var gap = hand ? r * 1.1 : r;
    var sx = cx + dx / len * gap, sy = cy + dy / len * gap;
    var g = svgEl("g", { "class": "ann", style: "--o:" + order });
    var ring, line;
    if (hand) {
      ring = svgEl("path", { d: loopPath(cx, cy, r, seed), "class": "ring", pathLength: 1 });
      var nx = -dy / len, ny = dx / len, bend = (seed % 2 ? 1 : -1) * len * 0.12;
      var qx = (sx + tx) / 2 + nx * bend, qy = (sy + ty) / 2 + ny * bend;
      line = svgEl("path", { d: "M" + sx.toFixed(1) + " " + sy.toFixed(1) + " Q" + qx.toFixed(1) + " " + qy.toFixed(1) + " " + tx + " " + ty, "class": "lead", pathLength: 1 });
    } else {
      ring = svgEl("circle", { cx: cx, cy: cy, r: r, "class": "ring", pathLength: 1, transform: "rotate(-90 " + cx + " " + cy + ")" });
      line = svgEl("line", { x1: sx, y1: sy, x2: tx, y2: ty, "class": "lead", pathLength: 1 });
      g.appendChild(svgEl("circle", { cx: tx, cy: ty, r: 4, "class": "dot" }));
    }
    g.insertBefore(line, g.firstChild);
    g.insertBefore(ring, g.firstChild);
    svg.appendChild(g);
  }

  function place(node, spot, order) {
    node.style.left = (spot.to[0] / 16) + "%";
    node.style.top = (spot.to[1] / 9) + "%";
    node.setAttribute("data-side", spot.side);
    node.style.setProperty("--o", order);
  }

  /* ---------- hero ---------- */
  var canvas = document.querySelector("[data-hero-canvas]");
  if (canvas) {
    var svg = svgEl("svg", { viewBox: "0 0 1600 900", "class": "marks", "aria-hidden": "true" });
    canvas.appendChild(svg);
    var order = [2, 5, 0, 1, 4, 3]; // drawing sequence: the big patch first, then outward
    order.forEach(function (ci, k) {
      var c = CONCERNS[ci];
      annotate(svg, c.hero, c.n * 7 + 3, k);
      var a = el("a", "tag", "<span>" + c.name + "</span>");
      a.href = "#" + c.id;
      place(a, c.hero, k);
      canvas.appendChild(a);
    });
    var stage = canvas.parentNode;
    var centre = function () {
      if (stage.scrollWidth > stage.clientWidth + 4) stage.scrollLeft = canvas.offsetWidth * 0.62 - stage.clientWidth / 2;
    };
    centre();
    window.addEventListener("load", centre);
    setTimeout(function () { canvas.classList.add("is-in"); }, 80);
  }

  /* ---------- index + sections ---------- */
  var navList = document.querySelector("[data-concern-nav]");
  var host = document.querySelector("[data-concerns]");
  CONCERNS.forEach(function (c, i) {
    if (navList) {
      var li = el("li", "", '<a href="#' + c.id + '">' + c.name + "</a>");
      navList.appendChild(li);
    }
    if (!host) return;
    var s = el("section", "concern concern--" + c.id + (i % 2 ? " is-flip" : ""));
    s.id = c.id;
    s.setAttribute("aria-labelledby", c.id + "-t");
    s.innerHTML =
      '<header class="c-head"><h2 id="' + c.id + '-t">' + c.name + '</h2><p class="c-lead">' + c.lead + "</p></header>" +
      '<figure class="c-fig"><div class="shot"><img src="' + IMG + c.img + '" width="1920" height="1080" loading="lazy" decoding="async" alt="Macro di pelle: ' + c.sign.toLowerCase() + '"></div>' +
      '<figcaption class="tag" data-side="' + c.mark.side + '"><span>' + c.sign + "</span></figcaption></figure>" +
      '<div class="c-body">' +
      '<div class="c-text"><h3>Per chi è</h3><p>' + c.who + "</p><h3>Come lo trattiamo</h3><p>" + c.how + "</p></div>" +
      '<div class="c-side"><ul class="c-tech" aria-label="Tecniche">' + c.tech.map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ul>" +
      '<dl class="c-spec"><div><dt>Seduta</dt><dd>' + c.session + "</dd></div><div><dt>Percorso</dt><dd>" + c.cycle + "</dd></div><div><dt>Prezzo</dt><dd>" + c.price + " a seduta</dd></div></dl>" +
      '<p class="c-links"><a class="btn" href="/book/">Prenota una consulenza</a><a class="more" href="' + c.href + '">Scheda del trattamento</a></p></div>' +
      "</div>";
    host.appendChild(s);
    var shot = s.querySelector(".shot");
    var sv = svgEl("svg", { viewBox: "0 0 1600 900", "class": "marks", "aria-hidden": "true" });
    annotate(sv, c.mark, c.n * 11 + 5, 0);
    shot.appendChild(sv);
    var tag = s.querySelector(".tag");
    tag.style.setProperty("--x", (c.mark.to[0] / 16) + "%");
    tag.style.setProperty("--y", (c.mark.to[1] / 9) + "%");
  });

  /* ---------- draw the circles when a picture comes into view ---------- */
  var figs = document.querySelectorAll(".c-fig, [data-reveal]");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { threshold: 0.35 });
    figs.forEach(function (f) { io.observe(f); });
  } else {
    figs.forEach(function (f) { f.classList.add("is-in"); });
  }

  /* ---------- current section in the top bar ---------- */
  if (navList && "IntersectionObserver" in window) {
    var links = navList.querySelectorAll("a");
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (l) {
          if (l.getAttribute("href") === "#" + e.target.id) l.setAttribute("aria-current", "true");
          else l.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll(".concern").forEach(function (s) { spy.observe(s); });
  }

  var bar = document.querySelector("[data-bar]");
  if (bar) {
    var onScroll = function () { bar.classList.toggle("is-stuck", window.scrollY > window.innerHeight * 0.7); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }
})();
