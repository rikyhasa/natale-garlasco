/* =====================================================================
   NATALE A GARLASCO — QUI SI CAMBIA TUTTO
   Questo è l'unico file che devi toccare per nomi, cifre, link e frasi.
   Dentro i testi puoi usare:  {nome}  {tetto}  {quota}  e il tag <em>…</em>.
   ===================================================================== */
window.CONFIG = {

  /* ---------- DATI DELL'EVENTO ---------- */
  EVENTO: {
    titolo: "Natale a Garlasco",
    data: "sabato 19 dicembre 2026",
    luogo: "Garlasco (PV)",
    indirizzo: "Largo I Maggio 39, Garlasco (PV)",   /* casa di Ludo */
    dataISO: "20261219",             /* per il calendario: AAAAMMGG */
    padrone: "Ludo",
    cenaOra: "20:00",
    rallyOra: "09:00",
    rallyKm: "circa 215 km",        /* calcolato sul percorso vero: 213 km da Assago a Garlasco */
    rallyLuogo: "casello di Assago",
    quota: 50,                       /* € a testa, cibo e bere */
    tetto: 25,                       /* € massimi per il regalo del Babbo Natale segreto */
    siamo: "una ventina"
  },

  /* ---------- WHATSAPP E PAGAMENTO ---------- */
  TEL: "393926369994",               /* numero con prefisso, senza + e senza spazi */
  PAGAMENTO: {
    metodo: "PayPal",                /* testo sul bottone */
    url: "https://www.paypal.com/pool/9uszNRkbsa?sr=wccr"                          /* es: https://paypal.me/tuonome/50   (vuoto = "ti mando il link io") */
  },

  /* ---------- INVITATI ----------
     rally:true  = giornata intera (rally + cena)
     rally:false = solo cena
     I "+1" sono segnaposto: quando sai i nomi veri, sostituiscili (es. "Gialle +1" -> "Marta").
     Se cambi un nome va rifatto il sorteggio (lo faccio io). */
  GUESTS: [
    { n: "Riccardo", rally: true },
    { n: "Ludo", rally: true },
    { n: "Tony", rally: true },
    { n: "Nic", rally: true, babbo: false, soloRally: true },
    { n: "Franco", rally: true },
    { n: "Laura", rally: true },
    { n: "Benni", rally: true },
    { n: "Guglie", rally: true },
    { n: "Tamara", rally: true },
    { n: "Defe", rally: true },
    { n: "Lello", rally: true },
    { n: "Gialle", rally: true, babbo: false, soloRally: true },
    { n: "Andre", rally: true },
    { n: "Tommy", rally: true, babbo: false, soloRally: true },
    { n: "Bruno", rally: true },
    { n: "Allegra", rally: true },
    { n: "Bubi", rally: true },
    { n: "Marione", rally: true },
    /* soloRally = viene solo al rally, non alla cena: fuori dal Babbo Natale segreto e niente quota. babbo:false = fuori dal Babbo Natale segreto (ha una pagina sua al posto della ruota); etichetta = come compare nella lista dei nomi */
    { n: "Mati", rally: true, etichetta: "Mati la migliore del mondo, scusa se non ti ho aggiunto" },
    { n: "Dio", rally: true, etichetta: "Dio (Reby)", nomeBabbo: "Dio (Reby)" }
  ],

  /* Mini-sorteggio a parte: queste due persone si fanno il regalo l'una all'altra (non sono nel giro degli altri e gli altri non le vedono sulla ruota) */
  COPPIA_BABBO: ["Mati", "Dio"],

  /* Coppie che NON devono pescarsi (usato solo quando si rifà il sorteggio) */
  COPPIE_VIETATE: [
    ["Riccardo", "Laura"],
    ["Guglie", "Tamara"],
    ["Franco", "Benni"]
  ],

  /* Se qualcuno rinuncia al Babbo Natale segreto, scrivi qui il suo nome:
     chi doveva fare il regalo a lui lo farà a chi lui avrebbe dovuto fare il regalo. */
  RITIRATI: ["Allegra", "Bubi", "Marione"],

  /* ---------- COMPORTAMENTO ---------- */
  FUGHE_MAX: 2,                      /* quante volte il "Sì" scappa prima di farsi prendere */
  ALTEZZA_ESAGERATA: 2.6,            /* quanto sono gonfiati i dislivelli sulla mappa 3D */
  DURATA_GUIDA_SEC: 40,              /* quanto dura il giro della macchinina sulla mappa */
  LINK_MAPS: "https://www.google.com/maps/dir/45.40944,9.1500/45.0160,9.1286/44.9060,9.1005/44.9212,9.1839/44.9311,9.1935/44.8580,9.3720/44.8020,9.3300/44.8234,9.1979/45.1953,8.9251/",

  /* ---------- LE TAPPE DEL RALLY ----------
     lon/lat servono alla mappa. "strade belle" = dalla tappa 2 alla 8 (numeri umani). */
  STRADE_BELLE: [2, 8],
  STOPS: [
    { h: "09:15", n: "Casello di Assago",    lon: 9.149,  lat: 45.397, tipo: "Partenza",
      d: "Ritrovo al casello di Assago: tutti passate da lì per scendere, quindi è il punto più comodo. Caffè al volo e si parte alle 9:15. Chi arriva dopo insegue, e se lo ricorda tutto il giorno." },
    { h: "10:15", n: "Casteggio",            lon: 9.1286, lat: 45.0160, tipo: "Fine pianura",
      d: "Qui finisce la pianura e iniziano le cose belle. Fin qui è solo trasferimento: si va in autostrada come persone civili (cit.)." },
    { h: "11:00", n: "Rocca Susella",        lon: 9.1005, lat: 44.9060, tipo: "Prima salita",
      d: "La prima salita vera: tornanti stretti tra i vigneti, con il castello che compare e sparisce. Stomaco avvisato." },
    { h: "11:45", n: "Fortunago",            lon: 9.1839, lat: 44.9212, tipo: "Caffè e foto",
      d: "Borgo di pietra in cima al cucuzzolo, tra i più belli d'Italia. Sosta caffè e foto alle macchine (alle macchine, non a voi)." },
    { h: "12:10", n: "Borgoratto Mormorolo", lon: 9.1935, lat: 44.9311, tipo: "Crinale",
      d: "Strada di crinale: campi da una parte, valle dall'altra e quasi nessuno davanti. Qui il rally diventa un po' rally." },
    { h: "12:45", n: "Romagnese",            lon: 9.3720, lat: 44.8580, tipo: "Val Tidone",
      d: "Si entra in Val Tidone e si attacca il Penice dal lato stretto e tortuoso, nel bosco. Asfalto meno regolare: se è bagnato, prudenza." },
    { h: "13:15", n: "Passo del Penice",     lon: 9.3300, lat: 44.8020, tipo: "1.149 m",
      d: "1.149 metri, il punto più alto della giornata. Si scende dall'altro versante, così non rifacciamo la stessa strada (siamo ambiziosi, non scemi)." },
    { h: "13:45", n: "Varzi",                lon: 9.1979, lat: 44.8234, tipo: "Pranzo", vista: true, sosta: 90, ristorante: "La Ginestrella",
      d: "Pranzo alla Ginestrella, sulle colline sopra Varzi (frazione Cella), con vista sulla valle. Un'ora e mezza abbondante. Varzi è famosa per il salame, e per ottimi motivi." },
    { h: "16:20", n: "Garlasco",             lon: 8.9251, lat: 45.1953, tipo: "Arrivo",
      d: "Arrivo da {padrone}, con la luce (il sole tramonta alle 16:38). Chi vuole resta qui per la giornata e si mette a cucinare con noi. Chi preferisce torna a casa, si fa una doccia e ritorna per la cena." }
  ],

  /* foto della vista di Varzi (facoltativa): metti il file in /assets e scrivi il percorso, es. "assets/varzi.jpg" */
  VARZI_FOTO: "",

  /* ---------- TUTTE LE FRASI ---------- */
  TESTI: {
    chi: {
      sopra: "Alt.",
      titolo: "Tu chi sei?",
      sotto: "Ci conosciamo? Questo invito è personale e non lo mostro a chiunque.",
      scegli: "Tocca il tuo nome:",
      fuoriLista: "Non sono in lista",
      fuoriListaRisposta: "E allora cosa ci fai qui? Scrivi a Riccardo: o c'è stato un errore, o sei entrato di soppiatto.",
      ritorno: "Allora non sei {nome}. Riprova, e stavolta dimmi la verità."
    },
    sicuro: {
      titolo: "{nome}… sicuro sicuro che sei tu?",
      sotto: "Guarda che poi se è uno scherzo mi arrabbio.",
      si: "Sì, sono io",
      no: "No",
      fughe: [
        "Eh no, troppo in fretta. Sicuro sicuro?",
        "Sul serio? Guarda che ti tengo d'occhio."
      ],
      preso: "Dai, scherzavo. Prendimi pure.",
      dopo: "Dai, va bene. Allora sei invitato a…",
      apri: "Vediamo il programma"
    },
    invito: {
      per: "Invito per",
      nonSei: "non sei tu?",
      etRally: "Giornata intera · rally + cena",
      etCena: "Serata · solo cena",
      ledeRally: "Si parte la mattina presto con le macchine e si finisce a tavola. Sì, hai letto bene: presto. Ti sveglieremo con affetto.",
      ledeCena: "Per te niente sveglia: arrivi alle 20, fresco come una rosa, e trovi gli altri già provati dal rally.",
      fattiDove: "Dove", fattiCena: "Cena", fattiRally: "Rally", fattiSiamo: "Siamo",
      fattiDoveVal: "{indirizzo}, da {padrone}",
      fattiCenaVal: "dalle {cenaOra}",
      fattiRallyVal: "ritrovo {rallyOra}, casello di Assago",
      rallyEt: "la mattina",
      rallyTitolo: "Il rally",
      rallyIntro: "Si parte dal casello di Assago, che tanto ci passate tutti per scendere, e si va giù nell'Oltrepò Pavese: vigneti, borghi sul cucuzzolo, tornanti e il Passo del Penice a 1.149 metri. {km} di strada, pranzo a Varzi e arrivo a Garlasco prima del buio. Non è una gara. È una gara, ma finta.",
      rallyFineTit: "E a fine rally?",
      rallyFine: "Si finisce a Garlasco da {padrone}. Chi vuole <b>resta per la giornata</b> e si mette a cucinare con noi. Chi preferisce <b>torna a casa</b>, si fa una doccia e ritorna per la cena alle {cenaOra}. Va bene tutto, basta scriverlo a Riccardo.",
      mappaMuovi: "Muovi la mappa",
      mappaFatto: "Fatto, fammi scorrere",
      mappaGuida: "Guida",
      mappaFerma: "Ferma",
      mappaAlto: "Dall'alto",
      mappaVista: "La vista da Varzi",
      mappaEsagero: "Dislivelli ×{ve}: nella realtà sono un po' meno cattivi.",
      mappaHint: "Tocca un numero per volare lì. Muovi la mappa per girarla.",
      profilo: "Profilo altimetrico: tocca e trascina per scorrere la giornata.",
      noGl: "Il telefono non vuole saperne del 3D. Ti lascio il profilo e l'elenco delle tappe, che dicono le stesse cose.",
      tappeTitolo: "Le tappe",
      maps: "Aprilo in Google Maps",
      regole: "Si va in colonna ma senza fare i fenomeni: chi resta indietro ritrova tutti alla tappa dopo. A dicembre il Penice può avere neve, e se il fondo è bagnato cambiamo versante di salita.",
      cenaEt: "la sera",
      cenaTitolo: "La cena",
      cenaIntro: "Dalle {cenaOra} a casa di {padrone}, in {indirizzo}: cucina enorme, più forni che persone ragionevoli. Cuciniamo noi, voi mangiate e fate i complimenti. Il menu lo stiamo chiudendo: un primo della tradizione, risotto <em>oppure</em> polenta con spezzatino o salsiccia, più piatti natalizi. I dolci arrivano a turno. Da bere, come di consuetudine, vino a manetta. E se vuoi portare la tua dolce metà (o un +1) è il benvenuto: basta dirlo a Riccardo.",
      scaletta: [
        { h: "20:00", t: "Si arriva", d: "Bollicine e qualcosa da sgranocchiare mentre finisce di cuocere." },
        { h: "21:00", t: "A tavola", d: "Primo caldo, secondo, contorni. Nessuno si alza finché non lo dice il cuoco." },
        { h: "23:00", t: "Dolci e Babbo Natale segreto", d: "Il momento per cui vale la pena restare svegli." },
        { h: "dopo",  t: "Si vedrà", d: "Carte, musica. Chi vuole dormire lì lo scriva prima a Riccardo." }
      ],
      calendario: "Aggiungi al calendario",
      calendarioGoogle: "Google Calendar",
      mappaSosta: "Pausa pranzo: {r}",
      calTitolo: "Natale a Garlasco",
      calDescRally: "Rally: ritrovo alle {rallyOra} al casello di Assago. Cena da {padrone} alle {cenaOra}.",
      calDescCena: "Cena da {padrone} alle {cenaOra}.",
      avanti: "Va bene, e quindi?"
    },
    risposta: {
      titolo: "E quindi, con tutto 'sto po' po' di programma, vieni o <em>NO</em>?",
      si: "Ci sono",
      no: "Non ce la faccio",
      rallyQ: "E al rally della mattina? Ci si sveglia presto?",
      rallySi: "Anche al rally",
      rallyNo: "Solo alla cena",
      msgTit: "Il tuo messaggio per Riccardo",
      msgWa: "Mandalo su WhatsApp",
      msgNota: "Non parte da solo: premi il bottone e confermi tu su WhatsApp. Se hai altro da dire, scrivilo lì.",
      msgSi: "{nome}: ci sono! Rally + cena.",
      msgSiSoloCena: "{nome}: ci sono alla cena, il rally lo salto.",
      msgSiRallyDopo: "{nome}: ci sono alla cena. Sul rally ti dico.",
      msgSiCena: "{nome}: ci sono alla cena.",
      msgNo: "{nome}: purtroppo il 19 non ci sono.",
      peccato: "Ci mancherai. Lo dico per educazione, ma anche un po' sul serio. Se cambi idea, torna qui.",
      avanti: "Avanti: il Babbo Natale segreto",
      avantiSolo: "Avanti"
    },
    babbo: {
      introSu: "Dato che vieni, ti tocca il…",
      introVai: "Vediamo chi ti tocca",
      titolo: "Babbo Natale segreto",
      testo: "Dai, visto che ci vogliamo tutti bene, sarebbe maleducazione arrivare a Natale a mani vuote. Quindi: ognuno fa un regalo a una persona sola, e quella persona la decide la ruota.",
      tetto: "Tetto di spesa: <b>{tetto} €</b>. Oltre non si va. <em>Imagination is the limit</em>.",
      regole: [
        "Premi il bottone e la ruota ti dice a chi lo devi fare.",
        "Il nome è un segreto. Neanche sotto tortura. Neanche a {padrone}.",
        "Il pacco lo porti incartato, senza nome sopra. I regali si aprono dopo i dolci."
      ],
      estrai: "Estrai",
      giro: "La ruota gira…",
      risultato: "Devi fare un regalo a",
      sotto: "Shh. Segreto. Il biglietto è già in tasca, non c'è bisogno di farlo vedere in giro.",
      rigira: "Rigira la ruota (tanto esce lo stesso)",
      chiusura: "E mi raccomando: se non porti il regalo, paghi da bere a tutti. Ti conviene organizzarti prima.",
      avanti: "Ultima cosa",
      soloTit: "Ci basta la tua presenza.",
      soloAvanti: "Ultima cosa",
      soloRallyTit: "Il Babbo Natale segreto è roba da cena, e tu a cena non ci sei. Per te niente regalo da fare e niente da ricevere.",
      soloRallyAvanti: "Torna all'invito"
    },
    quota: {
      titolo: "Senti, tutto molto bello, ma…",
      testo: "Darti da mangiare e da bere costa. Io non sono una cooperativa: me li dai questi <b>{quota} €</b> per pagarmi le cose?",
      paga: "Paga {quota} € con {metodo}",
      inArrivo: "Il link per pagare te lo mando io su WhatsApp",
      oppure: "Oppure dammeli a mano il 19, ma non fare il furbo.",
      fine: "Fatto. Ci vediamo il 19 a Garlasco.",
      riapri: "Torna all'invito"
    },
    piede: "Garlasco, 19 dicembre 2026 · ci vediamo lì"
  }
};
