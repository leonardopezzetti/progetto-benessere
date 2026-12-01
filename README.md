# Progetto Benessere

Tre versioni del sito di Progetto Benessere, Estetica Dermatologica (Corso di Porta Nuova 2, Milano). Ogni sito sta nella sua cartella, con dentro tutte le sue sottocartelle.

| Sito | Cartella | Che cos'è |
|---|---|---|
| **Website Max** | [`website-max/`](website-max/) | Il sito completo: home, sei pagine trattamento, lo studio, contatti, prenotazione guidata. |
| **Website Minimal** | [`website-minimal/`](website-minimal/) | Una sola pagina, bianca ed essenziale. Un unico file `index.html`. |
| **Website Sketch** | [`website-sketch/`](website-sketch/) | Una sola pagina con grana fotografica e animazioni. Un unico file `index.html`. |

`index.html` in questa cartella è la pagina di partenza con i tre pulsanti.

## Come aprirli

Minimal e Sketch sono file singoli: basta aprire il loro `index.html` nel browser.

Website Max usa indirizzi che partono da `/`, quindi va servito con la sua cartella come radice:

    cd website-max
    python3 -m http.server 4173

e poi http://localhost:4173/ . Per lo stesso motivo non funziona se aperto da una sottocartella (ad esempio con GitHub Pages di questo repository): va pubblicato alla radice di un dominio. Online è pubblicato dal repository `leonardopezzetti.github.io`: https://leonardopezzetti.github.io/ . Stato, limiti e diritti delle immagini sono descritti in [`website-max/README.md`](website-max/README.md).

## Online (GitHub Pages)

- Website Max: https://leonardopezzetti.github.io/
- Website Minimal: https://leonardopezzetti.github.io/progetto-benessere/website-minimal/
- Website Sketch: https://leonardopezzetti.github.io/progetto-benessere/website-sketch/
- Pagina di partenza: https://leonardopezzetti.github.io/progetto-benessere/
