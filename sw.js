/* ============================================================
   La Terra – Registro presenze · VECCHIO INDIRIZZO SU GITHUB: CHIUSO
   L'App Presenze si è trasferita sul server dell'ufficio.

   Questo file prende il posto di quello dell'app (presenze-1.14).
   Quando un telefono o un computer con la vecchia app installata
   si collega, prende questo al posto del vecchio:
   - butta le copie della vecchia app tenute da parte;
   - tiene solo la pagina «L'App Presenze si è trasferita», così
     compare anche senza rete;
   - NON tocca i dati salvati sul dispositivo (presenze e modifiche
     non ancora inviate restano dove sono).
   ============================================================ */

const VERSIONE = 'presenze-trasferita-1';

const DA_TENERE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/favicon.ico',
  './icons/favicon-64.png',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
];

// Appena arriva, mette da parte la pagina nuova ed entra subito in servizio.
self.addEventListener('install', (evento) => {
  evento.waitUntil(
    caches.open(VERSIONE)
      .then((magazzino) => Promise.all(DA_TENERE.map((indirizzo) =>
        magazzino.add(new Request(indirizzo, { cache: 'reload' })).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

// Entrando in servizio butta tutte le copie della vecchia app.
self.addEventListener('activate', (evento) => {
  evento.waitUntil(
    caches.keys()
      .then((nomi) => Promise.all(nomi.filter((n) => n !== VERSIONE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (evento) => {
  const richiesta = evento.request;
  if (richiesta.method !== 'GET') return;
  if (new URL(richiesta.url).origin !== self.location.origin) return;   // altri siti: li gestisce il browser

  // Le pagine: si prova la rete; senza rete, sempre la pagina «si è trasferita».
  if (richiesta.mode === 'navigate') {
    evento.respondWith(
      fetch(richiesta).catch(() =>
        caches.match('./index.html').then((c) => c || caches.match('./')).then((c) => c || Response.error()))
    );
    return;
  }

  // Icone e scheda dell'app: la copia, se c'è; altrimenti la rete.
  evento.respondWith(caches.match(richiesta).then((c) => c || fetch(richiesta)));
});
