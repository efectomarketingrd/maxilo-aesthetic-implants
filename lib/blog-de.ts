// Blogartikel auf Deutsch (nach Slug). Übersetzung von Claude; eine Durchsicht durch Muttersprachler ist zu empfehlen.
// Was bei der Klinik ankommt (Nachricht der Checkliste «send»), bleibt auf Spanisch, mit «🇩🇪 Paciente de habla alemana».
import type { PostVersion } from "./blog";

export const dePosts: Record<string, PostVersion> = {
  "implantes-personalizados-cuando-no-hay-hueso-suficiente": {
    title: "Individuelle Implantate: die Lösung, wenn der Knochen für konventionelle Implantate nicht reicht",
    excerpt: "Was ein individuell gefertigtes, 3D-gedrucktes subperiostales Implantat ist, für wen es geeignet ist, wie es aus Ihren digitalen Befunden entworfen wird und was Sie bei Eingriff und Erholung erwartet.",
    category: "Implantate und Oralchirurgie",
    body: [
      { p: "Wenn Zähne seit vielen Jahren fehlen, bildet sich der Kieferknochen nach und nach zurück. Irgendwann ist kein Platz mehr für konventionelle Implantate, und vielen Menschen wird gesagt, dass mehrere Knochenaufbauten nötig seien oder eine feste Lösung nicht möglich sei. Heute gibt es eine weitere Möglichkeit: ein Implantat, das nach den genauen Maßen Ihres Knochens entworfen wird." },
      { ci: "arch", labels: [{ t: "Feste Prothese", s: "Ihre neuen Zähne" }, { t: "Abutments", s: "Anker der Prothese" }, { t: "Maßgefertigt", s: "3D-Titanstruktur" }, { t: "Ihr Knochen", s: "mit der DVT vermessen" }], caption: "Aus Ihrer DVT entworfen, passt sich das Implantat Ihrem Knochen wie ein Einzelstück an." },
      { h: "Was ist ein individuelles Implantat?" },
      { p: "Es ist eine Titanstruktur aus dem 3D-Drucker, entworfen auf Grundlage der DVT jedes Patienten. Anders als das konventionelle Implantat, das wie eine Schraube in den Knochen eingesetzt wird, liegt das individuelle Implantat auf dem Knochen, unter dem Zahnfleisch (deshalb heißt es subperiostal), und wird mit kleinen Schrauben befestigt. Diese Struktur trägt die Ankerpunkte, an denen später die Prothese befestigt wird." },
      { p: "Nach Ihrer Anatomie gefertigt, passt es wie ein Einzelstück. Es kann im Oberkiefer oder im Unterkiefer eingesetzt werden." },
      { ci: "compare", labels: [{ t: "Genug Knochen", s: "das konventionelle Implantat wird in den Knochen gesetzt." }, { t: "Wenig Knochen", s: "die individuelle Struktur liegt auf dem verbliebenen Knochen und trägt die Prothese." }, { t: "Knochenverlust" }], caption: "Wenn sich der Knochen zurückgebildet hat, nutzt das individuelle Implantat, was noch da ist." },
      {
        compare: {
          yes: { t: "Individuelles Implantat", items: ["Nach Ihrer DVT maßgefertigt", "Liegt auf dem Knochen, den Sie bereits haben", "Erspart oft große Knochenaufbauten", "Ein Stück für den ganzen Kiefer oder eine Zone", "Gedacht für Fälle mit wenig Knochen"] },
          no: { t: "Konventionelles Implantat", items: ["Standardteile in verschiedenen Größen", "Wird in den Knochen gesetzt", "Braucht eine Mindesthöhe und -breite an Knochen", "Fehlt Knochen, zuerst ein Aufbau", "Die übliche Wahl bei genug Knochen"] },
        },
      },
      { tip: "Das konventionelle Implantat bleibt die erste Wahl, wenn genug Knochen vorhanden ist. Das individuelle Implantat ist für Fälle, in denen er nicht reicht. Die Ärztin sagt Ihnen, welches zu Ihrem Fall passt." },
      { h: "Für wen ist es geeignet?" },
      {
        points: [
          { ic: "anatomy", t: "Wenig Knochen im Kiefer", d: "Menschen, die ihre Zähne vor Jahren verloren haben und deren Knochen keine konventionellen Implantate mehr zulässt." },
          { ic: "face", t: "Ohne Zähne in einem Kiefer", d: "Wer alle oberen oder unteren Zähne verloren hat und statt einer herausnehmbaren Prothese eine feste möchte." },
          { ic: "needle", t: "Misslungene oder unerwünschte Aufbauten", d: "Patienten mit misslungenen Knochenaufbauten oder die eine Alternative zu mehreren Aufbau-Operationen suchen." },
          { ic: "shield", t: "Komplexe Fälle", d: "Situationen nach einer Verletzung oder Operation, die die Form des Knochens verändert haben." },
        ],
      },
      { h: "So läuft die Behandlung ab" },
      {
        timeline: [
          { t: "Untersuchung und digitale Befunde", d: "Es werden eine DVT (DICOM-Dateien), ein digitaler Intraoralscan (STL-Datei) und Fotos des Mundes gemacht. So untersucht die Ärztin Ihren Knochen in 3D." },
          { t: "Entwurf und Fertigung", d: "Implantat und Prothese werden am Computer geplant, und das Implantat wird in Titan gedruckt. Zwischen Befunden und Eingriff vergehen je nach Fall meist etwa 1–2 Monate." },
          { t: "Voruntersuchungen", d: "Laboruntersuchungen sowie Beurteilungen durch Kardiologie und Pneumologie, um sicher operieren zu können." },
          { t: "Eingriff", d: "Das Implantat wird eingesetzt, meist in Vollnarkose. In vielen Fällen wird kurz danach eine provisorische Prothese eingesetzt." },
          { t: "Endgültige Prothese", d: "Die endgültige feste Prothese, zum Beispiel aus Zirkonoxid, wird eingesetzt, danach folgen die Kontrollen." },
        ],
      },
      { h: "Warum so viele Untersuchungen vor dem Eingriff?" },
      { p: "Da es ein größerer Eingriff als ein konventionelles Implantat ist und meist in Vollnarkose erfolgt, muss geprüft werden, ob Herz, Lunge und Blutwerte in Ordnung sind. Die Laboruntersuchungen umfassen meist Blutbild, Gerinnung, Blutzucker, Nieren- und Leberwerte, Blutgruppe und Infektionsscreening. Das ist keine Formalität, sondern Teil der Sicherheit des Eingriffs." },
      { h: "Erholung" },
      {
        recovery: {
          steps: [
            { t: "Tag 1–3", d: "Schwellung und Beschwerden, kontrolliert mit Medikamenten." },
            { t: "Erste Woche", d: "Die Schwellung nimmt Tag für Tag ab." },
            { t: "Tag 7–10", d: "Erste Kontrollen. Wenn Sie aus dem Ausland kommen, bestätigt die Ärztin, wann Sie reisen können." },
            { t: "Endgültige Prothese", d: "Wenn die Ärztin es angibt, danach die Kontrollen." },
          ],
          careTitle: "Ihre Pflege",
          care: ["Verschriebene Medikamente", "Weiche Kost", "Sorgfältige Hygiene", "Relative Ruhe"],
          stat: { n: "+95 %", t: "der Implantate bleiben fest und funktionsfähig", note: "Ergebnisse neuerer Studien. Die Ärztin erklärt Ihnen, was Sie in Ihrem Fall erwarten können." },
        },
      },
      { h: "Leben Sie im Ausland? Senden Sie uns Ihre Befunde für eine Beurteilung aus der Ferne" },
      {
        checklist: {
          items: [
            { ic: "clipboard", t: "DVT (DICOM)", d: "Die vollständige Datei der Kiefer-DVT, nicht nur die Bilder." },
            { ic: "box", t: "Digitaler Scan (STL)", d: "Falls Sie ihn schon haben. Sonst kann er bei der Untersuchung gemacht werden." },
            { ic: "person", t: "Fotos des Mundes", d: "Scharfe Fotos von Zähnen oder Zahnfleisch, von vorn und im Profil." },
            { ic: "calendar", t: "Angaben und Termine", d: "Name, eine Telefonnummer und mögliche Reisedaten." },
          ],
          done: "4 von 4: bereit zum Senden",
          send: { wa: "Per WhatsApp senden", mail: "Per E-Mail senden", subject: "Valoración a distancia: implante personalizado (paciente de habla alemana)", msg: "Hola, quiero una valoración a distancia para un implante personalizado. Les envío mis estudios (tomografía DICOM, escáner STL y fotos). 🇩🇪 Paciente de habla alemana" },
        },
      },
      { tip: "Mit Ihren Befunden kann Ihnen die Ärztin schon vor der Reise sagen, ob ein individuelles Implantat für Sie infrage kommt. Die Kosten werden bei der Untersuchung bestätigt, denn jedes Implantat wird für einen einzigen Patienten entworfen." },
      {
        doc: {
          eyebrow: "Individuelle Implantate in Las Terrenas",
          name: "Dr. Celia Hernández Mauricio",
          role: "Kieferchirurgin · Maxilo Aesthetic Implants",
          text: "Sie untersucht Ihren Fall mit DVT und digitalem Scan, plant das Implantat nach Ihren Maßen, führt den Eingriff durch und begleitet Sie bis zur endgültigen Prothese.",
          chips: ["Kieferchirurgin", "Digitale 3D-Planung", "Beurteilung aus der Ferne", "Paket mit Unterkunft"],
          book: "Termin vereinbaren",
          more: "Zahnimplantate ansehen",
          service: "implantes-cirugia-oral",
          slug: "implantes-dentales",
        },
      },
      { h: "Häufige Fragen" },
      {
        faq: [
          { q: "Ist das individuelle Implantat dasselbe wie ein konventionelles?", a: "Nein. Das konventionelle Implantat ist eine Standardschraube im Knochen. Das individuelle Implantat ist eine Titanstruktur, die nach Ihrer DVT entworfen wird und auf dem Knochen liegt. Es wird eingesetzt, wenn der Knochen für konventionelle Implantate nicht reicht." },
          { q: "Brauche ich Knochenaufbauten?", a: "Ein Vorteil des individuellen Implantats ist, dass es oft große Knochenaufbauten erspart, weil es sich dem Knochen anpasst, den Sie bereits haben. Die Ärztin bestätigt das anhand Ihrer Befunde." },
          { q: "Wie lange dauert die Behandlung?", a: "Zwischen Befunden und Eingriff vergehen für Entwurf und Fertigung meist etwa 1–2 Monate. Die endgültige Prothese wird später eingesetzt, wenn die Ärztin es angibt. Bei der Untersuchung erklärt sie Ihnen den Zeitplan Ihres Falls." },
          { q: "Habe ich nach dem Eingriff Zähne?", a: "In vielen Fällen wird kurz nach dem Eingriff eine provisorische Prothese eingesetzt, sodass Sie nicht ohne Zähne bleiben. Die Ärztin sagt Ihnen, ob das in Ihrem Fall möglich ist." },
          { q: "Tut der Eingriff weh?", a: "Nicht während des Eingriffs, der meist in Vollnarkose erfolgt. Danach gibt es in den ersten Tagen Schwellung und Beschwerden, die mit Medikamenten kontrolliert werden." },
          { q: "Was kostet ein individuelles Implantat?", a: "Jedes Implantat wird für einen einzigen Patienten entworfen und gefertigt: Die Kosten hängen von Ihrem Fall ab und werden bei der Untersuchung bestätigt." },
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
    title: "Zahnimplantate in der Dominikanischen Republik: Welche Fachperson sollte sie setzen?",
    excerpt: "Was ein Implantat ist, wie lange es hält, wer qualifiziert ist, es zu setzen, Warnsignale und warum ein Kieferchirurg eine sichere Wahl ist.",
    category: "Implantate und Oralchirurgie",
    body: [
      { p: "Immer mehr Menschen entscheiden sich für Implantate, um fehlende Zähne zu ersetzen, und viele Patienten kommen dafür auch in die Dominikanische Republik. Ein gut gesetztes Implantat kann Sie viele Jahre begleiten. Deshalb lohnt sich vor dem Preisvergleich eine Frage: Wer wird es setzen?" },
      { h: "Was ist ein Zahnimplantat?" },
      { p: "Es ist ein kleiner Titanstift, der in den Kieferknochen eingesetzt wird und als Zahnwurzel dient. In den folgenden Wochen verwächst der Knochen mit dem Implantat, und darauf wird eine individuelle Krone oder Prothese befestigt. Es hängt nicht von den Nachbarzähnen ab und bewegt sich beim Essen oder Sprechen nicht." },
      { p: "Gut geplant und gut gepflegt liefern Implantate sehr stabile Ergebnisse: Eine wissenschaftliche Übersichtsarbeit von 2019 schätzte, dass nach 10 Jahren noch 93 % bis 96 % funktionieren." },
      { h: "Was zu einer Implantatbehandlung gehört" },
      {
        timeline: [
          { t: "Untersuchung", d: "Mit Ihrer Vorgeschichte und einem Panoramaröntgen (oder bei Bedarf einer DVT) wird der Knochen vermessen und jedes Implantat geplant." },
          { t: "Eingriff", d: "Das Implantat wird unter örtlicher Betäubung in den Knochen gesetzt." },
          { t: "Einheilung", d: "In den folgenden Wochen verwächst der Knochen mit dem Implantat." },
          { t: "Endgültige Krone", d: "Die endgültige Krone oder Prothese wird eingesetzt, danach folgen die Kontrollen." },
        ],
      },
      { h: "Wer darf Zahnimplantate setzen?" },
      { p: "Das Setzen eines Implantats ist ein chirurgischer Eingriff. Er erfordert gute Kenntnisse über Knochen, Nerven und Kieferhöhlen, eine Planung mit Bildgebung und die Fähigkeit, mit einer Komplikation umzugehen. Deshalb sollte es eine zahnmedizinische Fachperson mit Spezialisierung oder gezielter Ausbildung in Implantologie und chirurgischer Erfahrung machen." },
      {
        compare: {
          yes: { t: "Qualifizierte Fachleute", items: ["Mund-, Kiefer- und Gesichtschirurgen", "Parodontologen", "Prothetiker und Zahnärzte für orale Rehabilitation mit chirurgischer Ausbildung", "Zahnärzte mit gezielter Ausbildung in Implantologie"] },
          no: { t: "Warnsignale", items: ["Man schlägt Ihnen eine Operation ohne Röntgenbild oder Befunde vor", "Man verspricht feste Zähne am selben Tag, ohne den Knochen zu prüfen", "Man will Ihnen die Marke des Implantats nicht nennen", "Ein Preis weit unter dem Üblichen", "Niemand spricht über Kontrollen nach dem Eingriff"] },
        },
      },
      { h: "Warum ein Kieferchirurg?" },
      { p: "Der Mund-, Kiefer- und Gesichtschirurg ist auf die Chirurgie von Mund, Kiefer und Gesicht spezialisiert. Implantate gehören zu seiner chirurgischen Ausbildung, ebenso wie Knochenaufbauten und die Versorgung komplexer Fälle." },
      {
        points: [
          { ic: "anatomy", t: "Knochen, Nerven und Kieferhöhlen", d: "Er kennt die Strukturen, die beim Setzen eines Implantats geschützt werden müssen, genau, weil er jeden Tag dort operiert." },
          { ic: "needle", t: "Chirurgie und Knochenaufbau", d: "Fehlt Knochen, kann er die Aufbauten, die Ihr Fall braucht, vor oder während des Setzens beurteilen und durchführen." },
          { ic: "face", t: "Das Lächeln in Ihrem Gesicht", d: "Er plant mit Blick auf Funktion, Zahnfleisch und das Gleichgewicht des Gesichts, nicht nur auf die Zahnlücke." },
          { ic: "shield", t: "Komplexe Fälle und Komplikationen", d: "Er ist darauf vorbereitet, Patienten mit Gesundheitsproblemen zu behandeln und jede Komplikation rechtzeitig zu lösen." },
        ],
      },
      { tip: "Ein Implantat ist nicht nur die Schraube, sondern eine vollständige Behandlung. Fragen Sie, wer den Eingriff macht, wer die Krone anfertigt und wie die Kontrollen ablaufen." },
      { h: "So wählen Sie, wo Sie Implantate in der Dominikanischen Republik machen lassen" },
      {
        checklist: {
          items: [
            { ic: "person", t: "Wer setzt es?", d: "Fragen Sie nach Name und Fachgebiet." },
            { ic: "clipboard", t: "Befunde vor der Operation", d: "Ein Panoramaröntgen und bei Bedarf eine DVT." },
            { ic: "box", t: "Ein bekanntes Implantat", d: "Man muss Ihnen die Marke des Implantats nennen und die Angaben dazu aushändigen." },
            { ic: "clinic", t: "Ein geeigneter Ort", d: "Eine Praxis oder Klinik mit chirurgischen Bedingungen und Sterilisation." },
            { ic: "tag", t: "Ein klarer Kostenvoranschlag", d: "Er muss aufführen, was enthalten ist: Implantat, Abutment, Krone und Kontrollen." },
            { ic: "calendar", t: "Nachsorge", d: "Fragen Sie, wann die Kontrollen nach dem Eingriff sind." },
          ],
          done: "6 von 6: bereit, sicher zu wählen",
        },
      },
      {
        doc: {
          eyebrow: "Wo Sie Implantate in Las Terrenas machen lassen",
          name: "Dr. Celia Hernández Mauricio",
          role: "Kieferchirurgin · Maxilo Aesthetic Implants",
          text: "Sie plant jedes Implantat anhand Ihrer Befunde, führt den Eingriff durch und begleitet Sie bei den Kontrollen bis zur endgültigen Krone.",
          chips: ["Kieferchirurgin", "Untersuchung mit Panoramaröntgen", "Örtliche Betäubung", "Paket mit Unterkunft"],
          book: "Meine Untersuchung buchen",
          more: "Behandlung ansehen",
          service: "implantes-cirugia-oral",
          slug: "implantes-dentales",
        },
      },
      { h: "Häufige Fragen" },
      {
        faq: [
          { q: "Darf jeder Zahnarzt Implantate setzen?", a: "Das Setzen von Implantaten ist kein eigenes Fachgebiet, sondern ein Eingriff, der gezielte Ausbildung und Erfahrung erfordert. Informieren Sie sich vor der Entscheidung über die Ausbildung der Person, die ihn durchführt, und wie viele Fälle wie Ihren sie behandelt." },
          { q: "Wie lange hält ein Zahnimplantat?", a: "Mit guter Planung, guter Hygiene und Kontrollen funktionieren die meisten auch nach 10 Jahren noch. Rauchen, schlecht eingestellter Diabetes und Zahnfleischerkrankungen erhöhen das Risiko eines Misserfolgs." },
          { q: "Tut das Setzen weh?", a: "Nicht während des Eingriffs, denn er erfolgt unter örtlicher Betäubung. Danach können leichte Beschwerden und etwas Schwellung auftreten, die mit den verschriebenen Medikamenten kontrolliert werden." },
          { q: "Und wenn ich nicht genug Knochen habe?", a: "In vielen Fällen lässt sich der Knochen mit einem Aufbau vorbereiten. Das ist gerade ein Gebiet der Mund-, Kiefer- und Gesichtschirurgie. Die Ärztin beurteilt es in der Sprechstunde anhand Ihrer Befunde." },
          { q: "Was kostet ein Implantat in Las Terrenas?", a: "Das hängt von der Anzahl der zu ersetzenden Zähne, der Art des Implantats, dem Material der Krone und der Dauer der Behandlung ab. Bei der Untersuchung stellt Ihnen die Ärztin die Möglichkeiten mit ihren Kosten vor. Seien Sie vorsichtig bei einem sehr niedrigen Preis, der nicht erklärt, was enthalten ist." },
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
    title: "Botox in der Dominikanischen Republik: Welche Fachperson sollte es anwenden?",
    excerpt: "Was Botox ist, wie lange es hält, wer in der Dominikanischen Republik qualifiziert ist, es anzuwenden, und warum ein Kieferchirurg eine sichere Wahl ist.",
    category: "Ästhetische Medizin",
    body: [
      { p: "Botox gehört zu den gefragtesten ästhetischen Behandlungen in der Dominikanischen Republik. Es wird aber auch besonders oft an ungeeigneten Orten angewendet, etwa in Salons oder Fitnessstudios. Bevor Sie entscheiden, wo Sie es machen lassen, ist die wichtigste Frage: Wer wendet es an?" },
      { h: "Was ist Botox und wie wirkt es?" },
      { p: "Botox ist Botulinumtoxin Typ A, ein Arzneimittel, das in winzigen Mengen injiziert wird, um die Muskeln, die mimische Falten bilden, vorübergehend zu entspannen. Es füllt nicht auf, sondern entspannt. Deshalb wirkt die Haut glatter, ohne dass das Gesicht an Ausdruck verliert." },
      { p: "In den USA hat die FDA die ästhetische Anwendung zwischen den Augenbrauen 2002 zugelassen, für Krähenfüße 2013, an der Stirn 2017 und für die Halsstränge 2024." },
      { map: "botox", caption: "Die Zonen des Gesichts, die am häufigsten mit Botox behandelt werden.", phases: ["Mimische Falten", "Muskel entspannt, Haut glatter"] },
      { h: "Was Sie nach der Behandlung erwartet" },
      {
        timeline: [
          { t: "Tag 0", d: "Die Anwendung dauert wenige Minuten, und Sie können Ihre Aktivitäten wieder aufnehmen." },
          { t: "Tag 2 und 3", d: "Die Wirkung zeigt sich langsam." },
          { t: "Woche 2", d: "Volle Wirkung. Zeit für die Kontrolle und, falls nötig, die Nachbehandlung." },
          { t: "3–4 Monate", d: "Übliche Dauer. Sie variiert je nach Person und Zone." },
        ],
      },
      { h: "Wer darf Botox anwenden?" },
      { p: "Auch wenn die Anwendung schnell geht, ist Botox ein Arzneimittel für den professionellen Gebrauch. Es gut zu injizieren erfordert genaue Kenntnis von Muskeln, Gefäßen und Nerven des Gesichts, die richtige Dosis und das Wissen, was bei einer Reaktion zu tun ist. Deshalb sollte es eine Gesundheitsfachperson mit Spezialisierung und gezielter Ausbildung anwenden." },
      {
        compare: {
          yes: { t: "Qualifizierte Fachleute", items: ["Mund-, Kiefer- und Gesichtschirurgen", "Dermatologen", "Plastische Chirurgen", "In ästhetischer Medizin ausgebildete Ärzte"] },
          no: { t: "Warnsignale", items: ["Schönheitssalons, Spas oder Fitnessstudios", "Personal ohne klinische Ausbildung", "Man zeigt Ihnen weder das Produkt noch seine Registrierung", "Anwendungen zu Hause ohne hygienische Bedingungen"] },
        },
      },
      { h: "Warum ein Kieferchirurg?" },
      { p: "Der Mund-, Kiefer- und Gesichtschirurg ist auf die Chirurgie von Gesicht, Mund und Kiefer spezialisiert. Er arbeitet jeden Tag genau in den Zonen, in denen Botox angewendet wird, und das merkt man sowohl an der Sicherheit als auch an den Ergebnissen." },
      {
        points: [
          { ic: "anatomy", t: "Fundierte Gesichtsanatomie", d: "Er kennt die Muskeln der Mimik und des Kauens sowie den Verlauf von Gefäßen und Nerven, weil er in diesen Zonen operiert." },
          { ic: "needle", t: "Präzision mit der Nadel", d: "Er ist in Techniken der Betäubung und Infiltration von Gesicht und Mund ausgebildet." },
          { ic: "face", t: "Ein Blick auf das ganze Gesicht", d: "Er beurteilt Knochen, Muskeln und Lächeln zusammen, für ein ausgewogenes Ergebnis, statt nur eine Falte zu glätten." },
          { ic: "shield", t: "Umgang mit Komplikationen", d: "Als Chirurg kann er eine Reaktion oder Komplikation früh erkennen und behandeln." },
        ],
      },
      { p: "Durch ihre Ausbildung kennen Kieferchirurgen auch die Anwendungen des Toxins in den Kaumuskeln, zum Beispiel bei Bruxismus (Zähnepressen oder -knirschen). Wenn das bei Ihnen der Fall ist, erwähnen Sie es bei der Untersuchung." },
      { h: "So wählen Sie, wo Sie Botox in der Dominikanischen Republik machen lassen" },
      {
        checklist: {
          items: [
            { ic: "person", t: "Wer wendet es an?", d: "Fragen Sie nach Name und Fachgebiet." },
            { ic: "box", t: "Das Produkt, gut sichtbar", d: "Marke, Charge, Registrierung und Verfallsdatum." },
            { ic: "clipboard", t: "Eine Untersuchung vorab", d: "Mit Ihrer Vorgeschichte, vor der Injektion." },
            { ic: "clinic", t: "Ein geeigneter Ort", d: "Eine Arztpraxis oder Klinik, kein Salon." },
            { ic: "tag", t: "Ein angemessener Preis", d: "Seien Sie vorsichtig bei Preisen weit unter dem Üblichen." },
            { ic: "calendar", t: "Kontrolle und Nachbehandlung", d: "Fragen Sie, ob die Kontrolle nach 2 Wochen enthalten ist." },
          ],
          done: "6 von 6: bereit, sicher zu wählen",
        },
      },
      {
        doc: {
          eyebrow: "Wo Sie Botox in Las Terrenas machen lassen",
          name: "Dr. Celia Hernández Mauricio",
          role: "Kieferchirurgin · Maxilo Aesthetic Implants",
          text: "Sie wendet Botulinumtoxin Typ A nach einer Untersuchung an, in klinischer Umgebung und mit Kontrolle des Ergebnisses.",
          chips: ["Neuronox · Medytox, Südkorea", "Untersuchung vorab", "Nachbehandlung nach 2 Wochen inklusive", "RD$28,000"],
          book: "Meine Untersuchung buchen",
          more: "Behandlung ansehen",
          service: "medicina-estetica",
          slug: "botox",
        },
      },
      { h: "Häufige Fragen" },
      {
        faq: [
          { q: "Ist Botox sicher?", a: "Von einer ausgebildeten Fachperson mit einem registrierten Produkt und der richtigen Dosis angewendet, gehört es zu den am besten untersuchten ästhetischen Behandlungen. Seine Wirkung ist vorübergehend. Leichte Beschwerden wie kleine blaue Flecken oder vorübergehende Kopfschmerzen können auftreten." },
          { q: "Wer sollte kein Botox bekommen?", a: "Es wird in Schwangerschaft oder Stillzeit und bei manchen neuromuskulären Erkrankungen nicht empfohlen. Deshalb ist die Untersuchung vorab wichtig." },
          { q: "Wie lange hält es?", a: "Meist 3–4 Monate. Es variiert je nach Person, Zone und Dosis." },
          { q: "Was kostet Botox in Las Terrenas?", a: "Bei Maxilo Aesthetic Implants kostet es RD$28,000, inklusive Nachbehandlung nach 2 Wochen, und der Preis ist unabhängig von den behandelten Zonen gleich. Ein sehr niedriger Preis kann ein Warnsignal für das Produkt oder die anwendende Person sein." },
          { q: "Wird mein Gesicht starr aussehen?", a: "Das ist nicht das Ziel. Die Dosis wird so angepasst, dass die Falten milder werden und der Ausdruck natürlich bleibt." },
        ],
      },
      {
        refs: [
          { t: "Onset and Duration of AbobotulinumtoxinA for Aesthetic Use in the Upper Face: A Systematic Literature Review. J Clin Aesthet Dermatol, 2020.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7819591" },
          { t: "Botox Cosmetic FDA approval history (Drugs.com).", url: "https://www.drugs.com/history/botox-cosmetic.html" },
          { t: "Los riesgos de aplicar la medicina estética en República Dominicana. Listín Diario, 2024 (auf Spanisch).", url: "https://listindiario.com/la-republica/20240316/riesgos-aplicar-medicina-estetica-republica-dominicana_800193.html" },
        ],
      },
    ],
  },
};
