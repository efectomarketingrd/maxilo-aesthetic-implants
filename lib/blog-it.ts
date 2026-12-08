// Articoli del blog in italiano (per slug). Traduzione di Claude; conviene una revisione di un madrelingua.
// Ciò che arriva alla clinica (messaggio della checklist «send») resta in spagnolo, con «🇮🇹 Paciente de habla italiana».
import type { PostVersion } from "./blog";

export const itPosts: Record<string, PostVersion> = {
  "implantes-personalizados-cuando-no-hay-hueso-suficiente": {
    title: "Impianti su misura: la soluzione quando manca l'osso per gli impianti convenzionali",
    excerpt: "Cos'è un impianto sottoperiosteo su misura stampato in 3D, per chi è indicato, come si progetta a partire dai Suoi esami digitali e cosa aspettarsi dall'intervento e dal recupero.",
    category: "Impianti e chirurgia orale",
    body: [
      { p: "Quando i denti mancano da molti anni, l'osso della mascella si riduce a poco a poco. Arriva un momento in cui non c'è più spazio per gli impianti convenzionali, e a molte persone viene detto che servono diversi innesti ossei o che una soluzione fissa non è possibile. Oggi esiste un'altra opzione: un impianto progettato sulla misura esatta del Suo osso." },
      { ci: "arch", labels: [{ t: "Protesi fissa", s: "i Suoi nuovi denti" }, { t: "Monconi", s: "ancoraggi della protesi" }, { t: "Su misura", s: "struttura in titanio 3D" }, { t: "Il Suo osso", s: "misurato con la TAC" }], caption: "Progettato dalla Sua TAC, l'impianto si adatta al Suo osso come un pezzo unico." },
      { h: "Cos'è un impianto su misura?" },
      { p: "È una struttura in titanio, prodotta con stampa 3D, progettata a partire dalla TAC di ogni paziente. A differenza dell'impianto convenzionale, che si inserisce nell'osso come una vite, l'impianto su misura poggia sull'osso, sotto la gengiva (per questo si chiama sottoperiosteo), e si fissa con piccole viti. Questa struttura porta i punti di ancoraggio a cui poi si fissa la protesi." },
      { p: "Prodotto secondo la Sua anatomia, si adatta come un pezzo unico. Si può usare nella mascella superiore o nella mandibola." },
      { ci: "compare", labels: [{ t: "Osso adeguato", s: "l'impianto convenzionale si inserisce nell'osso." }, { t: "Poco osso", s: "la struttura su misura poggia sull'osso rimasto e sostiene la protesi." }, { t: "osso perso" }], caption: "Quando l'osso si è ridotto, l'impianto su misura sfrutta ciò che rimane." },
      {
        compare: {
          yes: { t: "Impianto su misura", items: ["Progettato su misura dalla Sua TAC", "Poggia sull'osso che ha già", "Spesso evita grandi innesti ossei", "Un solo pezzo per tutta l'arcata o una zona", "Pensato per i casi con poco osso"] },
          no: { t: "Impianto convenzionale", items: ["Pezzi standard di varie misure", "Si inserisce nell'osso", "Richiede un'altezza e uno spessore minimi di osso", "Se manca osso, prima un innesto", "L'opzione abituale quando c'è osso sufficiente"] },
        },
      },
      { tip: "L'impianto convenzionale resta la prima scelta quando c'è osso sufficiente. L'impianto su misura è per i casi in cui non ce n'è abbastanza. La dottoressa Le indica quello adatto al Suo caso." },
      { h: "Per chi è?" },
      {
        points: [
          { ic: "anatomy", t: "Poco osso nella mascella", d: "Chi ha perso i denti anni fa e il cui osso non permette più impianti convenzionali." },
          { ic: "face", t: "Senza denti in un'arcata", d: "Chi ha perso tutti i denti superiori o inferiori e desidera una protesi fissa invece di una dentiera mobile." },
          { ic: "needle", t: "Innesti falliti o da evitare", d: "Pazienti con innesti ossei non riusciti, o che cercano un'alternativa a più interventi di innesto." },
          { ic: "shield", t: "Casi complessi", d: "Situazioni dopo un trauma o un intervento che hanno cambiato la forma dell'osso." },
        ],
      },
      { h: "Come si svolge il trattamento" },
      {
        timeline: [
          { t: "Valutazione ed esami digitali", d: "Si eseguono una TAC (file DICOM), un'impronta digitale intraorale (file STL) e foto della bocca. Così la dottoressa studia il Suo osso in 3D." },
          { t: "Progettazione e produzione", d: "Impianto e protesi si pianificano al computer e l'impianto si stampa in titanio. Di solito passano circa 1–2 mesi tra gli esami e l'intervento, secondo il caso." },
          { t: "Esami preoperatori", d: "Analisi di laboratorio e valutazioni del cardiologo e dello pneumologo, per operare in sicurezza." },
          { t: "Intervento", d: "L'impianto si inserisce, di solito in anestesia generale. In molti casi si colloca poco dopo una protesi provvisoria." },
          { t: "Protesi definitiva", d: "Si colloca la protesi fissa definitiva, per esempio in zirconia, e seguono i controlli." },
        ],
      },
      { h: "Perché tanti esami prima dell'intervento?" },
      { p: "Trattandosi di un intervento più ampio di un impianto convenzionale, di solito in anestesia generale, bisogna verificare che cuore, polmoni ed esami del sangue siano in ordine. Le analisi comprendono di solito emocromo, coagulazione, glicemia, funzione renale ed epatica, gruppo sanguigno e screening delle infezioni. Non è una formalità: fa parte della sicurezza dell'intervento." },
      { h: "Recupero" },
      {
        recovery: {
          steps: [
            { t: "Giorni 1–3", d: "Gonfiore e fastidio, controllati con i farmaci." },
            { t: "Prima settimana", d: "Il gonfiore diminuisce giorno dopo giorno." },
            { t: "Giorni 7–10", d: "Primi controlli. Se viene dall'estero, la dottoressa conferma quando viaggiare." },
            { t: "Protesi definitiva", d: "Quando la dottoressa lo indica, poi i controlli." },
          ],
          careTitle: "Le Sue cure",
          care: ["Farmaci prescritti", "Dieta morbida", "Igiene accurata", "Riposo relativo"],
          stat: { n: "+95 %", t: "degli impianti restano stabili e funzionanti", note: "Risultati degli studi recenti. La dottoressa Le spiega cosa aspettarsi nel Suo caso." },
        },
      },
      { h: "Vive all'estero? Ci invii i Suoi esami per una valutazione a distanza" },
      {
        checklist: {
          items: [
            { ic: "clipboard", t: "TAC (DICOM)", d: "Il file completo della TAC delle mascelle, non solo le immagini." },
            { ic: "box", t: "Impronta digitale (STL)", d: "Se ce l'ha già. Altrimenti si può fare durante la valutazione." },
            { ic: "person", t: "Foto della bocca", d: "Foto nitide di denti o gengive, di fronte e di profilo." },
            { ic: "calendar", t: "Dati e date", d: "Nome, un telefono e le possibili date del viaggio." },
          ],
          done: "4 su 4: pronto da inviare",
          send: { wa: "Invia su WhatsApp", mail: "Invia via e-mail", subject: "Valoración a distancia: implante personalizado (paciente de habla italiana)", msg: "Hola, quiero una valoración a distancia para un implante personalizado. Les envío mis estudios (tomografía DICOM, escáner STL y fotos). 🇮🇹 Paciente de habla italiana" },
        },
      },
      { tip: "Con i Suoi esami, la dottoressa può dirLe se un impianto su misura è un'opzione per Lei prima del viaggio. Il costo si conferma durante la valutazione, perché ogni impianto è progettato per un solo paziente." },
      {
        doc: {
          eyebrow: "Impianti su misura a Las Terrenas",
          name: "Dott.ssa Celia Hernández Mauricio",
          role: "Chirurga maxillo-facciale · Maxilo Aesthetic Implants",
          text: "Studia il Suo caso con TAC e impronta digitale, pianifica l'impianto sulle Sue misure, esegue l'intervento e La accompagna fino alla protesi definitiva.",
          chips: ["Chirurga maxillo-facciale", "Pianificazione digitale 3D", "Valutazione a distanza", "Pacchetto con alloggio"],
          book: "Prenota una visita",
          more: "Vedi gli impianti dentali",
          service: "implantes-cirugia-oral",
          slug: "implantes-dentales",
        },
      },
      { h: "Domande frequenti" },
      {
        faq: [
          { q: "L'impianto su misura è uguale a un impianto convenzionale?", a: "No. L'impianto convenzionale è una vite standard inserita nell'osso. L'impianto su misura è una struttura in titanio progettata dalla Sua TAC, che poggia sull'osso. Si usa quando manca l'osso per gli impianti convenzionali." },
          { q: "Mi servono innesti ossei?", a: "Uno dei vantaggi dell'impianto su misura è che spesso evita grandi innesti ossei, perché si adatta all'osso che ha già. La dottoressa lo conferma con i Suoi esami." },
          { q: "Quanto dura il trattamento?", a: "Di solito passano circa 1–2 mesi tra gli esami e l'intervento, per progettazione e produzione. La protesi definitiva si colloca poi quando la dottoressa lo indica. Durante la valutazione Le spiega i tempi del Suo caso." },
          { q: "Avrò denti dopo l'intervento?", a: "In molti casi si colloca una protesi provvisoria poco dopo l'intervento, così non resta senza denti. La dottoressa Le dirà se è possibile nel Suo caso." },
          { q: "L'intervento fa male?", a: "Non durante l'intervento, che di solito si fa in anestesia generale. Dopo ci sono gonfiore e fastidio nei primi giorni, controllati con i farmaci." },
          { q: "Quanto costa un impianto su misura?", a: "Ogni impianto è progettato e prodotto per un solo paziente: il costo dipende dal Suo caso e si conferma durante la valutazione." },
        ],
      },
      {
        refs: [
          { t: "Anitua E, et al. Clinical performance of additively manufactured subperiosteal implants: a systematic review. Int J Implant Dent, 2024.", url: "https://journalimplantdent.springeropen.com/articles/10.1186/s40729-024-00521-6" },
          { t: "Al-Nawas B, Bär AK. Virtual surgical planning and customized subperiosteal implants: a systematic review. Int J Oral Maxillofac Surg, 2025.", url: "https://doi.org/10.1016/j.ijom.2025.04.001" },
          { t: "Mangano C, et al. Custom-made 3D printed subperiosteal titanium implants for the prosthetic restoration of the atrophic posterior mandible of elderly patients. 3D Print Med, 2020.", url: "https://doi.org/10.1186/s41205-019-0055-x" },
          { t: "Custom-fabricated subperiosteal implants in severe posterior maxillary atrophy (University of Sassari, UMONS). J Oral Maxillofac Surg, 2025.", url: "https://orbi.umons.ac.be/bitstream/20.500.12907/53365/1/1-s2.0-S0278239125001119-main.pdf" },
        ],
      },
    ],
  },
  "implantes-dentales-republica-dominicana-que-especialista-debe-colocarlos": {
    title: "Impianti dentali nella Repubblica Dominicana: quale specialista deve inserirli?",
    excerpt: "Cos'è un impianto, quanto dura, chi è qualificato per inserirlo, i segnali d'allarme e perché un chirurgo maxillo-facciale è una scelta sicura.",
    category: "Impianti e chirurgia orale",
    body: [
      { p: "Sempre più persone scelgono gli impianti per sostituire i denti mancanti, e molti pazienti vengono anche nella Repubblica Dominicana per questo. Un impianto ben inserito può accompagnarLa per molti anni. Per questo, prima di confrontare i prezzi, vale la pena porsi una domanda: chi lo inserirà?" },
      { h: "Cos'è un impianto dentale?" },
      { p: "È un piccolo perno in titanio inserito nell'osso della mascella, che fa da radice del dente. Nelle settimane successive l'osso si unisce all'impianto e vi si fissa una corona o una protesi su misura. Non dipende dai denti vicini e non si muove quando mangia o parla." },
      { p: "Ben pianificati e ben curati, gli impianti danno risultati molto stabili: una revisione scientifica del 2019 ha stimato che tra il 93 % e il 96 % funziona ancora dopo 10 anni." },
      { h: "Cosa comprende un trattamento implantare" },
      {
        timeline: [
          { t: "Valutazione", d: "Con la Sua storia clinica e una radiografia panoramica (o una TAC se serve), si misura l'osso e si pianifica ogni impianto." },
          { t: "Intervento", d: "L'impianto si inserisce nell'osso in anestesia locale." },
          { t: "Integrazione", d: "Nelle settimane successive l'osso si unisce all'impianto." },
          { t: "Corona definitiva", d: "Si colloca la corona o la protesi definitiva, e seguono i controlli." },
        ],
      },
      { h: "Chi può inserire impianti dentali?" },
      { p: "Inserire un impianto è un intervento chirurgico. Richiede una buona conoscenza dell'osso, dei nervi e dei seni mascellari, una pianificazione con immagini e saper gestire una complicanza. Per questo deve farlo un professionista dentale con una specializzazione o una formazione specifica in implantologia, ed esperienza chirurgica." },
      {
        compare: {
          yes: { t: "Professionisti qualificati", items: ["Chirurghi orali e maxillo-facciali", "Parodontologi", "Protesisti e dentisti in riabilitazione orale con formazione chirurgica", "Dentisti con formazione specifica in implantologia"] },
          no: { t: "Segnali d'allarme", items: ["Le propongono di operare senza radiografia né esami", "Le promettono denti fissi in giornata senza valutare l'osso", "Non vogliono dirLe la marca dell'impianto", "Un prezzo molto più basso del normale", "Nessuno parla dei controlli dopo l'intervento"] },
        },
      },
      { h: "Perché un chirurgo maxillo-facciale?" },
      { p: "Il chirurgo orale e maxillo-facciale è specializzato nella chirurgia della bocca, delle mascelle e del viso. Gli impianti fanno parte della sua formazione chirurgica, come gli innesti ossei e la gestione dei casi complessi." },
      {
        points: [
          { ic: "anatomy", t: "Osso, nervi e seni", d: "Conosce a fondo le strutture da proteggere durante l'inserimento di un impianto, perché ci opera ogni giorno." },
          { ic: "needle", t: "Chirurgia e innesti ossei", d: "Se manca osso, può valutare ed eseguire gli innesti di cui il Suo caso ha bisogno prima o durante l'inserimento." },
          { ic: "face", t: "Il sorriso nel Suo viso", d: "Pianifica pensando alla funzione, alla gengiva e all'equilibrio del viso, non solo allo spazio del dente." },
          { ic: "shield", t: "Casi complessi e complicanze", d: "È preparato ad assistere pazienti con problemi di salute e a risolvere in tempo qualsiasi complicanza." },
        ],
      },
      { tip: "Un impianto non è solo la vite: è un trattamento completo. Chieda chi farà l'intervento, chi farà la corona e come si svolgeranno i controlli." },
      { h: "Come scegliere dove fare gli impianti nella Repubblica Dominicana" },
      {
        checklist: {
          items: [
            { ic: "person", t: "Chi lo inserisce?", d: "Chieda nome e specializzazione." },
            { ic: "clipboard", t: "Esami prima di operare", d: "Una radiografia panoramica e, se serve, una TAC." },
            { ic: "box", t: "Un impianto identificato", d: "Devono dirLe la marca dell'impianto e consegnarLe i riferimenti." },
            { ic: "clinic", t: "Un luogo adeguato", d: "Uno studio o una clinica con condizioni chirurgiche e di sterilizzazione." },
            { ic: "tag", t: "Un preventivo chiaro", d: "Deve specificare cosa include: impianto, moncone, corona e controlli." },
            { ic: "calendar", t: "Follow-up", d: "Chieda quando saranno i controlli dopo l'intervento." },
          ],
          done: "6 su 6: pronto/a a scegliere in sicurezza",
        },
      },
      {
        doc: {
          eyebrow: "Dove fare gli impianti a Las Terrenas",
          name: "Dott.ssa Celia Hernández Mauricio",
          role: "Chirurga maxillo-facciale · Maxilo Aesthetic Implants",
          text: "Pianifica ogni impianto con i Suoi esami, esegue l'intervento e La accompagna nei controlli fino alla corona definitiva.",
          chips: ["Chirurga maxillo-facciale", "Valutazione con radiografia panoramica", "Anestesia locale", "Pacchetto con alloggio"],
          book: "Prenota la mia valutazione",
          more: "Vedi il trattamento",
          service: "implantes-cirugia-oral",
          slug: "implantes-dentales",
        },
      },
      { h: "Domande frequenti" },
      {
        faq: [
          { q: "Qualsiasi dentista può inserire impianti?", a: "L'inserimento di impianti non è una specialità a sé, ma un intervento che richiede formazione specifica ed esperienza. Prima di decidere, si informi sulla formazione di chi lo farà e su quanti casi come il Suo tratta." },
          { q: "Quanto dura un impianto dentale?", a: "Con una buona pianificazione, buona igiene e controlli, la maggior parte funziona ancora dopo 10 anni. Fumo, diabete non controllato e malattie delle gengive aumentano il rischio di insuccesso." },
          { q: "L'inserimento fa male?", a: "Non durante l'intervento, perché si fa in anestesia locale. Dopo possono esserci un lieve fastidio e un po' di gonfiore, controllati con i farmaci prescritti." },
          { q: "E se non ho osso sufficiente?", a: "In molti casi l'osso si può preparare con un innesto. È proprio uno dei campi della chirurgia maxillo-facciale. La dottoressa lo valuta con i Suoi esami in visita." },
          { q: "Quanto costa un impianto a Las Terrenas?", a: "Dipende dal numero di denti da sostituire, dal tipo di impianto, dal materiale della corona e dalla durata del trattamento. Durante la valutazione la dottoressa Le presenta le opzioni con il loro costo. Diffidi di un prezzo molto basso che non spiega cosa include." },
        ],
      },
      {
        refs: [
          { t: "Long-term (10-year) dental implant survival: A systematic review and sensitivity meta-analysis. J Dent, 2019.", url: "https://pubmed.ncbi.nlm.nih.gov/30904559/" },
          { t: "Position Statement: Dental Implants. American College of Prosthodontists.", url: "https://prosthodontics.org/about-acp/position-statement-dental-implants" },
          { t: "Dental Implants. American Association of Oral and Maxillofacial Surgeons (AAOMS).", url: "https://aaoms.org/wp-content/uploads/2024/05/Dental_Implant_1.pdf" },
        ],
      },
    ],
  },
  "botox-republica-dominicana-que-especialista-debe-aplicarlo": {
    title: "Botox nella Repubblica Dominicana: quale specialista deve applicarlo?",
    excerpt: "Cos'è il Botox, quanto dura, chi è qualificato per applicarlo nella Repubblica Dominicana e perché un chirurgo maxillo-facciale è una scelta sicura.",
    category: "Medicina estetica",
    body: [
      { p: "Il Botox è uno dei trattamenti estetici più richiesti nella Repubblica Dominicana. È anche uno di quelli che più spesso si applicano in luoghi non adatti, come saloni o palestre. Prima di decidere dove farlo, la domanda più importante è: chi lo applica?" },
      { h: "Cos'è il Botox e come agisce?" },
      { p: "Il Botox è la tossina botulinica di tipo A, un farmaco che si inietta in quantità piccolissime per rilassare temporaneamente i muscoli che creano le rughe d'espressione. Non riempie: rilassa. Per questo la pelle appare più liscia senza che il viso perda espressione." },
      { p: "Negli Stati Uniti la FDA ne ha approvato l'uso estetico tra le sopracciglia nel 2002, per le zampe di gallina nel 2013, sulla fronte nel 2017 e per le bande del collo nel 2024." },
      { map: "botox", caption: "Le zone del viso trattate più spesso con il Botox.", phases: ["Rughe d'espressione", "Muscolo rilassato, pelle più liscia"] },
      { h: "Cosa aspettarsi dopo il trattamento" },
      {
        timeline: [
          { t: "Giorno 0", d: "L'applicazione richiede pochi minuti e può riprendere le Sue attività." },
          { t: "Giorni 2 e 3", d: "L'effetto inizia a vedersi." },
          { t: "Settimana 2", d: "Effetto completo. È il momento del controllo e, se serve, del ritocco." },
          { t: "3–4 mesi", d: "Durata abituale. Varia secondo la persona e la zona." },
        ],
      },
      { h: "Chi può applicare il Botox?" },
      { p: "Anche se l'applicazione è rapida, il Botox è un farmaco per uso professionale. Iniettarlo bene richiede una conoscenza precisa di muscoli, vasi e nervi del viso, la dose giusta e sapere cosa fare in caso di reazione. Per questo deve applicarlo un professionista sanitario con una specializzazione e una formazione specifica." },
      {
        compare: {
          yes: { t: "Professionisti qualificati", items: ["Chirurghi orali e maxillo-facciali", "Dermatologi", "Chirurghi plastici", "Medici formati in medicina estetica"] },
          no: { t: "Segnali d'allarme", items: ["Saloni di bellezza, spa o palestre", "Personale senza formazione clinica", "Non Le mostrano il prodotto né la sua registrazione", "Applicazioni a domicilio senza condizioni sanitarie"] },
        },
      },
      { h: "Perché un chirurgo maxillo-facciale?" },
      { p: "Il chirurgo orale e maxillo-facciale è specializzato nella chirurgia del viso, della bocca e delle mascelle. Lavora ogni giorno proprio nelle zone in cui si applica il Botox, e questo si nota sia nella sicurezza sia nei risultati." },
      {
        points: [
          { ic: "anatomy", t: "Anatomia del viso approfondita", d: "Conosce i muscoli dell'espressione e della masticazione, e il percorso di vasi e nervi, perché opera in queste zone." },
          { ic: "needle", t: "Precisione dell'ago", d: "È formato nelle tecniche di anestesia e infiltrazione del viso e della bocca." },
          { ic: "face", t: "Una visione di tutto il viso", d: "Valuta insieme ossa, muscoli e sorriso, per un risultato equilibrato invece di cancellare una sola ruga." },
          { ic: "shield", t: "Gestione delle complicanze", d: "Come chirurgo, sa riconoscere e trattare presto una reazione o una complicanza." },
        ],
      },
      { p: "Grazie alla loro formazione, i chirurghi maxillo-facciali conoscono anche gli usi della tossina nei muscoli della masticazione, per esempio per il bruxismo (serrare o digrignare i denti). Se è il Suo caso, lo dica durante la valutazione." },
      { h: "Come scegliere dove fare il Botox nella Repubblica Dominicana" },
      {
        checklist: {
          items: [
            { ic: "person", t: "Chi lo applica?", d: "Chieda nome e specializzazione." },
            { ic: "box", t: "Il prodotto, ben visibile", d: "Marca, lotto, registrazione sanitaria e scadenza." },
            { ic: "clipboard", t: "Una valutazione prima", d: "Con la Sua storia clinica, prima dell'iniezione." },
            { ic: "clinic", t: "Un luogo adeguato", d: "Uno studio medico o una clinica, non un salone." },
            { ic: "tag", t: "Un prezzo ragionevole", d: "Diffidi dei prezzi molto più bassi del normale." },
            { ic: "calendar", t: "Controllo e ritocco", d: "Chieda se il controllo a 2 settimane è incluso." },
          ],
          done: "6 su 6: pronto/a a scegliere in sicurezza",
        },
      },
      {
        doc: {
          eyebrow: "Dove fare il Botox a Las Terrenas",
          name: "Dott.ssa Celia Hernández Mauricio",
          role: "Chirurga maxillo-facciale · Maxilo Aesthetic Implants",
          text: "Applica la tossina botulinica di tipo A dopo una valutazione, in ambiente clinico e con il controllo del risultato.",
          chips: ["Neuronox · Medytox, Corea del Sud", "Valutazione preliminare", "Ritocco a 2 settimane incluso", "RD$28,000"],
          book: "Prenota la mia valutazione",
          more: "Vedi il trattamento",
          service: "medicina-estetica",
          slug: "botox",
        },
      },
      { h: "Domande frequenti" },
      {
        faq: [
          { q: "Il Botox è sicuro?", a: "Applicato da un professionista formato, con un prodotto registrato e la dose giusta, è uno dei trattamenti estetici più studiati. I suoi effetti sono temporanei. Possono comparire lievi fastidi, come piccoli lividi o un mal di testa passeggero." },
          { q: "Chi non deve fare il Botox?", a: "È sconsigliato in gravidanza o allattamento e in chi ha alcune malattie neuromuscolari. Per questo conta la valutazione preliminare." },
          { q: "Quanto dura?", a: "Di solito 3–4 mesi. Varia secondo la persona, la zona e la dose." },
          { q: "Quanto costa il Botox a Las Terrenas?", a: "Da Maxilo Aesthetic Implants costa RD$28,000, ritocco a 2 settimane incluso, e il prezzo è lo stesso qualunque siano le zone trattate. Un prezzo molto basso può essere un segnale d'allarme sul prodotto o su chi lo applica." },
          { q: "Il mio viso sembrerà immobile?", a: "Non è l'obiettivo. La dose si regola per attenuare le rughe e mantenere un'espressione naturale." },
        ],
      },
      {
        refs: [
          { t: "Onset and Duration of AbobotulinumtoxinA for Aesthetic Use in the Upper Face: A Systematic Literature Review. J Clin Aesthet Dermatol, 2020.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7819591" },
          { t: "Botox Cosmetic FDA approval history (Drugs.com).", url: "https://www.drugs.com/history/botox-cosmetic.html" },
          { t: "Los riesgos de aplicar la medicina estética en República Dominicana. Listín Diario, 2024 (in spagnolo).", url: "https://listindiario.com/la-republica/20240316/riesgos-aplicar-medicina-estetica-republica-dominicana_800193.html" },
        ],
      },
    ],
  },
};
