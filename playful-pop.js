/* =====================================================================
   PLAYFUL POP — il piccolo aiuto JavaScript da riusare nelle tue app
   ---------------------------------------------------------------------
   Cosa fa:
   1. TEMA CHIARO / SCURO: ricorda la scelta (localStorage) e la applica.
      Nel tuo HTML basta un pulsante così:
        <button type="button" class="pp-bottone-icona pp-cambia-tema" aria-label="Passa al tema scuro">
          <svg class="pp-luna" ...></svg>
          <svg class="pp-sole" ...></svg>
        </button>
      Lo script trova da solo tutti i pulsanti con la classe "pp-cambia-tema".
   2. AVVISO IN BASSO: PlayfulPop.avviso("Salvato!") mostra un messaggino per 3 secondi.

   Come si collega: in fondo al <body>, PRIMA del file dell'app:
     <script src="playful-pop.js"></script>
     <script src="app.js"></script>

   Consiglio: per evitare un "lampo" bianco quando la pagina si apre col tema scuro,
   copia anche il piccolo script dell'<head> che trovi in index.html (catalogo).
   ===================================================================== */

// Tutto sta dentro "PlayfulPop": così i nomi non si scontrano con quelli della tua app.
const PlayfulPop = (function () {
  // La chiave con cui salviamo il tema. Ogni app può cambiarla (es. "medicine-tema"):
  // basta scrivere <html data-chiave-tema="medicine-tema">.
  const chiave = document.documentElement.dataset.chiaveTema || "pp-tema";

  /* Che tema c'è adesso? "scuro" oppure "chiaro". */
  function temaAttuale() {
    return document.documentElement.dataset.tema === "scuro" ? "scuro" : "chiaro";
  }

  /*
    Il colore della barra del telefono, preso dalla variabile --pp-sfondo del tema.
    (Leggiamo la variabile e non lo sfondo della pagina: lo sfondo cambia piano piano
    con una transizione, e in quel momento avremmo letto ancora il colore vecchio.)
  */
  function aggiornaBarraTelefono() {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.content = getComputedStyle(document.documentElement).getPropertyValue("--pp-sfondo").trim();
    }
  }

  /* Aggiorna la descrizione dei pulsanti luna/sole (per i lettori vocali). */
  function aggiornaPulsanti() {
    const scuro = temaAttuale() === "scuro";
    for (const pulsante of document.querySelectorAll(".pp-cambia-tema")) {
      // data-testo-chiaro / data-testo-scuro permettono di tradurre i testi (es. in inglese).
      const testo = scuro
        ? (pulsante.dataset.testoChiaro || "Passa al tema chiaro")
        : (pulsante.dataset.testoScuro || "Passa al tema scuro");
      pulsante.setAttribute("aria-label", testo);
      pulsante.title = testo;
    }
  }

  /* Cambia tema e lo ricorda. */
  function impostaTema(tema) {
    if (tema === "scuro") {
      document.documentElement.dataset.tema = "scuro";
    } else {
      delete document.documentElement.dataset.tema;
    }
    try {
      localStorage.setItem(chiave, tema);
    } catch (errore) {
      // Se il browser non permette di salvare (navigazione privata), pazienza: il tema cambia lo stesso.
    }
    aggiornaPulsanti();
    aggiornaBarraTelefono();
  }

  /* All'avvio: tema salvato, altrimenti quello del telefono. */
  function avvia() {
    let salvato = null;
    try {
      salvato = localStorage.getItem(chiave);
    } catch (errore) {}
    const telefonoScuro = window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (salvato === "scuro" || (salvato === null && telefonoScuro)) {
      document.documentElement.dataset.tema = "scuro";
    }
    aggiornaPulsanti();
    aggiornaBarraTelefono();

    // Un solo "ascoltatore" per tutta la pagina: funziona anche per pulsanti aggiunti dopo.
    document.addEventListener("click", function (evento) {
      if (evento.target.closest(".pp-cambia-tema")) {
        impostaTema(temaAttuale() === "scuro" ? "chiaro" : "scuro");
      }
    });
  }

  /* L'avviso in basso: crea l'elemento la prima volta, poi lo riusa. */
  let elementoAvviso = null;
  let timerAvviso = null;
  function avviso(testo) {
    if (!elementoAvviso) {
      elementoAvviso = document.createElement("div");
      elementoAvviso.className = "pp-avviso";
      elementoAvviso.setAttribute("role", "status"); // i lettori vocali lo leggono da soli
      document.body.appendChild(elementoAvviso);
    }
    elementoAvviso.textContent = testo; // textContent: sicuro anche con testi scritti dall'utente
    elementoAvviso.classList.add("pp-visibile");
    clearTimeout(timerAvviso);
    timerAvviso = setTimeout(function () {
      elementoAvviso.classList.remove("pp-visibile");
    }, 3000);
  }

  avvia();

  // Le cose che le app possono usare: PlayfulPop.impostaTema("scuro"), PlayfulPop.avviso("Ciao")...
  return { temaAttuale: temaAttuale, impostaTema: impostaTema, avviso: avviso };
})();
