/* ============================================================================
   Robo Tools — contenuti del sito
   ----------------------------------------------------------------------------
   Questo file è l'UNICA fonte dei testi: per cambiare un testo, una versione o
   un'immagine modifica solo qui. Le immagini "images" sono segnaposto (SVG):
   per usare uno screenshot vero, metti il file in assets/img/screenshots/ e
   cambia il percorso, ad esempio  images: ["assets/img/screenshots/baseform-1.png", ...]
   ============================================================================ */
var SITE = {
  name: 'Robo Tools',
  compat: 'SketchUp 2023 – 2027',
  menu: 'Estensioni › Robo Tool',
  /* codice GoatCounter (statistiche delle visite, senza cookie): la parte prima di .goatcounter.com; vuoto = nessuna statistica */
  statsCode: 'robotools'
};

var CATEGORIES = ['Modellazione', 'Distribuzione', 'Organizzazione', 'Ottimizzazione', 'Produttività', 'Sviluppo'];

var PLUGINS = [
  /* ------------------------------------------------------------------ BASEFORM */
  {
    id: 'baseform', name: 'robo baseform', version: '2.7', os: 'both', category: 'Modellazione', hue: 12,
    donationPrompt: true,
    video: 'HNateALn77s',
    images: ['assets/img/screenshots/baseform-1.jpg', 'assets/img/screenshots/baseform-2.jpg'],
    tagline: "Solidi 3D, forme 2D e curve, posati su facce e linee con un clic.",
    simple: "Scegli se lavorare in 3D o in 2D, scegli la forma nella barra in alto a sinistra della vista e scrivi le misure: l’anteprima si aggiorna mentre scrivi. Clicca su una faccia o su una linea e la forma nasce lì, sempre perpendicolare, anche dentro gruppi e componenti senza aprirli.",
    intro: ["robo baseform è una barra fissa nella vista di SketchUp per creare in pochi secondi solidi, forme piane e curve: cubo, cilindro, cono, tronco di cono, sfera, icosfera, toro, helix, quadrato, cerchio e spirale. Scrivi le misure e la forma è pronta, già chiusa e liscia.", "Dalla versione 2.0 ogni forma si posa su facce e linee, anche su quelle dentro gruppi e componenti, senza entrarci: perpendicolare alle facce e, dalla 2.2, di traverso su linee e curve, con l’asse Z blu lungo il segmento (una forma 2D diventa un profilo per Seguimi). Con la stessa barra puoi anche spostare o copiare un gruppo o un componente che esiste già."],
    main: [{"t": "Solidi, forme piane e curve", "d": "Sette solidi chiusi e lisci, l’helix in 3D, e in 2D quadrato, cerchio e spirale. Per ognuno compaiono solo le misure che servono."}, {"t": "Un pulsante per 2D e 3D", "d": "Il primo pulsante della barra passa da un livello all’altro: la barra resta corta e si vede subito su quale livello sei."}, {"t": "Sempre perpendicolare", "d": "Muovi il mouse su una faccia o una linea: la forma si orienta da sola, anche dentro gruppi e componenti chiusi. Dove non c’è niente, va a terra."}, {"t": "Anteprima dal vivo", "d": "L’anteprima si vede già all’apertura e cambia a ogni cifra che scrivi, anche quando il mouse è sulla barra."}, {"t": "Campi comodi", "d": "Il clic mette il cursore sulla cifra, il doppio clic seleziona tutto e le freccette aumentano o diminuiscono il valore."}, {"t": "Sposta e copia oggetti", "d": "Con Oggetto prendi un gruppo o un componente esistente e lo sposti o ne fai copie su facce e linee, senza cambiarne le misure."}],
    steps: ["Apri robo baseform dalla barra strumenti o dal menu Robo Tool: la barra compare in alto a sinistra della vista.", "Scegli 2D o 3D con il primo pulsante, poi la forma, e scrivi le misure: l’anteprima segue ciò che scrivi.", "Muovi il mouse su una faccia o una linea e clicca. Con Ruota Z attivo gira la forma e clicca di nuovo per confermare. Puoi posare anche con il tasto Invio."],
    how: [{"t": "Il problema che risolve", "d": "Per avere una forma precisa su una superficie inclinata o dentro un gruppo, in SketchUp servono più strumenti: disegni, estrudi, orienti, entri nel gruppo. robo baseform riunisce tutto in una barra: scegli la forma, scrivi le misure e clicca dove deve andare."}, {"t": "Passo 1 · Livello e forma", "d": "Il primo pulsante mostra il livello in uso, 3D o 2D. In 3D trovi Cubo, Cilindro, Cono, Tronco, Sfera UV, Icosfera, Toro, Helix e Oggetto; in 2D Quadrato, Cerchio, Spirale e Oggetto. La sezione Forma è azzurra in 3D e verde in 2D."}, {"t": "Passo 2 · Le misure", "d": "Il clic mette il cursore sulla cifra, il doppio clic seleziona tutto, le freccette a destra cambiano il valore, Tab passa al campo dopo. Le misure sono nell’unità del modello. La catena tiene proporzionali i lati del cubo e del quadrato e i due diametri dell’helix."}, {"t": "Passo 3 · Dove va", "d": "L’asse Z della forma è sempre perpendicolare alla faccia o alla linea sotto il mouse, anche dentro gruppi e componenti. Il tasto Tab o Inverti Z la porta dall’altra parte. Con Ruota Z, dopo il clic la giri attorno all’asse con il mouse, oppure scrivi i gradi."}, {"t": "Quale punto sta sull’asse", "d": "Per i solidi: angolo, centro della base o centro. Per il quadrato: centro, angolo o bordo. Per l’helix: lato, centro inferiore o centro a metà altezza. Per la spirale: centro, inizio o fine."}, {"t": "Helix e spirale", "d": "Sono una curva unica. L’helix ha diametro iniziale e finale, altezza, spire e segmenti totali; la spirale piatta ha i due diametri, spire e segmenti totali, e può partire dal centro."}, {"t": "Oggetti esistenti", "d": "Con Oggetto clicchi un gruppo o un componente e scegli Sposta o Copia: lo posi su facce e linee, perpendicolare, e le sue misure restano le stesse."}, {"t": "Un esempio concreto", "d": "Devi mettere dei fori cilindrici su una parete inclinata. Scegli Cilindro, scrivi raggio e altezza e porta il mouse sulla parete: il cilindro si mette perpendicolare da solo. Clicchi, confermi la rotazione e prosegui con il successivo. Un Ctrl+Z annulla l’ultimo."}],
    pros: ["Solidi, forme 2D e curve in un solo strumento", "Sempre perpendicolare a facce e linee", "Funziona dentro gruppi e componenti senza aprirli", "Anteprima dal vivo mentre scrivi", "Sposta e copia oggetti esistenti", "Guida integrata in cinque lingue", "Un solo Ctrl+Z per ogni posizionamento"],
    solves: [{"p": "Per una forma precisa servono più strumenti e passaggi.", "s": "Un unico comando: scegli la forma, scrivi le misure e clicca."}, {"p": "Orientare un oggetto su una superficie inclinata è lungo.", "s": "La forma si mette da sola perpendicolare alla faccia o alla linea."}, {"p": "Per lavorare dentro un gruppo bisogna aprirlo.", "s": "Facce e linee interne si usano senza entrare nel gruppo."}, {"p": "Non sai dove atterrerà il volume finché non è disegnato.", "s": "L’anteprima mostra forma, posizione e assi prima del clic."}],
    specs: [["Oggetti 3D", "Cubo, cilindro, cono, tronco di cono, sfera UV, icosfera, toro, helix"], ["Oggetti 2D", "Quadrato, cerchio, spirale"], ["Oggetti esistenti", "Sposta e copia gruppi e componenti"], ["Barra", "Nella vista, spostabile in basso e a destra"], ["Guida", "In 5 lingue"], ["Menu", "Robo Tool › robo baseform"], ["Barra strumenti", "1 pulsante"], ["Annullamento", "Un solo Ctrl+Z"]]
  },

  /* --------------------------------------------------------------- BOOLEAN */
  {
    id: 'boolean', name: 'robo boolean', version: '1.5', os: 'both', category: 'Sviluppo', hue: 0,
    videos: ['x7rvbW2ibpU', 'WlgzGlsY7Fc'],
    images: ['assets/img/screenshots/boolean-1.jpg', 'assets/img/screenshots/boolean-2.jpg'],
    tagline: 'Unione, sottrazione, intersezione, taglia, dividi: operazioni booleane in due clic, anche su oggetti non solidi.',
    simple: 'Premi un’operazione nella barra, clicca il primo oggetto (riquadro verde) e poi il secondo (riquadro arancione): l’operazione parte subito. Con il motore robo il calcolo avviene fuori da SketchUp, veloce e senza rischio di chiusure; un solo Ctrl+Z annulla tutto.',
    intro: [
      'robo boolean unisce, sottrae, interseca, taglia e divide gruppi e componenti, come i comandi Solidi di SketchUp. In più c’è l’unione di un oggetto: un gruppo che contiene più solidi sovrapposti diventa un solido solo.',
      'Il suo punto di forza: funziona anche su elementi non solidi. Buchi, facce in più, superfici aperte, gruppi dentro gruppi: l’operazione si fa lo stesso, dove i comandi Solidi di SketchUp si rifiutano. Decidi tu se il risultato va chiuso in solido o se le aperture devono restare come sono.'
    ],
    main: [
      { t: 'Sei operazioni in una barra', d: 'Unione, sottrazione, intersezione, taglia (gli oggetti che tagliano restano, come uno stampo), dividi (tutti i pezzi possibili) e unione di un oggetto. L’ultima icona a destra apre le opzioni.' },
      { t: 'Due clic, nessuna domanda', d: 'L’oggetto sotto il mouse mostra già il suo riquadro: verde per il primo, arancione per il secondo. Sopra ogni riquadro una pillola col numero e il ruolo: 1 Destinatario, 2 Agisce su 1. Al secondo clic l’operazione parte, senza Invio e senza finestre.' },
      { t: 'Superfici aperte tagliate da SketchUp', d: 'Dentro un gruppo, le parti che non sono un volume chiuso (superfici sciolte, facce con bordi aperti) non vanno al motore, che avrebbe bisogno di un solido: le taglia SketchUp con la sua intersezione e tiene solo quello che resta fuori. Niente facce perse, niente chiusure inventate.' },
      { t: 'Motore robo, fuori da SketchUp', d: 'Con il motore robo (un programma a parte, scritto in Rust) il calcolo avviene in un processo separato: SketchUp resta libero e, se il calcolo fallisce, il modello non cambia. Senza il motore lavora il motore dei solidi di SketchUp, con protezioni sugli oggetti pesanti.' },
      { t: 'Anche su oggetti non solidi', d: 'Buchi, linee con più di due facce, gruppi dentro gruppi: l’operazione si fa lo stesso. Con «Chiudi in solido» spento le aperture degli oggetti restano aperte; acceso, il plugin prova in tutti i modi a chiudere il risultato.' },
      { t: 'Materiali e texture al loro posto', d: 'Il colore dato a un intero gruppo passa alle sue facce, le texture restano dove erano e le facce sullo stesso piano tornano una faccia sola.' },
      { t: 'Opzioni e Aiuto in cinque lingue', d: 'Prima e dopo l’operazione, originali da tenere o nascondere, risultato come componente, linee ammorbidite. Ogni opzione ha la sua spiegazione al passaggio del mouse.' }
    ],
    steps: ['Premi un’operazione nella barra robo boolean (o nel menu Estensioni › Robo Tool › robo boolean).', 'Clicca il primo oggetto: riquadro verde. Per l’unione di un oggetto basta questo clic.', 'Clicca il secondo oggetto: riquadro arancione, e l’operazione parte subito. Un solo Ctrl+Z la annulla.'],
    how: [
      { t: 'Il problema che risolve', d: 'I comandi Solidi di SketchUp lavorano solo su solidi perfetti e su modelli complessi possono chiudere SketchUp. robo boolean calcola fuori da SketchUp con il motore robo, lavora anche su oggetti con buchi e lascia scegliere se chiuderli.' },
      { t: 'Le sei operazioni', d: 'Unione: tutti gli oggetti diventano un solido, senza facce dentro. Sottrazione: gli altri oggetti scavano il primo e spariscono. Intersezione: resta solo il volume comune. Taglia: come la sottrazione, ma gli oggetti che tagliano restano. Dividi: due oggetti diventano tre pezzi, il primo, la parte comune e il secondo. Unione di un oggetto: i solidi sovrapposti dentro un gruppo diventano uno solo.' },
      { t: 'Scegliere gli oggetti', d: 'Quando premi l’operazione la selezione si svuota: gli oggetti si scelgono sempre col mouse. Quello sotto il cursore mostra già il riquadro che avrà, verde per il primo e arancione per il secondo, con una pillola: «1 Destinatario» (il risultato prende il suo nome, tag e materiale) e «2 Agisce su 1». La barra di SketchUp dice quale oggetto inserire. Esc chiude lo strumento.' },
      { t: 'Chiudi in solido', d: 'Spento, il plugin fa solo l’operazione booleana: i buchi che gli oggetti avevano restano aperti anche nel risultato. Acceso, prova in tutti i modi a chiudere: prima gli oggetti aperti, poi il risultato, riempiendo ogni buco con facce girate come quelle vicine.' },
      { t: 'Le altre opzioni', d: 'Prima dell’operazione: ripara i solidi togliendo le linee vaganti, propaga i materiali, ottimizza i modelli piccoli, modalità robusta che riprova a scala più grande. Dopo: unisci le facce sullo stesso piano, ammorbidisci le linee, risultato come componente. Originali: tieni l’oggetto principale o quelli che uniscono e tagliano, e nascondili. Ogni modifica vale subito; Annulla rimette le opzioni com’erano.' },
      { t: 'Il motore robo', d: 'È un programma a parte, incluso nel plugin (cartella bin). Riceve i triangoli degli oggetti, calcola con manifold-rust e restituisce il risultato, che SketchUp ricostruisce con le facce, i materiali e le texture degli originali. Due sfere di 32.000 triangoli si uniscono in circa un decimo di secondo.' },
      { t: 'Un esempio concreto', d: 'Hai un blocco di legno con un foro sotto e vuoi scavarci dentro un cilindro. Premi Sottrazione, clicchi il blocco e poi il cilindro: in un decimo di secondo il cilindro diventa un incavo, con la venatura del legno al suo posto. Con «Chiudi in solido» spento il foro sotto resta aperto; acceso, viene chiuso e il blocco diventa un solido.' }
    ],
    pros: ['Funziona anche su elementi non solidi: il punto di forza', 'Sei operazioni booleane in una barra', 'Superfici aperte tagliate con precisione, senza facce perse', 'Calcolo fuori da SketchUp, senza rischio di chiusure', 'Materiali e texture mantenuti', 'Un solo Ctrl+Z per operazione', 'Aiuto e opzioni in cinque lingue'],
    solves: [
      { p: 'I comandi Solidi di SketchUp rifiutano gli oggetti che non sono solidi perfetti.', s: 'robo boolean fa l’operazione lo stesso, e chiude il risultato solo se lo chiedi.' },
      { p: 'Su modelli complessi un’operazione booleana può chiudere SketchUp.', s: 'Con il motore robo il calcolo avviene in un processo separato: se fallisce, il modello non cambia.' },
      { p: 'Un modello scaricato è fatto di tanti pezzi sovrapposti dentro un gruppo.', s: 'L’unione di un oggetto li fonde in un solido solo con un clic.' }
    ],
    specs: [['Menu', 'Robo Tool › robo boolean'], ['Barra strumenti', '6 operazioni e Opzioni'], ['Richiede', 'SketchUp 2023 o successivo, Pro; motore robo per Windows e macOS (incluso nel plugin)'], ['Motore', 'robo_bool_engine (Rust + manifold-rust), incluso nel plugin'], ['Annullamento', 'Un solo Ctrl+Z per operazione'], ['Lingue', 'Italiano, English, Deutsch, Français, Español']],
  },

  /* --------------------------------------------------------------- EXTRACT */
  {
    id: 'extract', name: 'robo extract', version: '1.7', os: 'both', category: 'Modellazione', hue: 170,
    donationPrompt: true,
    video: 'i5yUt-ivkFQ',
    images: ['assets/img/screenshots/extract-1.jpg'],
    tagline: 'Copia facce e linee fuori dai gruppi, nella stessa posizione.',
    simple: 'Passa il mouse su una faccia o una linea di qualsiasi gruppo o componente, anche chiuso: Robo la evidenzia e, con un clic, ne crea una copia fuori dal gruppo, nella stessa identica posizione e inclinazione. Funziona su piani inclinati e su forme organiche, e non serve aprire né selezionare nulla.',
    intro: [
      'robo extract è lo strumento per prendere una faccia o una linea dall\'interno di un gruppo o di un componente e averne una copia fuori, nella stessa identica posizione. Non devi aprire il gruppo, né copiare e incollare: basta passare il mouse e cliccare.',
      'Serve ogni volta che ti occorre usare una parte di un oggetto già modellato: la sagoma di una parete per disegnarci sopra, il profilo di un pezzo per costruirne un altro, una superficie organica da riutilizzare. La copia arriva già al posto giusto, anche su piani inclinati.'
    ],
    main: [
      { t: 'Funziona dentro i gruppi chiusi', d: 'Evidenzia e copia facce e linee anche dentro gruppi e componenti annidati, senza aprirli e senza selezionare nulla prima.' },
      { t: 'Stessa posizione e inclinazione', d: 'La copia si sovrappone all\'originale, anche se l\'oggetto è stato ruotato, ingrandito o specchiato. Se preferisci, puoi farla comparire accanto.' },
      { t: 'Superfici organiche', d: 'Su una forma curva prende in un colpo solo tutta la zona liscia, con un limite regolabile da una barra con anteprima.' },
      { t: 'Più elementi insieme', d: 'Con Maiusc aggiungi altre facce o linee e le copi tutte in un unico nuovo gruppo. Su un arco o un cerchio prende la curva intera.' }
    ],
    steps: ['Clicca il pulsante robo extract nella barra strumenti (o nel menu): parte lo strumento e si apre la finestra delle preferenze.', 'Passa il mouse su una faccia o una linea: diventa arancione e la barra di stato dice dove andrà la copia.', 'Clicca: la copia compare in un nuovo gruppo, già selezionata. Maiusc+clic per aggiungerne altre.'],
    how: [
      { t: 'Il problema che risolve', d: 'Quando una faccia o una linea sta dentro un gruppo o un componente, per usarla devi aprire il gruppo, copiare, uscire e incollare, con il rischio di spostarla o di sbagliare livello. Se poi l\'oggetto è stato ruotato, ingrandito o specchiato, rimetterla nel punto esatto diventa un lavoro lungo. robo extract fa tutto con un clic, senza aprire nulla.' },
      { t: 'Passo 1 · Attiva lo strumento', d: 'Premi il pulsante robo extract (o la voce di menu): parte lo strumento e si apre la finestra delle preferenze. Non devi selezionare niente prima e non devi entrare nei gruppi: lo strumento arriva da solo a facce e linee dentro gruppi e componenti chiusi, anche annidati.' },
      { t: 'Passo 2 · Passa il mouse e guarda', d: 'Muovendo il mouse sopra una faccia o una linea, questa diventa arancione e la barra di stato ti dice dove andrà la copia. Il plugin legge la posizione dall\'istanza esatta sotto il cursore, quindi traslazioni, rotazioni, scale e specchi non spostano il risultato.' },
      { t: 'Passo 3 · Clicca per copiare', d: 'Con un clic la copia compare in un nuovo gruppo, già selezionata. Con Maiusc+clic aggiungi altre facce, segmenti o curve dello stesso gruppo e li copi tutti insieme. Se punti un segmento di un arco o di un cerchio, prende la curva intera.' },
      { t: 'Dove finisce la copia', d: 'Con niente di aperto la copia nasce nella radice del modello, fuori dal gruppo di origine. Se hai un gruppo aperto per la modifica, e scegli la geometria di un altro gruppo, la copia entra nel gruppo aperto; se scegli la sua stessa geometria, sale di un livello.' },
      { t: 'Superfici organiche', d: 'Una superficie curva è fatta di centinaia di piccole facce. Cliccandone una, lo strumento la estende alle facce vicine finché la piega non supera il "limite di levigatezza". Nelle Preferenze uno slider con anteprima in tempo reale mostra quanto cambia la selezione.' },
      { t: 'Stessa posizione o accanto', d: 'Di default la copia si sovrappone esattamente all\'originale. Disattivando "Copia nella stessa posizione" compare invece accanto, spostata di lato, così le vedi entrambe. Il pulsante "Applica" salva le impostazioni e conferma gli elementi raccolti, come il tasto Invio. Materiali, tag e interfaccia sono disponibili in cinque lingue.' },
      { t: 'Un esempio concreto', d: 'Hai un edificio modellato in tanti gruppi e vuoi disegnare un serramento sulla facciata di una parete inclinata. Attivi robo extract, passi il mouse sulla parete, che si colora, e clicchi: la copia della faccia appare esattamente sulla parete, con la stessa inclinazione, fuori dal gruppo. Ora puoi disegnarci sopra senza aprire niente. Un Ctrl+Z annulla la copia.' }
    ],
    pros: ['Non serve aprire i gruppi', 'Posizione e inclinazione identiche all\'originale', 'Funziona su superfici inclinate e organiche', 'Materiali, tag e interfaccia in 5 lingue'],
    solves: [
      { p: 'Estrarre una faccia da un gruppo significa aprirlo, copiare e incollare, con il rischio di spostarla.', s: 'Un clic crea la copia già nella posizione giusta, senza aprire nulla.' },
      { p: 'Le superfici organiche sono fatte di centinaia di piccole facce.', s: 'La porzione liscia viene presa tutta in un colpo, con un limite regolabile.' }
    ],
    specs: [['Menu', 'Robo Tool › robo extract (una sola voce)'], ['Barra strumenti', '1 pulsante'], ['Lingue', 'Italiano, English, Deutsch, Français, Español'], ['Annullamento', 'Un solo Ctrl+Z']]
  },

  /* --------------------------------------------------------------- DEMOLITION */
  {
    id: 'demolition', name: 'robo demolition', version: '1.8', os: 'both', category: 'Sviluppo', hue: 15,
    video: 'wDJofP1p-6I',
    images: ['assets/img/screenshots/demolition-1.jpg', 'assets/img/screenshots/demolition-2.jpg', 'assets/img/screenshots/demolition-3.jpg', 'assets/img/screenshots/demolition-4.jpg'],
    tagline: 'Riduce i triangoli di una mesh pesante, mantenendo la forma.',
    simple: 'Seleziona facce, gruppi o componenti pesanti: robo demolition ne mostra in anteprima la versione più leggera, disegnata sul modello, e con una barra decidi quanto demolire. Il motore è incluso nel plugin, non serve installare nulla; gli oggetti interni restano oggetti e i materiali restano al loro posto.',
    intro: [
      'robo demolition alleggerisce gli oggetti con troppi triangoli, per esempio quelli importati da altri programmi o scaricati da internet. Ne crea una versione più semplice che conserva la forma, ma pesa molto meno.',
      'Serve quando il modello è lento, il file è enorme o SketchUp fatica a muoversi. Vedi il risultato in anteprima sul modello e decidi tu quanto semplificare con una barra, prima di applicare.'
    ],
    main: [
      { t: 'Anteprima con barra di regolazione', d: 'La versione alleggerita compare in blu sopra l\'oggetto: muovi la barra per demolire di più o di meno e guarda subito come cambia la forma.' },
      { t: 'Due modi di semplificare', d: 'Uno privilegia la qualità della forma, l\'altro è velocissimo e leggerissimo. Scegli in base all\'oggetto.' },
      { t: 'Gruppi e componenti restano separati', d: 'Ogni oggetto viene alleggerito al suo posto, senza essere unito agli altri.' },
      { t: 'Materiali e tag mantenuti', d: 'Colori, texture e tag restano come prima, e le facce rovesciate sulle forme chiuse vengono sistemate.' },
      { t: 'Tutto sul tuo computer', d: 'Il lavoro avviene in locale, senza servizi online, e un solo Ctrl+Z ripristina tutto.' }
    ],
    steps: ['Seleziona le facce, i gruppi o i componenti da alleggerire.', 'Premi Anteprima: la mesh più leggera viene disegnata in blu sul modello. Muovi la barra per demolire di più o di meno.', 'Premi Applica: un solo Ctrl+Z ripristina tutto.'],
    how: [
      { t: 'Il problema che risolve', d: 'Ogni superficie in SketchUp è fatta di facce, e un oggetto curvo o scansionato può averne centinaia di migliaia. Il modello diventa lento, la vista va a scatti, il file pesa decine di megabyte e il rendering fatica. Molte di quelle facce però sono invisibili a occhio: su una superficie quasi piatta servono pochissimi triangoli per avere lo stesso aspetto. robo demolition elimina quelli inutili e tiene quelli che contano.' },
      { t: 'Passo 1 · Scegli cosa alleggerire', d: 'Seleziona facce sciolte, gruppi o componenti, anche tanti insieme. La finestra mostra subito quante facce contiene la selezione. Se è enorme, il plugin avvisa che il lavoro può richiedere tempo e chiede se vuoi continuare.' },
      { t: 'Passo 2 · Muovi la barra e guarda', d: 'Con la barra "Quantità di demolizione" decidi quanto togliere: più è alta, più il modello è leggero. Premi Anteprima e una bozza dell\'oggetto semplificato viene disegnata in blu sopra l\'originale, con sotto i numeri "facce prima → dopo" e la percentuale in meno. Muovi la barra e rivedi il risultato finché la forma ti soddisfa: nel modello non cambia nulla finché non confermi.' },
      { t: 'Passo 3 · Applica, o conserva l\'originale', d: 'Con "Applica" il risultato entra nel modello in un\'unica operazione: un solo Ctrl+Z ripristina tutto. Di default l\'originale resta e accanto, nella stessa posizione, nasce la copia demolita; se disattivi "Mantieni l\'oggetto originale", l\'originale viene sostituito. Dopo l\'anteprima, se modifichi il modello, il plugin ti chiede di rifarla, per non applicare un risultato non più valido.' },
      { t: 'Due metodi di riduzione', d: 'Quadric elimina per primi i triangoli che cambiano meno la forma, ed è quello da scegliere quando conta la qualità. Voxel divide lo spazio in una griglia di celle e unisce tutto ciò che sta nella stessa cella: è velocissimo e dà risultati molto leggeri, ma più grossolani. In entrambi i casi la barra significa la stessa cosa, cioè quanto viene tolto.' },
      { t: 'Motore incluso, niente da installare', d: 'Il motore di riduzione è incluso nel plugin: non servono Python né altri programmi, e funziona subito dopo l\'installazione. Il lavoro avviene in locale, in background, e protegge i bordi aperti.' },
      { t: 'Oggetti, materiali e bordi', d: 'Ogni gruppo e componente dentro la selezione viene ridotto al proprio posto: resta un oggetto separato, con il suo nome e la sua posizione, e non viene unito agli altri. I componenti usati più volte sono ridotti una volta sola. Materiali (fronte e retro) e tag restano. Puoi proteggere i bordi aperti, così le superfici non si restringono; correggere le facce rovesciate sulle forme chiuse; e ammorbidire gli spigoli tra facce quasi piane, per un aspetto liscio. Il risultato è fatto di triangoli, ma la mappatura delle texture (UV) viene riportata dalle facce originali: le texture mantengono il loro aspetto.' },
      { t: 'Tutto in locale, senza bloccarti', d: 'Il calcolo gira sul tuo computer: non viene inviato nulla su internet. Avviene in background, quindi SketchUp resta utilizzabile; vedi il tempo trascorso e puoi premere Annulla in qualsiasi momento.' },
      { t: 'Un esempio concreto', d: 'Hai scaricato una poltrona da internet: ha 480.000 facce e il modello si trascina. La selezioni, premi Anteprima e porti la barra al 90%: i numeri mostrano 480.000 → 48.000 facce, e la bozza blu sembra ancora la stessa poltrona. Spingi al 97% e iniziano a vedersi spigoli sui braccioli: torni al 93% e confermi. Applichi: la copia leggera prende il posto dell\'originale (o gli sta accanto, se lo hai conservato) con i suoi tessuti e materiali, e il modello torna fluido. Se non ti piace, un Ctrl+Z e sei di nuovo all\'inizio.' }
    ],
    pros: ['Gratuito e offline', 'Anteprima con barra di regolazione', 'Gruppi e componenti restano oggetti separati', 'Materiali mantenuti', 'Un solo Undo'],
    solves: [
      { p: 'Le mesh importate hanno centinaia di migliaia di triangoli e rallentano il modello.', s: 'Una copia con la percentuale di triangoli che scegli, con la forma quasi identica.' }
    ],
    specs: [['Menu', 'Robo Tool › robo demolition (una sola voce)'], ['Barra strumenti', '1 pulsante'], ['Richiede', 'Nessuna installazione (motore incluso)'], ['Lingue', 'Italiano, English, Deutsch, Français, Español']],
  },

  /* --------------------------------------------------------------- EXPORTER */
  {
    id: 'exporter', name: 'robo exporter', version: '0.6', os: 'both', category: 'Sviluppo', hue: 5,
    images: ['assets/img/screenshots/exporter-1.jpg', 'assets/img/screenshots/exporter-2.jpg', 'assets/img/screenshots/exporter-3.jpg'],
    tagline: "Esporta in DWG, DXF, OBJ, GLB, FBX e SKP: archi veri, layer, blocchi e texture al loro posto.",
    simple: "Scegli il formato e premi Esporta. Per AutoCAD gli archi e i cerchi arrivano come archi veri, anche quelli fatti di segmenti, le piante a quota zero, i tag come layer e i componenti come blocchi. Per i programmi 3D le texture non si perdono. E puoi salvare solo gli oggetti selezionati in un nuovo file SketchUp.",
    intro: ["robo exporter porta il modello di SketchUp negli altri programmi senza i problemi dell’esportazione di sempre: in AutoCAD arriva come un vero disegno tecnico, non come una mesh di segmenti e triangoli.", "Con il formato SKP salvi solo la selezione in un nuovo file, nella versione di SketchUp che vuoi, senza toccare il modello aperto."],
    main: [
      { t: "Archi e cerchi veri in DWG e DXF", d: "Gli archi e i cerchi di SketchUp diventano ARC e CIRCLE: in AutoCAD si quotano, si raccordano e si misurano esatti. Le curve libere diventano una polilinea sola." },
      { t: "Ricostruzione dagli archi fatti a segmenti", d: "Disegni importati o archi esplosi sono solo segmenti: robo exporter riconosce dove i punti stanno su un cerchio e ricostruisce l’arco o il cerchio, i segmenti allineati diventano una linea sola. Gli spigoli veri restano spigoli." },
      { t: "Piante pulite", d: "Con «Appiattisci a Z = 0» tutte le linee vanno alla stessa quota e Taglia ed Estendi funzionano; le diagonali dei triangoli non vengono scritte." },
      { t: "Layer, blocchi e unità", d: "Ogni tag diventa un layer con il suo colore, ogni componente un blocco; le misure arrivano in mm, cm, m, pollici o piedi." },
      { t: "OBJ, GLB e FBX con le texture", d: "Le texture vengono copiate accanto al file (OBJ) o messe dentro il file (GLB): non si perdono passando a Blender, al web o alla realtà aumentata." },
      { t: "SKP: solo la selezione", d: "Gli oggetti selezionati in un nuovo file SketchUp, nella loro posizione e nella versione che scegli; il modello aperto resta com’è." },
      { t: "SKP anche per le versioni precedenti di SketchUp", d: "Gli oggetti selezionati, o tutto il modello, si salvano anche per SketchUp 2021, 2020, 2019 fino alla 8: così li apre anche chi ha un SketchUp più vecchio. Il modello aperto resta nella sua versione." }
    ],
    steps: ["Seleziona cosa esportare (o niente: tutto il modello).", "Apri robo exporter e scegli il formato: DWG, DXF, OBJ, GLB, FBX o SKP.", "Regola le opzioni e premi Esporta: alla fine la finestra dice cosa ha scritto."],
    how: [
      { t: "Il problema che risolve", d: "SketchUp esporta gli archi come tanti segmenti, mette le linee a quote diverse, riempie il disegno di diagonali di triangoli e arriva in AutoCAD a una scala sbagliata. robo exporter scrive invece un disegno che si modifica come un disegno CAD." },
      { t: "DWG e DXF", d: "Il DXF lo scrive robo exporter stesso, nella versione che ogni programma CAD legge. Il DWG, dalla versione AutoCAD 2000 alla 2018, lo crea ODA File Converter: un programma gratuito di Open Design Alliance, da installare a parte una volta sola (non è nel plugin). Se manca, la finestra lo dice e offre il link; intanto il DXF funziona sempre." },
      { t: "Ricostruzione di archi, cerchi e curve", d: "Prima di esportare legge ogni catena di segmenti: dove i punti stanno su un cerchio, nello stesso piano e girando sempre dalla stessa parte, nasce un ARC (un CIRCLE se è chiusa). Si regolano tolleranza, angolo massimo per segmento e numero minimo di segmenti; con «Solo segmenti regolari» un arco nasce solo da segmenti uguali, come sono fatti gli archi veri. Il centro viene affinato con il cerchio che passa meglio per tutti i punti." },
      { t: "Layer, blocchi, unità", d: "I tag diventano layer (colore, acceso o spento, cartelle nel nome), i componenti blocchi inseriti dove servono, con rotazione, scala e specchio; i gruppi si esplodono. Le misure nell’unità scelta, scritta anche nel file." },
      { t: "OBJ, GLB, FBX", d: "OBJ con i materiali e le texture copiate nella cartella accanto al file, con percorsi relativi; GLB con mesh, materiali e texture in un file solo, in metri e Y in alto; FBX con l’esportatore di SketchUp Pro." },
      { t: "SKP: solo gli oggetti selezionati", d: "La selezione viene salvata in un nuovo file SketchUp, nella posizione che ha, anche per una versione più vecchia (da SketchUp 2022). Il modello aperto non viene chiuso, salvato né cambiato." },
      { t: "Un esempio concreto", d: "Hai un progetto con una cucina fatta in SketchUp e lo studio tecnico vuole la pianta in AutoCAD. Selezioni la cucina, scegli DWG, «Appiattisci a Z = 0» e mm: in AutoCAD i piani curvi e le maniglie sono archi veri, i mobili sono blocchi e ogni tag è un layer." }
    ],
    pros: ["Salva in SKP anche per versioni precedenti di SketchUp (fino alla 8)", "Archi e cerchi veri, anche ricostruiti dai segmenti", "Piante a quota zero, senza diagonali", "Tag come layer e componenti come blocchi", "Texture che non si perdono in OBJ e GLB", "Solo la selezione in un nuovo SKP", "Il modello aperto non viene toccato"],
    solves: [
      { p: "In AutoCAD gli archi di SketchUp arrivano spezzati in tanti segmenti.", s: "Arrivano come archi e cerchi veri, anche quelli disegnati a segmenti." },
      { p: "Le linee di una pianta sono a quote diverse e Taglia non funziona.", s: "Un’opzione le mette tutte a Z = 0." },
      { p: "Esportando in OBJ o FBX le texture spariscono.", s: "Vengono copiate accanto al file o messe dentro il GLB." },
      { p: "Per mandare un solo pezzo si copia, si apre un file nuovo e si incolla.", s: "Con SKP selezioni ed esporti." },
      { p: "Chi ha un SketchUp più vecchio non riesce ad aprire il file.", s: "Scegli la versione di salvataggio, dalla 2021 fino alla 8." }
    ],
    specs: [["Menu", "Robo Tool › robo exporter"], ["Barra strumenti", "1 pulsante"], ["Formati", "DWG, DXF, OBJ, GLB, FBX, SKP"], ["DWG", "Con ODA File Converter (gratuito, da installare a parte)"], ["Versioni SKP", "Quella in uso e le precedenti, da 2021 a 8 (scelta da SketchUp 2022)"], ["FBX", "Esportatore di SketchUp Pro"], ["Annullamento", "Il modello non viene modificato"]],
    video: 'QxArsnZ3wnw',
    images: ['assets/img/screenshots/exporter-1.jpg', 'assets/img/screenshots/exporter-2.jpg', 'assets/img/screenshots/exporter-3.jpg'],
  },

  /* ---------------------------------------------------------------- FILLET */
  {
    id: 'fillet', name: 'robo fillet', version: '1.7', os: 'both', category: 'Modellazione', hue: 200,
    donationPrompt: true,
    video: 'hObZgrLli3c',
    images: ['assets/img/screenshots/fillet-1.jpg', 'assets/img/screenshots/fillet-2.jpg', 'assets/img/screenshots/fillet-3.jpg'],
    tagline: 'Raccordi e smussi tra due linee, su qualsiasi piano.',
    simple: 'Clicca due linee che si incontrano in un angolo, scegli il raggio: l\'angolo spigoloso diventa una curva morbida (oppure uno smusso). Funziona su qualsiasi piano nello spazio, non solo sul pavimento.',
    intro: [
      'robo fillet arrotonda l\'angolo formato da due linee: lo trasforma in una curva morbida, detta raccordo, oppure in uno smusso. Clicchi le due linee, scrivi il raggio e l\'angolo viene sistemato.',
      'Serve nel disegno di profili, piante, mobili, lamiere e in qualsiasi forma con spigoli da ammorbidire. A differenza di altri metodi funziona su qualsiasi piano, anche inclinato, e anche quando le due linee non si toccano davvero.'
    ],
    main: [
      { t: 'Due clic e un raggio', d: 'Clicchi la prima linea, poi la seconda, scrivi il raggio nelle unità del modello e confermi.' },
      { t: 'Anteprima dal vivo', d: 'Mentre cambi il raggio vedi subito la curva risultante. Il raggio massimo possibile è calcolato per te, così non ottieni raccordi impossibili.' },
      { t: 'Raccordo o smusso', d: 'Con un solo segmento ottieni uno smusso netto, con più segmenti un arco sempre più liscio.' },
      { t: 'Su qualsiasi piano', d: 'Funziona anche su piani inclinati e nello spazio, non solo sul piano orizzontale.' },
      { t: 'Pronto per il raccordo successivo', d: 'Dopo aver applicato lo strumento resta attivo e ricorda raggio e segmenti, per arrotondare gli angoli uno dopo l\'altro.' }
    ],
    steps: ['Attiva robo fillet e clicca la prima linea (si colora di rosso).', 'Clicca la seconda linea (blu) e inserisci raggio e numero di segmenti.', 'Controlla l\'anteprima verde e premi Applica.'],
    how: [
      { t: 'Il problema che risolve', d: 'Arrotondare l\'angolo tra due spigoli in SketchUp richiede di costruire l\'arco a mano, trovare il centro giusto, tagliare le due linee nel punto di tangenza e cancellare i pezzi che avanzano. Sui piani inclinati diventa lento e impreciso. robo fillet fa tutto con due clic e un raggio.' },
      { t: 'Passo 1 · Scegli le due linee', d: 'Attivi robo fillet e clicchi la prima linea, che si colora di rosso, poi la seconda, che diventa blu. Le linee devono giacere sullo stesso piano: lo strumento lo verifica e calcola da solo il punto in cui si incontrano, anche quando non si toccano davvero (un "angolo virtuale").' },
      { t: 'Passo 2 · Imposta raggio e segmenti', d: 'Scrivi il raggio nelle unità del tuo modello e il numero di segmenti, da 1 a 99. Con 1 segmento ottieni uno smusso netto; con più segmenti un arco sempre più liscio. Il raggio massimo possibile viene calcolato per te, così non ottieni raccordi impossibili.' },
      { t: 'Passo 3 · Controlla l\'anteprima e applica', d: 'Mentre cambi i valori vedi subito l\'arco risultante, disegnato in verde. Quando ti piace premi Applica: le due linee vengono tagliate al punto giusto e l\'arco viene creato. Un solo Ctrl+Z annulla il raccordo.' },
      { t: 'Su qualsiasi piano', d: 'Il calcolo avviene sul piano delle due linee, qualunque sia la sua orientazione: orizzontale, verticale o inclinato nello spazio. Non serve ruotare la vista né costruire piani ausiliari.' },
      { t: 'Pronto per il raccordo successivo', d: 'Dopo Applica lo strumento resta attivo e ricorda raggio e segmenti, così puoi arrotondare gli angoli uno dopo l\'altro. Se le linee non si toccavano, propone di unirle; al centro dell\'arco viene lasciato un punto guida.' },
      { t: 'Un esempio concreto', d: 'Hai disegnato in pianta il contorno di un bancone con quattro angoli vivi e vuoi arrotondarli con raggio 10 cm. Attivi robo fillet, clicchi le due linee del primo angolo, scrivi 10 e vedi l\'arco verde. Premi Applica e passi all\'angolo successivo: il raggio è già impostato, bastano due clic. In meno di un minuto il contorno è completo e pulito.' }
    ],
    pros: ['Raggio preciso nelle unità del modello', 'Funziona su piani inclinati e in 3D', 'Anche con spigoli che non si toccano', 'Raggio e segmenti ricordati tra un raccordo e l\'altro'],
    solves: [
      { p: 'Arrotondare un angolo tra due spigoli richiede di costruire l\'arco a mano e poi tagliare le linee.', s: 'Due clic e un raggio: arco costruito e spigoli sistemati.' },
      { p: 'Sui piani inclinati costruire un arco tangente è lento e impreciso.', s: 'Il calcolo avviene sul piano delle due linee, qualunque sia la sua orientazione.' }
    ],
    specs: [['Menu', 'Robo Tool › robo fillet'], ['Segmenti', '1 – 99 (1 = smusso)'], ['Piani', 'Qualsiasi orientamento'], ['Annullamento', 'Un solo Ctrl+Z per raccordo']]
  },

  /* ------------------------------------------------------- GROUP TO COMPONENT */
  {
    id: 'group_to_component', name: 'robo group to component', version: '1.9', os: 'both', category: 'Organizzazione', hue: 32,
    donationPrompt: true,
    video: 'FTb9ajPsA14',
    images: ['assets/img/screenshots/group_to_component-1.jpg', 'assets/img/screenshots/group_to_component-2.jpg', 'assets/img/screenshots/group_to_component-3.jpg'],
    tagline: 'Trasforma i gruppi in componenti, unendo quelli identici.',
    simple: 'Seleziona molti gruppi: Robo riconosce quelli con la stessa forma e li trasforma in copie dello stesso componente. Il file diventa più leggero e, modificandone uno, cambiano tutti.',
    intro: [
      'robo group to component trasforma i gruppi in componenti e, soprattutto, riconosce i gruppi identici e li fa diventare copie dello stesso componente. Prima di convertire ti mostra quanti sono uguali e quanti unici.',
      'Serve quando il modello è pieno di gruppi duplicati, per esempio sedie, finestre o viti copiate e incollate. Con un solo componente il file pesa meno e, modificandone uno, cambiano tutti. È anche un buon passo di preparazione per rendering e proxy.'
    ],
    main: [
      { t: 'Riconosce i gruppi uguali', d: 'Confronta la forma di ogni gruppo e raggruppa quelli identici, anche se sono in punti diversi del modello.' },
      { t: 'Analisi prima di convertire', d: 'Vedi quanti gruppi sono identici e quanti unici, e decidi se procedere.' },
      { t: 'Precisione regolabile', d: 'Puoi scegliere quanto rigoroso deve essere il confronto: più veloce o più preciso.' },
      { t: 'Nomi e numerazione automatici', d: 'Dai un nome al componente e le copie vengono numerate in ordine.' }
    ],
    steps: ['Seleziona i gruppi da convertire.', 'Apri robo group to component: vedi quanti sono identici e quanti unici.', 'Scegli nome e opzioni e conferma.'],
    how: [
      { t: 'Il problema che risolve', d: 'Un modello pieno di gruppi duplicati, per esempio sedie o finestre copiate e incollate, pesa molto e va modificato copia per copia. Un gruppo, a differenza di un componente, non condivide la geometria con le sue copie. Capire a occhio quali gruppi sono davvero uguali è impossibile. robo group to component li riconosce e li trasforma in copie dello stesso componente.' },
      { t: 'Passo 1 · Seleziona i gruppi', d: 'Seleziona i gruppi da convertire, anche centinaia. Apri robo group to component: il pannello analizza la selezione e ti mostra quanti gruppi sono identici e quanti unici, prima di cambiare qualsiasi cosa.' },
      { t: 'Come li riconosce', d: 'Per ogni gruppo viene calcolata una "impronta" geometrica: numero di facce, volume e posizione dei vertici. Due gruppi con la stessa impronta sono considerati identici, anche se si trovano in punti diversi o ruotati nel modello.' },
      { t: 'Passo 2 · Regola il confronto', d: 'Puoi regolare la tolleranza, cioè quanto due forme possono differire per essere considerate uguali. Con il confronto vertice per vertice ("Deep Vertex Hash") l\'analisi è più lenta ma più rigorosa: utile quando forme simili ma non identiche rischierebbero di essere unite.' },
      { t: 'Passo 3 · Nome, numerazione e conferma', d: 'Assegni un nome al componente e scegli la numerazione automatica: Nome_1, Nome_2… oppure 0001, 0002… Confermi e i gruppi identici diventano istanze della stessa definizione: la geometria è memorizzata una sola volta.' },
      { t: 'Cosa ottieni', d: 'Il file diventa più leggero, e modificando un componente cambiano tutte le sue copie. Il modello è anche pronto per usare proxy leggeri e per il rendering. Un solo Ctrl+Z ripristina tutto.' },
      { t: 'Un esempio concreto', d: 'Hai un ristorante con 60 sedie, tutte gruppi copiati e incollati. Le selezioni e apri robo group to component: il pannello dice "58 identici, 2 unici". Scrivi il nome "Sedia", scegli la numerazione e confermi. Ora ci sono due componenti "Sedia" e le 58 copie condividono la stessa definizione: il file pesa meno e, se cambi il colore della seduta in una, cambia in tutte.' }
    ],
    pros: ['File più leggero', 'Una modifica si propaga a tutte le copie', 'Prepara il modello per proxy e rendering', 'Nomi e numerazione automatici'],
    solves: [
      { p: 'Un modello pieno di gruppi duplicati pesa molto e va modificato copia per copia.', s: 'I duplicati diventano un solo componente, modificabile una volta.' },
      { p: 'Capire quali gruppi sono davvero uguali a occhio è impossibile.', s: 'Il pannello di analisi mostra identici e unici prima di convertire.' }
    ],
    specs: [['Finestra', '480 × 700 px, ridimensionabile'], ['Menu', 'Robo Tool › robo group to component'], ['Confronto', 'Impronta geometrica + tolleranza'], ['Annullamento', 'Un solo Ctrl+Z']]
  },

  /* ---------------------------------------------------------------- IMPACT */
  {
    id: 'impact_object', name: 'robo impact object', version: '1.9', os: 'both', category: 'Ottimizzazione', hue: 348,
    donationPrompt: true,
    videos: ['P3I-Zkb1XOQ', '78LfohfvuCw'],
    images: ['assets/img/screenshots/impact_object-1.jpg'],
    tagline: 'Scopri quali oggetti appesantiscono il tuo modello.',
    simple: 'Una tabella ordinabile ti mostra quanto "pesa" ogni componente del modello, tenendo conto anche di quante volte è ripetuto. Così trovi subito alberi, arredi o dettagli che rallentano SketchUp.',
    intro: [
      'robo impact object è una tabella che mostra quanto pesa ogni componente del modello, tenendo conto anche di quante volte è ripetuto. In pratica ti dice chi sta rallentando SketchUp.',
      'Serve quando il modello è lento e non sai da dove cominciare: alberi, arredi molto dettagliati o piccoli oggetti ripetuti centinaia di volte diventano subito visibili, così sai su cosa intervenire.'
    ],
    main: [{"t": "Classifica per peso", "d": "Ordini la tabella e trovi in pochi secondi gli oggetti più pesanti."}, {"t": "Conta anche le ripetizioni", "d": "Un oggetto piccolo ma copiato mille volte può pesare più di uno grande e unico: la tabella lo mostra."}, {"t": "Livelli annidati", "d": "I componenti dentro altri componenti si aprono come un albero, un livello alla volta."}, {"t": "Azioni dalla stessa riga", "d": "Selezioni l'oggetto nel modello, lo isoli, ci fai zoom o ripulisci i componenti inutilizzati."}, {"t": "Dimensione in MB su richiesta", "d": "Il peso in MB si calcola solo quando lo chiedi, così i modelli grandi non rallentano."}, {"t": "Il file in un colpo d’occhio", "d": "Sopra il totale delle definizioni leggi nome, dimensione e data del file SketchUp e, tra parentesi, la dimensione stimata adesso, aggiornata a ogni modifica."}],
    steps: ['Apri robo impact object dal menu.', 'Ordina la tabella per Totale e individua le righe più pesanti.', 'Selezionale, isolale con lo zoom o elimina ciò che non serve.'],
    how: [
      { t: 'Il problema che risolve', d: 'Un modello lento è difficile da diagnosticare: non si vede quale oggetto lo appesantisce. Spesso il colpevole non è l\'oggetto più grande, ma uno piccolo copiato centinaia di volte, come un albero, un arredo o un dettaglio. robo impact object mette in classifica tutti i componenti per peso reale.' },
      { t: 'Passo 1 · Apri la tabella', d: 'Dal menu apri robo impact object: compare una tabella con una riga per ogni definizione del modello e le colonne Livello, Entità, Istanze, Totale e MB. I componenti contenuti in altri componenti si espandono ad albero: all\'apertura vedi solo i livelli principali, un clic apre i figli.' },
      { t: 'Come si calcola il peso', d: 'Per ogni definizione viene contato il numero di entità (facce, linee, gruppi…) e quante volte compare nel modello. Il prodotto, entità × istanze, è l\'impatto reale sul programma, e si legge nella colonna Totale.' },
      { t: 'Passo 2 · Ordina e individua', d: 'Ordini la tabella per Totale e in pochi secondi vedi le righe più pesanti. Un oggetto piccolo ma molto ripetuto può pesare più di uno grande e unico: la tabella rende visibile questo effetto.' },
      { t: 'Passo 3 · Agisci dalla riga', d: 'Per ogni riga puoi selezionare l\'oggetto nel modello, isolarlo e fare zoom, oppure pulire i componenti inutilizzati. La selezione è sincronizzata nei due sensi: selezioni nel modello e si evidenzia la riga, e viceversa. Dopo lo zoom, lo stato del modello viene ripristinato.' },
      { t: 'Dimensione in MB su richiesta', d: 'Il peso in MB viene calcolato solo quando lo chiedi, così i modelli molto grandi non rallentano all\'apertura della tabella.' },
      { t: 'Un esempio concreto', d: 'Il tuo modello di giardino è lentissimo. Apri robo impact object e ordini per Totale: in cima c\'è "Siepe", un piccolo componente di 800 entità copiato 300 volte. Lo selezioni, vedi dove si trova nel modello e decidi di sostituirlo con un proxy leggero, magari con robo proxy manager. Il modello torna fluido.' }
    ],
    pros: ['Trovi i colli di bottiglia in pochi secondi', 'Tabella ordinabile e albero espandibile', 'Nessun rallentamento sui modelli grandi', 'Isolamento e pulizia dallo stesso pannello'],
    solves: [
      { p: 'Il modello è lento ma non sai quale oggetto è il colpevole.', s: 'La classifica per peso totale lo mostra subito.' },
      { p: 'Un piccolo oggetto molto ripetuto pesa più di uno grande e unico.', s: 'Il calcolo entità × istanze rende visibile l\'effetto della ripetizione.' }
    ],
    specs: [['Finestra', '820 × 570 px, ridimensionabile'], ['Menu', 'Robo Tool › robo impact objects'], ['Colonne', 'Livello, Entità, Istanze, Totale, MB'], ['Annullamento', 'Stato del modello ripristinato']]
  },

  /* -------------------------------------------------------------- LIBRARY EXPLORER */
  {
    id: 'library_explorer', name: 'robo library explorer', version: '2.5', os: 'both', category: 'Organizzazione', hue: 190,
    donationPrompt: true,
    videos: ['zV-D6e0V4NQ', 'v_EKDpbxICo'],
    images: ['assets/img/screenshots/library_explorer-1.jpg'],
    tagline: 'Sfoglia le tue librerie con anteprime vere e inserisci con un clic.',
    simple: 'Indica le cartelle dove tieni componenti e materiali: Robo li mostra con le anteprime, ordinati per cartella, con tag e preferiti. Un clic e l\'oggetto entra nel modello.',
    intro: [
      'robo library explorer è un pannello per sfogliare le tue librerie di componenti e materiali con le anteprime vere, come in una galleria. Indichi le cartelle dove tieni i file e li ritrovi tutti in un unico posto.',
      'Serve quando hai centinaia di file .skp e .skm e non vuoi aprirli uno a uno per capire cosa contengono. Cerchi per nome o per tag, trovi l\'oggetto che ti serve e lo inserisci nel modello con un clic.'
    ],
    main: [
      { t: 'Anteprime vere', d: 'Vedi l\'immagine reale di ogni componente e di ogni materiale, non solo il nome del file.' },
      { t: 'Inserimento con un clic', d: 'Clicchi un componente e lo inserisci nel modello, clicchi un materiale e lo applichi alla selezione.' },
      { t: 'Cerca, filtra e organizza', d: 'Ricerca per nome, tag per classificare gli oggetti e cuore per i preferiti.' },
      { t: 'Una voce per cartella', d: 'Ogni cartella aggiunta diventa un elenco con le sue sottocartelle. I file sul disco non vengono toccati.' },
      { t: 'Viste a scelta', d: 'Passi da elenco con dettagli a icone piccole, medie o grandi, secondo come preferisci lavorare.' },
      { t: 'Strumenti intelligenti', d: 'Vedi cosa della libreria c’è nel modello, trovi i file duplicati anche con nomi diversi e i file da controllare (pesanti, con molte facce).' },
      { t: 'Oggetti nel progetto', d: 'Un elenco a sinistra, dopo i preferiti, con gli oggetti della libreria presenti nel progetto aperto: un clic e li vedi tutti a destra.' },
      { t: 'Misure e oggetti simili', d: 'Il plugin legge misure e facce di ogni file: filtri per larghezza, profondità e altezza e trovi gli oggetti simili.' },
      { t: 'Più schede insieme, tag colorati', d: 'Ctrl o Maiusc + clic per dare tag e preferiti a molti file insieme; tag colorati e tag suggeriti dal nome e dai materiali.' },
      { t: 'Posa su facce, anteprima 3D, squadra', d: 'Alt + clic posa l’oggetto su facce e linee; anteprima 3D girevole; cartella di squadra con tag e preferiti condivisi.' }
    ],
    steps: ['Premi "Cartella" e scegli la cartella della tua libreria.', 'Sfoglia le anteprime, filtra per tag o cerca per nome.', 'Clicca un componente per inserirlo, un materiale per applicarlo alla selezione.'],
    how: [{"t": "Il problema che risolve", "d": "Chi lavora da anni ha centinaia di componenti e materiali sparsi in molte cartelle. Trovarne uno significa aprire i file uno a uno o ricordarsi il nome esatto. robo library explorer li raccoglie in un solo pannello, con le anteprime vere, e li inserisce nel modello con un clic."}, {"t": "Passo 1 · Aggiungi le tue cartelle", "d": "Premi \"Cartella\" e scegli la cartella della tua libreria. Ogni cartella aggiunta diventa un elenco a sé, con le sue sottocartelle. Puoi anche rinominare il nome mostrato (tasto destro › Edit Name) senza toccare la cartella sul disco: i tuoi file non vengono mai modificati."}, {"t": "Anteprime reali", "d": "Per i file .skp l’anteprima è l’immagine che SketchUp ha salvato dentro il file; per i materiali .skm viene ricavata caricandoli un istante nel modello. All’apertura non viene creata nessuna anteprima: ci pensi tu con Aggiorna o con il pulsante sulla scheda."}, {"t": "Passo 2 · Sfoglia, filtra, cerca", "d": "Scegli la vista a dettagli oppure a icone piccole, medie o grandi. Cerca per nome, etichetta gli oggetti con i tag e segna i preferiti con il cuore per ritrovarli subito."}, {"t": "Passo 3 · Inserisci con un clic", "d": "Clicca un componente e viene inserito nel modello; clicca un materiale e viene applicato alla selezione. Se un componente è stato salvato con una versione di SketchUp più recente della tua, viene inserito come con File › Importa (SketchUp ti avvisa) invece di fallire. I file vuoti non vengono elencati."}, {"t": "Proxy e cloud", "d": "Per gli oggetti creati con robo proxy manager mostra anche il proxy. Il backup nel cloud salva l'elenco in una cartella OneDrive o Google Drive: la password non passa mai dal plugin."}, {"t": "Sicurezza", "d": "Il plugin elimina file solo dentro le cartelle di libreria, e solo dopo la tua conferma."}, {"t": "Un esempio concreto", "d": "Stai arredando un bagno e ricordi di avere un lavabo \"bianco, tondo\" da qualche parte tra 400 file. Apri robo library explorer, scrivi \"lavabo\" nella ricerca e vedi tre anteprime. Clicchi quella giusta e il componente entra nel modello. Lo segni con il cuore: la prossima volta lo trovi tra i preferiti."}, {"t": "Novità delle versioni 2.x", "d": "All’apertura la finestra non rilegge le cartelle: Aggiorna lo fa quando vuoi, dopo conferma, solo nella cartella scelta (Esc lo ferma). Ogni scheda può aggiornare il solo suo oggetto. Gli oggetti modificabili Robo Tools hanno il loro simbolo sulla scheda: un clic lo spiega."}],
    pros: ['Anteprime vere, non solo nomi di file', 'Duplicati, misure e oggetti simili', 'Inserimento con un clic', 'Tag, preferiti e ricerca', 'I file sul disco non vengono toccati'],
    solves: [
      { p: 'Trovare un componente tra centinaia di file obbliga ad aprirli uno a uno.', s: 'Le anteprime e i filtri lo mostrano subito.' },
      { p: 'Le librerie sparse in molte cartelle sono difficili da tenere in ordine.', s: 'Un unico pannello le raccoglie, ciascuna con il suo elenco.' }
    ],
    specs: [['Menu', 'Robo Tool › robo library explorer'], ['Barra strumenti', '1 pulsante'], ['File', '.skp (componenti) e .skm (materiali)'], ['Sicurezza', 'Elimina solo file dentro le cartelle di libreria, dopo conferma']]
  },

  /* ------------------------------------------------------------------ MOLD */
  {
    id: 'mold', name: 'robo mold', icon: 'assets/img/icons/mold2.png', version: '1.8', os: 'both', category: 'Sviluppo', hue: 0,
    video: '5qOKNxdprD8',
    images: ['assets/img/screenshots/mold-1.jpg', 'assets/img/screenshots/mold-2.jpg', 'assets/img/screenshots/mold-3.jpg', 'assets/img/screenshots/mold-4.jpg', 'assets/img/screenshots/mold-5.jpg', 'assets/img/screenshots/mold-6.jpg', 'assets/img/screenshots/mold-7.jpg', 'assets/img/screenshots/mold-8.jpg', 'assets/img/screenshots/mold-9.jpg', 'assets/img/screenshots/mold-10.jpg', 'assets/img/screenshots/mold-11.jpg', 'assets/img/screenshots/mold-12.jpg', 'assets/img/screenshots/mold-13.jpg', 'assets/img/screenshots/mold-14.jpg', 'assets/img/screenshots/mold-15.jpg', 'assets/img/screenshots/mold-16.jpg'],
    tagline: "Posiziona oggetti 3D, oggetti 2D e anche linee curve. Proietta un oggetto su una superficie organica, avvolgilo sulla forma o piegalo lungo un percorso.",
    simple: "Posiziona oggetti 3D, oggetti 2D e anche linee curve. Disegna l’oggetto piatto, a terra, selezionalo e apri robo mold. Scegli la superficie e muovi il mouse sopra: una versione semplificata dell’oggetto si piega sotto il cursore, dal vivo. Clicca e l’oggetto intero viene piegato sulla forma; Ctrl+Z annulla.",
    intro: ["robo mold posiziona tre tipi di oggetti: solidi e volumi 3D, figure piatte 2D (anche una sola faccia) e gruppi di sole linee curve, che diventano curve piegate. Vale sulle superfici e lungo una linea.", "robo mold appoggia un oggetto su una forma organica e lo piega per seguirla: la sua impronta (X, Y) va sulla superficie e la sua altezza (Z) lungo la normale. Serve per scritte in rilievo su una cupola, un motivo su un vaso, una griglia su un terreno o un rivestimento su una scultura.", "Non c’è nessuna griglia da disegnare: la forma viene misurata da sola dal motore robo, un programma esterno che resta acceso mentre lavori, così l’anteprima segue il mouse senza bloccare SketchUp.", "Al posto di una superficie puoi scegliere una linea o una curva: l’oggetto si piega lungo di essa dall’inizio alla fine, con l’asse rosso lungo la linea, il verde di lato e il blu perpendicolare al piano della curva."],
    main: [{"t": "Oggetti 3D, 2D e linee curve", "d": "robo mold posiziona tre tipi di oggetti: solidi e volumi 3D, figure piatte 2D (anche una sola faccia) e gruppi di sole linee curve, che diventano curve piegate. Vale sulle superfici e lungo una linea."}, {"t": "Proiezione su superfici organiche", "d": "Il tuo oggetto, così com’è, viene proiettato sulla forma e si attacca alle sue curve. Scegli la direzione: Z dall’alto, X o Y di fianco. La traccia verde mostra prima dove cadrà; gli assi dell’oggetto partono da 0 e li cambi come vuoi.", "img": "assets/img/mold/function-projection.svg"}, {"t": "Funzione 1 · Su superfici organiche", "d": "L’oggetto si piega sulla forma che scegli: scritte su una cupola, motivi su un vaso, rivestimenti su una scultura o su un terreno. Muovi il mouse, guarda l’anteprima dal vivo e clicca.", "img": "assets/img/mold/function-surface.svg"}, {"t": "Funzione 2 · Lungo un percorso (linea o curva)", "d": "Clicca un segmento: è l’inizio; ogni altro clic aggiunge i segmenti contigui, come in robo spacing tool, anche sui bordi di gruppi e componenti. L’oggetto riempie la linea da Distanza dall’inizio a Distanza dalla fine; Inverti inizio e fine (Tab), allineamento a sinistra, al centro, a destra o sugli assi originali. Con Scala 1:1 tiene la sua lunghezza e scorre lungo la linea seguendo il mouse.", "img": "assets/img/mold/function-path.svg"}, {"t": "Adatta alla superficie", "d": "Su una superficie a 4 lati (pannello curvo, volta, fascia) l’oggetto si stira da bordo a bordo: i 4 angoli vengono trovati da soli e mostrati nella vista. Scegli Larghezza, Lunghezza o Tutta, il margine dai bordi e quante copie affiancare; la Rotazione a passi di 90° decide qual è la larghezza e l’altezza resta la tua.", "img": "assets/img/mold/function-fit.svg"}, {"t": "Modificabile in un secondo momento", "d": "L’oggetto posizionato non è definitivo: selezionandolo i suoi valori tornano nella finestra e ogni cambio lo aggiorna. Con Riposiziona lo rimetti in un altro punto della stessa forma, con Ripristina torna l’originale non piegato, con Rendi normale diventa un gruppo comune. Un clic sul risultato apre una seconda finestra con i suoi comandi, Posiziona e Applica (anche con Invio), e mostra le scelte con cui è stato fatto. Aggiornando un risultato solido, i gruppi che hai aggiunto dentro restano.", "img": "assets/img/mold/function-editable.svg"}, {"t": "Anteprima dal vivo", "d": "Muovendo il mouse sulla forma, l’oggetto si piega sotto il cursore come linee dell’oggetto o come riquadro. Frecce sinistra e destra lo girano, su e giù lo scalano, Tab cambia lato.", "img": "assets/img/mold/function-preview-live.svg"}, {"t": "Due metodi", "d": "Avvolgi (non stira) stende l’oggetto lungo la superficie senza allungarlo; Proietta Z, X o Y lo manda diritto sulla forma lungo l’asse scelto.", "img": "assets/img/mold/function-methods.svg"}, {"t": "Superficie con un clic", "d": "Usa la selezione come superficie, oppure clicca la superficie: la faccia sotto il mouse si illumina in arancione, anche dentro gruppi e componenti, e il clic prende quella faccia intera, fino ai suoi spigoli.", "img": "assets/img/mold/function-click.svg"}, {"t": "Blocca asse Z", "d": "L’oggetto resta piegato sulla superficie ma non ruota muovendolo: la direzione la decide l’asse Z del modello. Sui fianchi (oltre circa 37°) l’asse verde sale verso l’alto, sulle zone quasi piane (sotto circa 26°) il rosso resta lungo l’asse rosso: scritte dritte attorno a vasi, colonne e sfere.", "img": "assets/img/mold/function-lock-z.svg"}, {"t": "I modi dell’anteprima", "d": "Fil di ferro, Riquadro con griglia oppure Realistica, con i colori dei materiali, le ombre e gli spigoli. Un clic fissa l’anteprima in verde: i valori si cambiano ancora, Applica o Invio piegano l’oggetto. Con oggetti pesanti c’è la Realistica leggera.", "img": "assets/img/mold/function-preview-modes.svg"}, {"t": "Dettaglio e griglia quad", "d": "Con Griglia quad l’oggetto viene diviso in quadrati e poi piegato, pronto per SubD e QuadFace Tools (con la griglia il dettaglio minimo è Medio).", "list": ["Essenziale: taglia l’oggetto solo sugli spigoli della superficie, dove piega davvero (lungo una linea solo nei suoi vertici). Ogni pezzo sta piatto su una faccia e la segue esattamente. Poche facce se la superficie ne ha poche o ha zone piane; su superfici fitte il numero si avvicina a Medio. I triangoli sono irregolari, a volte lunghi e sottili, e possono lasciare lievi ombre. Senza griglia quad.", "Medio: divide l’oggetto a passo regolare: le linee sono lunghe al massimo 1/24 della diagonale dell’oggetto, o quanto il lato medio delle facce della superficie se è più lungo. Triangoli più regolari, buon compromesso tra qualità e tempi; una linea può però scavalcare una piega.", "Alto: come Medio ma più fitto: 1/64 della diagonale, o 0,35 volte il lato medio. Curve più morbide, aderenza più vicina e una mesh adatta a essere lavorata ancora; più facce e più tempo."], "img": "assets/img/mold/function-detail.svg?v=20261205c"}, {"t": "Risultato curato", "d": "Modificabile (riquadro verde tratteggiato: cambi i valori e il risultato si aggiorna), Lascia l’originale al suo posto o nascondilo, Superficie liscia e Mantieni solido: un oggetto solido resta solido, con un calcolo più accurato, a ogni dettaglio e anche con la griglia quad; la Soglia del solido è regolabile.", "img": "assets/img/mold/function-result.svg?v=20261205c"}, {"t": "Materiali e texture", "d": "Ogni faccia piegata tiene il suo materiale e la texture viene riposizionata sui nuovi pezzi.", "img": "assets/img/mold/function-materials.svg"}, {"t": "Finestra a passi", "d": "Due schede, Su superficie o Lungo una linea, passi numerati e figure per scegliere come posare. L’oggetto selezionato viene preso da solo, e intanto puoi usare gli altri strumenti di SketchUp: scelte, numeri e anteprima restano."}, {"t": "Ripetizioni lungo la linea", "d": "L’oggetto si ripete uno dietro l’altro, adattato alla lunghezza o con la sua misura, con la distanza che vuoi tra le copie. Puoi tagliare ciò che supera la fine della linea e bloccare l’asse Z."}],
    steps: ["Disegna l’oggetto piatto, a terra, selezionalo e apri robo mold.", "Scegli la superficie o la linea: «Usa la selezione come superficie o linea» oppure cliccala nella vista.", "Muovi il mouse sulla forma, regola rotazione, scala e opzioni e clicca (o premi Posiziona): l’oggetto viene piegato. Ctrl+Z annulla."],
    how: [{"t": "Il problema che risolve", "d": "Piegare una scritta o un motivo su una superficie curva in SketchUp vuol dire disegnare griglie, proiettare a mano e ricucire le facce. robo mold lo fa con un clic e mostra il risultato prima di farlo."}, {"t": "Passo 1 · L’oggetto", "d": "Disegna l’oggetto piatto, sul piano a terra: la sua impronta (X, Y) andrà sulla superficie e la sua altezza (Z) lungo la normale. Selezionalo e premi «Usa la selezione come oggetto»."}, {"t": "Passo 2 · La superficie", "d": "Seleziona le facce, i gruppi o i componenti della forma (anche annidati) e premi «Usa la selezione come superficie», oppure premi «Clicca la superficie»: la faccia sotto il mouse si illumina in arancione e il clic prende quella faccia intera, con le facce unite da linee morbide, fino agli spigoli duri."}, {"t": "Passo 2 · Oppure una linea", "d": "Clicca un segmento di una linea o di una curva: diventa l’inizio (verde) e ogni altro clic allunga la linea fino al segmento cliccato. L’oggetto si piega subito lungo di essa: la fine è rossa, i quadratini blu segnano dove l’oggetto comincia e finisce."}, {"t": "Passo 3 · Posiziona", "d": "Muovi il mouse sulla forma: l’anteprima segue il cursore. Frecce per girare e scalare, Tab per l’altro lato, poi clic o Posiziona. Dopo l’applicazione la finestra torna pulita per il prossimo oggetto."}, {"t": "Il motore robo", "d": "Il calcolo lo fa un programma esterno (Windows e macOS), collegato a SketchUp in locale: niente va su internet. Superficie liscia arrotonda la forma tra i triangoli, gli spigoli vivi restano vivi."}, {"t": "Risultati modificabili", "d": "Con Modificabile il risultato ha un riquadro verde tratteggiato: selezionandolo i valori tornano nella finestra e ogni cambio lo aggiorna. robo impact object lo riconosce come oggetto speciale."}, {"t": "Un esempio concreto", "d": "Vuoi la scritta «ROBO» in rilievo su una cupola. Scrivi il testo 3D a terra, lo selezioni, apri robo mold e clicchi la cupola. Scegli Avvolgi e dettaglio Alto, giri la scritta con le frecce, clicchi: la scritta segue la cupola, senza stirarsi."}, {"t": "Un esempio lungo una curva", "d": "Vuoi una cornice decorativa lungo un arco. Disegni il profilo dritto, lungo l’asse rosso, lo selezioni, apri robo mold e clicchi l’arco: la cornice si piega da un capo all’altro. Con Scala 1:1 tiene la sua lunghezza e la fai scorrere fino al punto giusto."}],
    pros: ["3D, 2D e linee curve", "Proiezione su superfici organiche lungo X, Y o Z", "Oggetti modificabili anche dopo, su altre posizioni", "Piega su forme organiche con un clic", "Piega anche lungo linee e curve", "Anteprima dal vivo sotto il mouse", "Superficie anche dentro gruppi", "Griglia quad per SubD", "Risultati modificabili", "Un solo Ctrl+Z", "Blocca asse Z: scritte sempre dritte", "Materiali e texture mantenuti"],
    solves: [{"p": "Mettere una scritta o un motivo su una superficie curva richiede griglie e lavoro a mano.", "s": "robo mold piega l’oggetto sulla forma con un clic."}, {"p": "Non si vede il risultato finché non è fatto.", "s": "L’anteprima mostra l’oggetto piegato sotto il mouse, prima del clic."}, {"p": "Un solido piegato si apre e non è più solido.", "s": "Mantieni solido lo chiude con un calcolo più accurato."}, {"p": "Una volta posizionato, l’oggetto non si può più spostare su un’altra posizione.", "s": "Con Modificabile l’oggetto resta modificabile: lo selezioni e lo riposizioni in un secondo momento."}, {"p": "Piegare un oggetto lungo una curva richiede un altro plugin e una linea di riferimento da disegnare.", "s": "robo mold lo piega lungo la linea cliccata, nello stesso strumento."}, {"p": "Su una forma curva una scritta si inclina e ruota a ogni spostamento.", "s": "Blocca asse Z la tiene dritta, decisa dall’asse Z del modello."}],
    specs: [["Oggetti", "3D, 2D e linee curve"], ["Adatta alla superficie", "Superfici a 4 lati: Larghezza, Lunghezza o Tutta, margine e ripetizioni"], ["Menu", "Robo Tool › robo mold (con l’Help)"], ["Barra strumenti", "1 pulsante"], ["Metodi", "Avvolgi (non stira), Proietta Z, Proietta X, Proietta Y"], ["Forme", "Superfici organiche, linee e curve"], ["Anteprima", "Fil di ferro, Riquadro, Realistica, Realistica leggera"], ["Dettaglio", "Essenziale, Medio, Alto"], ["Motore", "Programma esterno robo (Windows e macOS), in locale"], ["Lingue", "Italiano, English, Deutsch, Français, Español"], ["Annullamento", "Un solo Ctrl+Z"], ["Modificabile", "Riposiziona, Aggiorna, Ripristina, Rendi normale"]],
  },

  /* ---------------------------------------------------------- PLACEMENT */  
  {
    id: 'placement', name: 'robo placement', icon: 'assets/img/icons/placement13.png', version: '1.5', os: 'both', category: 'Distribuzione', hue: 210,
    donationPrompt: true,
    video: 'bA2RtTCAZT4',
    images: ['assets/img/screenshots/placement13-1.jpg', 'assets/img/screenshots/placement13-2.jpg', 'assets/img/screenshots/placement13-3.jpg'],
    tagline: "Sparge più oggetti insieme su superfici organiche: pesi, collisioni fino al contatto e asse Z bloccato per le piante.",
    simple: "Seleziona uno o più gruppi o componenti (alberi, sassi, cespugli) e apri robo placement: diventano gli oggetti da spargere. Poi clicca la superficie, anche dentro gruppi e componenti: l’anteprima mostra subito le copie. Regola spaziatura, scala, rotazione e collisioni e premi Applica.",
    intro: ["robo placement distribuisce tante copie di più oggetti insieme su una superficie, anche organica: un terreno, una collina, un tetto curvo. Le copie si posano sulla superficie, seguono la sua pendenza o restano dritte, con scala e rotazione che cambiano un po’ da una all’altra.", "È la nuova versione di robo placement: più oggetti in una volta con il loro peso, una finestra a due colonne, collisioni tra i box che riempiono fino al contatto e un’anteprima con le linee vere degli oggetti."],
    main: [{"t": "Più oggetti insieme, con il loro peso", "d": "Scegli quanti gruppi e componenti vuoi: nel riquadro «Peso di ogni oggetto» decidi quanto spesso compare ognuno, con la percentuale accanto."}, {"t": "Superficie con un clic", "d": "Subito dopo gli oggetti, un clic su un gruppo o un componente lo prende tutto come superficie. Con «Clic sulla superficie» scegli una faccia sola, anche dentro gruppi annidati; Maiusc + clic ne aggiunge altre."}, {"t": "Collisioni fino al contatto", "d": "Con «Evita collisioni» le copie non si compenetrano: la distanza è misurata tra i box ruotati. 0 le fa toccare, un valore positivo le allontana, uno negativo le fa entrare una nell’altra."}, {"t": "Blocca asse Z", "d": "Le copie restano sempre verticali, anche su un pendio: giusto per piante e alberi. Oppure seguono la superficie, perpendicolari alla faccia o allineate quanto vuoi."}, {"t": "Anteprima dal vivo", "d": "Le copie si vedono sul modello mentre cambi i valori, come riquadri o con le linee dell’oggetto. Il modello cambia solo con Applica, e un Ctrl+Z annulla tutto."}, {"t": "Campi comodi", "d": "Le misure usano le unità e i decimali di SketchUp, con − e +, con la rotella del mouse o scritte a mano. La finestra resta aperta anche se scegli un altro strumento di SketchUp."}],
    steps: ["Seleziona uno o più gruppi o componenti e apri robo placement: diventano gli oggetti da spargere.", "Clicca la superficie: un gruppo o un componente viene preso tutto; con «Clic sulla superficie» scegli singole facce.", "Regola spaziatura, scala, rotazione, collisioni e pesi guardando l’anteprima, poi premi Applica."],
    how: [{"t": "Il problema che risolve", "d": "Riempire un terreno di alberi, cespugli e sassi diversi richiede tante copie messe a mano, che si compenetrano o vengono troppo regolari. robo placement le sparge tutte in un’operazione, mescolando gli oggetti nella proporzione che vuoi."}, {"t": "Passo 1 · Gli oggetti", "d": "All’apertura la finestra chiede di scegliere gli oggetti, con un avviso che lampeggia. Clicca i gruppi o i componenti nel modello (Ctrl aggiunge, Maiusc toglie) e premi «Come oggetti». Se li avevi già selezionati, sono presi subito."}, {"t": "Passo 2 · La superficie", "d": "Dopo gli oggetti la scelta della superficie parte da sola. Un clic su un gruppo o un componente lo prende tutto, contorno compreso. Con «Clic sulla superficie» invece prendi una faccia sola, fino ai suoi spigoli, anche dentro gruppi annidati o una faccia sciolta; Maiusc + clic aggiunge altre facce. «Come superficie» usa la selezione."}, {"t": "Distribuzione", "d": "Casuale sparge le copie in modo naturale, con la spaziatura come distanza tipica; Griglia le mette in file regolari. Max istanze è il limite, il seed cambia la disposizione e la pendenza massima lascia vuote le parti troppo ripide."}, {"t": "Collisioni", "d": "Ogni copia ha il suo box, ruotato come lei. Con «Evita collisioni» le copie che si toccano oltre la distanza minima vengono tolte e, in modo casuale, ne vengono provate altre più vicine: la superficie si riempie fino al contatto. La distanza può essere 0, positiva o negativa."}, {"t": "Orientamento, scala e offset", "d": "Lato sceglie su quale lato della faccia posare le copie. Allinea porta l’asse Z delle copie verso la normale della superficie; Perpendicolare alla faccia lo fa del tutto; Blocca asse Z le tiene verticali. Rotazioni, inclinazione casuale, scala minima e massima e offset dalla superficie completano la variazione."}, {"t": "Opzioni", "d": "Ancoraggio sceglie il punto dell’oggetto che tocca la superficie (centro base, centro o origine). Ordine prende gli oggetti a caso secondo il peso o in sequenza. Gruppo mette tutte le copie in un gruppo, Nascondi nasconde gli originali, In diretta aggiorna l’anteprima a ogni cambio."}, {"t": "Un esempio concreto", "d": "Hai una collina e cinque piante diverse. Le selezioni, apri robo placement e clicchi la collina. Accendi Blocca asse Z, metti spaziatura 3 m, scala dall’80% al 120% e rotazione casuale. Dai peso 3 al pino e 1 alle altre, accendi Evita collisioni con distanza 0 e premi Applica: un bosco misto, dritto e senza piante una dentro l’altra."}],
    pros: ["Più oggetti insieme, con il loro peso", "Superficie anche dentro gruppi annidati", "Collisioni tra box ruotati, fino al contatto", "Blocca asse Z per piante e alberi", "Anteprima con le linee degli oggetti", "Un solo Ctrl+Z"],
    solves: [{"p": "Mescolare oggetti diversi su un terreno richiede tanti passaggi.", "s": "Scegli tutti gli oggetti insieme e decidi con i pesi quanto spesso compare ognuno."}, {"p": "Le copie si compenetrano e rovinano il render.", "s": "Evita collisioni le tiene separate sui box ruotati, oppure le fa toccare o entrare quanto vuoi."}, {"p": "Su un pendio gli alberi vengono storti.", "s": "Blocca asse Z li tiene sempre verticali."}, {"p": "La superficie è dentro un gruppo o un componente.", "s": "Un clic la prende, a qualsiasi profondità."}],
    specs: [["Finestra", "475 × 572 px, a due colonne"], ["Menu", "Robo Tool › robo placement"], ["Barra strumenti", "1 pulsante"], ["Quantità", "Fino a 50.000 copie (Max istanze, 2000 all’apertura)"], ["Distribuzione", "Casuale o a griglia"], ["Collisione", "Box ruotati, distanza minima anche 0 o negativa"], ["Lingue", "Italiano, English, Deutsch, Français, Español"], ["Annullamento", "Un solo Ctrl+Z"]]
  },

  /* ----------------------------------------------------------------- PROXY */
  {
    id: 'proxy_manager', name: 'robo proxy manager', version: '1.3', os: 'both', category: 'Ottimizzazione', hue: 220,
    donationPrompt: true,
    video: '4bv46cpeGXc',
    images: ['assets/img/screenshots/proxy_manager-1.jpg', 'assets/img/screenshots/proxy_manager-2.jpg', 'assets/img/screenshots/proxy_manager-3.jpg', 'assets/img/screenshots/proxy_manager-4.jpg', 'assets/img/screenshots/proxy_manager-5.jpg', 'assets/img/screenshots/proxy_manager-6.jpg'],
    tagline: 'Sostituisci gli oggetti pesanti con proxy leggeri.',
    simple: 'Alberi, arredi e persone dettagliati rendono il modello lentissimo. Con Robo li sostituisci con "segnaposto" leggeri e li ritrovi identici quando ti servono, con un clic destro.',
    intro: [
      'robo proxy manager sostituisce gli oggetti molto pesanti, come alberi, persone e arredi dettagliati, con segnaposto leggeri chiamati proxy. L\'originale viene salvato in un file e resta sempre recuperabile.',
      'Serve per lavorare con fluidità nelle scene grandi: orbiti, fai zoom e disegni senza scatti. Quando ti serve il dettaglio, per esempio per il rendering, ripristini gli originali con un clic.'
    ],
    main: [{"t": "Due tipi di proxy", "d": "Una semplice scatola, la più leggera, oppure una versione semplificata che somiglia ancora alla forma reale."}, {"t": "L'originale è al sicuro", "d": "Viene salvato su disco in una cartella dedicata: il modello si alleggerisce senza perdere nulla."}, {"t": "Ripristino quando serve", "d": "Torni all'oggetto vero dal pannello o con il clic destro."}, {"t": "Elenco di tutti i proxy", "d": "Il Manager mostra i proxy del modello e segnala quelli con file mancanti o danneggiati, aiutandoti a ricollegarli."}, {"t": "Blocco del proxy a scelta", "d": "Nelle impostazioni, Blocca l’oggetto proxy (linee rosse) è acceso di serie: spegnendolo il nuovo proxy non viene bloccato."}, {"t": "Modello davvero più leggero", "d": "Creato il proxy, anche le definizioni annidate dell’originale rimaste inutilizzate vengono tolte dal modello."}],
    steps: ['Seleziona gli oggetti pesanti e scegli il tipo di proxy.', 'Robo salva l\'originale in un file esterno e mette al suo posto il proxy.', 'Gestisci o ripristina gli originali dal Proxy Manager o col clic destro.'],
    how: [
      { t: 'Il problema che risolve', d: 'Alberi, persone e arredi dettagliati possono avere centinaia di migliaia di facce ciascuno. In una scena con molti oggetti così, orbitare o fare zoom diventa impossibile. Cancellarli per alleggerire fa perdere il lavoro. robo proxy manager li sostituisce con segnaposto leggeri e conserva gli originali, che puoi riavere in qualsiasi momento.' },
      { t: 'Passo 1 · Seleziona e scegli il tipo', d: 'Seleziona gli oggetti pesanti e scegli il tipo di proxy. Il proxy a scatola (Bounding Box) è il più leggero: una semplice scatola delle stesse dimensioni. Il proxy Low Resolution mantiene una versione semplificata della forma reale, così riconosci ancora l\'oggetto.' },
      { t: 'Passo 2 · L\'originale viene messo al sicuro', d: 'Il plugin salva la geometria originale come file .skp nella cartella Robo_ProxyAssets, insieme alle informazioni per ritrovarla, e mette al suo posto il proxy. Il modello si alleggerisce senza perdere nulla.' },
      { t: 'Passo 3 · Ripristina quando serve', d: 'Con "Restore Proxy", dal pannello o dal clic destro sull\'oggetto, torni all\'originale. Nelle impostazioni scegli, tra l\'altro, se cancellare il file esterno dopo il ripristino.' },
      { t: 'Il pannello di controllo', d: 'Il Manager elenca tutti i proxy del modello. Se sposti o rinomini i file, segnala i proxy con stato ok, mancante o danneggiato e li ricollega.' },
      { t: 'Un esempio concreto', d: 'Hai una scena di giardino con 200 alberi dettagliati e SketchUp scatta a ogni movimento. Selezioni gli alberi e crei proxy a scatola: la scena ora scorre fluida e puoi lavorare sul progetto. Prima del render ripristini gli originali con un clic, oppure lasci i proxy Low Resolution per una resa intermedia.' }
    ],
    pros: ['Viewport fluido anche in scene enormi', 'File di modello molto più leggeri', 'Gli originali restano recuperabili', 'Elenco e controllo di tutti i proxy'],
    solves: [
      { p: 'Scene con vegetazione e arredi dettagliati sono impossibili da orbitare.', s: 'I proxy leggeri rendono la vista fluida; gli originali tornano per il render.' },
      { p: 'Cancellare gli oggetti per alleggerire fa perdere il lavoro.', s: 'L\'originale è salvato su disco e ripristinabile in ogni momento.' }
    ],
    specs: [['Finestre', 'Manager, Impostazioni, Low Resolution, Guida'], ['Menu', 'Robo Tool › robo proxy manager (6 voci)'], ['Barra strumenti', '6 pulsanti'], ['Cartella asset', 'Robo_ProxyAssets']]
  },

  /* ----------------------------------------------------------------- SCALE */
  {
    id: 'scale_definition', name: 'robo scale definition', version: '1.1', os: 'both', category: 'Organizzazione', hue: 24,
    donationPrompt: true,
    video: 'GI1vYGhCF_E',
    images: ['assets/img/screenshots/scale_definition-1.jpg'],
    tagline: 'Fissa la scala nella geometria e riporta tutto a 1.0.',
    simple: 'Se hai ingrandito o rimpicciolito un componente, SketchUp ricorda quel "fattore di scala" a parte. Robo lo incorpora nella geometria e riporta la scala a 1.0: dimensioni e materiali diventano corretti per il rendering.',
    intro: [
      'Quando ingrandisci o rimpicciolisci un gruppo o un componente, SketchUp non cambia la sua geometria: ricorda a parte un fattore di scala. robo scale definition incorpora quel fattore nella geometria e riporta la scala a 1.0.',
      'Serve per avere oggetti con dimensioni vere e materiali corretti, in particolare prima del rendering o dell\'esportazione. Le texture non risultano più stirate o fuori misura, e il lavoro si fa su tutta la selezione in una volta.'
    ],
    main: [
      { t: 'Scala riportata a 1.0', d: 'La dimensione diventa parte della forma, anche se la scala era diversa nei tre assi.' },
      { t: 'Texture corrette', d: 'Puoi far ricalcolare le texture perché non risultino deformate dopo la modifica.' },
      { t: 'Più oggetti insieme', d: 'Selezioni molti gruppi o componenti e li sistemi in un\'unica operazione, anche se annidati.' },
      { t: 'Le altre copie non cambiano', d: 'Ogni oggetto viene reso unico prima della modifica, così le copie con la stessa definizione restano intatte.' },
      { t: 'Riepilogo finale', d: 'Alla fine vedi cosa è stato fatto e cosa è stato saltato, con il motivo.' }
    ],
    steps: ['Seleziona uno o più gruppi o componenti.', 'Apri robo scale definition e scegli la modalità.', 'Clicca Applica: leggi il riepilogo dell\'operazione.'],
    how: [
      { t: 'Il problema che risolve', d: 'Quando ingrandisci o rimpicciolisci un gruppo o un componente, SketchUp non modifica la sua geometria: ricorda a parte un fattore di scala. Le dimensioni sembrano giuste, ma texture, misure e alcuni rendering risultano sbagliati. Il "Reset scala" nativo è limitato e non gestisce le texture. robo scale definition incorpora la scala nella geometria e la riporta a 1.0.' },
      { t: 'Passo 1 · Seleziona', d: 'Seleziona uno o più gruppi o componenti, anche tanti insieme e anche annidati. Gli elementi nidificati sono elaborati dal più interno al più esterno, così ogni livello viene sistemato una sola volta.' },
      { t: 'Passo 2 · Scegli la modalità', d: 'Apri robo scale definition e scegli tra tre modalità. "Solo scala" cambia la geometria e basta. "Scala + Tri-Planar World" riproietta le texture in coordinate globali. "Scala + Tri-Planar Fit" le riproietta in coordinate locali, così la texture segue l\'oggetto.' },
      { t: 'Cosa succede alla geometria', d: 'La scala visiva di ogni istanza, anche non uniforme, viene applicata ai punti della definizione e la trasformazione torna a 1.0. Prima di farlo le istanze vengono rese uniche, così le altre copie della stessa definizione non vengono toccate.' },
      { t: 'Passo 3 · Applica e leggi il riepilogo', d: 'Premi Applica: il lavoro avviene in blocco su tutta la selezione e un solo Ctrl+Z annulla tutto. Alla fine leggi un riepilogo di ciò che è stato fatto.' },
      { t: 'Casi speciali', d: 'Componenti dinamici, oggetti bloccati e riferimenti specchiati o deformati non vengono modificati: sono elencati a fine operazione con il motivo, così sai cosa è stato saltato e perché.' },
      { t: 'Un esempio concreto', d: 'Hai scaricato un tavolo e l\'hai ridimensionato a 180 cm trascinando le maniglie di scala. Nel render il legno appare stirato. Selezioni il tavolo, scegli "Scala + Tri-Planar Fit" e premi Applica: il tavolo ora ha scala 1.0, le sue misure sono vere e la texture del legno ha la proporzione giusta.' }
    ],
    pros: ['Batch su tutta la selezione', 'Materiali corretti grazie al tri-planare', 'Non tocca le altre copie della definizione', 'Elenca ciò che salta e perché'],
    solves: [
      { p: 'Componenti scalati possono dare texture e dimensioni sbagliate nel render.', s: 'Con scala 1.0 e geometria corretta il risultato è prevedibile.' },
      { p: 'Il "Reset scala" nativo è limitato e non gestisce le texture.', s: 'Robo lavora in blocco e riproietta le texture se lo chiedi.' }
    ],
    specs: [['Finestra', '340 × 490 px (guida 360 × 620)'], ['Menu', 'Robo Tool › robo scale definition'], ['Tolleranza', '0.0001'], ['Annullamento', 'Un solo Ctrl+Z']]
  },

  /* --------------------------------------------------------------- SECTION */
  {
    id: 'section', name: 'robo section', version: '1.7', os: 'both', category: 'Organizzazione', hue: 210,
    donationPrompt: true,
    videos: ['5YA7NpOPqe8', 'eoL8wJZfsYQ'],
    images: ['assets/img/screenshots/section-1.jpg', 'assets/img/screenshots/section-2.jpg', 'assets/img/screenshots/section-3.jpg'],
    tagline: 'Tutti i piani di sezione in un solo pannello.',
    simple: 'Nei modelli complessi i piani di sezione sono sparsi dentro gruppi e componenti. Robo li trova tutti, li mostra in un elenco e ti permette di attivarli, rinominarli, spostarli e collegarli alle scene.',
    intro: [
      'robo section è un pannello che raccoglie tutti i piani di sezione del modello in un elenco, anche quelli nascosti dentro gruppi e componenti. Da qui li gestisci senza doverli cercare.',
      'Serve per preparare tagli, prospetti e viste di sezione nei progetti complessi, dove i piani sono molti e sparsi. Attivi, rinomini e sposti i piani, e li colleghi alle scene perché ogni vista abbia la sua sezione.'
    ],
    main: [
      { t: 'Tutti i piani in una lista', d: 'Ogni piano compare con il suo nome e con il gruppo o componente in cui si trova.' },
      { t: 'Selezione nei due sensi', d: 'Selezioni una riga e il piano si seleziona nel modello, e viceversa.' },
      { t: 'Attiva e rinomina', d: 'Accendi o spegni i piani e dai loro nomi chiari, senza entrare nei gruppi.' },
      { t: 'Collegamento con le scene', d: 'Salvi lo stato delle sezioni nelle scene, lo copi da una all\'altra o lo applichi a tutte.' },
      { t: 'Isola in un gruppo sezionabile', d: 'Racchiudi gli oggetti in un gruppo che puoi tagliare senza toccare il resto.' }
    ],
    steps: ['Apri il pannello robo section: compare l\'elenco di tutti i piani.', 'Attiva, rinomina o seleziona un piano dalla lista.', 'Salva lo stato nelle scene, oppure isola gli oggetti in un gruppo sezionabile.'],
    how: [
      { t: 'Il problema che risolve', d: 'Nei modelli complessi i piani di sezione sono sparsi dentro gruppi e componenti annidati. Trovarli, attivarli o spegnerli significa entrare nei gruppi uno per uno, ed è facile dimenticarne qualcuno acceso. Ripetere la stessa sezione in più scene è laborioso. robo section li raccoglie tutti in un unico pannello.' },
      { t: 'Passo 1 · Apri il pannello', d: 'Apri robo section: il plugin percorre il modello e tutti i gruppi e componenti annidati, e raccoglie ogni piano di sezione con il suo nome, il contesto in cui si trova e lo stato attivo. Compare un elenco completo, senza che tu debba entrare in nessun gruppo.' },
      { t: 'Passo 2 · Gestisci i piani', d: 'Dall\'elenco attivi, rinomini e selezioni i piani. La selezione funziona nei due sensi: scegli una riga e il piano si seleziona nel modello, scegli un piano nel modello e la riga si evidenzia.' },
      { t: 'Sposta e isola', d: 'Puoi spostare i piani in un altro contesto mantenendo posizione e orientamento. Oppure avvolgi la selezione in un gruppo sezionabile: gli oggetti vengono isolati in un gruppo che puoi tagliare senza toccare il resto del modello.' },
      { t: 'Collegamento con le scene', d: 'Lo stato dei piani può essere salvato nelle scene, copiato da una scena all\'altra o applicato a tutte, così ogni vista ha la sua sezione e non devi riattivare i piani a mano ogni volta.' },
      { t: 'Un esempio concreto', d: 'Hai un edificio con 12 piani di sezione sparsi nei gruppi dei vari piani, e devi preparare tre scene: pianta, sezione A e sezione B. Apri robo section e vedi tutti i piani con i loro nomi. Attivi solo quelli della sezione A, salvi lo stato nella scena "Sezione A", poi fai lo stesso con la B. Le scene si richiamano con un clic, senza più entrare nei gruppi.' }
    ],
    pros: ['Panoramica di tutti i piani', 'Gestione senza entrare nei gruppi', 'Sezioni collegate alle scene', 'Isolamento in un clic'],
    solves: [
      { p: 'Trovare un piano di sezione dentro gruppi annidati è una caccia al tesoro.', s: 'La scansione li elenca tutti, con il loro contesto.' },
      { p: 'Ripetere la stessa sezione in più scene è laborioso.', s: 'Copi o applichi lo stato a tutte le scene.' }
    ],
    specs: [['Finestra', 'Pannello di controllo + guida'], ['Menu', 'Robo Tool › robo section'], ['Barra strumenti', '2 pulsanti (gestione, isola)'], ['Annullamento', 'Operazioni annullabili']]
  },

  /* --------------------------------------------------------------- SPACING */
  {
    id: 'spacing_tool', name: 'robo spacing tool', version: '2.2', os: 'both', category: 'Distribuzione', hue: 268,
    donationPrompt: true,
    video: 'Y0qAih-ityg',
    images: ['assets/img/screenshots/spacing_tool-1.jpg', 'assets/img/screenshots/spacing_tool-2.jpg', 'assets/img/screenshots/spacing_tool-3.jpg', 'assets/img/screenshots/spacing_tool-4.jpg', 'assets/img/screenshots/spacing_tool-5.jpg', 'assets/img/screenshots/spacing_tool-6.jpg', 'assets/img/screenshots/spacing_tool-7.jpg', 'assets/img/screenshots/spacing_tool-8.jpg', 'assets/img/screenshots/spacing_tool-9.jpg', 'assets/img/screenshots/spacing_tool-10.jpg', 'assets/img/screenshots/spacing_tool-11.jpg', 'assets/img/screenshots/spacing_tool-12.jpg'],
    tagline: 'Copie perfettamente spaziate lungo una linea o una curva.',
    simple: 'Scegli un oggetto e un percorso (una linea, un arco, una curva anche chiusa): Robo mette le copie a distanza regolare lungo il percorso, come lampioni lungo una strada o sedie attorno a un tavolo.',
    intro: [
      'robo spacing tool crea copie di un oggetto lungo una linea, un arco o una curva, a distanza regolare. Scegli l\'oggetto e il percorso e le copie si dispongono da sole, senza misurare né copiare a mano.',
      'Serve per tutto ciò che si ripete con ordine: lampioni lungo una strada, pali di una recinzione, alberi di un viale, sedie attorno a un tavolo. Se cambi idea sul numero o sulla distanza, aggiorni il valore e rivedi subito il risultato.'
    ],
    main: [{"t": "Non distruttivo: si modifica anche dopo", "d": "La distribuzione resta modificabile: il gruppo ricorda impostazioni, percorso e oggetto. Selezionalo e riapri il plugin: in Modalità Modifica cambi numero, distanza o rotazioni e premi Aggiorna. Oppure entra nel percorso, sposta nodi e segmenti o ridisegnalo con gli strumenti di SketchUp: i riquadri mostrano le copie sulla linea nuova e, uscendo, ogni riquadro riceve il suo oggetto."}, {"t": "Numero o distanza", "d": "Scegli quante copie vuoi, equidistanti, oppure un passo fisso, per esempio una ogni metro."}, {"t": "Linee, curve e anelli", "d": "Il percorso può essere un segmento, una curva o una forma chiusa come un cerchio."}, {"t": "Rotazione e scala", "d": "Le copie possono ruotare e cambiare dimensione, in modo casuale o crescente lungo il percorso."}, {"t": "Anteprima prima di confermare", "d": "Vedi dove andranno le copie e in che direzione, e modifichi i valori fino al risultato voluto."}, {"t": "Scelta del percorso col mouse e Linea intera", "d": "Con “Scegli segmenti” scegli il percorso col mouse, anche dentro gruppi e componenti. Il primo segmento è la partenza: Maiusc + clic prende sempre il tratto dalla partenza al segmento cliccato, più avanti lo allunga, su un segmento già scelto lo accorcia, dall’altra parte lo gira. Il percorso scelto è verde, il segmento sotto il cursore arancione. Spuntando Full line viene presa subito tutta la linea."}, {"t": "Vista libera, anteprima ferma", "d": "Scelti oggetto e percorso, gli strumenti di selezione si fermano: restano Orbita, Panoramica, gli zoom e Vista precedente, e l’anteprima non si perde. Inverti inizio-fine gira il percorso e anche la partenza."}, {"t": "Modificabile o gruppo normale", "d": "Con Modificabile scegli se il gruppo resta modificabile o è un gruppo normale. Rimuovi funzione modificabile, nella finestra e nel clic destro, lascia le copie dove sono."}],
    steps: ['Seleziona l\'oggetto e il percorso (le linee).', 'Scegli "Numero" di copie oppure "Distanza" fissa.', 'Regola rotazione e scala, guarda l\'anteprima e conferma.'],
    how: [
      { t: 'Il problema che risolve', d: 'Copiare e posizionare a mano oggetti lungo una curva dà distanze irregolari, e se cambi idea sul numero di copie devi rifare tutto. robo spacing tool calcola i punti lungo il percorso con precisione, e se modifichi un valore l\'anteprima si aggiorna subito.' },
      { t: 'Modificare dopo · impostazioni e numero di copie', d: 'Dopo Applica il gruppo «robo Spacing Result» ricorda le impostazioni, il percorso (sul tag nascosto «Robo Path») e una copia dell’oggetto. Selezioni il gruppo e apri robo spacing tool: la finestra passa in «--- Modalità Modifica ---» (scritta verde lampeggiante) con i valori di allora, le copie si nascondono e vedi solo l’anteprima con il percorso in verde. Cambi numero, distanza, scarti, rotazioni o scala e premi il pulsante verde Aggiorna: le copie tornano sul percorso, una per ogni riquadro dell’anteprima. In questa modalità «Scegli segmenti» e «Linea intera» sono spente: il percorso non si può cambiare con un altro. Se apri il plugin senza aver selezionato una distribuzione, lavora come sempre su una nuova.' },
      { t: 'Modificare dopo · il percorso', d: 'Doppio clic sul gruppo e poi sul percorso: la linea compare e si attiva lo strumento robo Path. Trascini un nodo e si sposta solo quel punto; clicchi un segmento per selezionarlo (Maiusc + clic ne aggiunge o toglie altri), lo trascini per spostarlo, Canc lo cancella. Con lo strumento Seleziona di SketchUp (la freccia o la barra spaziatrice) lasci la modalità nodi e modifichi la linea con qualsiasi strumento: archi, linee, Sposta… A ogni passo i riquadri mostrano le copie sulla linea nuova. Quando esci dal percorso (clic fuori o ESC) anche il gruppo si chiude da solo e le copie vanno subito dove erano i riquadri.' },
      { t: 'Modificare dopo · tasti e ritocchi a mano', d: 'Mentre modifichi il percorso, con robo Path e (su Windows) anche con gli strumenti di SketchUp: TAB accende e spegne i riquadri dell’anteprima, J mostra l’anteprima dell’oggetto reale, V nasconde tutte le anteprime insieme e lascia solo il percorso (V di nuovo le rimette come erano), ESC esce. In fondo alla vista una riga ricorda i tasti. Le copie spostate, ruotate o scalate a mano tengono il ritocco nel loro nuovo posto; una copia cancellata a mano resta cancellata finché percorso e impostazioni non cambiano. Ogni aggiornamento si annulla con un solo Ctrl+Z. Quando la selezioni, una distribuzione modificabile ha intorno un riquadro verde tratteggiato, così la riconosci subito (è un overlay di SketchUp, da SketchUp 2023: si spegne nel pannello Overlay).' },
      { t: 'Passo 1 · Scegli oggetto e percorso', d: 'Seleziona l’oggetto da copiare e il percorso. Il percorso può essere un segmento, un arco, una curva, anche chiusa ad anello. Con Scegli segmenti il primo segmento cliccato è la partenza e Maiusc + clic allunga, accorcia o gira il percorso; con “Linea intera” la scelta si estende a tutta la catena di segmenti collegati.' },
      { t: 'Passo 2 · Numero o distanza', d: 'Con "Numero" ottieni N copie equidistanti lungo il percorso. Con "Distanza" ottieni un passo fisso, per esempio 100 cm tra una copia e l\'altra. Puoi impostare anche uno scarto iniziale e finale.' },
      { t: 'Rotazione e scala', d: 'Rotazione e scala possono essere casuali oppure progressive, cioè crescono o diminuiscono con gradualità lungo il percorso. Puoi scegliere l\'asse di inserimento e mantenere la verticale rispetto al mondo.' },
      { t: 'Passo 3 · Anteprima e conferma', d: 'L\'anteprima mostra i contorni degli oggetti e frecce di direzione. Per non rallentare, limita automaticamente il numero di copie disegnate. La finestra non è modale: resta aperta mentre lavori. Un solo Ctrl+Z annulla tutto.' },
      { t: 'Un esempio concreto', d: 'Devi mettere un lampione ogni 12 metri lungo una strada curva. Selezioni il lampione e la linea dell\'asse stradale, scegli "Distanza" e scrivi 12 m. Vedi l\'anteprima con le frecce di direzione, ruoti i lampioni verso la strada e confermi. Se poi il committente chiede 15 metri, selezioni il gruppo, riapri il plugin, scrivi 15 m e premi Aggiorna.' }
    ],
    pros: ['Non distruttivo: modificabile anche dopo', 'Spaziatura regolare e ripetibile', 'Funziona su curve e anelli chiusi', 'Rotazione e scala progressive', 'Finestra non modale, sempre a portata'],
    solves: [
      { p: 'Copiare e posizionare a mano oggetti lungo una curva dà distanze irregolari.', s: 'Robo calcola i punti lungo il percorso con precisione.' },
      { p: 'Cambiare il numero di copie significa rifare tutto.', s: 'Selezioni il gruppo, cambi il numero o il percorso e le copie si aggiornano, anche giorni dopo.' }
    ],
    specs: [['Finestra', '500 × 640 px, non modale'], ['Menu', 'Robo Tool › robo spacing tool'], ['Modalità', 'Numero / Distanza'], ['Annullamento', 'Un solo Ctrl+Z'], ['Modificabile', 'Non distruttivo: la distribuzione si può riaprire e modificare anche dopo']]
  },

  /* ---------------------------------------------------------------- STANDARD */
  {
    id: 'standard', name: 'robo standard', version: '1.9', os: 'both', category: 'Produttività', hue: 100,
    donationPrompt: true,
    tagline: 'I comandi di tutti i giorni in una barra con icone Robo.',
    simple: 'Nuovo, Apri, Salva, Taglia, Copia, Incolla, Annulla… i comandi più usati di SketchUp riuniti in una sola barra, con icone chiare e nello stile Robo.',
    intro: [
      'robo standard è una barra degli strumenti con i comandi che usi più spesso: Nuovo, Apri, Salva, Taglia, Copia, Incolla, Annulla e Ripristina. Hanno icone chiare, nello stesso stile degli altri plugin Robo.',
      'Serve a non cercare i comandi di base tra i menu. Include anche due funzioni utili, Incolla sul posto (ciò che hai copiato o tagliato torna esattamente dov’era) ed Elimina, ciascuna in un solo pulsante.'
    ],
    main: [
      { t: 'Comandi di base a portata di clic', d: 'File, appunti e modifica, riuniti in una sola barra e divisi in gruppi.' },
      { t: 'Incolla sul posto', d: 'Incolla gli oggetti esattamente nella loro posizione originale, sia su Windows sia su macOS, in un’unica operazione annullabile. Su Windows è il comando di SketchUp, quindi vale anche per ciò che hai copiato con Ctrl+C; su macOS funziona con ciò che hai copiato o tagliato con i pulsanti di questa barra, nello stesso file. Utile per mettere oggetti dentro un gruppo o tirarli fuori senza perdere la posizione.' },
      { t: 'Elimina la selezione', d: 'Cancella gli oggetti selezionati con un pulsante.' },
      { t: 'Anche nel menu', d: 'Gli stessi comandi sono in Estensioni › Robo Tool, con la loro icona.' }
    ],
    steps: ['Attiva la barra "robo standard" da Vista › Barre degli strumenti.', 'Usa i pulsanti al posto dei menu.', 'Gli stessi comandi sono anche in Estensioni › Robo Tool › robo standard.'],
    how: [
      { t: 'Il problema che risolve', d: 'I comandi più usati di SketchUp, come Nuovo, Apri, Salva o Incolla, sono sparsi tra menu e barre diverse, e alcune azioni utili, come incollare nella posizione originale, richiedono di cercare la voce giusta ogni volta. robo standard li riunisce in una sola barra, con icone chiare e nello stile Robo.' },
      { t: 'Passo 1 · Attiva la barra', d: 'Dal menu Vista › Barre degli strumenti attiva "robo standard". Gli stessi comandi sono anche in Estensioni › Robo Tool › robo standard, ciascuno con la sua icona.' },
      { t: 'Passo 2 · Usa i pulsanti', d: 'I pulsanti sono divisi in quattro gruppi, File, Appunti, Modifica e altri, e nella barra di stato compare la scorciatoia abituale di ogni comando. Nuovo, Apri, Taglia, Copia e Incolla richiamano le azioni di SketchUp; Salva e Salva con nome usano le finestre standard.' },
      { t: 'Incolla sul posto', d: 'Incolla gli oggetti esattamente nella loro posizione originale, sia su Windows sia su macOS, in un’unica operazione annullabile. Su Windows è il comando di SketchUp, quindi vale anche per ciò che hai copiato con Ctrl+C; su macOS funziona con ciò che hai copiato o tagliato con i pulsanti di questa barra, nello stesso file. Utile per mettere oggetti dentro un gruppo o tirarli fuori senza perdere la posizione.' },
      { t: 'Elimina la selezione', d: 'Cancella gli oggetti selezionati in un solo passo, annullabile con un Ctrl+Z.' },
      { t: 'Un esempio concreto', d: 'Devi mettere un arredo dentro un gruppo senza spostarlo. Selezioni l’oggetto e premi Taglia nella barra; apri il gruppo con un doppio clic e premi Incolla sul posto: l’oggetto è dentro il gruppo, esattamente dov’era.' }
    ],
    pros: ['Tutti i comandi base a portata di clic', 'Icone coerenti con il resto di Robo Tools', 'Incolla sul posto incluso', 'Voci anche nel menu, con icona'],
    solves: [
      { p: 'I comandi base sono sparsi tra menu e barre diverse.', s: 'Una sola barra con tutto quello che serve.' },
      { p: 'Incollare nella posizione originale richiede di cercare il comando nei menu.', s: 'Un pulsante dedicato.' }
    ],
    specs: [['Menu', 'Robo Tool › robo standard (11 voci)'], ['Barra strumenti', '11 pulsanti in 4 gruppi'], ['Comandi', 'Nuovo, Apri, Salva, Salva con nome, Taglia, Copia, Incolla, Incolla sul posto, Elimina, Annulla, Ripristina'], ['Annullamento', 'Un solo Ctrl+Z per azione']],
    images: ['assets/img/screenshots/standard-1.png']
  },

  /* ----------------------------------------------------------------- START */
  {
    id: 'start', name: 'robo start', version: '1.6', os: 'both', category: 'Produttività', hue: 350,
    donationPrompt: true,
    tagline: 'Oltre 20 comandi rapidi in un\'unica barra.',
    simple: 'Una barra con le operazioni di ogni giorno: crea gruppi e componenti, seleziona, nascondi, cancella guide e quote. Ogni pulsante ha una sua icona e una scorciatoia da tastiera. Dalle Impostazioni puoi anche abilitare o disabilitare i singoli pulsanti che vuoi vedere nella barra.',
    intro: [
      'robo start è una barra con oltre venti comandi rapidi per le operazioni di ogni giorno: creare gruppi e componenti, esplodere, selezionare, nascondere, togliere guide e quote, fare zoom. Ogni pulsante ha la sua icona e una scorciatoia da tastiera.',
      'Serve a velocizzare i gesti che ripeti di continuo, evitando menu e clic destro. Se una parte della barra non ti serve, dalle Impostazioni nascondi i pulsanti che non usi.'
    ],
    main: [
      { t: 'Venti comandi in una barra', d: 'Gruppi e componenti, selezione, visibilità, guide e quote, zoom e altro ancora, divisi per tipo.' },
      { t: 'Scorciatoie da tastiera', d: 'Ogni comando ha la sua scorciatoia, e l\'elenco completo si apre con un pulsante.' },
      { t: 'Barra su misura', d: 'Scegli dalle Impostazioni quali pulsanti mostrare: la scelta viene ricordata.' },
      { t: 'Annullabile con Ctrl+Z', d: 'Ogni azione sul modello è un\'unica operazione, quindi puoi tornare indietro con un solo passo.' }
    ],
    steps: ['Attiva la barra "robo start" da Vista › Barre degli strumenti.', 'Usa i pulsanti o le scorciatoie da tastiera.', 'Da Impostazioni scegli quali pulsanti mostrare.'],
    how: [
      { t: 'Il problema che risolve', d: 'Molte operazioni di ogni giorno, come creare un gruppo, esplodere, nascondere, cancellare guide e quote, richiedono menu o clic destro ogni volta. Rimuovere guide o quote sparse nel modello è noioso. robo start le mette in un\'unica barra, con un pulsante e una scorciatoia per ciascuna.' },
      { t: 'Passo 1 · Attiva la barra', d: 'Dal menu Vista › Barre degli strumenti attiva "robo start". La barra contiene oltre venti comandi, ognuno con la sua icona.' },
      { t: 'I comandi, raggruppati', d: 'Gruppi e componenti, esplosione, selezione (tutto, inverti, deseleziona), visibilità, guide e quote, zoom e ricerca del centro: ogni funzione è un pulsante. Un solo pulsante rimuove tutte le guide, un altro tutte le quote.' },
      { t: 'Passo 2 · Usa i pulsanti o le scorciatoie', d: 'Ogni comando ha una scorciatoia da tastiera. La Shortcut List le mostra tutte in una finestra con l\'elenco dei comandi, e nel codice puoi cambiarle.' },
      { t: 'Passo 3 · Personalizza la barra', d: 'Da Impostazioni scegli quali pulsanti mostrare e nascondi quelli che non usi. La scelta viene ricordata alla prossima apertura.' },
      { t: 'Operazioni sicure', d: 'Ogni azione sul modello è un\'unica operazione: se qualcosa non ti piace, un Ctrl+Z la annulla.' },
      { t: 'Un esempio concreto', d: 'Hai importato una planimetria piena di guide e quote che ti disturbano. Invece di cercarle una a una, premi il pulsante che le rimuove tutte. Poi selezioni dei profili, premi il pulsante Crea gruppo e continui a lavorare senza aprire un solo menu. Se non usi le quote, dalle Impostazioni nascondi i pulsanti relativi e la barra resta più corta.' }
    ],
    pros: ['Tutto a portata di clic', 'Scorciatoie coerenti', 'Barra personalizzabile', 'Guida integrata con l\'elenco dei comandi'],
    solves: [
      { p: 'Le operazioni ripetitive richiedono menu e clic destro ogni volta.', s: 'Un pulsante, o una scorciatoia, per ciascuna.' },
      { p: 'Rimuovere guide o quote sparse nel modello è noioso.', s: 'Un pulsante le rimuove tutte.' }
    ],
    specs: [['Menu', 'Robo Tool › robo start (Elenco scorciatoie, Impostazioni, Guida)'], ['Barra strumenti', 'robo start, personalizzabile'], ['Guida', 'Finestra con elenco comandi'], ['Annullamento', 'Un solo Ctrl+Z per azione']],
    images: ['assets/img/screenshots/start-help.jpg']
  },

  /* --------------------------------------------------------------- TANGENT */
  {
    id: 'tangent', name: 'robo tangent', version: '1.8', os: 'both', category: 'Modellazione', hue: 160,
    donationPrompt: true,
    video: 'vIQ0NlhJxoo',
    images: ['assets/img/screenshots/tangent-1.jpg', 'assets/img/screenshots/tangent-2.jpg'],
    tagline: 'La tangente esatta tra archi, cerchi e segmenti.',
    simple: 'Clicca due cerchi (o un cerchio e una linea) e lo strumento disegna la linea che li tocca esattamente in un punto ciascuno. Vedi le possibilità in anteprima e scegli quella che ti serve muovendo il mouse.',
    intro: [
      'robo tangent disegna la linea tangente tra due cerchi o archi, oppure tra un cerchio e una linea. La tangente è la linea che sfiora la curva in un solo punto, senza attraversarla.',
      'Serve nel disegno di profili, ingranaggi, pulegge, cinghie, tracciati stradali e in ogni forma dove una linea deve raccordarsi a una curva con precisione. Con i soli strumenti di SketchUp non è possibile trovare quel punto esatto.'
    ],
    main: [
      { t: 'Calcolo esatto', d: 'Il punto di contatto viene calcolato con la geometria, non a occhio.' },
      { t: 'Tutte le soluzioni in anteprima', d: 'Tra due cerchi esistono fino a quattro tangenti possibili: le vedi e scegli quella giusta muovendo il mouse.' },
      { t: 'Protezione dagli errori', d: 'Se i due elementi non sono sullo stesso piano, lo strumento lo segnala invece di disegnare una linea sbagliata.' },
      { t: 'Precisione a scelta', d: 'Puoi usare il punto esatto oppure agganciare il vertice reale della curva, utile quando il cerchio è fatto di segmenti.' }
    ],
    steps: ['Attiva robo tangent: passa sopra gli elementi, si illuminano di giallo.', 'Clicca il primo (rosso) e il secondo elemento (blu).', 'Muovi il mouse per scegliere la tangente verde e clicca per disegnarla.'],
    how: [
      { t: 'Il problema che risolve', d: 'Una tangente è la linea che sfiora una curva in un solo punto, senza attraversarla. Con le sole inferenze di SketchUp è impossibile trovarla esattamente tra due cerchi. Inoltre le curve di SketchUp sono poligoni: una tangente "esatta" può non toccare mai la curva. robo tangent calcola il punto di tangenza per te.' },
      { t: 'Passo 1 · Scegli i due elementi', d: 'Attiva robo tangent e passa sopra gli elementi: si illuminano di giallo. Clicca il primo (diventa rosso) e il secondo (diventa blu). Possono essere due cerchi, due archi, oppure un cerchio e un segmento.' },
      { t: 'Calcolo con la geometria', d: 'Le tangenti sono calcolate analiticamente, non "a occhio". Per due cerchi esistono fino a quattro soluzioni: due esterne e due interne. Per un cerchio e un segmento se ne trovano due per ogni estremo.' },
      { t: 'Passo 2 · Scegli la tangente in anteprima', d: 'Le soluzioni possibili compaiono in anteprima: quella più vicina al cursore è verde, le altre restano grigie e tratteggiate. Muovendo il mouse scegli quella che ti serve.' },
      { t: 'Passo 3 · Clicca per disegnare', d: 'Un clic disegna la linea e lo strumento riparte da capo, pronto per la coppia successiva. ESC annulla la scelta in corso; Ctrl+Z toglie l\'ultima linea disegnata.' },
      { t: 'Protezione dai casi impossibili', d: 'Se i due elementi non stanno sullo stesso piano, la coppia viene rifiutata invece di produrre una linea sbagliata.' },
      { t: 'Precisione a scelta', d: 'Da Impostazioni scegli tra "Esatta", il punto matematico, e "Arrotondata", in cui la linea tocca il vertice reale della curva poligonale: utile con cerchi fatti di segmenti, perché la linea tocca davvero la curva.' },
      { t: 'Un esempio concreto', d: 'Devi disegnare la cinghia che collega due pulegge di diametro diverso. Attivi robo tangent, clicchi la prima puleggia e poi la seconda: compaiono le quattro tangenti possibili. Muovi il mouse verso quella esterna superiore, che diventa verde, e clicchi. Ripeti per la tangente inferiore: la cinghia è completa e le linee toccano davvero i cerchi.' }
    ],
    pros: ['Tangenti esatte, senza tentativi', 'Vedi tutte le soluzioni prima di scegliere', 'Rifiuta i casi non validi', 'Modalità che agganciano davvero la curva'],
    solves: [
      { p: 'Disegnare a mano una tangente comune non è possibile con le sole inferenze di SketchUp.', s: 'Il punto di tangenza viene calcolato per te.' },
      { p: 'Le curve di SketchUp sono poligoni: una tangente "esatta" può non toccare mai la curva.', s: 'La modalità Arrotondata aggancia il vertice più vicino, così la linea tocca davvero.' }
    ],
    specs: [['Menu', 'Robo Tool › robo tangent (+ Impostazioni)'], ['Soluzioni', '2 – 4 candidate'], ['Precisione', 'Esatta / Arrotondata'], ['Annullamento', 'ESC annulla, Ctrl+Z toglie l\'ultima linea']]
  },

  /* --------------------------------------------------------------- UPLEVEL */
  {
    id: 'uplevel', name: 'robo uplevel', version: '1.5', os: 'both', category: 'Produttività', hue: 45,
    donationPrompt: true,
    video: '3Xe_C9m8xnQ',
    tagline: 'Porta gli oggetti fuori dal gruppo, senza spostarli.',
    simple: 'Sei dentro un gruppo o un componente e vuoi tirare fuori alcuni oggetti al livello superiore, restando esattamente dove sono. Un clic e li sposta nella gerarchia senza cambiarne la posizione.',
    intro: [
      'robo uplevel porta degli oggetti fuori dal gruppo o dal componente in cui si trovano, di un livello verso l\'alto, senza spostarli nello spazio. Rimangono esattamente dove sono: cambia solo la loro posizione nella gerarchia.',
      'Serve quando, lavorando dentro un gruppo, ti accorgi che alcuni elementi devono stare fuori. Il metodo normale, taglia e incolla sul posto, richiede più passaggi e può sbagliare livello nei gruppi annidati.'
    ],
    main: [
      { t: 'Un clic, un livello più su', d: 'Selezioni gli oggetti dentro il gruppo, premi il pulsante e passano al contenitore superiore.' },
      { t: 'Nessuno spostamento', d: 'La posizione, la rotazione e la scala degli oggetti restano identiche.' },
      { t: 'Funziona anche nei gruppi annidati', d: 'Sai sempre dove finiscono gli oggetti: un livello alla volta.' },
      { t: 'Un solo Ctrl+Z', d: 'Se qualcosa non va, annulli tutto in un passo.' }
    ],
    steps: ['Entra nel gruppo o componente e seleziona gli oggetti.', 'Premi il pulsante robo uplevel.', 'Gli oggetti passano al livello superiore, nella stessa posizione.'],
    how: [
      { t: 'Il problema che risolve', d: 'Quando sei dentro un gruppo e ti accorgi che alcuni elementi devono stare fuori, il metodo normale è taglia, esci e "incolla sul posto". Sono più passaggi, e con più livelli annidati è facile sbagliare livello o spostare gli oggetti. robo uplevel li porta al livello superiore con un clic, restando esattamente dove sono.' },
      { t: 'Passo 1 · Entra e seleziona', d: 'Entra nel gruppo o nel componente per la modifica e seleziona gli oggetti da portare fuori. Se non sei dentro un gruppo, o non hai selezionato nulla, un messaggio te lo spiega.' },
      { t: 'Passo 2 · Premi il pulsante', d: 'Premi robo uplevel (anche disponibile in robo start). Il comando parte dal gruppo o componente aperto e porta gli oggetti nel contenitore che lo contiene o, se è il livello più alto, nel modello.' },
      { t: 'Come mantiene la posizione', d: 'Gli oggetti passano per un contenitore temporaneo che compone la trasformazione del livello interno con quella del livello esterno. Il contenitore viene poi esploso: nessuna geometria si sposta, né in posizione, né in rotazione, né in scala.' },
      { t: 'Un livello alla volta', d: 'Gli oggetti salgono sempre esattamente di un livello. Con più livelli annidati sai così dove finiscono, e puoi ripetere il comando per salire ancora.' },
      { t: 'Un solo annullamento', d: 'L\'intera operazione è racchiusa in un unico passo: un Ctrl+Z la annulla e, in caso di errore, tutto torna come prima.' },
      { t: 'Un esempio concreto', d: 'Stai lavorando dentro il gruppo "Cucina" e noti che il lavello, modellato lì dentro, in realtà va tenuto come oggetto a sé nel gruppo "Casa". Lo selezioni, premi robo uplevel: il lavello esce di un livello, restando nella stessa identica posizione. Prima servivano taglia, esci e incolla sul posto, con il rischio di sbagliare.' }
    ],
    pros: ['Sposta di livello senza spostare nello spazio', 'Un clic al posto di taglia e "incolla sul posto"', 'Annullabile con un solo Ctrl+Z', 'Disponibile anche in robo start'],
    solves: [
      { p: 'Estrarre oggetti da un gruppo con taglia e incolla rischia di spostarli o di sbagliare livello.', s: 'La trasformazione viene compensata automaticamente.' },
      { p: 'Con più livelli annidati non è chiaro dove finiscono gli oggetti.', s: 'Vanno sempre esattamente un livello più in alto.' }
    ],
    specs: [['Comando', 'Estrai al Livello Superiore'], ['Barra strumenti', '1 pulsante'], ['Livelli', 'Un livello alla volta'], ['Annullamento', 'Un solo Ctrl+Z']],
    images: ['assets/img/screenshots/uplevel-1.png', 'assets/img/screenshots/uplevel-2.png']
  },

  /* --------------------------------------------------------------- TOOLBAR */
  {
    id: 'toolbar', name: 'robo toolbar', version: '2.1', rbzName: '0_robo_toolbar', os: 'both', category: 'Produttività', hue: 270,
    videos: ['hBBJ5wyCEUQ', 'T_43GUUfdlo'],
    images: ['assets/img/screenshots/toolbar-1.png', 'assets/img/screenshots/toolbar-2.png'],
    tagline: 'Barre degli strumenti tue, con i comandi che usi di più e pulsanti per combinazioni di tasti.',
    simple: 'Scegli i comandi che usi di più — gli strumenti di SketchUp e i comandi dei plugin, Robo e non solo — e trascinali in una barra tutta tua. Dai un nome alla barra, salvala e la ritrovi in SketchUp, sempre pronta. In più crei pulsanti tutti tuoi, con il nome e l’icona che vuoi, che premono una combinazione di tasti.',
    spotlight: {
      badge: 'Novità 1.9', h2: 'Più sicura e più comoda',
      text: ['robo toolbar 1.9 non perde più le tue barre per un dato rovinato, si usa meglio con le barre lunghe e ha una guida più compatta.'],
      items: [
        { t: 'Barre al sicuro', c: '#0f6f6b', d: 'Se le barre, le icone o i nomi salvati non si possono leggere, robo toolbar te lo dice una volta e non scrive niente sopra: non perdi quello che avevi.' },
        { t: 'Anteprima che scorre', c: '#28a745', d: 'Quando i pulsanti della barra sono tanti, l’anteprima ha la sua barra di scorrimento e resta dentro la finestra: li vedi e li riordini tutti.' },
        { t: 'Guida più compatta', c: '#0078d7', d: 'La guida è più corta in altezza e il pulsante Reimposta non c’è più: Nuova svuota già l’editor.' },
        { t: 'Messaggi in 5 lingue', c: '#7b3fc4', d: 'Ogni messaggio, anche quelli di errore, è in italiano, inglese, tedesco, francese e spagnolo, e cambiando lingua cambia subito anche la riga in basso.' }
      ]
    },
    intro: [
      'robo toolbar ti permette di creare le tue barre degli strumenti di SketchUp. Apri la finestra, trascini i comandi che ti servono nell’anteprima della barra, li riordini, scrivi il nome e salvi: la barra compare subito in SketchUp.',
      'Serve quando i pulsanti che usi ogni giorno sono sparsi in tante barre e menu. Con robo toolbar li raccogli tutti in un punto solo, nell’ordine che preferisci, e puoi creare quante barre vuoi, una per ogni tipo di lavoro.'
    ],
    main: [
      { t: 'Trascina e riordina', d: 'Trascini i comandi nell’anteprima della barra, li sposti per cambiarne l’ordine e li togli con la x rossa. In alternativa clicchi il + accanto al comando.' },
      { t: 'Tutti i comandi in un elenco', d: 'Gli strumenti di SketchUp e i comandi dei plugin sono in un unico elenco, con filtro per plugin, campo di ricerca e scorciatoie da tastiera.' },
      { t: 'Anche le voci senza icona', d: 'I comandi che non hanno un’icona compaiono con un’icona generica. Puoi sostituirla con la tua: due immagini PNG da 16 e 24 pixel, oppure un solo file SVG.' },
      { t: 'Linee di separazione', d: 'Con “Inserisci separatore” aggiungi una linea verticale tra i pulsanti, per raggrupparli come nelle barre di SketchUp.' },
      { t: 'Pulsanti Tasti', d: 'Un pulsante tuo, con titolo e icona a scelta, che preme una combinazione come la tastiera ed esegue il comando che la ha nelle scorciatoie di SketchUp.' },
      { t: 'Rinomina i pulsanti', d: 'Tasto destro su un pulsante dell’anteprima › Rinomina: dai ai pulsanti il nome che vuoi. Per i comandi degli altri plugin cambia il suggerimento che compare al passaggio del mouse.' },
      { t: 'Anteprima con barra di scorrimento', d: 'Con tanti pulsanti l’anteprima scorre dentro la finestra, così le barre lunghe restano comode da comporre.' },
      { t: 'Elenco in ordine alfabetico', d: 'Una casella mette in ordine alfabetico i comandi dell’elenco, e la colonna dell’elenco si allarga o si stringe trascinandone il bordo.' },
      { t: 'Barre salvate, modificabili', d: 'Nell’elenco “Le mie barre” puoi modificare, mostrare o eliminare ogni barra. Se hai modifiche non salvate, il plugin te lo ricorda prima di passare a un’altra barra.' },
      { t: 'Avviso sui comandi spariti', d: 'Se il plugin di un pulsante viene eliminato, il pulsante diventa rosso con un crocino bianco e un messaggio ti spiega cosa è successo; lo togli quando vuoi.' },
      { t: 'In cinque lingue', d: 'Finestra, messaggi e guida sono in italiano, inglese, tedesco, francese e spagnolo.' },
      { t: 'Backup delle barre', d: 'Esporta backup salva tutte le barre in un file, con icone, pulsanti Tasti e nomi; Importa backup le ricrea, anche su un altro computer. Dal file non viene importato nessun codice.' },
      { t: 'Dati al sicuro', d: 'Se qualcosa di salvato non si può leggere, robo toolbar te lo dice e non lo sovrascrive: le tue barre non spariscono.' }
    ],
    steps: ['Apri robo toolbar dal menu Estensioni › Robo Tool.', 'Trascina i comandi nell’anteprima della barra e riordinali.', 'Scrivi il nome della barra e premi Salva barra: compare subito in SketchUp.'],
    how: [
      { t: 'Il problema che risolve', d: 'In SketchUp i comandi che usi di continuo sono sparsi in molte barre e in menu annidati, e le barre standard non si possono ricomporre a piacere. robo toolbar ti dà una barra costruita su misura, con solo ciò che serve a te.' },
      { t: 'Passo 1 · Scegli i comandi', d: 'A sinistra trovi l’elenco di tutti i comandi disponibili. Con il menu in alto filtri per plugin, oppure scegli “Solo plugin senza icone” o “Solo plugin con icone”; la casella Ordine alfabetico mette i comandi in ordine alfabetico, e trascinando il bordo della colonna la allarghi o la stringi. Il campo di ricerca cerca per nome.' },
      { t: 'Passo 2 · Componi la barra', d: 'Trascina i comandi nell’anteprima, oppure clicca il + accanto al comando. Per cambiare l’ordine trascina le icone già inserite, per toglierne una clicca la x rossa che compare al passaggio del mouse. “Inserisci separatore” aggiunge una linea verticale a destra dell’ultima icona; puoi anche trascinarla tra due icone.' },
      { t: 'Passo 3 · Salva', d: 'Scrivi il nome della barra e premi Salva barra. Una barra nuova compare subito in SketchUp. Se cambi una barra già esistente, SketchUp non può modificarla mentre è aperta: ne compare subito una nuova con le tue modifiche e la vecchia viene nascosta (la posizione va ridefinita, trascinandola dove vuoi). Se hai modifiche non salvate, il plugin ti chiede se salvare.' },
      { t: 'Icone generiche: come cambiarle', d: 'I comandi senza icona hanno un’icona generica con un crocino rosso. Passandoci sopra nell’anteprima compare un contorno rosso con una matita: cliccala. Scegli prima un’immagine da 16 × 16 pixel, poi una da 24 × 24 (PNG, JPG o BMP), oppure un solo file SVG, nel qual caso la seconda non serve. Se l’immagine non ha la misura giusta, un messaggio ti dice quanto è grande e quanto serve, e puoi riprovare. L’icona resta legata a quel comando in tutte le barre.' },
      { t: 'Pulsanti Tasti', d: 'Nella zona viola “Aggiungi alla barra” trascina Tasti nell’anteprima, oppure clicca il suo +. Poi clicca il simbolo in basso a sinistra del pulsante: scrivi il titolo, clicca il campo e premi la combinazione di tasti. Con la matita in alto a sinistra dai al pulsante un’icona tua (PNG da 16 e 24 pixel, oppure un SVG). Su Mac va consentito SketchUp in Accessibilità.' },
      { t: 'Rinomina', d: 'Tasto destro su un pulsante dell’anteprima › Rinomina. I pulsanti Tasti, gli strumenti di SketchUp e i comandi senza icona prendono il nome nuovo; per i comandi degli altri plugin cambia il suggerimento. Svuotando il nome torna quello di prima.' },
      { t: 'Le mie barre e le modifiche non salvate', d: 'In basso trovi le barre salvate, con i pulsanti Modifica, Mostra ed Elimina (per eliminare si clicca due volte). Se premi Modifica su un’altra barra mentre hai modifiche non salvate, una finestra ti chiede se vuoi salvarle: Sì le salva e apre l’altra barra, No le scarta, Annulla ti lascia dove sei.' },
      { t: 'L’icona generica e l’icona rossa', d: 'L’icona generica con il crocino rosso indica un comando senza icona propria, che puoi sostituire con la tua. L’icona rossa con il crocino bianco indica un comando non più disponibile, perché il suo plugin è stato eliminato o non è installato: il controllo avviene a ogni avvio di SketchUp e ogni volta che apri la finestra. Nella barra di SketchUp il pulsante rosso mostra un messaggio; nella finestra lo togli con la x rossa.' },
      { t: 'Esporta e Importa backup', d: 'In alto a destra in “Le mie barre” trovi Esporta backup e Importa backup. Esporta salva tutte le barre in un file .json, con le icone scelte, i pulsanti Tasti e i nomi dati con Rinomina. Importa ricrea le barre da quel file, anche su un altro computer, e le fa comparire subito in SketchUp: se una barra ha lo stesso nome di una tua, Sì la sostituisce, No tiene la tua, Annulla interrompe. Il file viene controllato (formato, misure, icone PNG da 16 e 24 pixel o SVG) e non viene importato nessun codice.' },
      { t: 'Un esempio concreto', d: 'Lavori spesso con linea, rettangolo, sposta, ruota, scala e hai due plugin Robo che usi di continuo. Apri robo toolbar, li trascini in una barra chiamata “Modellazione”, metti un separatore tra gli strumenti di SketchUp e quelli dei plugin e salvi. Da quel momento hai tutto sotto mano in una sola barra, nell’ordine che hai deciso.' }
    ],
    pros: ['Barre su misura, quante ne vuoi', 'Pulsanti che premono una combinazione di tasti, con nome e icona tuoi', 'Rinomina di ogni pulsante', 'Strumenti SketchUp e comandi dei plugin nello stesso elenco', 'Le barre salvate non si perdono per un dato rovinato', 'Icone personalizzabili (PNG o SVG)', 'Avviso se hai modifiche non salvate', 'Backup di tutte le barre in un file, da ripristinare anche su un altro computer'],
    solves: [
      { p: 'I comandi che usi più spesso sono sparsi in tante barre e menu.', s: 'Li raccogli in una sola barra, nell’ordine che preferisci.' },
      { p: 'Alcuni comandi dei plugin non hanno un’icona da mettere in una barra.', s: 'Ricevono un’icona generica che puoi sostituire con la tua.' },
      { p: 'Un comando che usi spesso ha solo una scorciatoia da tastiera.', s: 'Un pulsante Tasti la preme per te con un clic, con il nome e l’icona che vuoi.' },
      { p: 'Cambi computer o reinstalli SketchUp e perdi le barre che avevi costruito.', s: 'Con Esporta backup le salvi in un file, con Importa backup le ricrei in un attimo.' }
    ],
    specs: [['Finestra', '900 × 600 px, ridimensionabile'], ['Menu', 'Robo Tool › robo toolbar'], ['Icone personalizzate', 'PNG 16 e 24 px, oppure SVG'], ['Lingue', 'Italiano, English, Deutsch, Français, Español'], ['Backup', 'file .json (Esporta / Importa)']]
  },

  /* ----------------------------------------------------------- QUICK ALIGN */
  {
    id: 'quick_align', name: 'robo quick align', version: '1.6', os: 'both', category: 'Modellazione', hue: 200,
    donationPrompt: true,
    video: 'jClPYoN8PV8',
    images: ['assets/img/screenshots/quick_align-1.jpg'],
    tagline: 'Allinea gruppi e componenti sugli assi, con un clic.',
    simple: 'Seleziona due o più gruppi o componenti e allineali a sinistra, al centro o a destra — oppure in basso, al centro e in alto, o davanti e dietro. Scegli tu se usare gli assi generali del modello o quelli del gruppo o componente in cui stai lavorando.',
    intro: [
      'robo quick align allinea tra loro i gruppi e i componenti selezionati lungo uno dei tre assi di SketchUp: rosso (X), blu (Z, altezza) o verde (Y). Per ogni asse ci sono tre allineamenti: sul lato minimo, al centro e sul lato massimo, per un totale di nove comandi.',
      'Serve quando devi mettere in fila degli oggetti: porte e finestre alla stessa altezza, arredi sullo stesso filo, pilastri sulla stessa linea. Invece di misurare e spostare a mano ogni oggetto, selezioni, premi un pulsante e tutto va al suo posto.'
    ],
    main: [
      { t: 'Nove allineamenti su tre assi', d: 'Asse rosso: a sinistra, al centro, a destra. Asse blu (altezza): in basso, al centro, in alto. Asse verde: davanti, al centro, dietro.' },
      { t: 'Assi generali o assi del gruppo', d: 'Puoi usare come base dell’allineamento gli assi generali del modello oppure quelli del gruppo o componente che hai aperto per modificarlo. Utile quando il gruppo è ruotato o inclinato.' },
      { t: 'Pulsante Assi', d: 'L’ultimo pulsante della barra passa dagli assi del gruppo aperto agli assi assoluti del modello. Resta premuto finché è acceso e una scritta viola chiaro in basso a sinistra nella vista lo ricorda; a ogni avvio di SketchUp è spento.' },
      { t: 'Un solo Ctrl+Z', d: 'L’intero allineamento è un’unica operazione: se non ti piace, lo annulli con un solo comando.' },
      { t: 'Barra e menu', d: 'Nove pulsanti in tre gruppi, uno per colore, e le stesse voci nel menu Estensioni, con l’icona davanti.' },
      { t: 'Aiuto in cinque lingue', d: 'Una finestra di aiuto spiega ogni allineamento con le icone, e la lingua si sceglie anche dal menu robo quick align › Lingua: aiuto, messaggi e scritta nella vista cambiano subito.' },
      { t: 'Distribuzione a spazi uguali', d: 'Il pulsante Distribuzione automatica resta acceso: finché lo è, ogni allineamento distribuisce anche gli oggetti a spazi uguali tra i loro assi. Poi scrivi una distanza nella casella Misure e premi Invio per ridistribuirli con quella misura.' }
    ],
    steps: ['Seleziona due o più gruppi o componenti.', 'Scegli gli assi con il pulsante Assi (gruppo aperto o assi assoluti del modello); per spazi uguali accendi anche Distribuzione automatica.', 'Clicca uno dei nove pulsanti: gli oggetti si allineano, e un solo Ctrl+Z annulla tutto.'],
    how: [
      { t: 'Il problema che risolve', d: 'Allineare degli oggetti in SketchUp significa misurare le posizioni e spostarli uno alla volta, oppure fidarsi dell’occhio. Con molti oggetti, o con oggetti di misure diverse, è lungo e impreciso: robo quick align lo fa in un clic.' },
      { t: 'Passo 1 · Seleziona', d: 'Seleziona due o più gruppi o componenti. Facce e spigoli sciolti, e gli oggetti bloccati, vengono ignorati: servono almeno due oggetti.' },
      { t: 'Passo 2 · Scegli l’asse e il lato', d: 'I nove pulsanti sono divisi in tre gruppi: rosso (a sinistra, al centro, a destra), blu (in basso, al centro, in alto) e verde (davanti, al centro, dietro). “Sul lato minimo” porta tutti gli oggetti sul bordo dell’oggetto più estremo da quella parte; “al centro” li porta con il centro sulla stessa linea, quella del centro dell’intera selezione.' },
      { t: 'Assi generali o assi del gruppo', d: 'Gli allineamenti si calcolano sempre rispetto a un sistema di assi, e puoi scegliere quale. Con gli assi generali del modello, sinistra e destra, alto e basso, davanti e dietro sono quelli assoluti di SketchUp. Con gli assi del gruppo o componente, valgono invece gli assi del contenitore che hai aperto per modificarlo: se quel gruppo è ruotato di 30 gradi, “a sinistra” significa a sinistra secondo il gruppo, non secondo il modello. Le due voci con la spunta sono in fondo al menu robo quick align; fuori da ogni gruppo i due sistemi coincidono.' },
      { t: 'Come si calcola', d: 'Per ogni oggetto si prende il riquadro (BoundingBox) e se ne ricava il valore minimo e massimo lungo l’asse scelto. Da tutti gli oggetti si ricavano il minimo, il massimo e il centro dell’intera selezione, e ogni oggetto viene spostato della distanza che gli manca per arrivare al riferimento. Il riquadro di un oggetto ruotato può essere un po’ più grande della geometria reale.' },
      { t: 'Un solo annullamento', d: 'Tutti gli spostamenti sono racchiusi in un’unica operazione: un solo Ctrl+Z riporta gli oggetti dov’erano. Se qualcosa non riesce, il plugin annulla tutto e te lo dice, senza lasciare il modello a metà.' },
      { t: 'Un esempio concreto', d: 'Hai cinque finestre di altezze diverse su una facciata e vuoi che abbiano tutte la stessa architrave. Le selezioni, premi “Allinea in alto” (asse blu) e le sommità si portano alla stessa quota. Poi premi “Allinea al centro” sull’asse rosso per distribuirle su un unico filo verticale. Se il gruppo della facciata è inclinato, apri il gruppo e lascia gli assi del gruppo: gli allineamenti seguono l’inclinazione della facciata.' },
      { t: 'Distribuzione automatica', d: 'Con il pulsante Distribuzione automatica acceso, ogni allineamento distribuisce anche gli oggetti lungo l’asse su cui sono più sparsi: il primo e l’ultimo restano fermi e i centri di quelli in mezzo si mettono alla stessa distanza, qualunque sia la loro misura. Servono almeno tre oggetti. Dopo, la casella Misure in basso a destra mostra la distanza tra gli assi: scrivi un’altra misura e premi Invio, e gli oggetti si ridistribuiscono con il primo fermo. Un solo Ctrl+Z annulla allineamento e distribuzione insieme.' }
    ],
    pros: ['Nove allineamenti con un clic', 'Assi del modello o del gruppo, a scelta', 'Un solo Ctrl+Z annulla tutto', 'Aiuto con le icone in cinque lingue', 'Distribuzione a spazi uguali, anche con una distanza scritta'],
    solves: [
      { p: 'Allineare a mano oggetti di misure diverse è lungo e impreciso.', s: 'Un clic porta tutti gli oggetti sullo stesso lato o sulla stessa linea di centro.' },
      { p: 'Dentro un gruppo ruotato gli assi del modello non coincidono con quelli del disegno.', s: 'Puoi allineare secondo gli assi del gruppo aperto, oppure secondo quelli generali.' }
    ],
    specs: [['Menu', 'Robo Tool › robo quick align'], ['Barra strumenti', '11 pulsanti: 9 allineamenti in 3 gruppi (rosso, blu, verde), Distribuzione automatica, Assi'], ['Assi di riferimento', 'Del modello oppure del gruppo o componente aperto'], ['Annullamento', 'Un solo Ctrl+Z'], ['Lingue', 'Italiano, English, Deutsch, Français, Español']]
  },

  /* ------------------------------------------------------------------ SCENE2IMG */
  {
    id: 'scene2img', name: 'robo scene2img', icon: 'assets/img/icons/scene2img.png', version: '1.0', os: 'both', category: 'Produttività', hue: 350,
    images: ['assets/img/screenshots/scene2img-1.jpg', 'assets/img/screenshots/scene2img-2.jpg', 'assets/img/screenshots/scene2img-3.jpg', 'assets/img/screenshots/scene2img-4.jpg'],
    tagline: "Salva come immagini tutte le scene che scegli, in vari formati, con un solo clic.",
    simple: "Apri robo scene2img, spunta le scene che ti servono, scegli formato e dimensioni e premi Esporta: ottieni un’immagine per ogni scena in una cartella, senza mostrarle e salvarle una per una.",
    intro: ["robo scene2img pubblica in un colpo solo le immagini di tutte le scene che selezioni: PNG o JPG, dall’HD al 4K, con le proporzioni che preferisci.", "Il modello non viene modificato: le scene sono mostrate una dopo l’altra, senza l’animazione di passaggio, e alla fine tornano la scena o la vista di prima."],
    steps: ["Apri robo scene2img dal menu o dalla barra: la finestra elenca le scene del modello, già tutte spuntate.", "Togli le scene che non ti servono, scegli formato, risoluzione e cartella di destinazione.", "Premi Esporta: ogni scena diventa un’immagine nella cartella scelta."],
    how: [{"t": "Il problema che risolve", "d": "Per avere le immagini di molte scene in SketchUp bisogna mostrarle e salvarle una per una, con le stesse impostazioni ogni volta. robo scene2img lo fa per tutte le scene scelte, in una volta."}, {"t": "Le scene", "d": "Una casella per ogni scena, nell’ordine del modello. Tutte e Nessuna le spuntano o le tolgono tutte; Reset rilegge le scene e le spunta di nuovo tutte."}, {"t": "Formato", "d": "PNG per immagini nitide, JPG per file più leggeri. Con il JPG si regola la qualità da 10 a 100% (predefinita 80%): al 100% non c’è compressione."}, {"t": "Risoluzione e proporzioni", "d": "HD, Full HD, 2K, 4K, tutta la vista visibile oppure misure libere da 100 a 8000 pixel. Le proporzioni sono 16:9, 4:3, 3:2, 1:1 o come lo schermo; larghezza e altezza sono legate: cambi una e l’altra la segue."}, {"t": "Bordi e sfondo", "d": "L’anti-aliasing rende i bordi più morbidi, ma è un po’ più lento. Con il PNG puoi avere lo sfondo trasparente: dove non c’è nulla (cielo, sfondo) l’immagine è trasparente."}, {"t": "Nomi dei file e cartella", "d": "I file si chiamano nome del modello, trattino basso e nome della scena (se il nome esiste già viene aggiunto (2)). Nel campo suffisso scrivi un testo che viene aggiunto dopo. La cartella si sceglie con la finestra di SketchUp."}, {"t": "Senza toccare il modello", "d": "Le scene vengono mostrate una dopo l’altra senza l’animazione di passaggio e, finita l’esportazione, tornano la scena o la vista che c’erano. Un messaggio lampeggiante dice quando è finito."}],
    pros: ["Tutte le scene in un solo clic", "PNG o JPG, dall’HD al 4K e oltre", "Sfondo trasparente e qualità JPG regolabile", "Il modello resta com’era", "Windows e macOS"],
    solves: [{"p": "Salvare l’immagine di ogni scena a mano richiede molto tempo.", "s": "Spunti le scene e premi Esporta: le immagini sono pronte in una cartella."}, {"p": "Le impostazioni vanno ripetute per ogni immagine.", "s": "Formato, misure e qualità valgono per tutte le scene scelte."}, {"p": "Mostrare le scene cambia la vista del modello.", "s": "Alla fine tornano la scena o la vista di prima."}],
    specs: [["Menu", "Robo Tool › robo scene2img (con l’Help)"], ["Barra strumenti", "1 pulsante"], ["Formati", "PNG, JPG"], ["Dimensioni", "Da 100 a 8000 pixel"], ["Richiede", "SketchUp 2023 o successivo"], ["Lingue", "Italiano, English, Deutsch, Français, Español"]]
  },

  /* ------------------------------------------------------------------ SMOOTH */
  {
    id: 'smooth', name: 'robo smooth', version: '1.5', os: 'both', category: 'Modellazione', hue: 280,
    donationPrompt: true,
    images: ['assets/img/screenshots/smooth-1.jpg', 'assets/img/screenshots/smooth-2.jpg', 'assets/img/screenshots/smooth-3.jpg'],
    tagline: 'Ammorbidisci e smussa le linee in un clic: sei comandi, nessun altro plugin.',
    simple: 'Seleziona un oggetto e premi un pulsante: le linee tra le facce che piegano poco spariscono e la superficie diventa liscia, oppure tornano tutte visibili. Dalla finestra scegli l’angolo con un cursore e vedi subito il risultato.',
    intro: [
      'robo smooth ammorbidisce e smussa le linee dei tuoi modelli. Una linea morbida non si vede, e se è anche liscia la luce scorre sulle due facce come su un pezzo solo: è così che cilindri, sfere, terreni e oggetti importati sembrano curvi invece che a spicchi.',
      'Sono sei comandi, gli stessi che chi usa SketchUp conosce da JHS PowerBar con AMS Soften Edges e Smooze, rifatti in robo Tools: non servono altri plugin, e un solo Ctrl+Z annulla ogni comando.'
    ],
    main: [
      { t: 'Una finestra con il cursore dell’angolo', d: 'Scegli fino a che piegatura le linee diventano morbide (da 0 a 180 gradi) e cinque opzioni: smussa, facce sullo stesso piano, curve e archi, materiali diversi, gruppi annidati. La selezione cambia appena lasci il cursore.' },
      { t: 'Ammorbidisci subito', d: 'Un pulsante applica l’angolo e le opzioni dell’ultima volta, senza aprire la finestra.' },
      { t: 'Leggero, tutto, mostra tutte', d: 'Tre comandi rapidi: ammorbidisci solo le linee sotto i 25 gradi senza toccare le altre, ammorbidisci ogni linea fra due facce, oppure rendi di nuovo visibili tutte le linee.' },
      { t: 'Quadrati', d: 'Nelle maglie fatte di triangoli nasconde solo le diagonali: la superficie si vede a quadrati, pronta da leggere e da modificare.' },
      { t: 'Anche le facce rovesciate', d: 'Due facce sullo stesso piano, con una girata al contrario, vengono riconosciute come piane: la linea fra loro si ammorbidisce come deve.' },
      { t: 'Barra, menu e Aiuto', d: 'Sei pulsanti in tre gruppi, le stesse voci nel menu Estensioni, e un Aiuto in cinque lingue che mostra le icone dei pulsanti.' }
    ],
    steps: ['Seleziona facce, gruppi o componenti.', 'Premi un pulsante della barra robo smooth, oppure apri la finestra e muovi il cursore dell’angolo.', 'Guarda il risultato: se non ti piace, un solo Ctrl+Z annulla tutto.'],
    how: [
      { t: 'Il problema che risolve', d: 'In SketchUp le superfici curve sono fatte di tante facce piane. Se le linee fra queste facce restano visibili, un cilindro sembra un prisma e un terreno un mosaico. Nasconderle una per una è impossibile, e il comando di SketchUp lavora solo su ciò che è selezionato, senza entrare nei gruppi. robo smooth lo fa su tutta la selezione, dentro gruppi e componenti, con un clic.' },
      { t: 'Morbido e liscio', d: 'Sono due cose diverse. Una linea morbida è nascosta: non la vedi, ma le facce restano sfaccettate. Una linea anche liscia unisce l’ombreggiatura delle due facce: la luce scorre come su una superficie curva. Con l’opzione Smussa accesa le linee diventano morbide e lisce insieme.' },
      { t: 'L’angolo', d: 'Ogni linea sta fra due facce che piegano di un certo angolo. Le linee che piegano meno dell’angolo scelto diventano morbide, le altre tornano visibili: con 0 si vedono tutte, con 180 sono tutte morbide. Per la maggior parte delle superfici curve vanno bene 20-40 gradi: gli spigoli veri restano, le sfaccettature spariscono.' },
      { t: 'I comandi rapidi', d: 'Leggero ammorbidisce solo le linee sotto i 25 gradi e non tocca le altre, nemmeno quelle già morbide. Tutto ammorbidisce ogni linea fra due facce. Mostra tutte le rende di nuovo visibili. Questi tre lavorano sempre anche nei gruppi e componenti annidati, come in JHS PowerBar.' },
      { t: 'Quadrati', d: 'Molti oggetti importati, o fatti con plugin di modellazione organica, sono fatti di triangoli che a due a due formano un quadrilatero. Quadrati nasconde la linea in comune fra i due triangoli, che è il lato più lungo di entrambi, e lascia visibili le altre: la superficie si vede a quadrati, come in QuadFace Tools.' },
      { t: 'Senza selezione', d: 'Se non hai selezionato niente, i comandi della barra chiedono se lavorare su tutto il modello, o sul gruppo che hai aperto. La finestra invece lavora solo sulla selezione, così muovere il cursore non cambia mai il modello intero per sbaglio.' },
      { t: 'Più veloce e più sicuro', d: 'Un componente con cento copie si lavora una volta sola, perché le copie sono lo stesso oggetto. Una linea si scrive solo se cambia davvero. Gli oggetti bloccati non si toccano. Se qualcosa va storto a metà, l’operazione si annulla da sola e il plugin te lo dice.' }
    ],
    pros: ['Sei comandi in una barra, nessun altro plugin', 'Il risultato si vede appena lasci il cursore', 'Riconosce anche le facce rovesciate', 'Un solo Ctrl+Z annulla ogni comando'],
    solves: [
      { p: 'Le superfici curve sembrano fatte a spicchi, con tutte le linee visibili.', s: 'Un clic ammorbidisce e smussa le linee: la superficie diventa liscia.' },
      { p: 'Per avere questi comandi servivano JHS PowerBar e AMS Soften Edges insieme.', s: 'robo smooth li riunisce in un solo plugin, con finestra e Aiuto in cinque lingue.' },
      { p: 'Un modello fatto di triangoli è difficile da leggere.', s: 'Quadrati nasconde le diagonali e lo mostra a quadrati.' }
    ],
    specs: [['Menu', 'Robo Tool › robo smooth'], ['Barra strumenti', '6 pulsanti in 3 gruppi'], ['Finestra', '360 px, l’altezza segue il contenuto'], ['Angolo', 'Da 0 a 180 gradi'], ['Annullamento', 'Un solo Ctrl+Z per comando'], ['Lingue', 'Italiano, English, Deutsch, Français, Español']]
  },

  /* --------------------------------------------------------------- FILLET 3D */
  {
    id: 'fillet_3d', name: 'robo fillet 3d', version: '2.0', os: 'both', category: 'Modellazione', hue: 175,
    video: '5ZWZOCEclp8',
    images: ['assets/img/screenshots/fillet_3d-1.jpg', 'assets/img/screenshots/fillet_3d-2.jpg', 'assets/img/screenshots/fillet_3d-3.jpg'],
    tagline: 'Arrotonda o smussa i bordi di gruppi e componenti, con quadrilateri pronti per la suddivisione.',
    simple: 'Seleziona un gruppo o un componente e scegli Arrotondamento o Smusso 45°: i bordi vivi diventano curve morbide fatte di quadrilateri. Puoi scegliere anche solo certi bordi o facce col mouse, anche dentro oggetti nidificati.',
    intro: [
      'robo fillet 3d arrotonda o smussa i bordi e gli angoli di gruppi e componenti, sul modello di RoundCorner di Fredo6. Il risultato è fatto di quadrilateri regolari con le diagonali nascoste.',
      'Serve quando un solido spigoloso deve diventare morbido: mobili, pezzi meccanici, oggetti da modellare. Scegli lo scostamento (che è il raggio) e vedi l’anteprima sul modello prima di applicare.'
    ],
    main: [
      { t: 'Modificabile', d: 'Con Modificabile acceso, l’oggetto arrotondato e l’originale diventano un unico gruppo, con l’originale nascosto e intatto dentro. Selezionandolo, i valori tornano nella finestra e Applica rifà l’arrotondamento con le nuove scelte. Torna all’originale cancella l’arrotondamento, Rendi normale tiene il risultato come gruppo comune.' },
      { t: 'Due modalità', d: 'Arrotondamento (verde) con da 2 a 30 segmenti, oppure Smusso a 45° (viola) con una sola striscia piana. La casella Selezione a linee permette di scegliere col mouse le linee a cui applicarli.' },
      { t: 'Lo scostamento è il raggio', d: 'Il plugin non lo modifica mai. Se l’oggetto non può contenerlo, non fa nulla: disegna in rosso le parti che lo impediscono e un messaggio lampeggiante indica lo scostamento massimo. Con il lucchetto si può superare il limite.' },
      { t: 'Anteprima verde o viola, e trasparenza', d: 'Le linee guida mostrano dove inizia l’arrotondamento (verdi) o lo smusso (viola) e seguono ogni modifica, anche quando cambi la selezione. La casella Trasparenza mostra il modello in X-ray per vederle anche dietro l’oggetto.' },
      { t: 'Bordi scelti col mouse', d: 'Passa su una linea o su una faccia e fai clic: anche da fuori, a qualsiasi livello di gruppi e componenti nidificati. Con Maiusc aggiungi o togli. Se il gruppo ne contiene altri, scegli col mouse quello da arrotondare.' },
      { t: 'Quadrilateri regolari', d: 'Ogni quadrilatero non piano è costruito con la diagonale nascosta, ammorbidita e smussata. Facce con fori e angoli concavi sono gestiti, e le giunzioni tra due bordi sono a mitra pulita.' },
      { t: 'Finestra chiara, in cinque lingue', d: 'Campi con le unità e i decimali di SketchUp, frecce su e giù, icone per ogni opzione, aiuto integrato e messaggi nella lingua di SketchUp. Dopo Applica la finestra si chiude e un solo Ctrl+Z annulla tutto.' },
      { t: 'Ricorda le tue scelte', d: 'Dopo il primo uso la finestra si apre con tutte le opzioni che hai cambiato l’ultima volta, compresa la Proiezione Tri-Planare (World o Fit); solo i bordi scelti col mouse non vengono tenuti.' }
    ],
    steps: ['Seleziona uno o più gruppi o componenti e apri robo fillet 3d.', 'Scegli Arrotondamento o Smusso 45°, scrivi lo scostamento e guarda l’anteprima (verde per l’arrotondamento, viola per lo smusso).', 'Premi Applica: nasce il nuovo gruppo arrotondato, e un solo Ctrl+Z annulla tutto.'],
    how: [
      { t: 'Il problema che risolve', d: 'In SketchUp i bordi di un solido sono vivi. Per arrotondarli a mano servono molti passaggi e il risultato è spesso fatto di triangoli disordinati, difficili da suddividere. robo fillet 3d lo fa in un solo passaggio e costruisce quadrilateri regolari.' },
      { t: 'Passo 1 · Scegli cosa arrotondare', d: 'Seleziona i gruppi o i componenti: con “Tutti i bordi” vengono arrotondati tutti i bordi più acuti dell’angolo che imposti (30° di base), anche gli incavi. Con “Solo i bordi scelti” scegli tu le linee o le facce col mouse.' },
      { t: 'Passo 2 · Scostamento e segmenti', d: 'Lo scostamento è la distanza dal bordo dove inizia l’arrotondamento: è il raggio. I segmenti dividono l’arco in quadrilateri (da 2 a 30, sempre pari con la topologia a quadrilateri). Lo smusso usa una sola striscia a 45°.' },
      { t: 'Passo 3 · Anteprima e blocco scostamento', d: 'Le linee guida (verdi o viola) seguono i valori in tempo reale. Se lo scostamento non sta sull’oggetto compaiono in rosso le parti che lo impediscono, un messaggio lampeggiante spiega il motivo e indica il massimo; togliendo la spunta al lucchetto l’arrotondamento si fa comunque.' },
      { t: 'Bordi e facce col mouse', d: 'Con “Solo i bordi scelti” passi sopra una linea (si illumina) o una faccia (si illumina il contorno, fori compresi) e fai clic. Maiusc aggiunge o toglie, Esc svuota la scelta. Funziona anche da fuori e dentro gruppi nidificati.' },
      { t: 'Gruppi e componenti nidificati', d: 'Se il gruppo selezionato ne contiene altri, “Tutti i bordi” non può lavorarci: passa il mouse sul gruppo o componente che vuoi, un box azzurro trasparente lo mostra, fai clic o premi Invio e viene arrotondato solo quello.' },
      { t: 'Selezione a linee', d: 'Ctrl + clic (Option su Mac) aggiunge o toglie solo la linea sotto il cursore, anche staccata dalle altre: così scegli linee separate senza quelle in mezzo. La casella “Selezione a linee” dà ad arrotondamento e smusso un modo rapido di scegliere: passi sopra linee e facce, clic sceglie, Maiusc + clic aggiunge o toglie. Con Maiusc su un segmento lontano dall’ultimo scelto, il plugin sceglie tutti i segmenti in mezzo. L’arrotondamento o lo smusso viene applicato solo a quelle linee.' },
      { t: 'Il risultato', d: 'La copia arrotondata è un nuovo gruppo accanto all’oggetto, che resta nascosto (o viene cancellato, se vuoi). Puoi attivare la griglia regolare sulle facce piane, con la dimensione della cella che scegli.' }
    ],
    pros: ['Modificabile anche dopo, originale al sicuro', 'Arrotondamento e smusso con quadrilateri', 'Quadrilateri regolari con diagonali nascoste', 'Bordi e facce scelti col mouse, anche nidificati', 'Lo scostamento è il raggio, mai modificato', 'Anteprima in tempo reale, un solo Ctrl+Z'],
    solves: [
      { p: 'Arrotondare i bordi a mano è lungo e dà triangoli disordinati.', s: 'Un solo passaggio, con quadrilateri regolari e le diagonali nascoste.' },
      { p: 'Con gruppi dentro altri gruppi è difficile arrotondare solo una parte.', s: 'Scegli col mouse il gruppo, la linea o la faccia, a qualsiasi livello.' }
    ],
    specs: [['Menu', 'Robo Tool › robo fillet 3d'], ['Barra strumenti', '1 pulsante'], ['Richiede', 'SketchUp 2023 o successivo'], ['Lingue', 'Italiano, English, Deutsch, Français, Español']]
  },

  /* --------------------------------------------------------------- DOCTOR */
  {
    id: 'doctor', name: 'robo doctor', version: '1.7', os: 'both', category: 'Ottimizzazione', hue: 345,
    video: '2VIanc5xfzQ',
    images: ['assets/img/screenshots/doctor-1.jpg', 'assets/img/screenshots/doctor-2.jpg', 'assets/img/screenshots/doctor-3.jpg', 'assets/img/screenshots/doctor-4.jpg'],
tagline: 'Controlla se i gruppi e i componenti sono solidi, mostra dove sono buchi ed errori e li ripara con quadrilateri.',
simple: 'Seleziona un gruppo o un componente: robo doctor ti dice se è solido (chiuso, senza buchi, con le facce rivolte verso l’esterno) e disegna nel modello, con colori diversi, i punti da correggere. Poi chiudi i buchi uno per uno o tutti insieme.',
intro: [
  'robo doctor controlla gruppi e componenti, anche nidificati, e li giudica con una domanda semplice: l’oggetto è un solido? Se non lo è, ti mostra dove e perché, e ti aiuta a ripararlo.',
      'Serve prima di stampare in 3D, esportare o suddividere un modello: un solido con buchi, facce girate o linee in più dà problemi a quasi tutti i programmi. Il plugin non cambia nulla finché non decidi tu.'
],
main: [
    { t: 'Controllo del solido', d: 'Per ogni oggetto dice se è Solido, Aperto o Vuoto (un contenitore di altri gruppi) e elenca gli errori trovati: bordi aperti, più di due facce su un bordo, normali incoerenti, vertici quasi coincidenti, linee isolate, normali rivolte all’interno.' },
    { t: 'Errori con i loro colori', d: 'Gli errori compaiono nel modello da soli appena scegli l’oggetto: rosso per i buchi, arancione per quelli che richiedono triangoli, viola, verde, blu, giallo e marrone per gli altri. Le linee si vedono anche attraverso l’oggetto, e il resto del modello viene nascosto finché guardi gli errori.' },
    { t: 'Elenco degli errori, con la lente', d: 'Rendi solido apre la finestra con tutti gli errori, senza cambiare nulla. Ogni riga ha la lente per lo zoom e un clic la disegna in rosso nel modello; Risolvi chiude un buco e i pulsanti in fondo chiudono tutti i rossi, tutti gli arancioni o tutto.' },
    { t: 'Consigli, come gli strumenti dei solidi', d: 'Gli errori che non sono buchi (bordi con più di due facce, bordi aperti che non chiudono un buco, normali girate, linee isolate) hanno la lampadina: il loro Risolvi toglie facce interne o sporgenti, unisce estremità vicine, gira le facce o cancella le linee. Sono consigli perché possono cambiare il disegno; Risolvi tutti prova anche questi.' },
    { t: 'Elenco solidi e non solidi', d: 'Un pulsante apre l’elenco di tutti gli oggetti controllati, anche annidati: un clic mostra l’oggetto da solo e ingrandito, Analizza controlla solo quello.' },
    { t: 'Prima i quadrilateri', d: 'I buchi si chiudono con quadrilateri piani, una faccia sola ciascuno. I triangoli, che possono appiattire o deformare l’oggetto dove la superficie è curva, si usano solo quando lo decidi tu, e puoi tornare indietro con Annulla o Ctrl+Z.' },
    { t: 'Pulizia delle linee inutili', d: 'Unisce le facce complanari, anche solo attraverso le linee nascoste o morbide, toglie i triangoli e le diagonali inutili senza aprire buchi e cancella le linee isolate. I colori delle facce si rispettano, a meno che tu scelga di ignorarli.' },
    { t: 'Finestra chiara, in cinque lingue', d: 'Pulsanti sempre visibili in fondo, aiuto integrato con un argomento per ogni tema, scelta della lingua con il globo e opzioni che restano memorizzate. Tutte le operazioni si annullano con Ctrl+Z.' }
],
steps: ['Seleziona un gruppo o un componente (o scegli quello annidato col mouse) e apri robo doctor.', 'Guarda lo stato, gli errori in colore nel modello e, se vuoi, l’elenco degli oggetti; poi premi Rendi solido per aprire l’elenco degli errori.', 'Chiudi i buchi e applica i consigli con Risolvi, oppure usa Chiudi Quad, Chiudi Triangoli o Risolvi tutti; torna indietro con Annulla se serve.'],
how: [
    { t: 'Il problema che risolve', d: 'In SketchUp è facile creare oggetti che sembrano chiusi ma non lo sono: un buco piccolo, una faccia girata, due punti quasi uguali. Trovarli a occhio è lungo, e chiuderli a mano spesso crea triangoli disordinati. robo doctor li cerca per te e li chiude con quadrilateri.' },
    { t: 'Passo 1 · Scegli l’oggetto', d: 'Seleziona un gruppo o componente, oppure usa “Scegli un gruppo o componente (anche annidato)”: passando il mouse un box azzurro mostra l’oggetto, il clic apre i gruppi fino a lui. Gli oggetti nidificati sono controllati insieme.' },
    { t: 'L’elenco degli oggetti', d: 'Il pulsante Elenco solidi e non solidi mostra una riga per ogni oggetto, con Solido, Aperto o Vuoto. Clic sulla riga: l’oggetto resta da solo nel modello, con il suo box azzurro, e la vista lo ingrandisce; un altro clic torna a tutti. Analizza seleziona solo quell’oggetto e controlla lui e quelli dentro di lui.' },
    { t: 'Passo 2 · Leggi gli errori', d: 'Ogni tipo di errore ha un colore e una casella per mostrarlo o nasconderlo: bordi aperti (rosso), più di due facce (viola), normali incoerenti (verde), vertici vicini (blu), linee isolate (giallo), normali all’interno (marrone).' },
    { t: 'Passo 3 · Rendi solido', d: 'Apre la finestra buchi ed errori: ogni riga ha la lente per andarci e un clic la disegna in rosso. Ogni buco ha il pulsante Risolvi e il colore che dice come si chiuderà. Un buco aperto da una sola linea mancante si chiude congiungendo le due estremità.' },
    { t: 'Rossi e arancioni', d: 'Un buco rosso si chiude con quadrilateri piani. Uno arancione ha il bordo non su un piano (angoli arrotondati, superfici curve): servono triangoli, che si possono usare solo quando lo chiedi.' },
    { t: 'I consigli (lampadina)', d: 'Per gli errori che non sono buchi il pulsante Risolvi è tratteggiato e ha la lampadina: toglie una alla volta le facce interne o sporgenti che danno a un bordo più di due facce, unisce le estremità vicine dei bordi aperti (entro il limite di Chiusura dei buchi), gira le facce, cancella le linee isolate. Possono cambiare il disegno: guarda il risultato e usa Ctrl+Z se non ti piace.' },
    { t: 'Risolvi tutti', d: 'Chiude tutti i buchi e prova anche tutti i consigli: unisce i vertici vicini, gira le facce, toglie le facce interne o sporgenti e cancella le linee isolate, poi fa la stessa pulizia del pulsante Pulisci. Chiudi Quad chiude solo i rossi, Chiudi Triangoli solo gli arancioni.' },
    { t: 'Annulla e Chiudi', d: 'Il pulsante verde con la freccia annulla l’ultima operazione, come Ctrl+Z, e più clic tornano ancora più indietro. Chiudi esce dalla finestra senza fare nulla.' }
],
pros: ['Controllo del solido con errori in colore', 'Buchi chiusi con quadrilateri piani', 'Triangoli solo quando lo decidi tu', 'Consigli per gli errori che non sono buchi', 'Elenco oggetti con vista isolata', 'Aiuto e interfaccia in cinque lingue'],
solves: [
  { p: 'Un oggetto sembra chiuso ma non lo è, e non si capisce dove.', s: 'Gli errori compaiono nel modello con il loro colore, anche attraverso l’oggetto.' },
  { p: 'Chiudere i buchi a mano crea triangoli disordinati.', s: 'Il plugin costruisce quadrilateri piani e lascia a te la scelta dei triangoli.' },
  { p: 'Alcuni errori non sono buchi e non si sa come correggerli.', s: 'I consigli con la lampadina provano a correggerli, e Ctrl+Z torna indietro.' }
],
specs: [['Menu', 'Robo Tool › robo doctor'], ['Barra strumenti', '1 pulsante'], ['Richiede', 'SketchUp 2023 o successivo'], ['Annullamento', 'Ogni chiusura è un’operazione: Ctrl+Z o il pulsante Annulla'], ['Lingue', 'Italiano, English, Deutsch, Français, Español']]
  },
  /* ------------------------------------------------------------------- CUT */
  {
    id: 'cut', name: 'robo cut', version: '1.2', os: 'both', category: 'Modellazione', hue: 200,
    videos: ['Gm2HzMlEOSQ', 'Ald6tD5aS8U'],
    donationPrompt: true,
    images: ['assets/img/screenshots/cut-1.jpg', 'assets/img/screenshots/cut-2.jpg'],
    tagline: "Taglia gruppi e componenti con un piano: geometria vera, in due pezzi o solo la sezione.",
    simple: "Seleziona un gruppo o un componente, scegli il piano e clicca: l’oggetto viene tagliato davvero, non solo nascosto come con un piano di sezione. Tieni i due pezzi, togli la parte sopra o sotto, oppure ottieni solo la sezione.",
    intro: ["robo cut taglia gruppi e componenti con un piano e crea geometria vera: i pezzi sono oggetti nuovi da spostare, esportare o modificare. Un piano di sezione di SketchUp invece nasconde soltanto una parte del modello.", "Un oggetto chiuso riceve la faccia di taglio solo dove c’è materiale: un tubo diventa un anello, non un disco. Anche le forme organiche e le superfici aperte hanno la loro linea di sezione completa."],
    main: [{"t": "Quattro piani di taglio", "d": "Orizzontale (blu), verticale rosso, verticale verde o a mano libera: due clic disegnano una linea sullo schermo e il taglio è perpendicolare alla vista. Con le frecce cambi piano mentre lavori."}, {"t": "Cosa ottenere", "d": "Dividi in due, elimina sopra, elimina sotto oppure solo sezione: un gruppo piatto con le facce e le linee di taglio. Con elimina sopra o sotto una linea arancione mostra la parte che resta."}, {"t": "Taglio modificabile", "d": "L’originale resta nascosto nel gruppo del taglio, con il piano e le scelte: puoi spostare il piano, invertire la parte, copiare la sezione o togliere il taglio, dal clic destro o dalla finestra."}, {"t": "Materiali e solidi", "d": "Le facce di taglio prendono il materiale delle facce vicine. Con Rendi solido un pezzo che non è chiuso dopo il taglio viene chiuso dove si può."}, {"t": "Gruppi dentro gruppi", "d": "Il taglio entra in ogni livello di gruppi e componenti annidati. Le copie tagliate diventano uniche, così le altre copie del modello non cambiano."}, {"t": "A tutto campo", "d": "Senza selezionare niente, il piano taglia tutti i gruppi e i componenti visibili che incontra."}, {"t": "Assi oggetto o assi di SketchUp", "d": "Con Assi oggetto, la scelta normale, i tagli seguono gli assi dell’oggetto anche se è ruotato. Con Assi SketchUp seguono gli assi del modello. Vale anche per Cambia piano di un taglio modificabile."}, {"t": "Mantieni UV", "d": "Le texture delle facce che il taglio deve rifare tengono posizione, direzione e scala, davanti e dietro."}],
    steps: ["Seleziona uno o più gruppi o componenti, oppure accendi A tutto campo.", "Premi robo cut: si apre la finestra e il piano segue il mouse. Scegli il piano e cosa ottenere.", "Clicca: il taglio è fatto, la finestra si chiude e un solo Ctrl+Z lo annulla."],
    how: [{"t": "Geometria vera, non un piano di sezione", "d": "Ogni pezzo è una copia dell’originale resa unica e tagliata dal piano: le facce dall’altra parte vengono cancellate e il taglio viene chiuso con una faccia."}, {"t": "Solo dove c’è materiale", "d": "Su un oggetto chiuso una prova con un raggio controlla dove il piano attraversa il materiale: un tubo riceve un anello, una scatola vuota solo le sue pareti."}, {"t": "Forme organiche", "d": "Su superfici aperte o non chiuse il taglio non forma anelli e non si può fare una faccia: la sezione contiene comunque tutte le linee di taglio."}, {"t": "Un’operazione sola", "d": "Ogni taglio e ogni modifica è una sola operazione: Ctrl+Z la annulla per intero. Le scelte della finestra restano per la volta dopo."}],
    pros: ["Pezzi veri, da spostare ed esportare", "Taglio modificabile anche dopo", "Sezioni anche delle forme organiche", "Nessun motore esterno, Windows e macOS"],
    solves: [{"p": "Un piano di sezione nasconde solo una parte: i pezzi non si possono spostare né esportare.", "s": "robo cut taglia davvero: i pezzi sono oggetti nuovi."}, {"p": "Tagliare a mano un oggetto complesso con Interseca e cancellare le facce richiede molto tempo.", "s": "Un clic taglia tutto, anche dentro gruppi e componenti annidati."}, {"p": "Serve la sezione di un mobile o di un oggetto per un disegno.", "s": "Solo sezione crea un gruppo piatto con le facce e le linee di taglio."}],
    specs: [["Menu", "Robo Tool › robo cut"], ["Barra strumenti", "1 pulsante"], ["Piani", "Orizzontale, verticale rosso, verticale verde, mano libera"], ["Annullamento", "Ogni taglio è un’operazione: Ctrl+Z"], ["Richiede", "SketchUp 2023 o successivo"], ["Lingue", "Italiano, English, Deutsch, Français, Español"], ["Modificabile", "Il taglio resta modificabile: l’originale è nascosto nel gruppo, puoi spostare il piano, invertire o togliere il taglio"]]
  },

  /* ------------------------------------------------------------ EXTRUDEBOT */
  {
    id: 'extrudebot', name: 'robo extrudeBot', version: '2.1', os: 'both', category: 'Modellazione', hue: 15,
    donationPrompt: true,
    video: '6NW9VtgF5wQ',
    images: ['assets/img/screenshots/extrudebot-1.jpg', 'assets/img/screenshots/extrudebot-2.jpg', 'assets/img/screenshots/extrudebot-3.jpg', 'assets/img/screenshots/extrudebot-4.jpg', 'assets/img/screenshots/extrudebot-5.jpg', 'assets/img/screenshots/extrudebot-6.jpg', 'assets/img/screenshots/extrudebot-7.jpg', 'assets/img/screenshots/extrudebot-8.jpg', 'assets/img/screenshots/extrudebot-9.jpg'],
    tagline: "Estrude una faccia lungo un percorso, come Seguimi, ma con quadrati piani, anteprima e percorso modificabile.",
    simple: "Clicca la faccia del profilo e il percorso: l’anteprima mostra subito l’estrusione. Scegli se il profilo segue il percorso o resta verticale e premi Invio. Con Modificabile il percorso resta nel gruppo: doppio clic e sposti i suoi punti, e l’estrusione si rifà.",
    intro: ["robo extrudeBot estrude una faccia (il profilo) lungo un percorso di spigoli, come lo strumento Seguimi di SketchUp. Il menu è una barra nella vista, come in robo baseform: scegli faccia e percorso con il mouse e vedi l’estrusione in anteprima prima di costruirla.", "Con Segue il percorso, la scelta normale, i lati sono fatti solo di quadrati piani, senza triangoli: pronti per SubD e QuadFace Tools. Con Resta verticale il profilo non si inclina mai, per corrimano, strade, binari e muretti su un terreno in pendenza."],
    main: [{"t": "Due modi di estrusione", "d": "Segue il percorso: il profilo resta perpendicolare al percorso e lo segue senza torcersi, con quadrati piani. Resta verticale: il profilo resta dritto lungo l’asse blu, rosso, verde o una direzione libera, presa anche da uno spigolo."}, {"t": "Anteprima dal vivo", "d": "L’estrusione è disegnata in blu nel modello senza costruirla e cambia a ogni scelta. Sotto la barra: i punti del percorso, quante facce nasceranno e se tutti i quadrati sono piani."}, {"t": "Percorso come in robo spacing tool", "d": "Un clic prende un segmento (una curva intera), Maiuscolo + clic allunga o accorcia il percorso fino al segmento cliccato, Linea intera prende tutta la linea. Faccia e percorso anche dentro gruppi e componenti."}, {"t": "Percorso modificabile", "d": "Con Modificabile l’estrusione è un gruppo che tiene il suo percorso: doppio clic, trascini un nodo o una linea e la forma si rifà. Tasto destro: elimina o inserisci un nodo. Ctrl+Z annulla tutto insieme. Rendi normale (tasto destro › robo extrudeBot) la trasforma in un gruppo normale."}, {"t": "Tasto V e barra spaziatrice", "d": "Mentre modifichi il percorso, V nasconde l’estrusione e mostra solo il percorso; V di nuovo la rifà sul percorso nuovo. La barra spaziatrice passa dai nodi alle linee: un clic seleziona un segmento (Maiuscolo: aggiungi o togli, Ctrl+clic: aggiungi, doppio clic: tutta la curva) e trascinandolo sposti i segmenti selezionati. Uscendo dal gruppo l’estrusione torna visibile."}, {"t": "Rotazione e opzioni", "d": "Il profilo può ruotare dall’inizio alla fine (nastri e colonne tortili). Lati paralleli, curve morbide, facce finali, gruppo e profilo perpendicolare al percorso."}, {"t": "Faccia o linea", "d": "Il profilo può essere anche una linea, aperta o chiusa: nasce una superficie lungo il percorso. Con Inverti lato scegli da che parte guardano le facce."}, {"t": "Passi numerati e Azzera", "d": "I numeri 1 (profilo) e 2 (percorso) nella barra e nella vista dicono cosa scegliere. Maiuscolo + clic continua dalle estremità libere. Azzera riporta tutto come all’apertura."}, {"t": "Angoli con tratti corti", "d": "Un tratto molto corto vicino a un angolo non piega più le facce: l’angolo diventa un unico taglio pulito."}],
    steps: ["Disegna il profilo come faccia all’inizio del percorso e premi robo extrudeBot: la barra compare in alto nella vista.", "Clicca la faccia, poi il percorso (Maiuscolo + clic per allungarlo, Linea intera per tutta la linea): l’estrusione compare in anteprima.", "Scegli il modo e le opzioni e premi Invio o il pulsante ✓: l’estrusione è costruita, un solo Ctrl+Z la annulla."],
    how: [{"t": "Quadrati piani", "d": "Ogni fascia è il profilo del suo tratto spostato lungo di esso, e agli angoli i profili si incontrano sul piano a metà tra i due tratti: così tutti i quadrati dei lati sono piani, senza triangoli."}, {"t": "Il profilo dove serve", "d": "Un percorso aperto parte dall’estremità più vicina al profilo; con Perpendicolare il profilo è raddrizzato e portato sul primo punto del percorso."}, {"t": "Modificare dopo", "d": "Il gruppo Modificabile tiene dentro il percorso e la ricetta (profilo, modo, opzioni): spostando un punto la forma viene rifatta con le stesse scelte."}, {"t": "Un’operazione sola", "d": "Ogni estrusione e ogni modifica del percorso è una sola operazione: Ctrl+Z la annulla per intero. Le scelte della barra restano per la volta dopo."}],
    pros: ["Solo quadrati piani, pronti per SubD", "Anteprima prima di costruire", "Percorso modificabile anche dopo", "Barra nella vista, Windows e macOS"],
    solves: [{"p": "Seguimi inclina il profilo e lascia triangoli e facce storte.", "s": "Segue il percorso costruisce solo quadrati piani; Resta verticale non inclina mai il profilo."}, {"p": "Per cambiare il percorso di un’estrusione bisogna rifarla da capo.", "s": "Con Modificabile sposti i punti o le linee e la forma si rifà da sola."}, {"p": "Non si vede il risultato finché non si costruisce.", "s": "L’anteprima dal vivo lo mostra a ogni scelta."}],
    specs: [["Menu", "Robo Tool › robo extrudeBot"], ["Barra strumenti", "1 pulsante"], ["Modi", "Segue il percorso, Resta verticale"], ["Annullamento", "Ogni estrusione è un’operazione: Ctrl+Z"], ["Richiede", "SketchUp 2023 o successivo"], ["Lingue", "Italiano, English, Deutsch, Français, Español"], ["Modificabile", "L’estrusione tiene il suo percorso e la ricetta: sposti un punto e la forma si rifà da sola"]]
  },

  /* ---------------------------------------------------------------- REAXIS */
  {
    id: 'reaxis', name: 'robo reaxis', version: '1.4', os: 'both', category: 'Modellazione', hue: 140,
    donationPrompt: true,
    video: 'wNZ8SBy-y3E',
    images: ['assets/img/screenshots/reaxis-1.jpg', 'assets/img/screenshots/reaxis-2.jpg', 'assets/img/screenshots/reaxis-3.jpg', 'assets/img/screenshots/reaxis-4.jpg', 'assets/img/screenshots/reaxis-5.jpg', 'assets/img/screenshots/reaxis-6.jpg'],
    tagline: "Sposta e allinea gli assi di gruppi e componenti: la geometria resta esattamente dov’è.",
    simple: "Seleziona gruppi o componenti, clicca sul cubo il punto dove portare l’origine (un angolo, la metà di uno spigolo, il centro di una faccia o dell’oggetto), scegli l’orientamento e premi Applica. Cambiano solo gli assi: l’oggetto non si muove.",
    intro: ["robo reaxis cambia gli assi di gruppi e componenti senza spostare la geometria. È utile prima di ruotare, scalare o allineare un oggetto, o per avere l’origine di un componente in un punto comodo per inserirlo.", "Se un componente ha più copie, cambiano tutte insieme e nessuna si muove. Un solo Ctrl+Z annulla tutto."],
    main: [{"t": "Origine sul cubo", "d": "Il cubo della finestra è il riquadro dell’oggetto: clicchi uno dei 27 nodi (angoli, metà degli spigoli, centri delle facce, centro) e l’origine va lì. Passando sui nodi vedi dove sono: davanti, al centro o dietro."}, {"t": "Tre orientamenti", "d": "Mantieni: le direzioni non cambiano. Modello: gli assi diventano paralleli a quelli del modello. Adatta: gli assi seguono la geometria, con Z perpendicolare alla faccia più grande."}, {"t": "Tutte le copie insieme", "d": "Su un componente cambiano gli assi della definizione: tutte le copie restano al loro posto e prendono i nuovi assi."}, {"t": "Più oggetti in una volta", "d": "Vale per tutti i gruppi e componenti selezionati; gli oggetti bloccati vengono saltati."}, {"t": "Impostazioni", "d": "Dalle Impostazioni (ingranaggio o menu) puoi far applicare subito le ultime scelte senza aprire la finestra, e scegliere se chiuderla dopo Applica."}],
    steps: ["Seleziona uno o più gruppi o componenti.", "Premi robo reaxis, clicca sul cubo il nodo dell’origine e scegli l’orientamento.", "Premi Applica: cambiano gli assi, la geometria resta dov’è. Un solo Ctrl+Z annulla tutto."],
    how: [{"t": "Solo gli assi", "d": "La geometria dentro il gruppo o la definizione viene spostata al contrario di quanto si spostano gli assi: nel modello niente si muove."}, {"t": "Da sapere", "d": "Con più copie dello stesso componente selezionate decide la prima. Con scale diverse sugli assi si sposta solo l’origine; con oggetti specchiati Modello non cambia la direzione."}],
    pros: ["La geometria non si muove", "Origine in 27 punti con un clic", "Tutte le copie di un componente insieme", "Windows e macOS"],
    solves: [{"p": "Gli assi di un gruppo o di un componente sono in un punto scomodo o storti.", "s": "Un clic sul cubo e Applica li mettono dove servono, senza spostare niente."}, {"p": "Cambiare gli assi a mano con Modifica assi richiede di entrare nell’oggetto e cliccare tre punti.", "s": "robo reaxis lo fa per tutti gli oggetti selezionati in una volta."}],
    specs: [["Menu", "Robo Tool › robo reaxis (con le Impostazioni)"], ["Barra strumenti", "1 pulsante"], ["Annullamento", "Un’operazione: Ctrl+Z"], ["Richiede", "SketchUp 2023 o successivo"], ["Lingue", "Italiano, English, Deutsch, Français, Español"]]
  },
  {
    id: 'opening', name: 'robo opening', icon: 'assets/img/icons/opening2.png', version: '1.6', os: 'both', category: 'Sviluppo', hue: 25,
    donationPrompt: true,
    videos: ['DGsf7CMlNvg', 'aYO7T7z3pvw'],
    images: ['assets/img/screenshots/opening14-1.jpg', 'assets/img/screenshots/opening14-2.jpg', 'assets/img/screenshots/opening14-3.jpg', 'assets/img/screenshots/opening14-4.jpg', 'assets/img/screenshots/opening14-5.jpg'],
    tagline: "Porte e finestre che bucano il muro: margini, spallette chiuse e un buco che segue l’oggetto.",
    simple: "Metti la porta o la finestra nel muro, apri robo opening e fai clic sulla porta e poi sul muro: il buco si vede in rosso. Scegli il Contorno e premi Buca. Con Posiziona oggetto la porta va dritta sul muro con un clic e il buco nasce subito.",
    intro: ["robo opening fa bucare un muro da un oggetto: una porta, una finestra o qualsiasi gruppo o componente. Il buco ha la forma dell’oggetto (tondo, arrotondato, ad arco o rettangolare) ed è grande quanto lui, più largo o più stretto secondo il Contorno; attraversa tutto il muro su cui l’oggetto appoggia o in cui entra e le spallette vengono chiuse con il materiale del muro.","Il buco resta collegato all’oggetto: se sposti, ruoti o scali la porta, il buco la segue. Un solo Ctrl+Z annulla tutto."],
    main: [{"t":"Due clic: porta e muro","d":"All’apertura lampeggia la casella da scegliere: un clic sulla porta (Maiusc+clic per più oggetti), un clic sul muro. Il buco va solo nel muro scelto: spostando la porta davanti ad altri oggetti non li buca mai."},{"t":"Tornare indietro","d":"Rimuovi opening lascia il buco e rende l’oggetto normale; Togli buco e opening chiude il buco e il muro torna com’era. Anche su più oggetti insieme e dal tasto destro."},{"t":"Anteprima in rosso","d":"Con la finestra aperta il buco è disegnato nella vista prima di farlo, con i margini scelti."},{"t":"Buco con la forma dell’oggetto","d":"Un tubo fa un buco tondo, un oggetto arrotondato un buco arrotondato, una porta o una finestra un rettangolo grande quanto lei. Si buca solo il muro su cui l’oggetto appoggia o in cui entra, mai gli oggetti attaccati vicino."},{"t":"Contorno e profondità","d":"Una sola misura tutto intorno, positiva o negativa, che non deforma il buco. Con «Mantieni il fondo Z=0 (porta)» il fondo resta fermo e cambiano solo sopra e lati, così una porta non fa scalino; spenta, il buco cambia dal centro. La profondità è lo spessore del muro (automatica) oppure fissa, per una nicchia."},{"t":"Posiziona oggetto","d":"La porta segue il mouse sul muro e entra dritta (asse Auto), appoggiata a terra o all’altezza del davanzale; scrivi una misura per metterla a quella distanza dallo spigolo. Il buco nasce al clic."},{"t":"Il buco segue l’oggetto","d":"Sposti, ruoti o scali l’oggetto e il buco viene rifatto nel posto nuovo; copiato o incollato, l’oggetto buca da solo il muro."},{"t":"Rimuovi opening","d":"L’oggetto perde la funzione: i buchi già fatti restano come sono e non lo seguono più."}],
    steps: ["Metti la porta o la finestra dentro il muro (oppure usa Posiziona oggetto).","Apri robo opening: lampeggia 1 «Oggetto che buca», clic sulla porta; poi lampeggia 2 «Oggetto da bucare», clic sul muro. Il buco si vede in rosso.","Scegli il Contorno e premi Buca. Un solo Ctrl+Z annulla tutto."],
    how: [{"t":"La copia nascosta del muro","d":"Il muro tiene dentro una copia nascosta di com’era prima del buco: serve per rifarlo quando l’oggetto si sposta o cambiano i margini."},{"t":"Da sapere","d":"Il muro deve essere un gruppo o un componente nello stesso contesto dell’oggetto; i muri bloccati vengono saltati."},{"t": "Muri modificati a mano", "d": "Se cambi il muro a mano, il muro così com’è diventa la nuova base dei suoi buchi: un buco collegato continua a seguire il suo oggetto, e un buco chiuso a mano resta chiuso. Ogni livello di un muro dentro un gruppo (il muro, i telai, i gruppi interni) tiene la sua copia nascosta, così porte, telai e muri interni restano gli stessi oggetti e restano collegati."}],
    pros: ["Buco e spallette in un clic","Il buco segue l’oggetto","Porta dritta sul muro con un clic","Windows e macOS"],
    solves: [{"p":"Bucare a mano il muro per ogni porta e finestra richiede tempo, e il buco non segue l’oggetto.","s":"robo opening fa il buco con la forma dell’oggetto e lo rifà quando lo sposti."},{"p":"Mettere una porta dritta nel muro richiede di ruotarla e allinearla.","s":"Con Posiziona oggetto e asse Auto la porta entra dritta con un clic, a terra e alla distanza scritta."}],
    specs: [["Menu","Robo Tool › robo opening (con le Impostazioni)"],["Barra strumenti","2 pulsanti"],["Annullamento","Un’operazione: Ctrl+Z"],["Richiede","SketchUp 2023 o successivo"],["Lingue","Italiano, English, Deutsch, Français, Español"]]
  },

  /* ------------------------------------------------------------- SHAPEFLEX */
  {
    id: 'shapeflex', name: 'robo shapeflex', icon: 'assets/img/icons/shapeflex.png', version: '2.9', os: 'both', category: 'Modellazione', hue: 175,
    images: ['assets/img/screenshots/shapeflex-5.jpg', 'assets/img/screenshots/shapeflex-6.jpg', 'assets/img/screenshots/shapeflex-7.jpg', 'assets/img/screenshots/shapeflex-8.jpg', 'assets/img/screenshots/shapeflex-9.jpg', 'assets/img/screenshots/shapeflex-10.jpg', 'assets/img/screenshots/shapeflex-11.jpg', 'assets/img/screenshots/shapeflex-12.jpg', 'assets/img/screenshots/shapeflex-13.jpg', 'assets/img/screenshots/shapeflex-14.jpg', 'assets/img/screenshots/shapeflex-15.jpg', 'assets/img/screenshots/shapeflex-16.jpg', 'assets/img/screenshots/shapeflex-17.jpg', 'assets/img/screenshots/shapeflex-1.jpg', 'assets/img/screenshots/shapeflex-2.jpg', 'assets/img/screenshots/shapeflex-3.jpg', 'assets/img/screenshots/shapeflex-4.jpg'],
    tagline: "Deforma gruppi, componenti, facce e linee con una gabbia di controllo: sposti le maniglie e la forma segue in modo morbido.",
    simple: "Seleziona un oggetto e apri robo shapeflex: attorno compare una gabbia con le maniglie arancioni. Spostale nella vista e la forma si piega dolcemente, con l’anteprima dal vivo. Quando ti piace premi Applica; Ctrl+Z annulla tutto.",
    intro: ["robo shapeflex deforma la geometria con una gabbia di controllo, come il lattice di un programma 3D: sposti le maniglie nella vista e la forma segue in modo morbido, senza muovere un vertice alla volta.", "La gabbia e le maniglie sono disegnate sullo schermo, non entrano nel modello: le prendi senza aprire gruppi o componenti. La geometria viene tagliata davvero solo quando premi Applica, e un solo Ctrl+Z annulla tutto.", "Il calcolo avviene in un motore robo esterno che usa tutti i core del computer, così l’anteprima segue il mouse anche su modelli pesanti. Se il motore manca, il plugin fa gli stessi conti da solo, più lentamente."],
    main: [{"t": "Gabbia di controllo", "d": "2, 3 o 4 punti per asse, o da 2 a 8 personalizzati, con un margine oltre l’ingombro dell’oggetto. Gli assi sono quelli del modello o quelli dell’oggetto. Più punti, curve più morbide."}, {"t": "Interpolazione", "d": "Come la forma segue le maniglie: Bézier (liscia su tutta la gabbia), Lineare (tratti dritti) o Catmull-Rom (liscia e passa esattamente dalle maniglie)."}, {"t": "Suddivisione della geometria", "d": "Le facce si tagliano con i piani della gabbia, così ci sono vertici da muovere. Due metodi: Piani (veloce) e Mesh uniforme, che tiene i quadrati e li divide in una griglia, compatibile con gli strumenti SubD."}, {"t": "Maniglie: sposta e scala", "d": "Clicchi una maniglia, muovi il mouse e clicchi per posarla. In modo Scala le maniglie scelte si allargano o si stringono attorno al loro centro. Direzione libera o lungo X, Y, Z, anche scrivendo la distanza."}, {"t": "Simmetria e proporzionale", "d": "Con la Simmetria la maniglia opposta si muove a specchio. Con Proporzionale le maniglie vicine seguono quella scelta, sempre meno con la distanza."}, {"t": "Blocchi", "d": "Blocchi una faccia della gabbia (X−, X+, Y−, Y+, Z−, Z+) o le maniglie scelte: quella zona resta ferma e si vede in grigio."}, {"t": "Forme pronte", "d": "Sfera porta le maniglie sulla superficie di una sfera; Casuale le sposta un poco a caso; Ripristina selezionate le rimette dove erano."}, {"t": "Anteprima dal vivo", "d": "Linee, Facce o Riquadro e griglia (il più leggero), in viola. Il tasto N passa dall’oggetto al riquadro, V nasconde l’originale."}, {"t": "Texture e intensità", "d": "Mantieni UV fa deformare le texture con la superficie. Intensità decide quanta parte della deformazione applicare, da 0 a 100%."}],
    steps: ["Seleziona gruppi, componenti, facce o linee e apri robo shapeflex: la gabbia compare attorno alla selezione.", "Scegli i punti per asse e, se serve, blocca facce o maniglie. Sposta le maniglie nella vista: l’anteprima mostra la forma nuova.", "Premi Applica (o Invio): la geometria viene deformata. Un solo Ctrl+Z annulla tutto."],
    how: [{"t": "Il problema che risolve", "d": "Piegare, gonfiare o torcere un oggetto in SketchUp vuol dire spostare tanti vertici a mano. robo shapeflex lo fa con poche maniglie e mostra il risultato prima di applicarlo."}, {"t": "Senza entrare nei gruppi", "d": "Gabbia e maniglie sono disegnate sullo schermo: lavori su gruppi e componenti, anche annidati, senza aprirli. Per più oggetti selezionali insieme con un riquadro."}, {"t": "Il taglio vero solo con Applica", "d": "L’anteprima non tocca il modello. Se chiudi con modifiche non applicate il programma chiede conferma; con Rimuovi o Chiudi l’originale resta com’era."}, {"t": "Da sapere", "d": "Senza vertici dentro la gabbia le maniglie non hanno nulla da muovere: un cubo di soli 8 vertici si piega solo agli angoli, per questo c’è la suddivisione. Le divisioni per cella vanno da 1 a 10: a 10 Applica può durare minuti."}],
    pros: ["Deforma con poche maniglie", "Anteprima dal vivo", "Non serve aprire i gruppi", "Blocchi, simmetria e proporzionale", "Compatibile con gli strumenti SubD", "Windows e macOS"],
    solves: [{"p": "Deformare un oggetto muovendo un vertice alla volta richiede tempo e rovina la forma.", "s": "Poche maniglie muovono tutta la forma in modo morbido."}, {"p": "Non si vede il risultato finché non è fatto.", "s": "L’anteprima mostra la forma nuova mentre muovi le maniglie."}, {"p": "Le texture di un oggetto deformato si stirano male.", "s": "Mantieni UV fa seguire le texture alla superficie."}],
    specs: [["Menu", "Robo Tool › robo shapeflex (con l’Help)"], ["Barra strumenti", "1 pulsante"], ["Annullamento", "Un solo Ctrl+Z"], ["Gabbia", "2, 3, 4 punti per asse o da 2 a 8 personalizzati"], ["Interpolazione", "Bézier, Lineare, Catmull-Rom"], ["Anteprima", "Linee, Facce, Riquadro e griglia"], ["Motore", "Programma esterno robo (Windows e macOS), in locale"], ["Richiede", "SketchUp 2023 o successivo"], ["Lingue", "Italiano, English, Deutsch, Français, Español"]],
  },

  /* --------------------------------------------------------------- IMPORTER */
  {
    id: 'importer', name: 'robo importer', version: '0.20', os: 'both', category: 'Sviluppo', hue: 205,
    videos: ['zgW5UzOjEhM', 'OuHIRptex68'],
    images: ['assets/img/screenshots/importer-1.jpg', 'assets/img/screenshots/importer-2.jpg', 'assets/img/screenshots/importer-3.jpg'],
tagline: 'Importa in SketchUp i file STEP, IGES, 3ds Max, SolidWorks, FBX, glTF, OBJ, 3MF, PLY e i disegni DXF e DWG (2D e 3D) e SVG, con anteprima, e li posizioni dove vuoi.',
simple: 'Scegli un file STEP, IGES, 3ds Max, SolidWorks, FBX, glTF, OBJ, 3MF, PLY, DXF, DWG o SVG, controlla l’anteprima, imposta risoluzione, unità e orientamento e premi Importa: il modello si attacca al cursore, come quando inserisci un file SKP.',
intro: [
  'robo importer porta in SketchUp i modelli di altri programmi: STEP (.stp, .step), IGES (.igs, .iges), 3ds Max (.max), SolidWorks (.sldprt), FBX, glTF (.gltf, .glb), OBJ, 3MF, PLY e i disegni di AutoCAD DXF e DWG, in 2D e in 3D, e i disegni vettoriali SVG. Prima di importare puoi vedere un’anteprima in una finestra (pulsante con l’occhio). La lettura la fa un motore che gira sul tuo computer (OpenCascade per STEP e IGES, Assimp per FBX, glTF, OBJ, 3MF e PLY, un lettore proprio per .max e .sldprt); i DXF li legge il plugin stesso e i DWG passano prima da ODA File Converter, gratuito: nessun file va su internet.',
  'Il modello arriva come un componente con il nome del file, con i gruppi dell’assieme e i colori del file. Si costruisce in un solo passo annullabile e lo posizioni tu con il mouse.'
],
main: [
    { t: 'STEP e IGES con OpenCascade', d: 'Legge .stp, .step, .igs e .iges con il motore OpenCascade (un programma esterno scritto in Rust). IGES conserva meno informazioni di STEP: nomi e assiemi spesso si perdono.' },
    { t: 'File 3ds Max (.max)', d: 'Legge anche i file .max senza 3ds Max: oggetti Editable Mesh e Editable Poly con nomi, gruppi e posizioni. Modificatori, spline, luci e camere non vengono importati; dei materiali V-Ray, Corona e Standard si leggono il colore diffuso e la prima immagine, e un Multi/Sub-Object dà un colore a ogni sotto-materiale secondo le facce: con il menu Materiali scegli Nessuno, Colori o Texture (UV), cioè le immagini trovate nella cartella del file .max con la loro mappatura; l’unità del file si sceglie nella barra. Per i file grandi: componenti per gli oggetti ripetuti, semplificazione degli oggetti pesanti, filtro per dimensione.' },
    { t: 'File SolidWorks (.sldprt)', d: 'Legge anche i file .sldprt (SolidWorks 2015 o successivo) senza SolidWorks: si importa la mesh di visualizzazione salvata nel file, in millimetri. Colori, assiemi e solidi importati da STEP non vengono importati.' },
    { t: 'FBX, glTF, OBJ, 3MF e PLY', d: 'Con la libreria libera Assimp: le mesh dei nodi con nomi e posizioni, i colori dei materiali e, con Texture (UV), le immagini (anche quelle dentro i file FBX e GLB, e quelle del .mtl degli OBJ); le mesh ripetute diventano componenti. Ogni formato ha le sue opzioni: l’unità scritta nel file (FBX, 3MF) o del formato (glTF: metri) oppure scelta da te (OBJ, PLY), gli assi del file portati alla Z in alto di SketchUp, i colori dei vertici delle scansioni PLY. Le nuvole di punti e i glTF compressi con Draco non si importano.' },
    { t: 'Disegni DXF e DWG, 2D e 3D', d: 'Linee, polilinee, archi, cerchi, ellissi, spline, testi, quote e note con freccia; blocchi come componenti e layer come tag. In 3D: facce 3D, solidi ACIS (3DSOLID, REGION, superfici) e mesh (MESH) diventano facce, con i colori del disegno. Per i DWG serve ODA File Converter (gratuito, da opendesign.com), che il plugin avvia nascosto. Le polilinee si costruiscono tutte insieme: anche i disegni con decine di migliaia di polilinee arrivano in pochi secondi.' },
    { t: 'Disegni SVG', d: 'I disegni vettoriali di Inkscape, Illustrator, programmi di taglio e web: tracciati, forme, cerchi, testi, colori e layer (come tag). Li legge il plugin stesso, senza motore e senza ODA; le misure sono quelle scritte nel file.' },
    { t: 'Assiemi e colori', d: 'Gli assiemi diventano gruppi dentro gruppi, con i nomi del file; i colori diventano materiali chiamati «STEP RRGGBB». Le parti ripetute sono numerate.' },
    { t: 'Risoluzione a scelta', d: 'Il pulsante del Dettaglio, rosso, mostra la risoluzione in uso (Bozza, Normale, Alta…) e apre la finestra Risoluzione, anche senza file: una barra di regolazione con le frecce di Bozza, Normale e Alta, un campo con il valore e la sua unità (tolleranza per STEP e IGES, triangoli per i formati a mesh, segmenti per cerchio per DXF e DWG) e sotto facce, linee, memoria e tempo di importazione previsti, con la spiegazione di quali valori sono stime.' },
    { t: 'Superfici pulite', d: 'Gli spigoli della triangolazione tra facce piane vengono nascosti, e le superfici curve ammorbidite fino all’angolo che scegli.' },
    { t: 'Barra nel disegno, con simboli', d: 'Il menu è una barra fissa in alto a sinistra della vista, con le aree File, Dettaglio, Orientamento, Opzioni e Azioni. I simboli: cartella per scegliere il file, occhio per l’anteprima, freccia verso il basso per importare, X per chiudere, ? per l’Help e globo per la lingua. I numeri (ammorbidimento, scala) si scrivono direttamente nel campo.' },
    { t: 'Anteprima in finestra e Help in cinque lingue', d: 'L’occhio apre una finestra con l’anteprima da ruotare, ingrandire e spostare; sotto la barra una striscia mostra l’avanzamento. Italiano, inglese, tedesco, francese e spagnolo, con il globo per cambiare lingua.' }
],
steps: ['Apri robo importer dal menu Robo Tool o dalla barra degli strumenti.', 'Premi la cartella nella barra e scegli il file: premi l’occhio per vedere l’anteprima in una finestra. Regola dettaglio, orientamento e opzioni.', 'Premi la freccia verso il basso (Importa) e clicca nel disegno dove vuoi posizionare il modello.'],
how: [
    { t: 'Prima di cominciare', d: 'Il plugin ha bisogno del motore esterno (robo_stp_engine, con OpenCascade): senza non funziona. È incluso nel plugin: non devi installare altro.' },
    { t: 'Passo 1 · Scegli il file', d: 'Premi il simbolo della cartella (o il riquadro con il nome) e scegli un file .stp, .step, .igs, .iges, .max, .sldprt, .fbx, .gltf, .glb, .obj, .3mf, .ply, .dxf, .dwg o .svg. Nella barra compaiono le opzioni di quel formato (unità, assi, componenti). L’originale non si tocca.' },
    { t: 'Passo 2 · Scegli la risoluzione', d: 'Premi Risol.: Bozza è la più veloce, Alta ha più triangoli e curve più lisce, oppure sposta la barra o scrivi il valore. Facce, linee, memoria e tempo previsti cambiano subito, prima di importare. Se cambi file la finestra si chiude.' },
    { t: 'Unità dei DXF e DWG', d: 'Il disegno arriva nell’unità scritta nel file (se manca, quella di SketchUp). Puoi cambiarla tra le unità del sistema di SketchUp, metrico o imperiale, e il disegno viene davvero riscalato. I file STEP hanno già la loro unità.' },
    { t: 'Passo 3 · Importa e posiziona', d: 'Premi il quadrato con la freccia verso il basso: una striscia sotto la barra mostra l’avanzamento. Alla fine il modello si attacca al cursore: clicca nel punto che vuoi, oppure premi Esc per annullare.' },
    { t: 'Le opzioni', d: 'Un gruppo per ogni parte, come nell’assieme; i colori del file; l’angolo fino al quale gli spigoli tra facce vengono nascosti e ammorbiditi (0 = solo tra facce piane).' },
    { t: 'Se qualcosa non va', d: 'Un file danneggiato o in un formato non riconosciuto dà un messaggio con il motivo. I file molto grandi richiedono tempo: SketchUp non risponde mentre crea i gruppi.' }
],
pros: ['STEP e IGES con un motore CAD libero', 'FBX, glTF, OBJ, 3MF e PLY con Assimp', 'Disegni DXF e DWG 2D e 3D', 'Assiemi, colori e texture mantenuti', 'Posizionamento libero con il mouse', 'Nessun file va su internet'],
solves: [
    { p: 'I file dei programmi CAD non si aprono direttamente in SketchUp.', s: 'Il plugin li legge con OpenCascade e li porta nel modello come componente.' },
    { p: 'Un modello importato finisce sempre all’origine.', s: 'Il modello si attacca al cursore e lo posizioni dove vuoi.' }
],
specs: [['Menu', 'Robo Tool › robo importer'], ['Barra strumenti', '1 pulsante'], ['Richiede', 'SketchUp 2023 o successivo, Windows o macOS'], ['Motore', 'OpenCascade 7.9.3 (LGPL 2.1 con eccezione OCCT) e Assimp 6.0.2 (BSD 3-Clause), programma esterno incluso nel plugin'], ['DWG', 'ODA File Converter (gratuito, da installare a parte)'], ['Annullamento', 'La costruzione è un’operazione: Ctrl+Z']],
  }
];

/* Elenco dei plugin sempre in ordine alfabetico (per nome, senza distinguere maiuscole). */
PLUGINS.sort(function (x, y) { return x.name.toLowerCase().localeCompare(y.name.toLowerCase()); });

/* ------------------------------------------------------------------
   Programmi: programmi per Windows a sé (non plugin), nella sezione
   "Programmi" della home e nella stessa pagina dei plugin (plugin.html?id=…).
   program: true  → pulsante "Scarica (.exe)", briciole "Programmi".
   downloadUrl     → il file .exe nella release "downloads" del sito.
   compat          → la riga Compatibilità della scheda tecnica.
   I testi in inglese, tedesco, francese e spagnolo sono in i18n-plugins.js.
   ------------------------------------------------------------------ */
var PROGRAMS = [
  /* ------------------------------------------------------------ CONVERSION */
  {
    id: 'conversion', name: 'robo_conversion', version: '0.3', os: 'win', category: 'Programma', hue: 210,
    program: true,
    donationPrompt: true,
    icon: 'assets/img/icons/conversion.svg',
    images: ['assets/img/screenshots/conversion-4.png'],
    downloadUrl: 'https://github.com/roboorto2018/robo3d/releases/download/downloads/robo_conversion.exe',
    compat: 'Windows 10 e 11, con SketchUp 2021 – 2027 installato',
    tagline: "Salva i file SketchUp (.skp) nel formato di una versione più vecchia, da SketchUp 2027 fino a SketchUp 2017: file singoli, cartelle intere o in automatico.",
    simple: "Scegli la versione di uscita, scegli una cartella oppure trascina i file sulla finestra, e premi Converti la cartella / file. Le copie convertite vanno in una cartella con il nome di quella di origine e la versione (es. Work3D/Work3D_2017); i file originali non vengono mai toccati. Non è un plugin: è un programma per Windows che si apre da solo e usa lo SketchUp già installato sul computer.",
    installNote: "Solo per Windows (10 e 11): non funziona su macOS. Serve SketchUp 2021 o più recente già installato: robo_conversion usa il motore (lo SketchUp SDK) dello SketchUp installato. Non si installa: scarica il file .exe e aprilo. Windows può avvisare che il programma non è firmato: scegli «Ulteriori informazioni» e poi «Esegui comunque».",
    spotlight: {
      badge: 'Prima di iniziare', h2: 'Raccomandazioni',
      text: ["Leggile prima di convertire: passare a una versione più vecchia non è una semplice copia."],
      items: [
        { t: 'Solo per Windows', d: "robo_conversion è un programma per Windows 10 e 11: non c’è una versione per macOS.", c: '#16171a' },
        { t: 'SketchUp deve essere installato', d: "robo_conversion non contiene il motore di SketchUp: usa quello dello SketchUp 2021 – 2027 installato sul computer (il più recente, se ce ne sono più di uno). Senza SketchUp, all’avvio un messaggio di allarme dice che il programma non si può usare.", c: '#0064be' },
        { t: 'La versione più recente che legge', d: "È quella dello SketchUp installato: un file salvato con una SketchUp più nuova può non aprirsi. Per leggere i file più nuovi aggiorna SketchUp.", c: '#1c8a3a' },
        { t: 'Cosa si perde', d: "Quello che SketchUp ha aggiunto dopo la versione scelta va perso o viene semplificato: per esempio le cartelle dei tag (da SketchUp 2021), i tratteggi delle linee dei tag (da SketchUp 2019), i materiali fotorealistici e gli ambienti di SketchUp 2025. Geometria, gruppi, componenti, materiali semplici, tag e scene di solito restano.", c: '#e08a00' },
        { t: 'Tieni gli originali', d: "Riaprire il file convertito in una SketchUp nuova non recupera quello che si è perso. Per questo il programma non tocca mai l’originale: conservalo e continua a lavorare su quello.", c: '#e02424' },
        { t: 'Controlla prima di consegnare', d: "Apri il file convertito nella versione di SketchUp a cui è destinato e verifica che sia come ti serve, soprattutto con le versioni più vecchie (SketchUp 2017).", c: '#7a4fc4' }
      ]
    },
    intro: ["robo_conversion converte i modelli SketchUp nel formato di una versione più vecchia, così si aprono anche con SketchUp 2017, 2014, 8 o precedenti. Lavora su file singoli, su cartelle intere con le loro sottocartelle, oppure sorveglia una cartella e converte da solo ogni file nuovo.", "La conversione la fa lo SketchUp SDK di Trimble, lo stesso motore di SketchUp: robo_conversion usa quello dello SketchUp già installato sul computer. Per questo funziona solo se SketchUp 2021 o più recente è installato, e la versione più recente che sa leggere è quella dello SketchUp installato."],
    main: [
      { t: 'Versione di uscita', d: "Da SketchUp 2027 fino a SketchUp 2017, scelta da una tendina. Dalla 2027 alla 2021 il file porta la firma interna della versione scelta." },
      { t: 'Cartelle intere', d: "Converti una cartella con un clic, anche con le sottocartelle, che mantengono la loro struttura dentro <cartella>_<anno>." },
      { t: 'Trascina o sfoglia', d: "Trascina file .skp o cartelle sulla finestra, oppure sceglili con Sfoglia file." },
      { t: 'In automatico', d: "La cartella scelta viene sorvegliata: ogni file .skp nuovo o modificato viene convertito appena smette di cambiare." },
      { t: 'Testo dopo il nome', d: "Con Aggiungi al nome il file diventa modello_2017.skp; il testo è l’anno della versione, oppure quello che scrivi tu." },
      { t: 'Avviso e fine conversione', d: "Prima di convertire una cartella un avviso spiega cosa si perde; alla fine un bip e il messaggio Fine conversione con fatti, saltati ed errori." }
    ],
    steps: ["Controlla che SketchUp 2021 o più recente sia installato, scarica robo_conversion.exe e aprilo: la riga sotto il titolo dice quale motore SketchUp usa; con il pulsante del mondo scegli la lingua.", "Nel riquadro azzurro scegli la versione di uscita, cosa fare se il file convertito c’è già e, se vuoi, un testo da aggiungere al nome.", "Nel riquadro verde scegli la cartella con il pulsante verde Sfoglia cartella, che lampeggia all’avvio; poi lampeggia il pulsante blu Converti la cartella / file: premilo, leggi l’avviso e conferma con Converti. Oppure trascina i file nel riquadro arancione.", "Segui i file nell’elenco viola; alla fine senti un bip e compare Fine conversione. Apri la cartella mostra i file convertiti."],
    how: [
      { t: 'Il problema che risolve', d: "Un file salvato con una SketchUp recente non si apre in una versione più vecchia: compare «The file was created in a newer version of SketchUp». Riaprire e salvare a mano molti file, uno per uno, richiede tempo." },
      { t: 'Il motore', d: "robo_conversion carica lo SketchUp SDK (SketchUpAPI.dll) dello SketchUp installato, il più recente se ce ne sono più di uno, oppure quello messo nella cartella sdk accanto al programma. Apre ogni file e lo salva nella versione scelta, come fa SketchUp." },
      { t: 'La firma della versione (2027 – 2021)', d: "Queste versioni di SketchUp usano lo stesso formato di file. robo_conversion salva il file in quel formato e scrive nell’intestazione la firma della versione scelta: 27.0.277, 26.2.243, 25.0.660, 24.0.594, 23.1.340, 22.0.354 o 21.1.332. Il contenuto del modello non cambia; una SketchUp più vecchia ignora le funzioni che non conosce." },
      { t: 'Un file alla volta, senza file a metà', d: "I file vengono convertiti uno dopo l’altro. Ognuno viene scritto prima con un nome temporaneo e rinominato solo alla fine, così un file a metà non ha mai il nome finale." },
      { t: 'Dove vanno i file', d: "Nella cartella <cartella>_<anno>, con il nome della cartella di origine, dentro la cartella scelta o accanto a ogni file singolo (es. Work3D/Work3D_2017). Le cartelle di uscita non vengono mai riconvertite. Se il file c’è già: Salta, Sovrascrivi o Rinomina (nome_1.skp)." },
      { t: 'La conversione automatica', d: "Con Converti in automatico la cartella viene sorvegliata: prima vengono convertiti i file già presenti, poi ogni file nuovo o modificato, quando la sua dimensione non cambia per 2 secondi." },
      { t: 'Riga di comando', d: "robo_conversion --to 2017 -r --suffix 2017 \"D:\\Progetti\" converte senza aprire la finestra e scrive una riga per ogni file." }
    ],
    pros: ["Da SketchUp 2027 fino a SketchUp 2017", "Cartelle intere, sottocartelle, trascina e sfoglia", "Conversione automatica di una cartella", "Gli originali non vengono mai toccati", "Nessuna installazione: un solo file .exe", "Avviso su cosa si perde, bip e Fine conversione", "Finestra e Aiuto in 5 lingue", "I pulsanti lampeggiano per indicare il passo successivo"],
    solves: [
      { p: 'Un cliente con una SketchUp vecchia non apre i tuoi file.', s: 'Converti il file nella sua versione in pochi secondi.' },
      { p: 'Una libreria di modelli da riportare a una versione vecchia, file per file.', s: 'Una cartella intera, con le sottocartelle, in un solo clic.' },
      { p: 'I file nuovi vanno convertiti ogni volta a mano.', s: 'La conversione automatica li converte appena arrivano nella cartella.' },
      { p: 'Il rischio di rovinare l’originale.', s: 'Le copie convertite vanno in una cartella a parte; l’originale resta com’è.' }
    ],
    specs: [["Tipo", "Programma per Windows (non un plugin)"], ["Richiede", "SketchUp 2021 o più recente installato"], ["Versioni di uscita", "2027, 2026, 2025 … 2017"], ["Installazione", "Nessuna: un solo file .exe"], ["Lingue della finestra", "Italiano, inglese, tedesco, francese, spagnolo"], ["Riga di comando", "robo_conversion --to <anno> [-r] [--overwrite | --rename] [--suffix <testo>]"], ["Marchi", "SketchUp e Trimble sono marchi di Trimble Inc.; robo_conversion non è fatto né approvato da Trimble"]]
  }
];

/* ------------------------------------------------------------------
   Barre strumenti mostrate nelle schede (icone reali dei plugin,
   copiate in assets/img/toolbar/<id>/). Ogni gruppo = un blocco di
   pulsanti separato da una linea, come in SketchUp.
   ------------------------------------------------------------------ */
var TOOLBARS = {
  baseform: { name: 'robo baseform', groups: [[{ i: 'cube.png', l: "robo baseform: forme 2D e 3D" }]],
    shapesTitle: "Le forme della barra",
    shapes: [
      { i: "shape_family.svg", l: "2D / 3D", d: "Il primo pulsante passa dalle forme 3D a quelle 2D; la sezione Forma cambia colore." },
      { h: "h3d", l: "Forme 3D" },
      { i: "shape_cube.svg", l: "Cubo", d: "Cubo o parallelepipedo: lati collegabili con la catena." },
      { i: "shape_cylinder.svg", l: "Cilindro", d: "Raggio, altezza e segmenti." },
      { i: "shape_cone.svg", l: "Cono", d: "Base circolare che termina in un punto." },
      { i: "shape_frustum.svg", l: "Tronco", d: "Tronco di cono: raggio di base e raggio superiore." },
      { i: "shape_uvsphere.svg", l: "Sfera UV", d: "Sfera a meridiani e paralleli." },
      { i: "shape_icosphere.svg", l: "Icosfera", d: "Sfera a triangoli, con suddivisioni da 0 a 4." },
      { i: "shape_torus.svg", l: "Toro", d: "Anello con raggio dell’anello e del tubo." },
      { i: "shape_helix.svg", l: "Helix", d: "Curva 3D: due diametri con catena, altezza, spire, segmenti." },
      { h: "h2d", l: "Forme 2D" },
      { i: "shape_square.svg", l: "Quadrato", d: "Faccia rettangolare: lati collegabili con la catena." },
      { i: "shape_circle.svg", l: "Cerchio", d: "Faccia rotonda: raggio e segmenti." },
      { i: "shape_spiral.svg", l: "Spirale", d: "Curva piatta: due diametri, spire, segmenti; può partire dal centro." },
      { h: "hobj", l: "Oggetti esistenti" },
      { i: "shape_object.svg", l: "Oggetto", d: "Sposta o copia un gruppo o un componente su facce e linee." }
    ] },
  fillet: { name: 'robo fillet', groups: [[{ i: 'fillet.png', l: 'robo fillet: raccorda due linee' }]] },
  tangent: { name: 'robo tangent', groups: [[{ i: 'tangent.png', l: 'robo tangent: disegna la tangente' }]] },
  group_to_component: { name: 'robo group to component', groups: [[{ i: 'g2c.png', l: 'Converti i gruppi in componenti' }]] },
  impact_object: { name: 'robo impact object', groups: [[{ i: 'impact.png', l: 'Apri il report del peso geometrico' }]] },
  mold: { name: 'robo mold', groups: [[{ i: 'mold2.png', l: "robo mold: piega un oggetto su una superficie" }]] },
  placement: { name: 'robo placement', groups: [[{ i: 'placement13.png', l: "robo placement: sparge più oggetti su una superficie" }]] },
  spacing_tool: { name: 'robo spacing tool', groups: [[{ i: 'spacing.png', l: 'robo spacing tool: copie lungo un percorso' }]] },
  proxy_manager: { name: 'robo proxy manager', groups: [[{ i: 'bbox.png', l: 'Crea proxy (scatola)' }, { i: 'lowres.png', l: 'Crea proxy (bassa risoluzione)' }, { i: 'restore.png', l: 'Ripristina proxy' }, { i: 'manager.png', l: 'Proxy Manager' }, { i: 'settings.png', l: 'Impostazioni' }, { i: 'help.png', l: 'Guida' }]] },
  scale_definition: { name: 'robo scale definition', groups: [[{ i: 'scale.png', l: 'Applica la scala alla geometria' }]] },
  section: { name: 'robo section', groups: [[{ i: 'main.png', l: 'robo section — Manage multiple sections' }, { i: 'isolate.png', l: 'Move to group / Isolate' }]] },
  uplevel: { name: 'robo uplevel', groups: [[{ i: 'uplevel.png', l: 'Estrai al livello superiore' }]] },
  start: { name: 'robo start', note: 'Dalle Impostazioni di robo start puoi abilitare o disabilitare i singoli pulsanti che vuoi vedere nella barra.', groups: [[{ i: 'enter.png', l: 'Robo Enter' }, { i: 'rsel.png', l: 'Robo Select All' }], [{ i: 'grp.png', l: 'Create Group' }, { i: 'cmp.png', l: 'Create Component' }, { i: 'uniq.png', l: 'Make Unique' }], [{ i: 'expl.png', l: 'Explode' }, { i: 'explc.png', l: 'Explode Curves' }], [{ i: 'sall.png', l: 'Select All' }, { i: 'inv.png', l: 'Invert Selection' }, { i: 'clr.png', l: 'Clear Selection' }, { i: 'close.png', l: 'Close Group/Component' }, { i: 'up.png', l: 'Extract to Upper Level' }, { i: 'weld.png', l: 'Weld Edges' }, { i: 'face.png', l: 'Make Face' }], [{ i: 'hide.png', l: 'Hide Object' }, { i: 'unh1.png', l: 'Unhide Last' }, { i: 'unhall.png', l: 'Unhide All' }], [{ i: 'guides.png', l: 'Remove Guides' }, { i: 'dims.png', l: 'Remove Dimensions' }], [{ i: 'zoom.png', l: 'Zoom Selection' }, { i: 'center.png', l: 'Find Center' }], [{ i: 'cpt.png', l: 'Add Centerpoint' }], [{ i: 'fix.png', l: 'Clean' }], [{ i: 'help.png', l: 'Help' }]] },
  extract: { name: 'robo extract', groups: [[{ i: 'copy.png', l: 'robo extract: copia facce e linee fuori dal gruppo' }]] },
  quick_align: { name: 'robo quick align', groups: [
    [{ i: 'x_min.png', l: 'Allinea a sinistra (asse rosso X)' }, { i: 'x_center.png', l: 'Allinea al centro (asse rosso X)' }, { i: 'x_max.png', l: 'Allinea a destra (asse rosso X)' }],
    [{ i: 'z_min.png', l: 'Allinea in basso (asse blu Z)' }, { i: 'z_center.png', l: 'Allinea al centro (asse blu Z)' }, { i: 'z_max.png', l: 'Allinea in alto (asse blu Z)' }],
    [{ i: 'y_min.png', l: 'Allinea davanti (asse verde Y)' }, { i: 'y_center.png', l: 'Allinea al centro (asse verde Y)' }, { i: 'y_max.png', l: 'Allinea dietro (asse verde Y)' }],
    [{ i: 'dist_auto.png', l: 'Distribuzione automatica a ogni allineamento' }, { i: 'axes.png', l: 'Assi assoluti del modello (spento: assi del gruppo aperto)' }]] },
  scene2img: { name: 'robo scene2img', groups: [[{ i: 'scene2img.png', l: "robo scene2img: esporta le scene come immagini" }]] },
  smooth: { name: 'robo smooth', groups: [
    [{ i: 'dialog.png', l: 'Ammorbidisci… (finestra con angolo e opzioni)' }, { i: 'run.png', l: 'Ammorbidisci subito (impostazioni dell’ultima volta)' }],
    [{ i: 'lite.png', l: 'Ammorbidisci leggero (sotto i 25°)' }, { i: 'hard.png', l: 'Ammorbidisci tutto' }, { i: 'show.png', l: 'Mostra tutte le linee' }],
    [{ i: 'quads.png', l: 'Quadrati (nascondi le diagonali)' }]] },
  toolbar: { name: 'robo toolbar', groups: [[{ i: 'toolbar.png', l: 'robo toolbar: costruisci le tue barre degli strumenti' }]] },
  fillet_3d: { name: 'robo fillet 3d', groups: [[{ i: 'fillet_3d.png', l: 'robo fillet 3d: arrotonda o smussa i bordi' }]] },
  doctor: { name: 'robo doctor', groups: [[{ i: 'doctor.png', l: 'robo doctor: controlla e ripara i solidi' }]] },
  importer: { name: 'robo importer', groups: [[{ i: 'importer.png', l: 'robo importer: importa file STEP, IGES, 3ds Max, SolidWorks, FBX, glTF, OBJ, 3MF, PLY, DXF, DWG e SVG' }]] },
  boolean: { name: 'robo boolean', groups: [
    [{ i: 'union.png', l: 'Unione' }, { i: 'subtract.png', l: 'Sottrazione' }, { i: 'intersect.png', l: 'Intersezione' }, { i: 'trim.png', l: 'Taglia' }, { i: 'split.png', l: 'Dividi' }, { i: 'single.png', l: 'Unione di un oggetto' }],
    [{ i: 'options.png', l: 'Opzioni' }]] },
  cut: { name: 'robo cut', groups: [[{ i: 'cut.png', l: "robo cut: taglia con un piano" }]] },
  shapeflex: { name: 'robo shapeflex', groups: [[{ i: 'shapeflex.png', l: "robo shapeflex: deforma con una gabbia di controllo" }]] },
  opening: { name: 'robo opening', groups: [[{ i: 'opening2.png', l: "robo opening: buca il muro con porte e finestre" }, { i: 'settings.png', l: "Impostazioni di robo opening" }]] },
  reaxis: { name: 'robo reaxis', groups: [[{ i: 'reaxis.png', l: "robo reaxis: assi di gruppi e componenti" }]] },
  extrudebot: { name: 'robo extrudeBot', groups: [[{ i: 'extrudebot.png', l: "robo extrudeBot: estrudi lungo un percorso" }]] },
  demolition: { name: 'robo demolition', groups: [[{ i: 'demolition.png', l: 'robo demolition: riduce i triangoli della selezione' }]] },
  exporter: { name: 'robo exporter', groups: [[{ i: 'export.png', l: "Esporta in DWG, DXF, OBJ, GLB, FBX o SKP" }]] },
  library_explorer: { name: 'robo library explorer', groups: [[{ i: 'explorer.png', l: "Apri robo library explorer" }]] },
  standard: { name: 'robo standard', groups: [[{ i: 'nuovo.png', l: "Nuovo" }, { i: 'apri.png', l: "Apri" }, { i: 'salva.png', l: "Salva" }, { i: 'salvanome.png', l: "Salva con nome" }], [{ i: 'taglia.png', l: "Taglia" }, { i: 'copia.png', l: "Copia" }, { i: 'incolla.png', l: "Incolla" }, { i: 'incollaposto.png', l: "Incolla sul posto" }], [{ i: 'elimina.png', l: "Elimina" }], [{ i: 'annulla.png', l: "Annulla" }, { i: 'ripristina.png', l: "Ripristina" }]] }
};
