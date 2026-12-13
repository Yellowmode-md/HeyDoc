/*
  ============================================================
  APP.JS — I miei appuntamenti
  ============================================================
  Le parti del file:
    0. le lingue (italiano e inglese);
    1. i dati (gli appuntamenti, nel localStorage);
    2. l'archivio delle ricette (foto e PDF, in IndexedDB);
    3. le date (piccole funzioni di aiuto);
    4. il disegno delle tre pagine;
    5. il modulo per aggiungere / modificare;
    6. ricette, domande, calendario, copia dei dati;
    7. l'avvio.
*/


/* ============================================================
   0. LE LINGUE (italiano e inglese)
   ============================================================
   TESTI è un "dizionario" (come in Medicine): per ogni lingua c'è un elenco di frasi,
   ognuna con un nome (la "chiave"). Nell'HTML i testi fissi hanno data-testo="chiave",
   e la funzione t("chiave") restituisce la frase nella lingua scelta.
   I pezzi tra graffe, es. {n}, sono "buchi" che t() riempie con un valore.
   Per correggere una frase basta cambiarla qui.
*/
const TESTI = {
  it: {
    nomeApp: "I miei appuntamenti",
    lingua: "Lingua",
    temaScuro: "Passa al tema scuro",
    temaChiaro: "Passa al tema chiaro",
    menuPrincipale: "Menu principale",
    menuAgenda: "Agenda",
    menuPrenotare: "Da prenotare",
    menuPassati: "Passati",
    chiudi: "Chiudi",

    // Le tre pagine
    titoloAgenda: 'La tua <span class="pp-sottolinea">agenda</span>',
    vuotoAgenda: "<strong>Nessun appuntamento in arrivo.</strong><br>Aggiungi una visita che hai già prenotato.",
    aggiungiAppuntamento: "Aggiungi appuntamento",
    ricordatiPrenotare: "Ricordati di prenotare",
    toccaMascotte: "Tocca la mascotte per un'altra frase",
    titoloPrenotare: 'Da <span class="pp-sottolinea">prenotare</span>',
    introPrenotare: "Visite ed esami che devi ancora prenotare, con la loro ricetta e la data entro cui farli.",
    vuotoPrenotare: "<strong>Niente da prenotare.</strong><br>Quando il medico ti dà una ricetta, aggiungila qui.",
    aggiungiDaPrenotare: "Aggiungi da prenotare",
    titoloPassati: '<span class="pp-sottolinea">Passati</span>',
    introPassati: "Da qui puoi programmare il prossimo controllo di una visita già fatta.",
    vuotoPassati: "Qui compariranno gli appuntamenti già passati.",
    tuoiDati: "I tuoi dati",
    spiegaDati: "Appuntamenti e ricette sono salvati solo su questo telefono. Ogni tanto salvane una copia: così non li perdi se cambi telefono o cancelli i dati del browser.",
    salvaCopia: "Salva una copia",
    caricaCopia: "Carica una copia",

    // Le schede
    oggi: "Oggi",
    domani: "Domani",
    ieri: "Ieri",
    traGiorni: "Tra {n} giorni",
    traSettimane: "Tra {n} settimane",
    traMesi: "Tra {n} mesi",
    giorniFa: "{n} giorni fa",
    mesiFa: "{n} mesi fa",
    ritardoGiorni: "In ritardo di {n} giorni",
    ritardoGiorno: "In ritardo di 1 giorno",
    entroOggi: "Entro oggi",
    entroDomani: "Entro domani",
    entroBlocco: "entro",
    daFareEntro: "Da fare entro {data}",
    alleOre: " · ore {ora}",
    prioritaRiga: "Priorità {codice} ({nome}, {tempo})",
    giorniN: "{n} giorni",
    ricettaDel: "ricetta del {data}",
    copia: "Copia",
    codiceCopiato: "Codice della ricetta copiato",
    lhoPrenotato: "L'ho prenotato",
    nelCalendario: "Aggiungi al calendario",
    nelCalendarioVoce: "Aggiungi {titolo} al calendario",
    prossimoControllo: "Prossimo controllo",
    modificaVoce: "Modifica {titolo}",
    promemoriaEntro: "{quando} · entro {data}",
    senzaData: "Senza una data",
    apriFile: "Apri {nome}",
    etichettaFoto: "Foto",
    togliFile: "Togli {nome}",

    // Nei Passati: com'è andata?
    comeAndata: "Com'è andata?",
    effettuato: "Effettuato",
    annullato: "Annullato",
    rimettiDaPrenotare: "Rimetti da prenotare",
    domandaAnnullato: "«{titolo}» è stato annullato. Vuoi spostarlo tra quelli da prenotare, per prenotarlo di nuovo?",
    siSposta: "Sì, spostalo",
    noLascia: "No, lascialo qui",
    spostatoPrenotare: "«{titolo}» spostato in Da prenotare",

    // Le priorità della ricetta
    prioritaU: "urgente",
    prioritaB: "breve",
    prioritaD: "differibile",
    prioritaP: "programmata",

    // Il modulo
    nuovoAppuntamento: "Nuovo appuntamento",
    modificaAppuntamento: "Modifica appuntamento",
    prenotatoQuando: "Prenotato! Quando è?",
    giaPrenotatoDomanda: "È già prenotato?",
    giaPrenotato: "Già prenotato",
    tipoVisita: 'Che tipo di visita? <span class="facoltativo">(facoltativo)</span>',
    nomeVisita: "Nome della visita o dell'esame",
    esNomeVisita: "Es. Visita cardiologica, Ecografia…",
    giorno: "Giorno",
    ora: "Ora",
    luogo: "Dove",
    esLuogo: "Es. Ospedale San Paolo, via Rossi 1, Milano",
    aiutoLuogo: "Il nome e, se puoi, l'indirizzo: dalla scheda lo apri nella mappa.",
    altriDettagli: 'Reparto e medico <span class="facoltativo">(facoltativi)</span>',
    oreSolo: "ore {ora}",
    apriMappa: "Apri {luogo} nella mappa",
    reparto: 'Reparto o ambulatorio <span class="facoltativo">(facoltativo)</span>',
    esReparto: "Es. Ambulatorio 3, piano 2",
    medico: 'Medico <span class="facoltativo">(facoltativo)</span>',
    esMedico: "Es. Dott.ssa Rossi",
    prioritaRicetta: 'Priorità scritta sulla ricetta <span class="facoltativo">(facoltativa)</span>',
    nessuna: "Nessuna",
    ore72: "72 ore",
    giorni10: "10 giorni",
    giorni30: "30 giorni",
    giorni60: "60 giorni",
    giorni3060: "30 / 60 giorni",
    giorni120: "120 giorni",
    haiRicetta: "Hai già la ricetta?",
    aiutoSenzaRicetta: "Se non ce l'hai, nel promemoria ti ricordo di chiederla al medico.",
    aiutoEntroLibero: "Facoltativo: scrivi entro quando dovresti farlo, per esempio per un controllo periodico.",
    chiediRicetta: "Chiedi la ricetta al medico",
    hoLaRicetta: "Ho la ricetta",
    categoriaDomanda: "È una visita o un esame?",
    categoriaVisita: "Visita",
    categoriaEsame: "Esame strumentale",
    dataRicetta: "Data della ricetta",
    entroIl: "Da fare entro il",
    aiutoEntro: "Se scegli la priorità, la data si calcola da sola contando dalla data della ricetta: U 72 ore, B 10 giorni, D 30 giorni per le visite e 60 per gli esami strumentali, P 120 giorni. Puoi sempre cambiarla: verifica i tempi con il CUP. Per un controllo periodico scrivi tu quando dovresti farlo.",
    nre: 'Codice della ricetta (NRE) <span class="facoltativo">(facoltativo)</span>',
    ricettaDocumenti: "Ricetta e documenti",
    caricaFoto: "Carica foto o PDF",
    note: 'Note <span class="facoltativo">(facoltative)</span>',
    esNote: "Es. A digiuno, portare le analisi vecchie…",
    salva: "Salva",
    eliminaAppuntamento: "Elimina appuntamento",
    erroreTitolo: "Scrivi che visita o esame è.",
    erroreGiorno: "Scegli il giorno dell'appuntamento.",
    erroreMemoria: "Non riesco a salvare la ricetta: forse la memoria del telefono è piena.",
    modificheSalvate: "Modifiche salvate",

    // Le domande e gli avvisi
    domandaElimina: "Vuoi eliminare «{titolo}» e le sue ricette? Non si può annullare.",
    elimina: "Elimina",
    annulla: "Annulla",
    eliminato: "«{titolo}» eliminato",
    fileMancante: "Questo file non c'è su questo telefono",
    fotoDi: "Foto: {nome}",
    documentoPdf: "Documento PDF: tocca «Apri» per leggerlo",
    apri: "Apri",
    scarica: "Scarica",
    domandaControllo: "Quando dovresti rifare «{titolo}»? Gli intervalli contano dalla visita di {data}. La aggiungo a quelle da prenotare.",
    quandoControllo: "Quando?",
    altroIntervallo: "Altro intervallo",
    dataPrecisa: "Data precisa",
    traQuanti: "Tra quanti",
    unita: "Settimane, mesi o anni",
    settimane: "settimane",
    mesi: "mesi",
    anni: "anni",
    anteprimaControllo: "Da fare entro {data} ({quando})",
    erroreControlloVuoto: "Scegli quando fare il controllo.",
    erroreControlloPrima: "Il controllo deve essere dopo la visita di {data}.",
    aggiungiControllo: "Aggiungi a Da prenotare",
    controlloDopo: "Controllo dopo la visita del {data}",
    controlloPeriodico: "Controllo periodico",
    controlloInProgramma: "Prossimo controllo da prenotare entro {data}",
    tra1Mese: "Tra 1 mese",
    tra3Mesi: "Tra 3 mesi",
    tra6Mesi: "Tra 6 mesi",
    tra1Anno: "Tra 1 anno",
    ricettaNre: "Ricetta NRE {nre}",
    copiaSalvata: "Copia salvata",
    copiaNonSalvata: "Copia non salvata",
    copiaScaricata: "Controlla che la copia sia tra i tuoi download",
    copiaNonValida: "Questo file non è una copia di I miei appuntamenti",
    domandaCarica: "Vuoi sostituire tutti i dati con quelli della copia? Appuntamenti nella copia: {n}.",
    carica: "Carica",
    ricetteNonCaricate: "Non sono riuscita a caricare tutte le ricette",
    copiaCaricata: "Copia caricata",

    // La mascotte (le virgolette intorno alle frasi, poi le frasi)
    citazione: "«{frase}»",
    frasi: [
      "C'era una volta una persona puntuale. Questa non è la sua storia.",
      "Dottor Jekyll e Mister… Ritardo.",
      "Siamo tutti un po' fuori prescrizione.",
      "Dottore, dottore, ho un appuntamento con il destino!",
      "Il tempo è relativo. La sala d'attesa un po' meno.",
      "C'è posta per te! No, è solo il promemoria.",
      "Dottore, ho un problema con la memoria. Da quanto? Da quanto cosa?",
      "Il medico è sempre in mezzo ai… controlli.",
      "Chi dorme non piglia appuntamenti. Chi dimentica nemmeno."
    ],
    frasiFesta: [
      "Segnato! Ci penso io a ricordartelo.",
      "Fatto! Il calendario ringrazia.",
      "Un appuntamento in più, un pensiero in meno.",
      "Annotato con la mia penna migliore!"
    ],
    festaPrenotato: "Prenotato! Missione compiuta.",
    festaPromemoria: "Promemoria segnato! Ti ricordo io di prenotare.",
    festaControllo: "Segnato! Il prossimo controllo è entro {data}.",

    // I tipi di visita: il nome sulla piastrella e il nome della visita che scriviamo da soli
    tipi: {
      cardiologo:   ["Cardiologo", "Visita cardiologica"],
      dermatologo:  ["Dermatologo", "Visita dermatologica"],
      colonscopia:  ["Colonscopia", "Colonscopia"],
      gastroscopia: ["Gastroscopia", "Gastroscopia"],
      oculista:     ["Oculista", "Visita oculistica"],
      dentista:     ["Dentista", "Dentista"],
      ginecologo:   ["Ginecologo", "Visita ginecologica"],
      ortopedico:   ["Ortopedico", "Visita ortopedica"],
      analisi:      ["Analisi", "Analisi del sangue"],
      ecografia:    ["Ecografia", "Ecografia"],
      neurologo:    ["Neurologo", "Visita neurologica"],
      otorino:      ["Otorino", "Visita otorinolaringoiatrica"],
      tac:          ["TAC", "TAC"],
      risonanza:    ["Risonanza", "Risonanza magnetica"],
      pet:          ["PET", "PET"],
      altro:        ["Altro", ""]
    }
  },

  en: {
    nomeApp: "My appointments",
    lingua: "Language",
    temaScuro: "Switch to dark theme",
    temaChiaro: "Switch to light theme",
    menuPrincipale: "Main menu",
    menuAgenda: "Diary",
    menuPrenotare: "To book",
    menuPassati: "Past",
    chiudi: "Close",

    titoloAgenda: 'Your <span class="pp-sottolinea">diary</span>',
    vuotoAgenda: "<strong>No upcoming appointments.</strong><br>Add a visit you have already booked.",
    aggiungiAppuntamento: "Add appointment",
    ricordatiPrenotare: "Remember to book",
    toccaMascotte: "Tap the mascot for another line",
    titoloPrenotare: 'To <span class="pp-sottolinea">book</span>',
    introPrenotare: "Visits and tests you still have to book, with their prescription and the date to do them by.",
    vuotoPrenotare: "<strong>Nothing to book.</strong><br>When your doctor gives you a prescription, add it here.",
    aggiungiDaPrenotare: "Add one to book",
    titoloPassati: '<span class="pp-sottolinea">Past</span>',
    introPassati: "From here you can plan the next check-up for a visit you've already had.",
    vuotoPassati: "Your past appointments will show up here.",
    tuoiDati: "Your data",
    spiegaDati: "Appointments and prescriptions are saved only on this phone. Save a copy now and then, so you don't lose them if you change phone or clear the browser data.",
    salvaCopia: "Save a copy",
    caricaCopia: "Load a copy",

    oggi: "Today",
    domani: "Tomorrow",
    ieri: "Yesterday",
    traGiorni: "In {n} days",
    traSettimane: "In {n} weeks",
    traMesi: "In {n} months",
    giorniFa: "{n} days ago",
    mesiFa: "{n} months ago",
    ritardoGiorni: "{n} days late",
    ritardoGiorno: "1 day late",
    entroOggi: "By today",
    entroDomani: "By tomorrow",
    entroBlocco: "by",
    daFareEntro: "To do by {data}",
    alleOre: " · at {ora}",
    prioritaRiga: "Priority {codice} ({nome}, {tempo})",
    giorniN: "{n} days",
    ricettaDel: "prescription of {data}",
    copia: "Copy",
    codiceCopiato: "Prescription code copied",
    lhoPrenotato: "I've booked it",
    nelCalendario: "Add to calendar",
    nelCalendarioVoce: "Add {titolo} to your calendar",
    prossimoControllo: "Next check-up",
    modificaVoce: "Edit {titolo}",
    promemoriaEntro: "{quando} · by {data}",
    senzaData: "No date yet",
    apriFile: "Open {nome}",
    etichettaFoto: "Photo",
    togliFile: "Remove {nome}",

    comeAndata: "How did it go?",
    effettuato: "Done",
    annullato: "Cancelled",
    rimettiDaPrenotare: "Back to To book",
    domandaAnnullato: "“{titolo}” was cancelled. Move it to the ones to book, so you can book it again?",
    siSposta: "Yes, move it",
    noLascia: "No, leave it here",
    spostatoPrenotare: "“{titolo}” moved to To book",

    prioritaU: "urgent",
    prioritaB: "short",
    prioritaD: "deferrable",
    prioritaP: "scheduled",

    nuovoAppuntamento: "New appointment",
    modificaAppuntamento: "Edit appointment",
    prenotatoQuando: "Booked! When is it?",
    giaPrenotatoDomanda: "Is it already booked?",
    giaPrenotato: "Already booked",
    tipoVisita: 'What kind of visit? <span class="facoltativo">(optional)</span>',
    nomeVisita: "Name of the visit or test",
    esNomeVisita: "E.g. Cardiology visit, Ultrasound…",
    giorno: "Day",
    ora: "Time",
    luogo: "Where",
    esLuogo: "E.g. St Paul's Hospital, 1 Rossi Street, Milan",
    aiutoLuogo: "The name and, if you can, the address: you can open it in maps from the card.",
    altriDettagli: 'Department and doctor <span class="facoltativo">(optional)</span>',
    oreSolo: "at {ora}",
    apriMappa: "Open {luogo} in maps",
    reparto: 'Department or room <span class="facoltativo">(optional)</span>',
    esReparto: "E.g. Room 3, 2nd floor",
    medico: 'Doctor <span class="facoltativo">(optional)</span>',
    esMedico: "E.g. Dr Rossi",
    prioritaRicetta: 'Priority on the prescription <span class="facoltativo">(optional)</span>',
    nessuna: "None",
    ore72: "72 hours",
    giorni10: "10 days",
    giorni30: "30 days",
    giorni60: "60 days",
    giorni3060: "30 / 60 days",
    giorni120: "120 days",
    haiRicetta: "Do you already have the prescription?",
    aiutoSenzaRicetta: "If you don't, the reminder will tell you to ask your doctor for it.",
    aiutoEntroLibero: "Optional: write when you should have it by, for example for a routine check-up.",
    chiediRicetta: "Ask your doctor for the prescription",
    hoLaRicetta: "I have the prescription",
    categoriaDomanda: "Is it a visit or a test?",
    categoriaVisita: "Visit",
    categoriaEsame: "Diagnostic test",
    dataRicetta: "Prescription date",
    entroIl: "To do by",
    aiutoEntro: "If you pick the priority, the date works itself out, counting from the prescription date: U 72 hours, B 10 days, D 30 days for visits and 60 for diagnostic tests, P 120 days. You can always change it: check the times with your booking centre. For a routine check-up, write when you should have it.",
    nre: 'Prescription code (NRE) <span class="facoltativo">(optional)</span>',
    ricettaDocumenti: "Prescription and documents",
    caricaFoto: "Add photo or PDF",
    note: 'Notes <span class="facoltativo">(optional)</span>',
    esNote: "E.g. Fasting, bring old test results…",
    salva: "Save",
    eliminaAppuntamento: "Delete appointment",
    erroreTitolo: "Write which visit or test it is.",
    erroreGiorno: "Pick the day of the appointment.",
    erroreMemoria: "I can't save the prescription: the phone's storage may be full.",
    modificheSalvate: "Changes saved",

    domandaElimina: "Delete “{titolo}” and its prescriptions? This can't be undone.",
    elimina: "Delete",
    annulla: "Cancel",
    eliminato: "“{titolo}” deleted",
    fileMancante: "This file isn't on this phone",
    fotoDi: "Photo: {nome}",
    documentoPdf: "PDF document: tap “Open” to read it",
    apri: "Open",
    scarica: "Download",
    domandaControllo: "When should you have “{titolo}” again? Intervals count from the visit on {data}. I'll add it to the ones to book.",
    quandoControllo: "When?",
    altroIntervallo: "Other interval",
    dataPrecisa: "Exact date",
    traQuanti: "In how many",
    unita: "Weeks, months or years",
    settimane: "weeks",
    mesi: "months",
    anni: "years",
    anteprimaControllo: "To do by {data} ({quando})",
    erroreControlloVuoto: "Choose when to have the check-up.",
    erroreControlloPrima: "The check-up must be after the visit on {data}.",
    aggiungiControllo: "Add to To book",
    controlloDopo: "Check-up after the visit of {data}",
    controlloPeriodico: "Routine check-up",
    controlloInProgramma: "Next check-up to book by {data}",
    tra1Mese: "In 1 month",
    tra3Mesi: "In 3 months",
    tra6Mesi: "In 6 months",
    tra1Anno: "In 1 year",
    ricettaNre: "Prescription NRE {nre}",
    copiaSalvata: "Copy saved",
    copiaNonSalvata: "Copy not saved",
    copiaScaricata: "Check that the copy is in your downloads",
    copiaNonValida: "This file isn't a copy of My appointments",
    domandaCarica: "Replace all your data with the copy's? Appointments in the copy: {n}.",
    carica: "Load",
    ricetteNonCaricate: "I couldn't load all the prescriptions",
    copiaCaricata: "Copy loaded",

    citazione: "“{frase}”",
    frasi: [
      "Once upon a time there was a punctual person. This is not their story.",
      "Dr Jekyll and Mr… Late.",
      "We're all a little off-prescription.",
      "Doctor, doctor, I've got an appointment with destiny!",
      "Time is relative. The waiting room, less so.",
      "You've got mail! Oh no, it's just the reminder.",
      "Doctor, I have a memory problem. Since when? Since when what?",
      "An apple a day keeps the doctor away. A reminder keeps you on time.",
      "The early bird gets the appointment. The forgetful one, not even the worm."
    ],
    frasiFesta: [
      "Noted! I'll remind you, don't worry.",
      "Done! The calendar says thanks.",
      "One more appointment, one less worry.",
      "Written down with my best pen!"
    ],
    festaPrenotato: "Booked! Mission accomplished.",
    festaPromemoria: "Reminder saved! I'll remind you to book it.",
    festaControllo: "Noted! The next check-up is due by {data}.",

    tipi: {
      cardiologo:   ["Cardiologist", "Cardiology visit"],
      dermatologo:  ["Dermatologist", "Dermatology visit"],
      colonscopia:  ["Colonoscopy", "Colonoscopy"],
      gastroscopia: ["Gastroscopy", "Gastroscopy"],
      oculista:     ["Eye doctor", "Eye exam"],
      dentista:     ["Dentist", "Dentist"],
      ginecologo:   ["Gynaecologist", "Gynaecology visit"],
      ortopedico:   ["Orthopaedist", "Orthopaedic visit"],
      analisi:      ["Blood test", "Blood test"],
      ecografia:    ["Ultrasound", "Ultrasound"],
      neurologo:    ["Neurologist", "Neurology visit"],
      otorino:      ["ENT", "ENT visit"],
      tac:          ["CT scan", "CT scan"],
      risonanza:    ["MRI", "MRI scan"],
      pet:          ["PET scan", "PET scan"],
      altro:        ["Other", ""]
    }
  }
};

/* Per le date: "it-IT" scrive "martedì 15 dicembre", "en-GB" scrive "Tuesday 15 December". */
const FORMATO_DATE = { it: "it-IT", en: "en-GB" };

/* La lingua scelta: la ricordiamo nel localStorage. All'inizio è l'italiano. */
const CHIAVE_LINGUA = "appuntamenti-lingua";
let lingua = localStorage.getItem(CHIAVE_LINGUA) === "en" ? "en" : "it";

/*
  Restituisce la frase con quella chiave, nella lingua scelta.
  "valori" (facoltativo) contiene i valori con cui riempire i buchi {…}.
*/
function t(chiave, valori) {
  let testo = TESTI[lingua][chiave];
  if (valori) {
    for (const nome in valori) {
      // replaceAll sostituisce TUTTE le volte che compare, es. "{n}" → "5".
      testo = testo.replaceAll("{" + nome + "}", valori[nome]);
    }
  }
  return testo;
}


/* ============================================================
   1. I DATI
   ============================================================
   Ogni appuntamento è un oggetto così:
   {
     id: "lq3k9x2ab",            ← codice unico
     stato: "prenotato",         ← "prenotato" oppure "da-prenotare"
     titolo: "Visita cardiologica",
     data: "2026-12-15", ora: "09:30",       ← solo se è prenotato
     luogo: "Ospedale San Paolo", reparto: "Ambulatorio 3", medico: "Dott.ssa Rossi",
     dataRicetta: "2026-12-01", priorita: "D", entro: "2026-12-31",   ← per quelli da prenotare
     nre: "1200A...",            ← il codice della ricetta elettronica
     note: "A digiuno",
     esito: "effettuato",        ← solo per i passati: "effettuato", "annullato" o niente (non ancora segnato)
     categoria: "visita",        ← "visita" o "esame" (per la priorità D: 30 o 60 giorni)
     controlloDi: "lq3k...",     ← solo per i controlli: l'id della visita da cui sono nati
     allegati: [ { id: "...", nome: "ricetta.jpg", tipo: "image/jpeg" } ]  ← i file veri stanno in IndexedDB
   }
*/
const CHIAVE_DATI = "appuntamenti-dati";

/* Legge gli appuntamenti salvati (o una lista vuota la prima volta). */
function caricaAppuntamenti() {
  try {
    const dati = JSON.parse(localStorage.getItem(CHIAVE_DATI) || "[]");
    return Array.isArray(dati) ? dati : [];
  } catch (errore) {
    return [];
  }
}
let appuntamenti = caricaAppuntamenti();

/* Salva gli appuntamenti (il localStorage conserva solo testo: JSON.stringify li trasforma). */
function salvaAppuntamenti() {
  localStorage.setItem(CHIAVE_DATI, JSON.stringify(appuntamenti));
}

/* Un codice unico: l'ora attuale + qualche lettera a caso. */
function nuovoId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function trovaAppuntamento(id) {
  return appuntamenti.find(function (a) { return a.id === id; });
}

/*
  Le priorità scritte sulle ricette, con i giorni entro cui va fatta la prestazione (i nomi stanno in TESTI).
  La D ha due valori: 30 giorni per le visite, 60 per gli esami strumentali.
  ATTENZIONE: sono i tempi che usavamo già nell'app (pastiglie e testo di aiuto): vanno confermati
  con le regole della tua Regione / del CUP. Se cambiano, basta correggere i numeri qui.
*/
const PRIORITA = {
  U: { giorni: 3 },                  // 72 ore
  B: { giorni: 10 },
  D: { giorni: 30, giorniEsame: 60 },
  P: { giorni: 120 }
};
/* Quanti giorni ha una priorità; per la D dipende se è una visita o un esame. */
function giorniPriorita(codice, categoria) {
  const p = PRIORITA[codice];
  if (!p) return null;
  return categoria === "esame" && p.giorniEsame ? p.giorniEsame : p.giorni;
}
/* Visita o esame? Se non l'hai scelto tu, lo deduciamo dal tipo (es. Colonscopia = esame). */
function categoriaDi(a) {
  if (a.categoria) return a.categoria;
  return TIPI[a.tipo] && TIPI[a.tipo].esame ? "esame" : "visita";
}


/* ============================================================
   2. L'ARCHIVIO DELLE RICETTE (IndexedDB)
   ============================================================
   Le foto e i PDF sono troppo "pesanti" per il localStorage (che tiene pochi MB),
   quindi li mettiamo in IndexedDB: un archivio più grande, sempre dentro il browser.
   Funziona con le "Promise": operazioni che finiscono un po' dopo (await aspetta che finiscano).
*/
let promessaArchivio = null;

/* Apre l'archivio (la prima volta lo crea). */
function apriArchivio() {
  if (!promessaArchivio) {
    promessaArchivio = new Promise(function (risolvi, rifiuta) {
      const richiesta = indexedDB.open("appuntamenti-file", 1);
      richiesta.onupgradeneeded = function () {
        richiesta.result.createObjectStore("file"); // un "cassetto" chiamato "file"
      };
      richiesta.onsuccess = function () { risolvi(richiesta.result); };
      richiesta.onerror = function () { rifiuta(richiesta.error); };
    });
  }
  return promessaArchivio;
}

/* Esegue un'operazione sul cassetto "file" e aspetta che sia finita. */
function operazioneArchivio(modo, azione) {
  return apriArchivio().then(function (archivio) {
    return new Promise(function (risolvi, rifiuta) {
      const transazione = archivio.transaction("file", modo);
      const richiesta = azione(transazione.objectStore("file"));
      transazione.oncomplete = function () { risolvi(richiesta.result); };
      transazione.onerror = function () { rifiuta(transazione.error); };
      transazione.onabort = function () { rifiuta(transazione.error); };
    });
  });
}
function salvaFile(id, dato) { return operazioneArchivio("readwrite", function (c) { return c.put(dato, id); }); }
function leggiFile(id) { return operazioneArchivio("readonly", function (c) { return c.get(id); }); }
function eliminaFile(id) { return operazioneArchivio("readwrite", function (c) { return c.delete(id); }); }
function svuotaArchivio() { return operazioneArchivio("readwrite", function (c) { return c.clear(); }); }


/* ============================================================
   3. LE DATE
   ============================================================
   Le date le scriviamo come testo "anno-mese-giorno" (es. "2026-12-15"):
   così si confrontano facilmente ("2026-12-14" < "2026-12-15").
*/
function testoData(data) {
  const mese = String(data.getMonth() + 1).padStart(2, "0"); // i mesi partono da 0
  const giorno = String(data.getDate()).padStart(2, "0");
  return data.getFullYear() + "-" + mese + "-" + giorno;
}
function dataDaTesto(testo) {
  const parti = testo.split("-");
  return new Date(Number(parti[0]), Number(parti[1]) - 1, Number(parti[2]));
}
function oggi() {
  return testoData(new Date());
}
/* Quanti giorni passano da una data all'altra (negativo se "a" è prima di "da"). */
function giorniTra(da, a) {
  return Math.round((dataDaTesto(a) - dataDaTesto(da)) / 86400000); // 86400000 = millisecondi in un giorno
}
function spostaGiorni(testo, quanti) {
  const data = dataDaTesto(testo);
  data.setDate(data.getDate() + quanti);
  return testoData(data);
}
/* Sposta di qualche mese, senza "sforare" (31 gennaio + 1 mese = 28 febbraio). */
function spostaMesi(testo, quanti) {
  const data = dataDaTesto(testo);
  const giorno = data.getDate();
  data.setDate(1);
  data.setMonth(data.getMonth() + quanti);
  const ultimoDelMese = new Date(data.getFullYear(), data.getMonth() + 1, 0).getDate();
  data.setDate(Math.min(giorno, ultimoDelMese));
  return testoData(data);
}
/* Scrive una data nella lingua scelta, con le opzioni che vogliamo (giorno, mese, anno...). */
function formatta(testo, opzioni) {
  return dataDaTesto(testo).toLocaleDateString(FORMATO_DATE[lingua], opzioni);
}
/* "martedì 15 dicembre" (con l'anno solo se non è quest'anno). */
function dataLunga(testo) {
  const opzioni = { weekday: "long", day: "numeric", month: "long" };
  if (testo.slice(0, 4) !== oggi().slice(0, 4)) {
    opzioni.year = "numeric";
  }
  return formatta(testo, opzioni);
}
/* "Oggi", "Domani", "Tra 5 giorni", "Tra 3 settimane", "Tra 2 mesi", "Ieri", "4 giorni fa"... */
function quando(testo) {
  const n = giorniTra(oggi(), testo);
  if (n === 0) return t("oggi");
  if (n === 1) return t("domani");
  if (n === -1) return t("ieri");
  if (n > 1 && n < 14) return t("traGiorni", { n: n });
  if (n >= 14 && n < 60) return t("traSettimane", { n: Math.round(n / 7) });
  if (n >= 60) return t("traMesi", { n: Math.round(n / 30) });
  if (n > -60) return t("giorniFa", { n: Math.abs(n) });
  return t("mesiFa", { n: Math.round(Math.abs(n) / 30) });
}
/* La scadenza di una visita da prenotare: "In ritardo di 3 giorni", "Entro oggi", "Tra 20 giorni". */
function scadenza(testo) {
  const n = giorniTra(oggi(), testo);
  if (n < -1) return t("ritardoGiorni", { n: Math.abs(n) });
  if (n === -1) return t("ritardoGiorno");
  if (n === 0) return t("entroOggi");
  if (n === 1) return t("entroDomani");
  return quando(testo);
}


/* ============================================================
   4. IL DISEGNO DELLE PAGINE
   ============================================================ */

/* Una scorciatoia: trova un elemento dal suo id. */
function $(id) {
  return document.getElementById(id);
}

/*
  Crea un elemento HTML con una classe e un testo.
  textContent (e non innerHTML) per i testi scritti da te: è sicuro con qualsiasi carattere.
*/
function crea(tag, classe, testo) {
  const elemento = document.createElement(tag);
  if (classe) elemento.className = classe;
  if (testo !== undefined && testo !== null) elemento.textContent = testo;
  return elemento;
}

/* Le iconcine a linea (disegnate da noi in SVG, nessuna licenza da rispettare). */
const ICONE = {
  orologio: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  luogo: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  persona: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6"/>',
  ricetta: '<path d="M7 3.5h7l4 4V20a.5.5 0 0 1-.5.5h-10.5a.5.5 0 0 1-.5-.5V4a.5.5 0 0 1 .5-.5z"/><path d="M14 3.5V8h4M9 12.5h6M9 16h4"/>',
  graffetta: '<path d="M20 11.5l-7.8 7.8a4.8 4.8 0 0 1-6.8-6.8l8.1-8.1a3.2 3.2 0 0 1 4.5 4.5l-8 8a1.6 1.6 0 0 1-2.3-2.3l7.4-7.4"/>',
  matita: '<path d="M4.5 19.5l1-4.2L16 4.8a2.1 2.1 0 0 1 3 3L8.5 18.4z"/><path d="M14 6.8l3 3"/>',
  spunta: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  ripeti: '<path d="M4.5 12a7.5 7.5 0 0 1 13-5.1L19.5 9"/><path d="M19.5 4.5V9H15"/><path d="M19.5 12a7.5 7.5 0 0 1-13 5.1L4.5 15"/><path d="M4.5 19.5V15H9"/>',
  calendario: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4M12 13v5M9.5 15.5h5"/>',
  telefono: '<path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z"/>',
  x: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
  calendarioVuoto: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  // Il calendario con la freccina che esce in basso a destra: "mettilo nel tuo calendario".
  calendarioEsporta: '<path d="M20.5 12V8a3 3 0 0 0-3-3h-11a3 3 0 0 0-3 3v9.5a3 3 0 0 0 3 3H12"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M15.5 20.5l5-5M16.5 15.5h4v4"/>',
  // Una foto: la cornice con il sole pieno e due montagne (una grande e una piccola).
  foto: '<rect x="3" y="4.5" width="18" height="15" rx="3.5"/><circle cx="8.5" cy="9.5" r="2" fill="currentColor" stroke="none"/><path d="M3.5 17.5l5.5-5 4 3.5"/><path d="M11 17.5l4.5-4 5 4.5"/>',
  // Un PDF: il foglio con l'angolo piegato e qualche riga di testo.
  pdf: '<path d="M6.5 3h7.5l4.5 4.5V19.5a1.5 1.5 0 0 1-1.5 1.5H6.5A1.5 1.5 0 0 1 5 19.5v-15A1.5 1.5 0 0 1 6.5 3z"/><path d="M14 3v4.5h4.5" fill="currentColor" fill-opacity=".25"/><path d="M8 12h8M8 15h8M8 18h5"/>'
};
/*
  I TIPI DI VISITA, con la loro icona (disegnata da noi) e il colore del cerchietto.
  I nomi (sulla piastrella e quello che scriviamo da soli nel modulo) stanno in TESTI → tipi,
  in italiano e in inglese: per aggiungere un tipo, aggiungi una riga qui E una in TESTI.
  Ogni tipo ha sempre lo stesso colore, in tutta l'app.
*/
const TIPI = {
  cardiologo:   { colore: "rosa",
    disegno: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/><path d="M7 12.5h2.5l1.5-2.5 2 4 1.5-1.5H17"/>' },
  dermatologo:  { colore: "corallo",
    disegno: '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/><circle cx="10.5" cy="10.5" r="1.8"/>' },
  colonscopia:  { colore: "turchese", esame: true,    // esame: true = "esame strumentale" (conta per la priorità D)
    // L'intestino crasso: un tubo a "U" rovesciata che sale, gira e scende verso il centro.
    disegno: '<path d="M5 20V9.5A5 5 0 0 1 10 4.5h4a5 5 0 0 1 5 5V16a4 4 0 0 1-4 4h-3V16h2.5a.5.5 0 0 0 .5-.5V9.5A1 1 0 0 0 14 8.5h-4a1 1 0 0 0-1 1V20z"/>' },
  gastroscopia: { colore: "turchese", esame: true,
    disegno: '<path d="M9.5 3v5.5c0 1.5 1 2.5 2.5 2.5h1.5a5 5 0 0 1 0 10H10a4.5 4.5 0 0 1-4.5-4.5V15"/>' },
  oculista:     { colore: "viola",
    disegno: '<path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>' },
  dentista:     { colore: "sole",
    disegno: '<path d="M7.5 4C5 4 4 6 4 8.5c0 3 1.5 4 2 6.5s1 5.5 2.5 5.5S10 16 12 16s2 4.5 3.5 4.5 2-3 2.5-5.5 2-3.5 2-6.5C20 6 19 4 16.5 4c-2 0-2.5 1-4.5 1S9.5 4 7.5 4z"/>' },
  ginecologo:   { colore: "rosa",
    disegno: '<circle cx="12" cy="9" r="5"/><path d="M12 14v7M9 18h6"/>' },
  ortopedico:   { colore: "sole",
    disegno: '<path d="M7 9.5h10a2.5 2.5 0 1 1 2.5 2.5 2.5 2.5 0 1 1-2.5 2.5H7A2.5 2.5 0 1 1 4.5 12 2.5 2.5 0 1 1 7 9.5z"/>' },
  analisi:      { colore: "corallo",
    disegno: '<path d="M12 3.5C9 8 6.5 11 6.5 14.5a5.5 5.5 0 0 0 11 0C17.5 11 15 8 12 3.5z"/><path d="M9.5 15a2.5 2.5 0 0 0 2.5 2.5"/>' },
  ecografia:    { colore: "viola", esame: true,
    disegno: '<rect x="3.5" y="4.5" width="17" height="12" rx="2"/><path d="M8 20h8M12 16.5V20M8.5 13a3.5 3.5 0 0 1 7 0M10.5 13a1.5 1.5 0 0 1 3 0"/>' },
  // Il cervello: due metà con le pieghe.
  neurologo:    { colore: "viola",
    disegno: '<path d="M12 5.5A3 3 0 0 0 6.6 4.6 3.2 3.2 0 0 0 4.2 9a3.3 3.3 0 0 0 .6 5.4A3.3 3.3 0 0 0 8.3 19.4 3 3 0 0 0 12 18.5z"/><path d="M12 5.5a3 3 0 0 1 5.4-.9A3.2 3.2 0 0 1 19.8 9a3.3 3.3 0 0 1-.6 5.4 3.3 3.3 0 0 1-3.5 5A3 3 0 0 1 12 18.5z"/><path d="M12 5.5v13M7.5 9.5c1.3 0 2.2.8 2.2 2.2M16.5 9.5c-1.3 0-2.2.8-2.2 2.2M7.5 15c.8-.6 1.6-.7 2.5-.3M16.5 15c-.8-.6-1.6-.7-2.5-.3"/>' },
  // L'orecchio.
  otorino:      { colore: "corallo",
    disegno: '<path d="M6.5 9.5a5.5 5.5 0 0 1 11 0c0 3.2-2.6 4-3.2 6.4-.5 2.2-1.7 3.6-3.8 3.6a3 3 0 0 1-3-2.6"/><path d="M9.5 10a2.5 2.5 0 0 1 5 0c0 1.5-1.4 1.8-1.8 3"/>' },
  // La TAC: l'anello della macchina, visto di fronte, con il lettino che ci passa dentro.
  tac:          { colore: "turchese", esame: true,
    disegno: '<circle cx="12" cy="11" r="7.5"/><circle cx="12" cy="11" r="3"/><path d="M2.5 11h4.5M17 11h4.5M8 20.5h8M12 18.5v2"/>' },
  // La risonanza MAGNETICA: la calamita a ferro di cavallo.
  risonanza:    { colore: "rosa", esame: true,
    disegno: '<path d="M5 4v8.5a7 7 0 0 0 14 0V4h-4.5v8.5a2.5 2.5 0 0 1-5 0V4z"/><path d="M5 8h4.5M14.5 8H19"/>' },
  // La PET (medicina nucleare): l'atomo.
  pet:          { colore: "sole", esame: true,
    disegno: '<ellipse cx="12" cy="12" rx="9" ry="3.5"/><ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(-60 12 12)"/><circle cx="12" cy="12" r="1.2"/>' },
  altro:        { colore: "ink",
    disegno: '<path d="M6 3.5v5a4 4 0 0 0 8 0v-5"/><path d="M10 12.5v2a4.5 4.5 0 0 0 9 0v-2"/><circle cx="19" cy="10.5" r="2"/>' }
};
/* Il nome di un tipo sulla piastrella ("Cardiologo" / "Cardiologist"). */
function nomeTipo(chiave) {
  return TESTI[lingua].tipi[chiave][0];
}
/* Il nome della visita che scriviamo da soli ("Visita cardiologica" / "Cardiology visit"). */
function titoloTipo(chiave, lng) {
  return TESTI[lng || lingua].tipi[chiave][1];
}

/*
  L'icona del tipo: solo il disegno, colorato con il colore del tipo (senza cerchio dietro).
  Se non c'è un tipo: lo stetoscopio di "Altro".
*/
function iconaTipo(tipo) {
  const dati = TIPI[tipo] || TIPI.altro;
  const contenitore = crea("span", "icona-tipo icona-tipo--" + dati.colore);
  contenitore.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + dati.disegno + "</svg>";
  return contenitore;
}

/* Crea un'icona. innerHTML qui va bene: i disegni li abbiamo scritti noi, non l'utente. */
function icona(nome) {
  const span = crea("span", "icona");
  span.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONE[nome] + "</svg>";
  return span;
}
/* Una riga "icona + testo" dentro la scheda (es. orologio + "ore 09:30"). */
function rigaInfo(nomeIcona, testo) {
  const riga = crea("p", "app-riga");
  riga.append(icona(nomeIcona), crea("span", null, testo));
  return riga;
}
/*
  L'indirizzo per aprire il luogo nella mappa del telefono.
  Su iPhone e iPad apre Mappe di Apple, altrove Google Maps (app o sito).
  Il testo del luogo va alla mappa SOLO quando lo tocchi tu.
*/
function indirizzoMappa(luogo) {
  const testo = encodeURIComponent(luogo);
  const apple = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);   // gli iPad nuovi si presentano come Mac
  return apple ? "https://maps.apple.com/?q=" + testo : "https://www.google.com/maps/search/?api=1&query=" + testo;
}

/* Un pulsante con icona e testo, con l'azione da fare quando lo tocchi. */
function pulsante(classe, nomeIcona, testo, azione) {
  const b = crea("button", classe);
  b.type = "button";
  if (nomeIcona) b.append(icona(nomeIcona));
  if (testo) b.append(document.createTextNode(testo));
  b.addEventListener("click", azione);
  return b;
}

/* Gli appuntamenti prenotati in ordine di data e ora (quelli senza ora vanno in fondo alla giornata). */
function ordinaPerData(a, b) {
  return (a.data + (a.ora || "99:99")).localeCompare(b.data + (b.ora || "99:99"));
}
function prenotatiFuturi() {
  const adesso = oggi();
  return appuntamenti.filter(function (a) { return a.stato === "prenotato" && a.data >= adesso; }).sort(ordinaPerData);
}
function prenotatiPassati() {
  const adesso = oggi();
  return appuntamenti.filter(function (a) { return a.stato === "prenotato" && a.data < adesso; }).sort(ordinaPerData).reverse();
}
/* Quelli da prenotare: prima i più urgenti; quelli senza data in fondo. */
function daPrenotare() {
  return appuntamenti.filter(function (a) { return a.stato === "da-prenotare"; }).sort(function (a, b) {
    return (a.entro || "9999").localeCompare(b.entro || "9999");
  });
}

/*
  La scheda di un appuntamento. "contesto" dice in che pagina sta:
  "agenda", "passati" o "prenotare" (cambiano il blocchetto a sinistra e i pulsanti).
*/
function schedaAppuntamento(a, contesto) {
  const scheda = crea("article", "pp-card appuntamento");

  // --- Il blocchetto a sinistra ---
  const blocco = crea("div", "data-blocco");
  if (contesto === "prenotare") {
    if (a.entro) {
      const n = giorniTra(oggi(), a.entro);
      blocco.classList.add(n < 0 ? "data-blocco--ritardo" : n <= 7 ? "data-blocco--presto" : "data-blocco--prenotare");
      blocco.append(
        crea("span", "db-piccolo db-giorno", t("entroBlocco")),   // "entro": più tenue, come il giorno
        crea("span", "db-numero", String(dataDaTesto(a.entro).getDate())),
        crea("span", "db-piccolo", formatta(a.entro, { month: "short" }))
      );
    } else {
      // Senza data: nel blocchetto c'è il telefono (= "devi ancora chiamare per prenotare").
      blocco.classList.add("data-blocco--prenotare", "data-blocco--icona");
      blocco.append(icona("telefono"));
    }
  } else {
    if (a.data === oggi()) blocco.classList.add("data-blocco--oggi");
    if (contesto === "passati") blocco.classList.add("data-blocco--passato");
    blocco.append(
      crea("span", "db-piccolo db-giorno", formatta(a.data, { weekday: "short" })),   // "sab": più tenue
      crea("span", "db-numero", String(dataDaTesto(a.data).getDate())),
      crea("span", "db-piccolo", formatta(a.data, { month: "short" }))
    );
  }
  scheda.append(blocco);

  // --- Il corpo: titolo, bollino, righe di informazioni ---
  const corpo = crea("div", "app-corpo");
  const testa = crea("div", "app-testa");
  testa.append(iconaTipo(a.tipo), crea("h3", "app-titolo", a.titolo));
  /*
    Il bollino "Tra 3 giorni", "Domani"…: sta nell'angolo in alto a destra della scheda,
    a cavallo del bordo (classe "badge-angolo"), così il titolo ha tutto lo spazio.
  */
  if (contesto === "prenotare" && a.entro) {
    const n = giorniTra(oggi(), a.entro);
    testa.append(crea("span", "pp-badge badge-angolo" + (n < 0 ? " badge-ritardo" : n <= 7 ? " badge-presto" : ""), scadenza(a.entro)));
  } else if (contesto === "agenda") {
    // Oggi e domani: bollino pieno e bordo colorato sulla scheda, così li riconosci al volo.
    const n = giorniTra(oggi(), a.data);
    const classeBollino = n === 0 ? " badge-oggi" : n === 1 ? " badge-presto" : "";
    if (n === 0) scheda.classList.add("appuntamento--oggi");
    if (n === 1) scheda.classList.add("appuntamento--domani");
    testa.append(crea("span", "pp-badge badge-angolo" + classeBollino, quando(a.data)));
  } else if (contesto === "passati") {
    // Un bollino neutro: se è andata bene o no lo dicono i pulsanti Effettuato / Annullato.
    testa.append(crea("span", "pp-badge badge-angolo", quando(a.data)));
  }
  corpo.append(testa);

  if (contesto === "prenotare") {
    // Senza ricetta: prima di tutto va chiesta al medico (riga evidenziata, ben visibile).
    if (!haRicetta(a)) {
      const avviso = rigaInfo("persona", t("chiediRicetta"));
      avviso.classList.add("riga-chiedi-ricetta");
      corpo.append(avviso);
    }
    if (a.entro) corpo.append(rigaInfo("calendarioVuoto", t("daFareEntro", { data: dataLunga(a.entro) })));
    // È un controllo nato da una visita fatta? Lo diciamo (se quella visita c'è ancora).
    if (a.controlloDi) {
      const visita = trovaAppuntamento(a.controlloDi);
      corpo.append(rigaInfo("ripeti", visita && visita.data
        ? t("controlloDopo", { data: formatta(visita.data, { day: "numeric", month: "short", year: "numeric" }) })
        : t("controlloPeriodico")));
    }
  } else if (contesto === "agenda") {
    // In agenda il giorno lo dice già il blocchetto a sinistra: qui solo l'ORA, grande e in grassetto.
    if (a.ora) {
      const riga = rigaInfo("orologio", t("oreSolo", { ora: a.ora }));
      riga.classList.add("riga-ora");
      corpo.append(riga);
    }
  } else {
    corpo.append(rigaInfo("orologio", dataLunga(a.data) + (a.ora ? t("alleOre", { ora: a.ora }) : "")));
    // Nei Passati: se il prossimo controllo è già tra quelli da prenotare, lo ricordiamo qui.
    const controllo = contesto === "passati" ? controlloDi(a) : null;
    if (controllo && controllo.entro) {
      corpo.append(rigaInfo("ripeti", t("controlloInProgramma", { data: dataLunga(controllo.entro) })));
    }
  }
  // Il luogo: in grassetto e, se c'è, si tocca per aprire la mappa del telefono. Il reparto sta sotto, più piccolo.
  if (a.luogo || a.reparto) {
    const riga = crea("p", "app-riga riga-luogo");
    const testi = crea("span", "riga-luogo-testi");
    if (a.luogo) {
      const link = crea("a", "link-mappa", a.luogo);
      link.href = indirizzoMappa(a.luogo);
      link.target = "_blank";
      link.rel = "noopener";
      link.setAttribute("aria-label", t("apriMappa", { luogo: a.luogo }));
      testi.append(link);
    }
    if (a.reparto) testi.append(crea("span", "riga-reparto", a.reparto));
    riga.append(icona("luogo"), testi);
    corpo.append(riga);
  }
  if (a.medico) corpo.append(rigaInfo("persona", a.medico));

  // La ricetta: priorità, data e codice NRE (con il pulsantino "Copia", utile quando chiami il CUP).
  const pezziRicetta = [];
  if (a.priorita && PRIORITA[a.priorita]) {
    // Es. "Priorità D (differibile, 60 giorni)": gli stessi giorni usati per calcolare la scadenza.
    const giorni = giorniPriorita(a.priorita, categoriaDi(a));
    pezziRicetta.push(t("prioritaRiga", {
      codice: a.priorita,
      nome: t("priorita" + a.priorita),
      tempo: giorni === 3 ? t("ore72") : t("giorniN", { n: giorni })
    }));
  }
  if (a.dataRicetta && contesto === "prenotare") pezziRicetta.push(t("ricettaDel", { data: formatta(a.dataRicetta, { day: "numeric", month: "short" }) }));
  if (a.nre) pezziRicetta.push("NRE " + a.nre);
  if (pezziRicetta.length > 0) {
    const riga = rigaInfo("ricetta", pezziRicetta.join(" · "));
    // In agenda la ricetta serve meno (serviva per prenotare): riga piccola e grigia.
    if (contesto !== "prenotare") riga.classList.add("riga-secondaria");
    if (a.nre && navigator.clipboard) {
      riga.append(pulsante("pp-bottone pp-bottone--testo copia", null, t("copia"), function () {
        navigator.clipboard.writeText(a.nre).then(function () {
          PlayfulPop.avviso(t("codiceCopiato"));
        });
      }));
    }
    corpo.append(riga);
  }
  if (a.note) corpo.append(crea("p", "app-note", a.note));

  // Gli allegati: una miniatura per ogni foto (o l'iconcina PDF), senza nomi di file.
  if (a.allegati && a.allegati.length > 0) {
    const elenco = crea("div", "miniature");
    for (const allegato of a.allegati) {
      elenco.append(miniaturaAllegato(allegato));
    }
    corpo.append(elenco);
  }

  if (contesto === "passati" && a.esito === "annullato") scheda.classList.add("appuntamento--annullato");

  // --- I pulsanti in fondo ---
  const azioni = crea("div", "app-azioni");
  if (contesto === "passati" && a.esito !== "effettuato") {
    // Non ancora segnato: nessun pulsante grande (prima scegli com'è andata).
    // Annullato: puoi rimetterlo tra quelli da prenotare anche in un secondo momento.
    if (a.esito === "annullato") {
      azioni.append(pulsante("pp-bottone pp-bottone--secondario", "telefono", t("rimettiDaPrenotare"), function () {
        spostaDaPrenotare(a);
      }));
    }
  } else if (contesto === "prenotare") {
    azioni.append(pulsante("pp-bottone", "spunta", t("lhoPrenotato"), function () {
      apriModulo(a, { comePrenotato: true });
    }));
    // Senza ricetta: "Ho la ricetta" apre il modulo con la casella già spuntata, per inserirne i dati.
    if (!haRicetta(a)) {
      azioni.append(pulsante("pp-bottone pp-bottone--secondario", "ricetta", t("hoLaRicetta"), function () {
        apriModulo(a, { conRicetta: true });
      }));
    }
  } else if (contesto === "agenda") {
    // Solo icone, una accanto all'altra: "aggiungi al calendario" e poi la matita.
    const nelCalendario = pulsante("pp-bottone-icona pulsante-calendario", "calendarioEsporta", null, function () {
      scaricaCalendario(a);
    });
    nelCalendario.setAttribute("aria-label", t("nelCalendarioVoce", { titolo: a.titolo }));
    nelCalendario.title = t("nelCalendario");   // il suggerimento quando ci passi sopra col mouse
    azioni.append(nelCalendario);
  } else {
    azioni.append(pulsante("pp-bottone pp-bottone--secondario", "ripeti", t("prossimoControllo"), function () {
      programmaControllo(a);
    }));
  }
  const modifica = pulsante("pp-bottone-icona", "matita", null, function () { apriModulo(a); });
  modifica.setAttribute("aria-label", t("modificaVoce", { titolo: a.titolo }));
  azioni.append(modifica);

  if (contesto === "passati") {
    // Nei Passati il fondo della scheda prende tutta la larghezza (anche sotto la data):
    // "Com'è andata?" con Effettuato / Annullato affiancati, e poi i pulsanti.
    const piede = crea("div", "piede-passati");
    // La domanda sta da sola sopra (aria-hidden: i lettori vocali la sentono già dal gruppo dei pulsanti).
    const domanda = crea("span", "esito-domanda", t("comeAndata"));
    domanda.setAttribute("aria-hidden", "true");
    piede.append(domanda, sceltaEsito(a), azioni);
    scheda.append(corpo, piede);
  } else {
    corpo.append(azioni);
    scheda.append(corpo);
  }
  return scheda;
}

/*
  I due pulsanti "Effettuato" e "Annullato" nelle schede dei Passati.
  a.esito vale "effettuato", "annullato" oppure niente (non ancora segnato: nessuno dei due è acceso).
  aria-pressed dice (anche ai lettori vocali) quale è scelto. Si può sempre cambiare idea.
*/
function sceltaEsito(a) {
  const riga = crea("div", "scelta-esito");
  riga.setAttribute("role", "group");
  riga.setAttribute("aria-label", t("comeAndata"));
  const opzioni = [
    { valore: "effettuato", icona: "spunta", testo: t("effettuato") },
    { valore: "annullato", icona: "x", testo: t("annullato") }
  ];
  for (const opzione of opzioni) {
    const b = pulsante("pulsante-esito pulsante-esito--" + opzione.valore, opzione.icona, opzione.testo, function () {
      segnaEsito(a, opzione.valore);
    });
    b.setAttribute("aria-pressed", a.esito === opzione.valore ? "true" : "false");
    riga.append(b);
  }
  return riga;
}

/* Hai toccato Effettuato o Annullato. Se è annullato, chiediamo se va prenotato di nuovo. */
async function segnaEsito(a, esito) {
  if (a.esito === esito) return;  // era già così: niente da fare
  a.esito = esito;
  salvaAppuntamenti();
  disegnaTutto();
  if (esito === "annullato") {
    const sposta = await chiedi(t("domandaAnnullato", { titolo: a.titolo }), [
      { testo: t("siSposta"), valore: true },
      { testo: t("noLascia"), valore: false, classe: "pp-bottone--secondario" }
    ]);
    if (sposta) spostaDaPrenotare(a);
  }
}

/*
  Rimette una visita tra quelle "da prenotare": togliamo giorno, ora e stato,
  ma teniamo tutto il resto (ricetta, NRE, ospedale, allegati...), così non devi riscriverlo.
*/
function spostaDaPrenotare(a) {
  a.stato = "da-prenotare";
  a.data = "";
  a.ora = "";
  delete a.esito;
  salvaAppuntamenti();
  disegnaTutto();
  PlayfulPop.avviso(t("spostatoPrenotare", { titolo: a.titolo }));
}

/* PAGINA 1: l'agenda, con la fascia del prossimo appuntamento e i mesi. */
function disegnaAgenda() {
  const futuri = prenotatiFuturi();
  const lista = $("lista-agenda");
  lista.replaceChildren(); // svuota la lista prima di ridisegnarla

  // La lista, con un titoletto ogni volta che cambia il mese.
  let meseAttuale = "";
  for (const a of futuri) {
    const mese = a.data.slice(0, 7); // "2026-12"
    if (mese !== meseAttuale) {
      meseAttuale = mese;
      lista.append(crea("h2", "titolo-mese", formatta(a.data, { month: "long", year: "numeric" })));
    }
    lista.append(schedaAppuntamento(a, "agenda"));
  }
  $("vuoto-agenda").hidden = futuri.length > 0;

  disegnaPromemoria();
}

/*
  Il promemoria in fondo all'agenda: tutte le visite da prenotare, una riga ciascuna.
  Quelle in ritardo hanno la riga corallo (e la scritta "In ritardo di ...", non solo il colore).
*/
function disegnaPromemoria() {
  const elenco = daPrenotare();
  const lista = $("lista-promemoria");
  lista.replaceChildren();
  for (const a of elenco) {
    // In ritardo = riga corallo; scade entro 7 giorni = riga gialla; le altre normali.
    const n = a.entro ? giorniTra(oggi(), a.entro) : null;
    const inRitardo = n !== null && n < 0;
    const presto = n !== null && n >= 0 && n <= 7;
    const riga = crea("button", "pp-riga riga-promemoria" + (inRitardo ? " pp-riga--ritardo" : presto ? " riga-promemoria--presto" : ""));
    riga.type = "button";
    const testi = crea("span", "promemoria-testi");
    testi.append(
      crea("strong", "promemoria-titolo", a.titolo),
      crea("span", "promemoria-quando", a.entro ? t("promemoriaEntro", { quando: scadenza(a.entro), data: dataLunga(a.entro) }) : t("senzaData"))
    );
    // Senza ricetta il promemoria lo dice: prima va chiesta al medico.
    if (!haRicetta(a)) testi.append(crea("span", "promemoria-ricetta", t("chiediRicetta")));
    const freccina = crea("span", "icona freccina");
    freccina.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
    riga.append(iconaTipo(a.tipo), testi, freccina);
    riga.addEventListener("click", function () { mostraVista("prenotare"); });
    lista.append(riga);
  }
  $("promemoria-prenotare").hidden = elenco.length === 0;

  // La mascotte: pensierosa se c'è qualcosa da prenotare, felice (col cuoricino) se è tutto a posto.
  cambiaUmore($("scena-mascotte"), elenco.length > 0 ? "pensierosa" : "felice");
}

/*
  Cambia l'umore di una scena: il personaggio (l'immagine) e, con data-umore,
  il colore della macchia dietro (lo decide style.css).
*/
function cambiaUmore(scena, umore) {
  if (scena.dataset.umore === umore) return; // già giusto: non ricarichiamo l'immagine
  scena.dataset.umore = umore;
  scena.querySelector(".scena-figura").src = "mascotte-" + umore + ".png";
}

/* Fa saltare il personaggio di una scena (solo lui: sfondo e ombra restano fermi). */
function faiSaltare(scena) {
  scena.classList.remove("salta");
  void scena.offsetWidth;   // un piccolo trucco per far ripartire l'animazione da capo
  scena.classList.add("salta");
}

/* Fa "spuntare" un fumetto con un testo nuovo. */
function scriviFumetto(fumetto, testo) {
  fumetto.textContent = testo;
  fumetto.classList.remove("nuova-frase");
  void fumetto.offsetWidth;
  fumetto.classList.add("nuova-frase");
}

/* ---------- La mascotte e le sue frasi (le frasi stanno in TESTI → frasi) ---------- */
let ultimaFrase = -1;

/* Scrive nel fumetto una frase a caso, mai la stessa due volte di fila. */
function nuovaFrase() {
  const frasi = TESTI[lingua].frasi;
  let scelta;
  do {
    scelta = Math.floor(Math.random() * frasi.length); // un numero a caso da 0 a 8
  } while (scelta === ultimaFrase && frasi.length > 1);
  ultimaFrase = scelta;
  scriviFrase();
}
/* Scrive la frase attuale (anche quando cambi lingua: stessa frase, nell'altra lingua). */
function scriviFrase() {
  scriviFumetto($("fumetto"), t("citazione", { frase: TESTI[lingua].frasi[ultimaFrase] }));
}

/* Toccando la mascotte: salta e cambia frase. */
function toccaMascotte() {
  faiSaltare($("scena-mascotte"));
  nuovaFrase();
}

/*
  ---------- La festa ----------
  Quando aggiungi un appuntamento o un promemoria, dal basso spunta la mascotte
  che alza il calendario, salta e dice una frase (TESTI → frasiFesta). Dopo 4 secondi sparisce.
*/
let timerFesta = null;

function festeggia(testo) {
  const festa = $("festa");
  clearTimeout(timerFesta);
  festa.classList.remove("esce");
  festa.hidden = false;
  const frasi = TESTI[lingua].frasiFesta;
  scriviFumetto($("fumetto-festa"), testo || frasi[Math.floor(Math.random() * frasi.length)]);
  // Il salto parte appena il riquadro è salito.
  setTimeout(function () { faiSaltare($("scena-festa")); }, 250);
  timerFesta = setTimeout(chiudiFesta, 4000);
}

/* Fa scendere e sparire la festa (anche subito, se la tocchi). */
function chiudiFesta() {
  const festa = $("festa");
  if (festa.hidden) return;
  clearTimeout(timerFesta);
  festa.classList.add("esce");
  setTimeout(function () {
    festa.hidden = true;
    festa.classList.remove("esce");
  }, 300);
}

/* PAGINA 2: da prenotare. */
function disegnaPrenotare() {
  const elenco = daPrenotare();
  const lista = $("lista-prenotare");
  lista.replaceChildren();
  for (const a of elenco) {
    lista.append(schedaAppuntamento(a, "prenotare"));
  }
  $("vuoto-prenotare").hidden = elenco.length > 0;

  // Il numerino rosso sul menu.
  const conta = $("conta-prenotare");
  conta.hidden = elenco.length === 0;
  conta.textContent = elenco.length;
  $("tab-prenotare").setAttribute("aria-label", t("menuPrenotare") + (elenco.length ? ", " + elenco.length : ""));
}

/* PAGINA 3: i passati. */
function disegnaPassati() {
  const elenco = prenotatiPassati();
  const lista = $("lista-passati");
  lista.replaceChildren();
  for (const a of elenco) {
    lista.append(schedaAppuntamento(a, "passati"));
  }
  $("vuoto-passati").hidden = elenco.length > 0;
}

function disegnaTutto() {
  disegnaAgenda();
  disegnaPrenotare();
  disegnaPassati();
}

/* Mostra una delle tre pagine e "accende" la sua voce nel menu. */
function mostraVista(nome) {
  // Sull'<html>: così style.css mostra lo sfondo e i colori di questa pagina.
  document.documentElement.dataset.vista = nome;
  for (const vista of ["agenda", "prenotare", "passati"]) {
    $("vista-" + vista).hidden = vista !== nome;
    const tab = $("tab-" + vista);
    if (vista === nome) {
      tab.setAttribute("aria-current", "page");
    } else {
      tab.removeAttribute("aria-current");
    }
  }
  window.scrollTo(0, 0);
}


/* ============================================================
   5. IL MODULO (aggiungere o modificare)
   ============================================================ */
const finestraModulo = $("finestra-modulo");
const modulo = $("modulo");
const campi = {
  titolo: $("campo-titolo"),
  data: $("campo-data"),
  ora: $("campo-ora"),
  luogo: $("campo-luogo"),
  reparto: $("campo-reparto"),
  medico: $("campo-medico"),
  dataRicetta: $("campo-data-ricetta"),
  entro: $("campo-entro"),
  nre: $("campo-nre"),
  note: $("campo-note")
};

let inModifica = null;     // l'id dell'appuntamento che stai modificando (null = nuovo)
let allegatiModulo = [];   // gli allegati mostrati nel modulo; i nuovi hanno anche "blob" (il file vero)
let allegatiTolti = [];    // gli id dei file da cancellare quando salvi
let titoloModulo = "nuovoAppuntamento"; // la chiave del titolo del modulo (in TESTI)

/* Il valore scelto tra i pallini con quel nome (es. "stato" → "prenotato"). */
function sceltaDi(nome) {
  const scelto = modulo.querySelector('input[name="' + nome + '"]:checked');
  return scelto ? scelto.value : "";
}
function scegli(nome, valore) {
  const pallino = modulo.querySelector('input[name="' + nome + '"][value="' + valore + '"]');
  if (pallino) pallino.checked = true;
}

/* Mostra solo i campi che servono: giorno e ora per i prenotati, priorità e scadenza per gli altri. */
function aggiornaGruppi() {
  const prenotato = sceltaDi("stato") === "prenotato";
  for (const el of modulo.querySelectorAll(".solo-prenotato")) el.hidden = !prenotato;
  for (const el of modulo.querySelectorAll(".solo-prenotare")) el.hidden = prenotato;
  // "Visita o esame?" serve solo con la priorità D (30 o 60 giorni).
  $("gruppo-categoria").hidden = sceltaDi("priorita") !== "D";
  // Da prenotare SENZA ricetta: niente priorità, data della ricetta e NRE (non ci sono ancora).
  const haRicetta = $("campo-ha-ricetta").checked;
  $("campi-ricetta").hidden = !haRicetta;
  $("gruppo-nre").hidden = !prenotato && !haRicetta;
  $("aiuto-entro").hidden = !haRicetta;
  $("aiuto-entro-libero").hidden = haRicetta;
}

/*
  Questa visita ha la ricetta? Se l'hai detto tu (a.ricetta), vale quello.
  Per i dati vecchi (prima della casella) lo deduciamo: c'è una priorità, una data, un NRE o un allegato?
*/
function haRicetta(a) {
  if (typeof a.ricetta === "boolean") return a.ricetta;
  return Boolean(a.priorita || a.dataRicetta || a.nre || (a.allegati && a.allegati.length));
}

/* Riempie i suggerimenti (datalist) con titoli, ospedali e medici già usati. */
function aggiornaSuggerimenti() {
  const elenchi = { "elenco-titoli": "titolo", "elenco-luoghi": "luogo", "elenco-medici": "medico" };
  for (const id in elenchi) {
    const valori = new Set();  // un Set non tiene i doppioni
    for (const a of appuntamenti) {
      if (a[elenchi[id]]) valori.add(a[elenchi[id]]);
    }
    const datalist = $(id);
    datalist.replaceChildren();
    for (const valore of valori) {
      const opzione = document.createElement("option");
      opzione.value = valore;
      datalist.append(opzione);
    }
  }
}

/* Apre il modulo: vuoto (nuovo appuntamento) oppure con i dati di "a" (modifica). */
function apriModulo(a, opzioni) {
  opzioni = opzioni || {};
  modulo.reset();
  nascondiErrore();
  inModifica = a ? a.id : null;
  allegatiModulo = a && a.allegati ? a.allegati.map(function (x) { return { id: x.id, nome: x.nome, tipo: x.tipo }; }) : [];
  allegatiTolti = [];

  if (a) {
    for (const nome in campi) {
      campi[nome].value = a[nome] || "";
    }
    scegli("priorita", a.priorita || "");
    if (a.tipo) scegli("tipo", a.tipo);
    scegli("categoria", categoriaDi(a));
    $("campo-ha-ricetta").checked = haRicetta(a) || Boolean(opzioni.conRicetta);
    // "Reparto e medico" aperto solo se ce n'è già almeno uno scritto.
    $("altri-dettagli").open = Boolean(a.reparto || a.medico);
    if (opzioni.conRicetta && !campi.dataRicetta.value) campi.dataRicetta.value = oggi();
  } else {
    campi.dataRicetta.value = oggi();   // se spunti "Hai già la ricetta?", la data parte da oggi
    $("altri-dettagli").open = false;   // appuntamento nuovo: reparto e medico chiusi
  }
  let stato = opzioni.stato || (a ? a.stato : "prenotato");
  if (opzioni.comePrenotato) stato = "prenotato";
  scegli("stato", stato);

  // Ci ricordiamo il titolo da mostrare (come chiave), così se cambi lingua si traduce anche lui.
  titoloModulo = opzioni.comePrenotato ? "prenotatoQuando" : a ? "modificaAppuntamento" : "nuovoAppuntamento";
  $("titolo-modulo").textContent = t(titoloModulo);
  $("elimina-modulo").hidden = !a;

  aggiornaSuggerimenti();
  aggiornaGruppi();
  disegnaAllegatiModulo();
  finestraModulo.showModal();
  if (opzioni.comePrenotato) campi.data.focus();
}

/*
  Crea le "piastrelle" dei tipi di visita nel modulo (una volta sola, all'avvio):
  ognuna è un pallino da scegliere (radio) con il cerchietto colorato e il nome sotto.
*/
function creaPiastrelleTipi() {
  const griglia = $("griglia-tipi");
  for (const chiave in TIPI) {
    const piastrella = crea("label", "piastrella-tipo");
    const pallino = crea("input");
    pallino.type = "radio";
    pallino.name = "tipo";
    pallino.value = chiave;
    const faccia = crea("span", "piastrella-faccia");
    // data-tipo: ci serve per ritradurre il nome quando cambi lingua.
    const nome = crea("span", "piastrella-nome", nomeTipo(chiave));
    nome.dataset.tipo = chiave;
    faccia.append(iconaTipo(chiave), nome);
    piastrella.append(pallino, faccia);
    griglia.append(piastrella);
  }
}

/*
  Quando scegli un tipo, il nome della visita si scrive da solo,
  ma SOLO se era vuoto o se l'avevamo scritto noi (non cancelliamo quello che hai scritto tu).
*/
function tipoScelto() {
  const attuale = campi.titolo.value.trim();
  // È uno dei nomi che scriviamo noi (in italiano o in inglese)?
  let scrittoDaNoi = false;
  for (const chiave in TIPI) {
    for (const lng in TESTI) {
      if (titoloTipo(chiave, lng) && titoloTipo(chiave, lng) === attuale) scrittoDaNoi = true;
    }
  }
  if (attuale === "" || scrittoDaNoi) {
    campi.titolo.value = titoloTipo(sceltaDi("tipo"));
    nascondiErrore();
  }
  // Visita o esame lo deduciamo dal tipo (puoi sempre cambiarlo), e ricalcoliamo la scadenza.
  scegli("categoria", TIPI[sceltaDi("tipo")].esame ? "esame" : "visita");
  calcolaEntro();
}

/* Gli errori: un messaggio sotto il modulo e il campo sbagliato segnato in rosso. */
function mostraErrore(campo, testo) {
  const errore = $("errore-modulo");
  errore.textContent = testo;
  errore.hidden = false;
  if (campo) {
    campo.setAttribute("aria-invalid", "true");
    campo.focus();
  }
}
function nascondiErrore() {
  $("errore-modulo").hidden = true;
  for (const campo of modulo.querySelectorAll("[aria-invalid]")) campo.removeAttribute("aria-invalid");
}

/* Quando scegli la priorità (o cambi la data della ricetta), calcoliamo "da fare entro". */
function calcolaEntro() {
  if (!$("campo-ha-ricetta").checked) return;   // senza ricetta non c'è priorità: la data la scrivi tu
  const giorni = giorniPriorita(sceltaDi("priorita"), sceltaDi("categoria"));
  if (giorni) {
    campi.entro.value = spostaGiorni(campi.dataRicetta.value || oggi(), giorni);
  }
}

/* Gli allegati dentro il modulo, ognuno con la "x" per toglierlo. */
function disegnaAllegatiModulo() {
  const elenco = $("allegati-modulo");
  elenco.replaceChildren();
  for (const allegato of allegatiModulo) {
    elenco.append(chipAllegato(allegato, function () {
      allegatiModulo = allegatiModulo.filter(function (x) { return x !== allegato; });
      if (!allegato.blob) allegatiTolti.push(allegato.id); // era già salvato: lo cancelleremo al salvataggio
      disegnaAllegatiModulo();
    }));
  }
}

/* Il pulsantino di un allegato: tocchi il nome per vederlo; "togli" (facoltativo) mette la x. */
function chipAllegato(allegato, togli) {
  const chip = crea("span", "allegato");
  const apri = pulsante("allegato-apri", "graffetta", null, function () { apriAllegato(allegato); });
  apri.append(crea("span", "allegato-nome", allegato.nome));
  apri.setAttribute("aria-label", t("apriFile", { nome: allegato.nome }));
  chip.append(apri);
  if (togli) {
    const x = pulsante("pp-bottone-icona allegato-togli", "x", null, togli);
    x.setAttribute("aria-label", t("togliFile", { nome: allegato.nome }));
    chip.append(x);
  }
  return chip;
}

/*
  Un allegato nelle schede: un quadratino con un'icona che dice COSA è
  (una foto oppure un PDF), senza il nome del file. Tocchi il quadratino e si apre il file.
  Il nome del file resta solo per i lettori vocali e come suggerimento col mouse.
*/
function miniaturaAllegato(allegato) {
  const b = pulsante("miniatura", null, null, function () { apriAllegato(allegato); });
  b.setAttribute("aria-label", t("apriFile", { nome: allegato.nome }));
  b.title = allegato.nome;
  const eFoto = (allegato.tipo || "").startsWith("image/") || /\.(jpe?g|png|webp|heic|gif)$/i.test(allegato.nome || "");
  // L'iconcina colorata e accanto la parola: Foto oppure PDF.
  // Foto = iconcina verde acqua; PDF = iconcina corallo (il PDF di solito è rosso).
  if (eFoto) {
    b.classList.add("miniatura--foto");
    b.append(icona("foto"), crea("span", "miniatura-etichetta", t("etichettaFoto")));
  } else {
    b.classList.add("miniatura--pdf");
    b.append(icona("pdf"), crea("span", "miniatura-etichetta", "PDF"));
  }
  return b;
}

/*
  Le foto del telefono sono enormi (anche 5 MB): le rimpiccioliamo a 2000 pixel al massimo,
  che bastano per leggere bene una ricetta, così l'archivio non si riempie.
  I PDF restano come sono.
*/
function rimpicciolisciFoto(file) {
  if (!file.type.startsWith("image/") || file.type === "image/gif" || file.type === "image/svg+xml") {
    return Promise.resolve(file);
  }
  return new Promise(function (risolvi) {
    const url = URL.createObjectURL(file);
    const immagine = new Image();
    immagine.onload = function () {
      const scala = Math.min(1, 2000 / Math.max(immagine.naturalWidth, immagine.naturalHeight));
      if (scala === 1 && file.size < 1500000) {   // già piccola: la lasciamo così
        URL.revokeObjectURL(url);
        risolvi(file);
        return;
      }
      const tela = document.createElement("canvas");
      tela.width = Math.round(immagine.naturalWidth * scala);
      tela.height = Math.round(immagine.naturalHeight * scala);
      const pennello = tela.getContext("2d");
      pennello.fillStyle = "#FFFFFF";                  // sfondo bianco (le parti trasparenti non diventano nere)
      pennello.fillRect(0, 0, tela.width, tela.height);
      pennello.drawImage(immagine, 0, 0, tela.width, tela.height);
      URL.revokeObjectURL(url);
      tela.toBlob(function (piccola) {
        risolvi(piccola && piccola.size < file.size ? piccola : file);
      }, "image/jpeg", 0.85);
    };
    immagine.onerror = function () {               // formato che il browser non sa leggere: lo teniamo com'è
      URL.revokeObjectURL(url);
      risolvi(file);
    };
    immagine.src = url;
  });
}

/* Hai scelto uno o più file: li prepariamo (i veri salvataggi avvengono quando premi "Salva"). */
async function fileScelti() {
  const input = $("campo-file");
  for (const file of Array.from(input.files)) {
    const blob = await rimpicciolisciFoto(file);
    let nome = file.name || "ricetta";
    if (blob !== file) nome = nome.replace(/\.[^.]+$/, "") + ".jpg"; // è diventata un JPEG
    allegatiModulo.push({ id: nuovoId(), nome: nome, tipo: blob.type || file.type, blob: blob });
  }
  input.value = ""; // così puoi scegliere di nuovo lo stesso file
  disegnaAllegatiModulo();
}

/* "Salva": controlla, salva i file nell'archivio e poi l'appuntamento. */
async function salvaModulo(evento) {
  evento.preventDefault(); // il modulo non deve ricaricare la pagina
  nascondiErrore();
  const stato = sceltaDi("stato");
  const titolo = campi.titolo.value.trim();
  if (!titolo) {
    mostraErrore(campi.titolo, t("erroreTitolo"));
    return;
  }
  if (stato === "prenotato" && !campi.data.value) {
    mostraErrore(campi.data, t("erroreGiorno"));
    return;
  }

  const salva = $("salva-modulo");
  salva.classList.add("pp-in-corso"); // la rotellina mentre salviamo
  try {
    for (const allegato of allegatiModulo) {
      if (allegato.blob) {
        await salvaFile(allegato.id, { blob: allegato.blob, nome: allegato.nome, tipo: allegato.tipo });
        delete allegato.blob;
      }
    }
    for (const id of allegatiTolti) {
      await eliminaFile(id);
    }
  } catch (errore) {
    salva.classList.remove("pp-in-corso");
    mostraErrore(null, t("erroreMemoria"));
    return;
  }
  salva.classList.remove("pp-in-corso");

  // Prendiamo l'appuntamento da modificare, o ne creiamo uno nuovo.
  let a = inModifica ? trovaAppuntamento(inModifica) : null;
  // Ci serve dopo, per la festa: era una visita "da prenotare" che adesso hai prenotato?
  const appenaPrenotato = a !== null && a !== undefined && a.stato === "da-prenotare" && stato === "prenotato";
  if (!a) {
    a = { id: nuovoId(), creato: Date.now() };
    appuntamenti.push(a);
  }
  for (const nome in campi) {
    a[nome] = campi[nome].value.trim();
  }
  a.titolo = titolo;
  a.stato = stato;
  a.priorita = sceltaDi("priorita");
  a.tipo = sceltaDi("tipo");
  a.categoria = sceltaDi("categoria");   // "visita" o "esame" (conta per i giorni della priorità D)
  // La ricetta: un prenotato si considera con ricetta; per quelli da prenotare decide la casella.
  a.ricetta = stato === "prenotato" || $("campo-ha-ricetta").checked;
  if (!a.ricetta) {
    // Senza ricetta questi campi erano nascosti: non teniamo valori vecchi che non si vedono.
    a.priorita = "";
    a.dataRicetta = "";
    a.nre = "";
  }
  a.allegati = allegatiModulo.map(function (x) { return { id: x.id, nome: x.nome, tipo: x.tipo }; });
  // Effettuato / Annullato vale solo per le visite passate: se ora è da prenotare o nel futuro, lo togliamo.
  if (a.stato !== "prenotato" || a.data >= oggi()) delete a.esito;
  salvaAppuntamenti();

  finestraModulo.close();
  disegnaTutto();
  // Andiamo nella pagina dove è finito l'appuntamento.
  if (stato === "da-prenotare") {
    mostraVista("prenotare");
  } else {
    mostraVista(a.data >= oggi() ? "agenda" : "passati");
  }
  // Qualcosa di nuovo (o appena prenotato): festa con la mascotte. Una semplice modifica: solo l'avviso.
  if (appenaPrenotato) {
    festeggia(t("festaPrenotato"));
  } else if (!inModifica) {
    festeggia(stato === "da-prenotare" ? t("festaPromemoria") : null);
  } else {
    PlayfulPop.avviso(t("modificheSalvate"));
  }
}

/* "Elimina appuntamento" (con domanda di conferma, perché non si può annullare). */
async function eliminaDalModulo() {
  const a = trovaAppuntamento(inModifica);
  if (!a) return;
  finestraModulo.close();
  const risposta = await chiedi(t("domandaElimina", { titolo: a.titolo }), [
    { testo: t("elimina"), valore: true, classe: "pp-bottone--pericolo" },
    { testo: t("annulla"), valore: false, classe: "pp-bottone--secondario" }
  ]);
  if (!risposta) {
    finestraModulo.showModal(); // ci ha ripensato: riapriamo il modulo com'era
    return;
  }
  for (const allegato of a.allegati || []) {
    try { await eliminaFile(allegato.id); } catch (errore) {}
  }
  appuntamenti = appuntamenti.filter(function (x) { return x !== a; });
  salvaAppuntamenti();
  disegnaTutto();
  PlayfulPop.avviso(t("eliminato", { titolo: a.titolo }));
}


/* ============================================================
   6. RICETTE, DOMANDE, CALENDARIO, COPIA DEI DATI
   ============================================================ */

/* Apre la finestra con la foto (o il PDF) della ricetta. */
let urlAperto = null;
async function apriAllegato(allegato) {
  let dato = allegato.blob ? allegato : null;
  if (!dato) {
    try { dato = await leggiFile(allegato.id); } catch (errore) { dato = null; }
  }
  if (!dato) {
    PlayfulPop.avviso(t("fileMancante"));
    return;
  }
  urlAperto = URL.createObjectURL(dato.blob); // un indirizzo temporaneo per il file
  $("nome-file").textContent = dato.nome;
  const anteprima = $("anteprima-file");
  anteprima.replaceChildren();
  if ((dato.tipo || "").startsWith("image/")) {
    const immagine = crea("img");
    immagine.src = urlAperto;
    immagine.alt = t("fotoDi", { nome: dato.nome });
    anteprima.append(immagine);
  } else {
    const riquadro = crea("div", "anteprima-pdf");
    riquadro.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONE.ricetta + "</svg>";
    riquadro.append(crea("span", null, t("documentoPdf")));
    anteprima.append(riquadro);
  }
  $("apri-file").href = urlAperto;
  $("scarica-file").href = urlAperto;
  $("scarica-file").download = dato.nome;
  $("finestra-file").showModal();
}

/*
  Una domanda con dei pulsanti (al posto delle finestre grigie del browser).
  Restituisce una Promise con il "valore" del pulsante toccato (null se chiudi la finestra).
*/
function chiedi(testo, scelte) {
  return new Promise(function (risolvi) {
    const finestra = $("finestra-domanda");
    $("testo-domanda").textContent = testo;
    const pulsanti = $("pulsanti-domanda");
    pulsanti.replaceChildren();
    for (const scelta of scelte) {
      pulsanti.append(pulsante("pp-bottone pp-bottone--pieno " + (scelta.classe || ""), null, scelta.testo, function () {
        risolvi(scelta.valore);  // la prima risposta vince: quella del "close" qui sotto viene ignorata
        finestra.close();
      }));
    }
    finestra.onclose = function () { risolvi(null); };
    finestra.showModal();
  });
}

/*
  ---------- "Prossimo controllo" ----------
  Parte da una visita effettuata. Scegli quando rifarla (intervallo veloce, intervallo tuo o data precisa):
  la aggiungiamo a "Da prenotare" con quella data come scadenza ("da fare entro").
  NON creiamo un appuntamento prenotato: il giorno vero lo saprai solo quando prenoti.
*/
let visitaDelControllo = null;   // la visita da cui parte il controllo

function programmaControllo(a) {
  visitaDelControllo = a;
  const modulo = $("modulo-controllo");
  modulo.reset();
  $("errore-controllo").hidden = true;
  $("testo-controllo").textContent = t("domandaControllo", { titolo: a.titolo, data: dataLunga(a.data) });
  // La data precisa parte già da "tra 6 mesi", così devi solo aggiustarla.
  $("campo-data-controllo").value = spostaMesi(a.data, 6);
  $("campo-data-controllo").min = spostaGiorni(a.data, 1);
  aggiornaControllo();
  $("finestra-controllo").showModal();
}

/*
  Calcola la data del controllo da quello che hai scelto.
  Gli intervalli contano dal giorno della visita (non da oggi). Restituisce "" se manca qualcosa.
*/
function dataDelControllo() {
  const a = visitaDelControllo;
  const scelta = $("modulo-controllo").querySelector('input[name="quando"]:checked').value;
  if (scelta === "data") return $("campo-data-controllo").value;
  if (scelta === "altro") {
    const n = Math.round(Number($("campo-quanti").value));
    if (!n || n < 1 || n > 99) return "";
    const unita = $("campo-unita").value;
    if (unita === "settimane") return spostaGiorni(a.data, n * 7);
    if (unita === "anni") return spostaMesi(a.data, n * 12);
    return spostaMesi(a.data, n);
  }
  return spostaMesi(a.data, Number(scelta));   // 1, 3, 6 o 12 mesi
}

/* Mostra i campi giusti (intervallo o data) e l'anteprima della data. */
function aggiornaControllo() {
  const scelta = $("modulo-controllo").querySelector('input[name="quando"]:checked').value;
  $("campi-intervallo").hidden = scelta !== "altro";
  $("campi-data-controllo").hidden = scelta !== "data";
  const data = dataDelControllo();
  // "Tra 4 mesi" → "tra 4 mesi": tra parentesi sta meglio con la minuscola.
  const quandoMinuscolo = data ? scadenza(data).charAt(0).toLowerCase() + scadenza(data).slice(1) : "";
  $("anteprima-controllo").textContent = data ? t("anteprimaControllo", { data: dataLunga(data), quando: quandoMinuscolo }) : "";
}

/* "Aggiungi a Da prenotare": controlla la data e crea il controllo. */
function salvaControllo(evento) {
  evento.preventDefault();
  const a = visitaDelControllo;
  const entro = dataDelControllo();
  const errore = $("errore-controllo");
  if (!entro) {
    errore.textContent = t("erroreControlloVuoto");
    errore.hidden = false;
    return;
  }
  if (entro <= a.data) {
    errore.textContent = t("erroreControlloPrima", { data: dataLunga(a.data) });
    errore.hidden = false;
    return;
  }
  const nuovo = {
    id: nuovoId(),
    creato: Date.now(),
    stato: "da-prenotare",
    titolo: a.titolo,
    luogo: a.luogo || "",
    reparto: a.reparto || "",
    medico: a.medico || "",
    data: "", ora: "", dataRicetta: "", priorita: "", nre: "", note: "",
    tipo: a.tipo || "",
    categoria: categoriaDi(a),
    entro: entro,
    controlloDi: a.id,         // ricordiamo da quale visita viene (lo scriviamo nella scheda)
    ricetta: false,            // per il controllo serve una ricetta nuova: il promemoria dirà di chiederla
    allegati: []
  };
  appuntamenti.push(nuovo);
  salvaAppuntamenti();
  $("finestra-controllo").close();
  disegnaTutto();
  festeggia(t("festaControllo", { data: dataLunga(nuovo.entro) }));
}

/* Il controllo già in programma per una visita (se c'è ancora da prenotare). */
function controlloDi(a) {
  return appuntamenti.find(function (x) { return x.controlloDi === a.id && x.stato === "da-prenotare"; });
}

/*
  "Nel calendario": scarica un file .ics, che il telefono apre con il suo calendario.
  Dentro c'è anche un promemoria il giorno prima.
*/
function scaricaCalendario(a) {
  // Nei file .ics virgole, punti e virgola e "a capo" vanno scritti con una barra davanti.
  function pulisci(testo) {
    return String(testo || "").replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
  }
  const giorno = a.data.replaceAll("-", "");
  let inizio, fine;
  if (a.ora) {
    const data = dataDaTesto(a.data);
    const pezzi = a.ora.split(":");
    data.setHours(Number(pezzi[0]), Number(pezzi[1]) + 60); // durata: un'ora
    inizio = "DTSTART:" + giorno + "T" + a.ora.replace(":", "") + "00";
    fine = "DTEND:" + testoData(data).replaceAll("-", "") + "T" + String(data.getHours()).padStart(2, "0") + String(data.getMinutes()).padStart(2, "0") + "00";
  } else {
    inizio = "DTSTART;VALUE=DATE:" + giorno;
    fine = "DTEND;VALUE=DATE:" + spostaGiorni(a.data, 1).replaceAll("-", "");
  }
  const descrizione = [a.medico, a.nre ? t("ricettaNre", { nre: a.nre }) : "", a.note].filter(Boolean).join("\n");
  const righe = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//I miei appuntamenti//IT",
    "BEGIN:VEVENT",
    "UID:" + a.id + "@appuntamenti",
    "DTSTAMP:" + new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z",
    inizio, fine,
    "SUMMARY:" + pulisci(a.titolo),
    "LOCATION:" + pulisci([a.luogo, a.reparto].filter(Boolean).join(", ")),
    "DESCRIPTION:" + pulisci(descrizione),
    "BEGIN:VALARM", "TRIGGER:-P1D", "ACTION:DISPLAY", "DESCRIPTION:" + pulisci(a.titolo), "END:VALARM",
    "END:VEVENT", "END:VCALENDAR"
  ];
  scaricaTesto(righe.join("\r\n"), "appuntamento-" + a.data + ".ics", "text/calendar");
}

/* Fa scaricare un testo come file. */
function scaricaTesto(testo, nome, tipo) {
  const url = URL.createObjectURL(new Blob([testo], { type: tipo }));
  const link = crea("a");
  link.href = url;
  link.download = nome;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
}

/* Trasforma un file in testo (base64), per metterlo dentro la copia dei dati. */
function fileInTesto(blob) {
  return new Promise(function (risolvi, rifiuta) {
    const lettore = new FileReader();
    lettore.onload = function () { risolvi(lettore.result); };
    lettore.onerror = function () { rifiuta(lettore.error); };
    lettore.readAsDataURL(blob);
  });
}

/* "Salva una copia": un file .json con appuntamenti E ricette. */
async function esportaDati() {
  const file = {};
  for (const a of appuntamenti) {
    for (const allegato of a.allegati || []) {
      const dato = await leggiFile(allegato.id);
      if (dato) {
        file[allegato.id] = { nome: dato.nome, tipo: dato.tipo, dati: await fileInTesto(dato.blob) };
      }
    }
  }
  const copia = { app: "appuntamenti", versione: 1, appuntamenti: appuntamenti, file: file };
  const esito = await salvaCopiaSulDispositivo(JSON.stringify(copia), "appuntamenti-copia-" + oggi() + ".json");
  // Il messaggio dice la verità: "salvata" SOLO se il sistema ci ha confermato che l'hai salvata.
  if (esito === "salvata") PlayfulPop.avviso(t("copiaSalvata"));
  else if (esito === "annullata") PlayfulPop.avviso(t("copiaNonSalvata"));
  else PlayfulPop.avviso(t("copiaScaricata"));
}

/*
  Salva il file della copia nel modo più sicuro che il dispositivo permette.
  Restituisce:
    "salvata"   → il sistema ci ha confermato che l'hai salvata (o condivisa, es. in File o su Drive);
    "annullata" → hai chiuso la finestra senza salvare;
    "scaricata" → abbiamo usato il download normale: lì il browser NON ci dice se è andato a buon fine.
*/
async function salvaCopiaSulDispositivo(testo, nome) {
  const blob = new Blob([testo], { type: "application/json" });

  // 1) Computer (Chrome, Edge): la finestra "Salva con nome". Si chiude solo dopo che il file è scritto.
  if (window.showSaveFilePicker) {
    try {
      const destinazione = await window.showSaveFilePicker({
        suggestedName: nome,
        types: [{ description: "Copia dei dati", accept: { "application/json": [".json"] } }]
      });
      const scrittura = await destinazione.createWritable();
      await scrittura.write(blob);
      await scrittura.close();
      return "salvata";
    } catch (errore) {
      if (errore.name === "AbortError") return "annullata";
      // Altri problemi (es. permesso negato): proviamo i modi successivi.
    }
  }

  // 2) Telefono (iPhone, Android): la finestra "Condividi", da cui scegli "Salva su File", Drive...
  //    Ci risponde "fatto" solo se scegli davvero dove mandarla; se la chiudi, ci dice "annullato".
  const fileCopia = new File([blob], nome, { type: "application/json" });
  if (navigator.canShare && navigator.canShare({ files: [fileCopia] })) {
    try {
      await navigator.share({ files: [fileCopia], title: nome });
      return "salvata";
    } catch (errore) {
      if (errore.name === "AbortError") return "annullata";
      // Es. "NotAllowedError" (il browser non ha aperto la finestra): usiamo il download normale.
    }
  }

  // 3) Ultima possibilità: il download normale (qui non possiamo sapere se l'hai tenuto).
  scaricaTesto(testo, nome, "application/json");
  return "scaricata";
}

/* "Carica una copia": sostituisce tutto con i dati del file scelto. */
async function importaDati() {
  const input = $("file-importa");
  const scelto = input.files[0];
  input.value = "";
  if (!scelto) return;
  let copia;
  try {
    copia = JSON.parse(await scelto.text());
  } catch (errore) {
    copia = null;
  }
  if (!copia || copia.app !== "appuntamenti" || !Array.isArray(copia.appuntamenti)) {
    PlayfulPop.avviso(t("copiaNonValida"));
    return;
  }
  const conferma = await chiedi(t("domandaCarica", { n: copia.appuntamenti.length }), [
    { testo: t("carica"), valore: true },
    { testo: t("annulla"), valore: false, classe: "pp-bottone--secondario" }
  ]);
  if (!conferma) return;
  try {
    await svuotaArchivio();
    for (const id in copia.file || {}) {
      const f = copia.file[id];
      const blob = await (await fetch(f.dati)).blob(); // dal testo base64 al file vero
      await salvaFile(id, { blob: blob, nome: f.nome, tipo: f.tipo });
    }
  } catch (errore) {
    PlayfulPop.avviso(t("ricetteNonCaricate"));
  }
  appuntamenti = copia.appuntamenti;
  salvaAppuntamenti();
  disegnaTutto();
  PlayfulPop.avviso(t("copiaCaricata"));
}


/* ============================================================
   CAMBIARE LINGUA (come in Medicine)
   ============================================================ */

/*
  Traduce tutti i testi fissi della pagina (quelli scritti nell'HTML),
  usando gli attributi data-testo, data-html, data-segnaposto e data-etichetta.
*/
function traduciPagina() {
  document.documentElement.lang = lingua; // dice al browser in che lingua è la pagina
  document.title = t("nomeApp");          // il titolo della scheda del browser

  // querySelectorAll("[data-testo]") trova TUTTI gli elementi che hanno quell'attributo.
  for (const el of document.querySelectorAll("[data-testo]")) {
    el.textContent = t(el.dataset.testo);
  }
  // innerHTML qui va bene: le frasi con le etichette le abbiamo scritte noi in TESTI.
  for (const el of document.querySelectorAll("[data-html]")) {
    el.innerHTML = t(el.dataset.html);
  }
  for (const el of document.querySelectorAll("[data-segnaposto]")) {
    el.placeholder = t(el.dataset.segnaposto);
  }
  for (const el of document.querySelectorAll("[data-etichetta]")) {
    el.setAttribute("aria-label", t(el.dataset.etichetta));
  }

  // I nomi sulle piastrelle dei tipi di visita.
  for (const nome of document.querySelectorAll(".piastrella-nome")) {
    nome.textContent = nomeTipo(nome.dataset.tipo);
  }
  // Il titolo del modulo (se è aperto, cambia anche lui).
  $("titolo-modulo").textContent = t(titoloModulo);

  // Il pulsante luna/sole: playful-pop.js legge le descrizioni da data-testo-scuro / data-testo-chiaro.
  const pulsanteTema = document.querySelector(".pp-cambia-tema");
  pulsanteTema.dataset.testoScuro = t("temaScuro");
  pulsanteTema.dataset.testoChiaro = t("temaChiaro");
  const descrizioneTema = document.documentElement.dataset.tema === "scuro" ? t("temaChiaro") : t("temaScuro");
  pulsanteTema.setAttribute("aria-label", descrizioneTema);
  pulsanteTema.title = descrizioneTema;

  // Evidenziamo il pulsantino della lingua attiva.
  $("lingua-it").setAttribute("aria-pressed", lingua === "it" ? "true" : "false");
  $("lingua-en").setAttribute("aria-pressed", lingua === "en" ? "true" : "false");
}

/* Hai toccato IT o EN: cambiamo lingua, la ricordiamo e ridisegniamo tutto. */
function cambiaLingua(nuovaLingua) {
  if (nuovaLingua === lingua) return;
  lingua = nuovaLingua;
  localStorage.setItem(CHIAVE_LINGUA, lingua);
  traduciPagina();
  disegnaTutto();   // le schede (date, "Tra 5 giorni", pulsanti...) nella lingua nuova
  scriviFrase();    // la mascotte ripete la stessa frase, tradotta
}


/* ============================================================
   7. L'AVVIO: colleghiamo pulsanti e campi alle loro azioni
   ============================================================ */

// Il menu in basso.
for (const tab of document.querySelectorAll(".pp-menu-basso button")) {
  tab.addEventListener("click", function () { mostraVista(tab.dataset.vista); });
}

// Il "+" fisso: se sei nella pagina "Da prenotare", il nuovo appuntamento parte già "da prenotare".
$("pulsante-aggiungi").addEventListener("click", function () {
  apriModulo(null, { stato: $("vista-prenotare").hidden ? "prenotato" : "da-prenotare" });
});
// I pulsanti degli stati vuoti (data-aggiungi="prenotato" / "da-prenotare").
for (const b of document.querySelectorAll("[data-aggiungi]")) {
  b.addEventListener("click", function () { apriModulo(null, { stato: b.dataset.aggiungi }); });
}

// Il modulo.
creaPiastrelleTipi();
modulo.addEventListener("submit", salvaModulo);
modulo.addEventListener("change", function (evento) {
  if (evento.target.name === "stato") aggiornaGruppi();
  if (evento.target.name === "tipo") tipoScelto();
  if (evento.target.name === "priorita" || evento.target.id === "campo-ha-ricetta") aggiornaGruppi();
  // Hai appena spuntato "Hai già la ricetta?": se c'è già una priorità, ricalcoliamo la scadenza.
  if (evento.target.id === "campo-ha-ricetta" && evento.target.checked) calcolaEntro();
  if (evento.target.name === "priorita" || evento.target.name === "categoria" || evento.target === campi.dataRicetta) calcolaEntro();
  if (evento.target.hasAttribute("aria-invalid")) nascondiErrore();
});
$("chiudi-modulo").addEventListener("click", function () { finestraModulo.close(); });
$("elimina-modulo").addEventListener("click", eliminaDalModulo);
$("aggiungi-file").addEventListener("click", function () { $("campo-file").click(); });
$("campo-file").addEventListener("change", fileScelti);

// La finestra del prossimo controllo.
$("modulo-controllo").addEventListener("submit", salvaControllo);
$("modulo-controllo").addEventListener("change", function () { $("errore-controllo").hidden = true; aggiornaControllo(); });
$("campo-quanti").addEventListener("input", aggiornaControllo);
$("chiudi-controllo").addEventListener("click", function () { $("finestra-controllo").close(); });

// La finestra della ricetta: quando si chiude, liberiamo l'indirizzo temporaneo del file.
$("chiudi-file").addEventListener("click", function () { $("finestra-file").close(); });
$("finestra-file").addEventListener("close", function () {
  if (urlAperto) URL.revokeObjectURL(urlAperto);
  urlAperto = null;
});

// La copia dei dati.
$("esporta").addEventListener("click", esportaDati);
$("importa").addEventListener("click", function () { $("file-importa").click(); });
$("file-importa").addEventListener("change", importaDati);

// Chiediamo al browser di non cancellare da solo i nostri dati quando la memoria scarseggia.
if (navigator.storage && navigator.storage.persist) {
  navigator.storage.persist();
}

// Quando torni nell'app (o passa la mezzanotte), ridisegniamo: "Domani" diventa "Oggi"...
let ultimoGiorno = oggi();
document.addEventListener("visibilitychange", function () {
  if (!document.hidden) disegnaTutto();
});
setInterval(function () {
  if (oggi() !== ultimoGiorno) {
    ultimoGiorno = oggi();
    disegnaTutto();
  }
}, 60000);

// La lingua: i due pulsantini IT / EN, e all'avvio traduciamo la pagina nella lingua salvata.
$("lingua-it").addEventListener("click", function () { cambiaLingua("it"); });
$("lingua-en").addEventListener("click", function () { cambiaLingua("en"); });
traduciPagina();

// La mascotte: la prima frase all'apertura, poi una nuova a ogni tocco.
$("mascotte").addEventListener("click", toccaMascotte);
// Anche toccando il fumetto la mascotte salta e cambia frase.
// (Il fumetto non è un pulsante: per tastiera e lettori vocali c'è già la mascotte, che lo è.)
$("fumetto").addEventListener("click", toccaMascotte);
$("festa").addEventListener("click", chiudiFesta);
nuovaFrase();

disegnaTutto();
