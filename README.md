# La Terra – Registro presenze

**Versione 1.12** — 7 dicembre 2026

Il numero di versione è scritto anche nell'app, in fondo alla pagina:
«La Terra · Registro presenze — versione 1.12».
Serve a controllare quale versione è arrivata dopo un aggiornamento.

---

## I file di questo pacchetto

Vanno caricati tutti nella radice del repository **presenze** su GitHub
(Add file › Upload files, poi Commit changes).

| File | A cosa serve |
|---|---|
| `index.html` | **È l'app.** |
| `sw.js` | Fa funzionare l'app anche senza rete e la aggiorna (versione interna `presenze-1.12`). |
| `manifest.webmanifest` | Nome e icona dell'app sulla schermata Home. |
| `icona-192.png`, `icona-512.png`, `icona-mask-192.png`, `icona-mask-512.png` | Le icone. |
| `README.md` | Questo file. |

Nota: su GitHub c'è anche un vecchio file **`sw (1).js`** (versione 1.8,
nato da un caricamento doppio). L'app non lo usa: si può cancellare.

Dopo il caricamento: chiudi del tutto l'app, aspetta 10 minuti e riaprila.
In fondo alla pagina deve esserci «versione 1.12».

---

## Modifiche della versione 1.12

Va insieme all'**app autisti 1.22** e al **servizio notifiche 2.1**, che non cambiano.
Cambiano solo `index.html`, `sw.js` e questo README.

### Le presenze non spariscono più dallo schermo
Il 7 dicembre 2026 le presenze segnate (per esempio i riposi dell'8 dicembre) arrivavano
nell'archivio e sui telefoni degli autisti, ma dopo pochi secondi sparivano dall'app,
come se non fossero mai state messe.
- **Perché:** l'app scaricava tutte le presenze con una sola richiesta, ma l'archivio
  (Supabase) ne restituisce al massimo **1000 per volta** (impostazione «Max rows»). Con
  8 autisti segnati ogni giorno le 1000 righe si superano dopo circa quattro mesi: da lì
  in poi le presenze in più non arrivavano e l'app le toglieva dallo schermo.
  Nell'archivio c'erano tutte: **nessun dato è andato perso**.
- **Ora:** le presenze (e i pasti) si scaricano **a blocchi di 1000**, in un ordine fisso,
  finché non sono arrivate tutte quelle che l'archivio dice di avere. Funziona con
  qualunque valore di «Max rows».
- **Mai dati a metà:** se la rete cade durante lo scarico, o l'archivio risponde solo in
  parte, l'app non tocca niente di quello che ha e lo dice («Non allineato: archivio letto
  solo in parte…»); riprova al giro dopo.
- **Un segno messo mentre l'app si allinea resta sullo schermo** e parte da solo
  all'archivio subito dopo (prima spariva fino al giro successivo).
- In **Dipendenti › Telefono e computer insieme** accanto all'ultimo allineamento c'è quante presenze
  ha l'archivio, per esempio «Ultimo allineamento: oggi alle 17:30 · 1039 presenze
  nell'archivio».
- Il primo allineamento dopo l'aggiornamento riporta sullo schermo tutte le presenze
  che mancavano.
- Nessuna istruzione nuova in Supabase. Il file Excel per il commercialista non cambia
  (ma ora contiene di nuovo tutti i giorni).

### Prove fatte prima della consegna
Con un archivio simulato che si comporta come Supabase (limite di righe compreso):
47 controlli superati. Difetto riprodotto con la 1.11 (1039 presenze nell'archivio,
1000 sul dispositivo, segno che sparisce dopo l'allineamento); con la 1.12: tutte le
presenze, pagina dell'8 dicembre completa, riquadro «Non hanno ancora visto il giorno di
domani» giusto, ordine degli autisti come prima, segno messo e tolto, limite di 500 e di
300 righe, totale non leggibile, rete che cade a metà (dati intatti), presenze aggiunte o
tolte da un altro dispositivo durante lo scarico, segno messo durante lo scarico, primo
collegamento, archivio vuoto (rete di sicurezza), accesso scaduto, passaggio dalla 1.11
alla 1.12 sullo stesso dispositivo, telefono stretto.
Non provato: l'archivio vero e i dispositivi veri dell'ufficio.

---

## Modifiche della versione 1.11

Va insieme all'**app autisti 1.13** e al **servizio notifiche 1.8**.

### Chi ha visto il riposo o la rimessa di domani
Quando l'autista preme **OK** sull'animazione del riposo o della rimessa di
domani nella sua app, la conferma arriva qui entro un paio di minuti.
- **Pagina del giorno**, solo **da domani in poi** e solo per gli autisti che
  hanno l'app 1.13:
  - Riposo 🏡 in **bianco e nero** finché l'autista non preme OK, **a colori** dopo;
  - Rimessa **R** e riposo compensativo **RC** **grigi** finché non preme OK,
    **in grassetto** con il loro colore dopo.
- Oggi e i giorni passati restano come prima. Anche gli autisti senza l'app
  1.13 restano come prima.
- In cima alla pagina di **oggi** e di **domani**, un riquadro blu: «Non hanno
  ancora visto il giorno di domani: …», con il tasto **«Vai a domani»**.
- Toccando un autista: «Visto dall'autista … alle …» oppure «Non ancora visto
  dall'autista».
- **Foglio del mese** (Riepilogo): stessa regola per i giorni da domani in poi.
- Se si cambia un giorno già visto (per esempio da riposo a rimessa), torna
  grigio finché l'autista non preme di nuovo OK.
- Con l'app aperta le conferme si aggiornano da sole ogni 2 minuti, oltre che
  a ogni allineamento.
- Le conferme arrivano dalla tabella **impostazioni** dell'archivio (riga
  «visti_autisti», la scrive il servizio notifiche): **non serve nessuna
  istruzione nuova in Supabase**.
- Il file Excel per il commercialista non cambia.

---

## Modifiche della versione 1.10

- **Vista dal computer sistemata**: sugli schermi grandi (da 900 pixel in su)
  la pagina non è più decentrata. Le pagine strette (giorno, dipendenti,
  pasti, note) sono una colonna di 760 pixel al centro dello schermo, la barra
  delle schede in basso è centrata e larga quanto il contenuto, e i pulsanti
  non si allungano più su tutta la larghezza.
- **Riposi in rosso nel file Excel**: nel foglio mensile esportato i giorni
  di riposo sono scritti in rosso e in grassetto, così si vedono subito.
- Nessun altro cambiamento: il funzionamento sul telefono e il collegamento
  con l'App Autista restano come nella versione precedente.
