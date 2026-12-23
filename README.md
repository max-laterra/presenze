# La Terra – Registro presenze

**Versione 1.14** — 22 dicembre 2026

Il numero di versione è scritto anche nell'app, in fondo alla pagina:
«La Terra · Registro presenze — versione 1.14».
Serve a controllare quale versione è arrivata dopo un aggiornamento.

---

## I file di questo pacchetto

Vanno caricati tutti nella radice del repository **presenze** su GitHub
(Add file › Upload files, poi Commit changes). Dalla 1.13 c'è anche la **cartella
`caratteri`**: va trascinata intera nella pagina di GitHub insieme agli altri file
(il tasto «choose your files» non sceglie le cartelle; il trascinamento sì).

| File | A cosa serve |
|---|---|
| `index.html` | **È l'app.** |
| `sw.js` | Fa funzionare l'app anche senza rete e la aggiorna (versione interna `presenze-1.14`). |
| `caratteri/` | Dalla 1.13: il carattere dell'app (Archivo, 8 file `.woff2`), il foglio `caratteri.css` e la licenza `LICENZA.txt`. |
| `manifest.webmanifest` | Nome e icona dell'app sulla schermata Home. |
| `icona-192.png`, `icona-512.png`, `icona-mask-192.png`, `icona-mask-512.png` | Le icone. |
| `README.md` | Questo file. |

Nota: su GitHub c'è anche un vecchio file **`sw (1).js`** (versione 1.8,
nato da un caricamento doppio). L'app non lo usa: si può cancellare.

Dopo il caricamento: chiudi del tutto l'app, aspetta 10 minuti e riaprila.
In fondo alla pagina deve esserci «versione 1.14».

---

## Modifiche della versione 1.14

**L'app è di La Terra srl**: i fogli Excel e l'email al commercialista sono intestati «La Terra srl»
(prima «La Terra – Viaggi in pullman»). Il logo per ora resta quello di prima.

**Cancello della rimessa** (La Terra srl). Nuova scheda «Cancello» nella barra in basso. Si entra con il proprio
**nome e PIN** personali (li aggiunge l'amministratore sul server); poi due pagine:

- **Autorizzati**: i numeri che aprono il cancello chiamando la SIM del router RUT200. Fissi o temporanei
  (24 ore, 48 ore, «Fino al…»), «Prolunga», «Revoca subito», data dell'informativa firmata, note. Le righe non
  si cancellano mai; stato Attivo / Programmato / Scaduto / Revocato e «sul cancello: aggiornato / in attesa».
  In fondo: registro delle modifiche e «Rigenera chiave».
- **Registro**: ogni movimento del cancello (aperture, tentativi negati, numeri nascosti, messaggi del router),
  con riepilogo di oggi, filtri (periodo, tipo, autista, numero), **Esporta Excel** ed **Esporta PDF**
  con l'intestazione «La Terra srl – Cancello della rimessa».

Elenco e registro **non stanno nell'archivio online**: stanno sul server dell'ufficio (guardiano 1.6), che li
dà solo a chi entra con nome e PIN. L'indirizzo del guardiano non è scritto nell'app: lo scrive lo script di
installazione nel file `server-ufficio.json`. Per questo la scheda funziona solo con l'app aperta
**dal server dell'ufficio** (in ufficio o con la VPN). Sulla copia di GitHub la scheda «Cancello» non compare
e il resto dell'app funziona come prima.

**Nuova icona** (icone La Terra 1.1, cartella `presenze`): le icone stanno nella cartella **`icons`**
(icon-192, icon-512, icon-maskable-192, icon-maskable-512, apple-touch-icon, favicon). Nel manifest il nome breve
diventa «presenze». Su GitHub si possono cancellare i quattro file vecchi `icona-192.png`, `icona-512.png`,
`icona-mask-192.png`, `icona-mask-512.png`: l'app non li usa più.

Altre modifiche: in `sw.js` le risposte del server dell'ufficio e `/api/stato` non si tengono mai da parte
(come già quelle dell'archivio). Nuovo indirizzo `/api/stato` (nome e versione, per le prove del server). Nessuna istruzione nuova in Supabase; presenze, riepilogo, crocette e file Excel per il
commercialista non cambiano.

Cambiano `index.html`, `sw.js`, `manifest.webmanifest` e questo README; si aggiunge la cartella `icons`.

---

## Modifiche della versione 1.13

Si può caricare quando si vuole: non dipende dall'agenda, dall'app autisti e dal servizio
notifiche, che non cambiano. Cambiano `index.html`, `sw.js`, questo README e si
aggiunge la cartella `caratteri`. Nessuna istruzione nuova in Supabase; i dati, il file
Excel per il commercialista e il funzionamento restano come prima.

### Il carattere sta dentro l'app (niente più Google Fonts)
- Fino alla 1.12 il carattere dell'app (Archivo) arrivava da Google Fonts: a ogni apertura
  il telefono o il computer chiedeva il carattere a Google, che vedeva l'indirizzo internet
  del dispositivo. Ora il carattere è nella cartella `caratteri` dell'app: l'app non chiede
  più niente a Google.
- Il carattere si salva anche nella copia per l'uso senza rete: senza internet l'app si apre
  con il suo carattere (prima usava quello del telefono).
- Il secondo carattere che arrivava da Google (Carlito) non era usato da nessuna parte ed è
  stato tolto.

### Protezione della pagina (CSP)
- La pagina esegue **solo il suo codice**: un nome o una nota con dentro del codice (per
  esempio scritti apposta da qualcuno) non può far partire niente.
- La pagina non carica niente da altri siti; i dati vanno solo a indirizzi **https**
  (l'archivio online e l'indirizzo per l'invio impostati nell'app).
- Per chi modifica il file: il codice tra `<script>` e `</script>` è riconosciuto da
  un'impronta scritta in cima alla pagina. Se si cambia anche una sola lettera del codice,
  l'impronta va rifatta, altrimenti l'app resta bianca.

### Prove fatte prima della consegna
Le stesse prove della 1.12, rifatte sulla 1.13 con la protezione accesa (62 controlli
superati): tutte le presenze a blocchi, pagina del giorno completa, segni messi e tolti,
rete che cade a metà, primo collegamento, accesso scaduto, telefono stretto. In più:
carattere Archivo caricato dalla cartella dell'app e nessuna richiesta ad altri siti;
nessuna violazione della protezione; copia di sicurezza scaricata; codice infilato nel nome
di un autista che non parte; aggiornamento 1.12 → 1.13 come su GitHub (la copia vecchia
per l'uso senza rete viene tolta, quella nuova ha i caratteri) e app aperta senza rete.
Non provato: GitHub vero, l'archivio vero e i dispositivi veri dell'ufficio.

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
