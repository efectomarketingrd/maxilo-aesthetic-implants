// DETALLE DE CADA TRATAMIENTO (páginas /servicios/[servicio]/[tratamiento]).
// Cada tratamiento está ligado al procedimiento de su servicio por la posición (index) en `procedures`.
// Textos generales redactados para revisión de la doctora.

import type { ServiceSlug } from "./content";
import type { Locale } from "./site";
import { itTreatments } from "./treatments-it";
import { deTreatments } from "./treatments-de";
import type { ArtLabel, Fact } from "@/components/TreatmentVisual";

export type CostIcon = "teeth" | "implant" | "crown" | "time";

export type TreatmentDetail = {
  summary: string;
  what: string;
  forWho: string[];
  alert?: string; // aviso destacado (por ejemplo, urgencias)
  art?: { labels: ArtLabel[]; caption?: string }; // infografía animada (components/TreatmentVisual)
  facts?: Fact[]; // datos clave bajo "¿Qué es?"
  steps: { t: string; d: string }[];
  recovery: string;
  price?: { lines: { label: string; value: string }[]; note?: string };
  cost?: { title: string; intro: string; items: { ic: CostIcon; t: string; d: string }[]; closeT: string; close: string }; // "¿De qué depende el costo?"
  care?: { expect: { ic: ExpectIcon; t: string; s: string }[]; items: { ic: CareIcon; t: string; s: string }[] }; // tarjeta "Su recuperación" (components/RecoveryCard)
  faqs: { q: string; a: string; viz?: FaqViz }[];
};

export type CareIcon = "pill" | "bowl" | "brush" | "calendar" | "band" | "pause";
export type ExpectIcon = "shield" | "leaf" | "crown" | "bed" | "moon" | "run" | "sparkle";
// gráfico bajo la respuesta: flow = pasos unidos por flecha · chips = puntos clave
export type FaqViz = { kind: "flow" | "chips"; items: { t: string; s?: string }[] };

export type Treatment = {
  service: ServiceSlug;
  index: number; // posición en services.items[].procedures
  slug: string;
  booking: { s: string; withOption: boolean }; // servicio de la agenda y si se marca el tratamiento
  pkgLink?: boolean; // muestra el enlace al paquete implantes + estadía
  guide?: { es: string; en: string }; // guía en PDF para pacientes (public/guias/<nombre>.pdf y .jpg de portada)
  es: TreatmentDetail;
  en: TreatmentDetail;
  fr: TreatmentDetail;
  it: TreatmentDetail;
  de: TreatmentDetail;
};

const base: Omit<Treatment, "it" | "de">[] = [
  // ───────── IMPLANTES Y CIRUGÍA ORAL ─────────
  {
    service: "implantes-cirugia-oral",
    index: 0,
    slug: "implantes-dentales",
    booking: { s: "implantes", withOption: false },
    pkgLink: true,
    guide: { es: "guia-implantes-dentales", en: "dental-implants-guide" },
    es: {
      summary: "Reemplace uno o varios dientes con una solución fija que se ve, se siente y funciona como un diente natural.",
      what: "Un implante dental es una pequeña pieza de titanio, compatible con el cuerpo, que se coloca en el hueso del maxilar y cumple la función de la raíz del diente. Una vez integrado al hueso, sobre él se fija una corona o una prótesis. Es la opción más estable para reponer dientes perdidos, porque no depende de los dientes vecinos ni se mueve al comer o hablar.",
      art: {
        labels: [
          { t: "Corona", s: "hecha a medida" },
          { t: "Pilar", s: "une corona e implante" },
          { t: "Implante", s: "de titanio" },
          { t: "Hueso", s: "se une al implante" },
        ],
        caption: "El implante cumple la función de la raíz: el hueso lo abraza y sobre él se fija la corona.",
      },
      facts: [
        { i: "anest", t: "Anestesia local", s: "Sin dolor durante el procedimiento" },
        { i: "titanium", t: "Titanio", s: "Material compatible con el cuerpo" },
        { i: "fixed", t: "Fijo", s: "No se mueve al comer ni al hablar" },
        { i: "crown", t: "Corona a medida", s: "Del color de sus dientes" },
      ],
      forWho: [
        "Personas a las que les falta uno o varios dientes.",
        "Quienes usan dentadura removible y desean algo fijo y cómodo.",
        "Quienes prefieren no desgastar los dientes vecinos para colocar un puente.",
        "Pacientes con buena salud general y hueso suficiente, o que puedan prepararse para ello (se evalúa en la valoración).",
      ],
      steps: [
        { t: "Valoración y estudios", d: "Traiga su radiografía panorámica el día de la consulta. La doctora evalúa su caso y su historia clínica y, con la radiografía (o una tomografía si hace falta), mide el hueso disponible para planificar cada implante." },
        { t: "Colocación del implante", d: "En una cirugía con anestesia local se coloca el implante en el hueso. Es un procedimiento preciso y, por lo general, de corta duración." },
        { t: "Integración con el hueso", d: "Durante las semanas siguientes, el hueso se une al implante. Es la etapa que le da estabilidad a largo plazo." },
        { t: "Corona definitiva", d: "Una vez integrado, se coloca la corona o prótesis final, diseñada para verse como sus dientes naturales." },
      ],
      recovery: "Las molestias suelen ser leves y se controlan con los medicamentos que indique la doctora. Es normal algo de inflamación los primeros días. Se recomienda dieta blanda, buena higiene y asistir a los controles.",
      cost: {
        title: "¿De qué depende el costo de un implante?",
        intro: "Cada caso es diferente. Estos son los factores que definen su presupuesto:",
        items: [
          { ic: "teeth", t: "Cuántos dientes", d: "Un solo implante, varios o la rehabilitación de toda la boca." },
          { ic: "implant", t: "Tipo de implante", d: "Hay implantes convencionales y otros personalizados." },
          { ic: "crown", t: "Material de la prótesis", d: "El material del diente o la prótesis que se confecciona sobre el implante." },
          { ic: "time", t: "Tiempo del tratamiento", d: "Por etapas o en un solo paso, según lo que usted prefiera." },
        ],
        closeT: "Usted elige",
        close: "En la valoración, la doctora le explica todas las opciones con su costo y usted decide la que mejor se adapta a su presupuesto.",
      },
      care: {
        expect: [
          { ic: "shield", t: "Durante el procedimiento", s: "Con anestesia local, no debe sentir dolor." },
          { ic: "leaf", t: "Primeros días", s: "Molestias leves y algo de inflamación, que se controlan con los medicamentos indicados." },
          { ic: "crown", t: "Con el tiempo", s: "El hueso se une al implante y se coloca su corona definitiva." },
        ],
        items: [
          { ic: "pill", t: "Medicamentos", s: "Los que indique la doctora" },
          { ic: "bowl", t: "Dieta blanda", s: "Alimentos suaves" },
          { ic: "brush", t: "Buena higiene", s: "Para cuidar la zona" },
          { ic: "calendar", t: "Controles", s: "Asista a sus revisiones" },
        ],
      },
      faqs: [
        { q: "¿Cuánto cuesta un implante dental?", a: "Depende de su caso. En la valoración, la doctora le presenta las opciones con su costo y usted elige la que mejor se adapte a su presupuesto.", viz: { kind: "chips", items: [{ t: "Cuántos dientes" }, { t: "Tipo de implante" }, { t: "Material" }, { t: "Tiempo" }] } },
        { q: "¿Qué se necesita en la primera consulta?", a: "Una radiografía panorámica. Hágasela antes y tráigala el día de su consulta, para que la doctora evalúe su caso con detalle. Traiga también otros estudios que tenga y la lista de los medicamentos que toma.", viz: { kind: "flow", items: [{ t: "Antes de la consulta", s: "Hágase la radiografía panorámica" }, { t: "El día de la consulta", s: "Entréguela a la doctora" }] } },
        { q: "¿La colocación duele?", a: "No durante el procedimiento, porque se realiza con anestesia local. Después puede haber molestias leves, que se controlan con medicamentos.", viz: { kind: "flow", items: [{ t: "Durante", s: "Sin dolor, con anestesia local" }, { t: "Después", s: "Molestias leves, con medicamentos" }] } },
        { q: "¿Cuánto dura un implante?", a: "Con buena higiene, controles periódicos y hábitos saludables, un implante puede durar muchos años.", viz: { kind: "chips", items: [{ t: "Buena higiene" }, { t: "Controles periódicos" }, { t: "Hábitos saludables" }] } },
        { q: "¿Qué pasa si no tengo suficiente hueso?", a: "La doctora lo evalúa en la valoración y le explicará las opciones disponibles para su caso.", viz: { kind: "flow", items: [{ t: "Valoración", s: "Se mide el hueso disponible" }, { t: "Opciones", s: "Para su caso" }] } },
        { q: "¿Puedo hacerme el tratamiento si vengo del extranjero?", a: "Sí. Coordinamos las citas para aprovechar su estadía. También ofrecemos un paquete de implantes con hospedaje.", viz: { kind: "chips", items: [{ t: "Citas según su estadía" }, { t: "Paquete con hospedaje" }] } },
      ],
    },
    en: {
      summary: "Replace one or more teeth with a fixed solution that looks, feels and works like a natural tooth.",
      what: "A dental implant is a small, biocompatible titanium post placed in the jawbone that works as the root of a tooth. Once it has bonded with the bone, a crown or prosthesis is fixed on top. It is the most stable way to replace missing teeth, because it does not rely on neighboring teeth and does not move when you eat or speak.",
      art: {
        labels: [
          { t: "Crown", s: "custom-made" },
          { t: "Abutment", s: "joins crown and implant" },
          { t: "Implant", s: "titanium" },
          { t: "Bone", s: "bonds to the implant" },
        ],
        caption: "The implant works as the root: the bone grows around it and the crown is fixed on top.",
      },
      facts: [
        { i: "anest", t: "Local anesthesia", s: "No pain during the procedure" },
        { i: "titanium", t: "Titanium", s: "A biocompatible material" },
        { i: "fixed", t: "Fixed", s: "Does not move when eating or speaking" },
        { i: "crown", t: "Custom crown", s: "Matched to your teeth" },
      ],
      forWho: [
        "People missing one or more teeth.",
        "Those who wear removable dentures and want something fixed and comfortable.",
        "Those who prefer not to grind down neighboring teeth for a bridge.",
        "Patients in good general health with enough bone, or who can be prepared for it (assessed at the consultation).",
      ],
      steps: [
        { t: "Assessment and imaging", d: "Bring your panoramic X-ray on the day of your consultation. The doctor assesses your case and medical history and, with the X-ray (or a CT scan if needed), measures the available bone to plan each implant." },
        { t: "Implant placement", d: "The implant is placed in the bone under local anesthesia. It is a precise and usually short procedure." },
        { t: "Bonding with the bone", d: "Over the following weeks, the bone fuses with the implant. This stage gives it long-term stability." },
        { t: "Final crown", d: "Once integrated, the final crown or prosthesis is placed, designed to look like your natural teeth." },
      ],
      recovery: "Discomfort is usually mild and controlled with the medication the doctor prescribes. Some swelling during the first days is normal. A soft diet, good hygiene and attending follow-ups are recommended.",
      cost: {
        title: "What determines the cost of an implant?",
        intro: "Every case is different. These are the factors that shape your budget:",
        items: [
          { ic: "teeth", t: "How many teeth", d: "A single implant, several, or a full-mouth restoration." },
          { ic: "implant", t: "Type of implant", d: "There are conventional implants and custom ones." },
          { ic: "crown", t: "Prosthesis material", d: "The material of the tooth or prosthesis made to sit on the implant." },
          { ic: "time", t: "Treatment timing", d: "In stages or in a single step, depending on what you prefer." },
        ],
        closeT: "You choose",
        close: "At the consultation, the doctor explains every option and its cost, and you decide which one best fits your budget.",
      },
      care: {
        expect: [
          { ic: "shield", t: "During the procedure", s: "With local anesthesia, you should not feel pain." },
          { ic: "leaf", t: "First days", s: "Mild discomfort and some swelling, controlled with the prescribed medication." },
          { ic: "crown", t: "Over time", s: "The bone bonds with the implant and your final crown is placed." },
        ],
        items: [
          { ic: "pill", t: "Medication", s: "As prescribed by the doctor" },
          { ic: "bowl", t: "Soft diet", s: "Gentle foods" },
          { ic: "brush", t: "Good hygiene", s: "To care for the area" },
          { ic: "calendar", t: "Follow-ups", s: "Attend your check-ups" },
        ],
      },
      faqs: [
        { q: "How much does a dental implant cost?", a: "It depends on your case. At the consultation, the doctor presents the options and their cost, and you choose the one that best fits your budget.", viz: { kind: "chips", items: [{ t: "How many teeth" }, { t: "Type of implant" }, { t: "Material" }, { t: "Timing" }] } },
        { q: "What do I need for the first consultation?", a: "A panoramic X-ray. Have it taken beforehand and bring it on the day of your consultation, so the doctor can assess your case in detail. Also bring any other studies you have and a list of the medications you take.", viz: { kind: "flow", items: [{ t: "Before the consultation", s: "Have your panoramic X-ray taken" }, { t: "On consultation day", s: "Hand it to the doctor" }] } },
        { q: "Does placement hurt?", a: "Not during the procedure, because it is done under local anesthesia. Afterwards there may be mild discomfort, controlled with medication.", viz: { kind: "flow", items: [{ t: "During", s: "No pain, local anesthesia" }, { t: "After", s: "Mild discomfort, medication" }] } },
        { q: "How long does an implant last?", a: "With good hygiene, regular check-ups and healthy habits, an implant can last many years.", viz: { kind: "chips", items: [{ t: "Good hygiene" }, { t: "Regular check-ups" }, { t: "Healthy habits" }] } },
        { q: "What if I don't have enough bone?", a: "The doctor assesses this at the consultation and will explain the options available for your case.", viz: { kind: "flow", items: [{ t: "Assessment", s: "Available bone is measured" }, { t: "Options", s: "For your case" }] } },
        { q: "Can I have treatment if I'm visiting from abroad?", a: "Yes. We schedule appointments to make the most of your stay, and we also offer an implants package with accommodation.", viz: { kind: "chips", items: [{ t: "Appointments around your stay" }, { t: "Package with accommodation" }] } },
      ],
    },
    fr: {
      summary: "Remplacez une ou plusieurs dents par une solution fixe qui ressemble à une dent naturelle, se ressent et fonctionne comme elle.",
      what: "Un implant dentaire est un petit pilier en titane biocompatible placé dans l'os de la mâchoire, qui joue le rôle de racine de la dent. Une fois lié à l'os, on y fixe une couronne ou une prothèse. C'est la façon la plus stable de remplacer des dents manquantes, car il ne dépend pas des dents voisines et ne bouge pas quand vous mangez ou parlez.",
      art: {
        labels: [
          { t: "Couronne", s: "custom-made" },
          { t: "Pilier", s: "relie couronne et implant" },
          { t: "Implant", s: "titanium" },
          { t: "Os", s: "se lie à l'implant" },
        ],
        caption: "L'implant fait office de racine : l'os se forme autour et la couronne se fixe dessus.",
      },
      facts: [
        { i: "anest", t: "Anesthésie locale", s: "Aucune douleur pendant l'intervention" },
        { i: "titanium", t: "Titane", s: "Un matériau biocompatible" },
        { i: "fixed", t: "Fixe", s: "Ne bouge pas en mangeant ni en parlant" },
        { i: "crown", t: "Couronne sur mesure", s: "Assortie à vos dents" },
      ],
      forWho: [
        "Les personnes à qui il manque une ou plusieurs dents.",
        "Celles qui portent un dentier amovible et veulent une solution fixe et confortable.",
        "Celles qui préfèrent ne pas limer les dents voisines pour un bridge.",
        "Les patients en bonne santé générale avec assez d'os, ou chez qui on peut le préparer (évalué en consultation).",
      ],
      steps: [
        { t: "Évaluation et examens", d: "Apportez votre radiographie panoramique le jour de la consultation. La docteure évalue votre cas et vos antécédents et, avec la radiographie (ou un scanner si besoin), mesure l'os disponible pour planifier chaque implant." },
        { t: "Pose de l'implant", d: "L'implant est placé dans l'os sous anesthésie locale. C'est une intervention précise et généralement courte." },
        { t: "Intégration à l'os", d: "Au cours des semaines suivantes, l'os fusionne avec l'implant. Cette étape lui donne sa stabilité à long terme." },
        { t: "Couronne définitive", d: "Une fois l'implant intégré, on pose la couronne ou la prothèse définitive, conçue pour ressembler à vos dents naturelles." },
      ],
      recovery: "La gêne est généralement légère et se contrôle avec les médicaments prescrits par la docteure. Un peu de gonflement les premiers jours est normal. Une alimentation molle, une bonne hygiène et le respect des contrôles sont recommandés.",
      cost: {
        title: "De quoi dépend le coût d'un implant ?",
        intro: "Chaque cas est différent. Voici les facteurs qui déterminent votre budget :",
        items: [
          { ic: "teeth", t: "Combien de dents", d: "Un seul implant, plusieurs ou une restauration complète." },
          { ic: "implant", t: "Type d'implant", d: "Il existe des implants conventionnels et des implants sur mesure." },
          { ic: "crown", t: "Matériau de la prothèse", d: "Le matériau de la dent ou de la prothèse posée sur l'implant." },
          { ic: "time", t: "Durée du traitement", d: "En plusieurs étapes ou en une seule, selon votre préférence." },
        ],
        closeT: "C'est vous qui choisissez",
        close: "En consultation, la docteure vous explique chaque option et son coût, et vous décidez celle qui convient le mieux à votre budget.",
      },
      care: {
        expect: [
          { ic: "shield", t: "Pendant l'intervention", s: "Avec l'anesthésie locale, vous ne devriez pas avoir mal." },
          { ic: "leaf", t: "Premiers jours", s: "Une gêne légère et un peu de gonflement, contrôlés avec les médicaments prescrits." },
          { ic: "crown", t: "Avec le temps", s: "L'os se lie à l'implant et votre couronne définitive est posée." },
        ],
        items: [
          { ic: "pill", t: "Médicaments", s: "Selon la prescription de la docteure" },
          { ic: "bowl", t: "Alimentation molle", s: "Des aliments doux" },
          { ic: "brush", t: "Bonne hygiène", s: "Pour prendre soin de la zone" },
          { ic: "calendar", t: "Contrôles", s: "Venez à vos rendez-vous de suivi" },
        ],
      },
      faqs: [
        { q: "Combien coûte un implant dentaire ?", a: "Cela dépend de votre cas. En consultation, la docteure vous présente les options et leur coût, et vous choisissez celle qui convient le mieux à votre budget.", viz: { kind: "chips", items: [{ t: "Combien de dents" }, { t: "Type d'implant" }, { t: "Matériau" }, { t: "Délais" }] } },
        { q: "Que faut-il pour la première consultation ?", a: "Une radiographie panoramique. Faites-la avant et apportez-la le jour de la consultation, pour que la docteure puisse évaluer votre cas en détail. Apportez aussi vos autres examens et la liste des médicaments que vous prenez.", viz: { kind: "flow", items: [{ t: "Avant la consultation", s: "Faites votre radiographie panoramique" }, { t: "Le jour de la consultation", s: "Remettez-la à la docteure" }] } },
        { q: "La pose fait-elle mal ?", a: "Pas pendant l'intervention, car elle se fait sous anesthésie locale. Ensuite, il peut y avoir une gêne légère, contrôlée avec des médicaments.", viz: { kind: "flow", items: [{ t: "Pendant", s: "Sans douleur, anesthésie locale" }, { t: "Après", s: "Gêne légère, médicaments" }] } },
        { q: "Combien de temps dure un implant ?", a: "Avec une bonne hygiène, des contrôles réguliers et de bonnes habitudes, un implant peut durer de nombreuses années.", viz: { kind: "chips", items: [{ t: "Bonne hygiène" }, { t: "Contrôles réguliers" }, { t: "Bonnes habitudes" }] } },
        { q: "Et si je n'ai pas assez d'os ?", a: "La docteure l'évalue en consultation et vous expliquera les options possibles pour votre cas.", viz: { kind: "flow", items: [{ t: "Évaluation", s: "On mesure l'os disponible" }, { t: "Options", s: "Pour votre cas" }] } },
        { q: "Puis-je me faire soigner si je viens de l'étranger ?", a: "Oui. Nous organisons les rendez-vous pour profiter au mieux de votre séjour, et nous proposons aussi un forfait implants avec hébergement.", viz: { kind: "chips", items: [{ t: "Rendez-vous adaptés à votre séjour" }, { t: "Forfait avec hébergement" }] } },
      ],
    },
  },
  {
    service: "implantes-cirugia-oral",
    index: 1,
    slug: "extraccion-cordales",
    booking: { s: "cirugia-oral", withOption: true },
    es: {
      summary: "Retiro seguro de las cordales o muelas del juicio que causan dolor, infecciones o falta de espacio.",
      what: "Los terceros molares, conocidos como cordales o muelas del juicio, son los últimos dientes en salir, generalmente entre los 17 y los 25 años. Con frecuencia no tienen espacio suficiente y quedan atrapados en el hueso o salen torcidos, lo que puede causar dolor, inflamación, infecciones o daños en el molar vecino. La extracción quirúrgica los retira de forma controlada.",
      art: {
        labels: [
          { t: "Segundo molar", s: "el diente vecino" },
          { t: "Presión", s: "dolor e inflamación" },
          { t: "Cordal", s: "atrapada, sin espacio" },
          { t: "Hueso", s: "la sostiene inclinada" },
        ],
        caption: "Cuando la cordal no tiene espacio, empuja al molar vecino. Al retirarla, desaparece la presión.",
      },
      facts: [
        { i: "anest", t: "Anestesia local", s: "Sin dolor durante la extracción" },
        { i: "xray", t: "Radiografía previa", s: "Para planificar cada cordal" },
        { i: "home", t: "Ambulatorio", s: "Se va a casa el mismo día" },
        { i: "tag", t: "Desde RD$7,000", s: "Por cordal, si se extraen las 4" },
      ],
      forWho: [
        "Dolor o presión en el fondo de la boca.",
        "Inflamación o infecciones repetidas de la encía alrededor de la cordal.",
        "Cordales que no tienen espacio para salir o que salen torcidas.",
        "Caries o daño en el molar de al lado.",
        "Indicación de su odontólogo u ortodoncista.",
      ],
      steps: [
        { t: "Valoración y radiografía", d: "La doctora revisa la posición de cada cordal con una radiografía para planificar la extracción." },
        { t: "Extracción", d: "Se realiza con anestesia local. Según la posición de la cordal, puede ser una extracción simple o quirúrgica." },
        { t: "Indicaciones y control", d: "Se le explican los cuidados en casa y se programa un control para revisar la cicatrización." },
      ],
      recovery: "Es normal tener inflamación y molestias durante 2 o 3 días. Ayudan el frío local las primeras horas, la dieta blanda, el reposo relativo y seguir las indicaciones de la doctora. La mayoría de las personas retoma sus actividades en pocos días.",
      price: {
        lines: [
          { label: "1 cordal", value: "RD$10,000" },
          { label: "2 o 3 cordales", value: "RD$8,500 c/u" },
          { label: "Las 4 cordales", value: "RD$7,000 c/u (RD$28,000)" },
        ],
        note: "Si ya le indicaron la extracción, puede agendar directamente como procedimiento: no paga consulta.",
      },
      faqs: [
        { q: "¿Qué se necesita en la primera consulta?", a: "Una radiografía panorámica. Hágasela antes y tráigala el día de su consulta, para que la doctora evalúe su caso con detalle. Traiga también otros estudios que tenga y la lista de los medicamentos que toma.", viz: { kind: "flow", items: [{ t: "Antes de la consulta", s: "Hágase la radiografía panorámica" }, { t: "El día de la consulta", s: "Entréguela a la doctora" }] } },
        { q: "¿Se pueden sacar las 4 cordales a la vez?", a: "En muchos casos sí. La doctora lo decide en la valoración según la posición de cada una y su salud general." },
        { q: "¿Cuánto tiempo de reposo necesito?", a: "Por lo general, 2 o 3 días de cuidados en casa. Depende de cuántas cordales se extraigan y de su posición." },
        { q: "¿Es obligatorio sacarlas si no duelen?", a: "No siempre. Si están bien posicionadas y no causan problemas, pueden quedarse. La valoración lo determina." },
      ],
    },
    en: {
      summary: "Safe removal of wisdom teeth that cause pain, infection or crowding.",
      what: "Third molars, known as wisdom teeth, are the last teeth to come in, usually between ages 17 and 25. They often lack space and stay trapped in the bone or grow in crooked, which can cause pain, swelling, infection or damage to the neighboring molar. Surgical extraction removes them in a controlled way.",
      art: {
        labels: [
          { t: "Second molar", s: "the neighboring tooth" },
          { t: "Pressure", s: "pain and swelling" },
          { t: "Wisdom tooth", s: "trapped, no room" },
          { t: "Bone", s: "holds it at an angle" },
        ],
        caption: "When a wisdom tooth has no room, it pushes on the neighboring molar. Removing it relieves the pressure.",
      },
      facts: [
        { i: "anest", t: "Local anesthesia", s: "No pain during the extraction" },
        { i: "xray", t: "X-ray first", s: "To plan each tooth" },
        { i: "home", t: "Outpatient", s: "You go home the same day" },
        { i: "tag", t: "From RD$7,000", s: "Per tooth, when all 4 are removed" },
      ],
      forWho: [
        "Pain or pressure at the back of the mouth.",
        "Repeated swelling or infection of the gum around the wisdom tooth.",
        "Wisdom teeth with no room to come in, or coming in crooked.",
        "Decay or damage to the neighboring molar.",
        "Recommendation from your dentist or orthodontist.",
      ],
      steps: [
        { t: "Assessment and X-ray", d: "The doctor checks the position of each wisdom tooth with an X-ray to plan the extraction." },
        { t: "Extraction", d: "Done under local anesthesia. Depending on the position, it may be a simple or surgical extraction." },
        { t: "Instructions and follow-up", d: "You receive home-care instructions and a follow-up visit is scheduled to check healing." },
      ],
      recovery: "Swelling and discomfort for 2 or 3 days are normal. Cold compresses in the first hours, a soft diet, relative rest and following the doctor's instructions help. Most people return to their activities within a few days.",
      price: {
        lines: [
          { label: "1 wisdom tooth", value: "RD$10,000" },
          { label: "2 or 3 wisdom teeth", value: "RD$8,500 each" },
          { label: "All 4 wisdom teeth", value: "RD$7,000 each (RD$28,000)" },
        ],
        note: "If the extraction has already been recommended, you can book it directly as a procedure: no consultation fee.",
      },
      faqs: [
        { q: "What do I need for the first consultation?", a: "A panoramic X-ray. Have it taken beforehand and bring it on the day of your consultation, so the doctor can assess your case in detail. Also bring any other studies you have and a list of the medications you take.", viz: { kind: "flow", items: [{ t: "Before the consultation", s: "Have your panoramic X-ray taken" }, { t: "On consultation day", s: "Hand it to the doctor" }] } },
        { q: "Can all 4 wisdom teeth be removed at once?", a: "In many cases, yes. The doctor decides at the assessment based on each tooth's position and your general health." },
        { q: "How much rest will I need?", a: "Usually 2 or 3 days of home care, depending on how many teeth are removed and their position." },
        { q: "Do they have to come out if they don't hurt?", a: "Not always. If they are well positioned and cause no problems, they can stay. The assessment determines this." },
      ],
    },
    fr: {
      summary: "Retrait sûr des dents de sagesse qui causent douleur, infection ou encombrement.",
      what: "Les troisièmes molaires, appelées dents de sagesse, sont les dernières dents à pousser, en général entre 17 et 25 ans. Elles manquent souvent de place et restent coincées dans l'os ou poussent de travers, ce qui peut causer douleur, gonflement, infection ou abîmer la molaire voisine. L'extraction chirurgicale les retire de façon contrôlée.",
      art: {
        labels: [
          { t: "Deuxième molaire", s: "la dent voisine" },
          { t: "Pression", s: "douleur et gonflement" },
          { t: "Dent de sagesse", s: "coincée, sans place" },
          { t: "Os", s: "la maintient inclinée" },
        ],
        caption: "Quand une dent de sagesse n'a pas de place, elle pousse sur la molaire voisine. La retirer soulage la pression.",
      },
      facts: [
        { i: "anest", t: "Anesthésie locale", s: "Aucune douleur pendant l'extraction" },
        { i: "xray", t: "Radiographie d'abord", s: "Pour planifier chaque dent" },
        { i: "home", t: "En ambulatoire", s: "Vous rentrez chez vous le jour même" },
        { i: "tag", t: "À partir de RD$7,000", s: "Par dent, quand on retire les 4" },
      ],
      forWho: [
        "Douleur ou pression au fond de la bouche.",
        "Gonflement ou infection répétés de la gencive autour de la dent de sagesse.",
        "Dents de sagesse sans place pour sortir, ou qui poussent de travers.",
        "Carie ou dommage sur la molaire voisine.",
        "Recommandation de votre dentiste ou orthodontiste.",
      ],
      steps: [
        { t: "Évaluation et radiographie", d: "La docteure vérifie la position de chaque dent de sagesse sur une radiographie pour planifier l'extraction." },
        { t: "Extraction", d: "Réalisée sous anesthésie locale. Selon la position, l'extraction peut être simple ou chirurgicale." },
        { t: "Consignes et suivi", d: "Vous recevez des consignes de soins à domicile et une visite de contrôle est prévue pour vérifier la cicatrisation." },
      ],
      recovery: "Un gonflement et une gêne pendant 2 ou 3 jours sont normaux. Des compresses froides les premières heures, une alimentation molle, un repos relatif et le respect des consignes de la docteure aident. La plupart des gens reprennent leurs activités en quelques jours.",
      price: {
        lines: [
          { label: "1 dent de sagesse", value: "RD$10,000" },
          { label: "2 ou 3 dents de sagesse", value: "RD$8,500 chacune" },
          { label: "Les 4 dents de sagesse", value: "RD$7,000 chacune (RD$28,000)" },
        ],
        note: "Si l'extraction vous a déjà été recommandée, vous pouvez la réserver directement comme intervention : sans frais de consultation.",
      },
      faqs: [
        { q: "Que faut-il pour la première consultation ?", a: "Une radiographie panoramique. Faites-la avant et apportez-la le jour de la consultation, pour que la docteure puisse évaluer votre cas en détail. Apportez aussi vos autres examens et la liste des médicaments que vous prenez.", viz: { kind: "flow", items: [{ t: "Avant la consultation", s: "Faites votre radiographie panoramique" }, { t: "Le jour de la consultation", s: "Remettez-la à la docteure" }] } },
        { q: "Peut-on retirer les 4 dents de sagesse en une fois ?", a: "Dans bien des cas, oui. La docteure décide lors de l'évaluation selon la position de chaque dent et votre état de santé général." },
        { q: "Combien de repos me faudra-t-il ?", a: "En général 2 ou 3 jours de soins à la maison, selon le nombre de dents retirées et leur position." },
        { q: "Faut-il les retirer si elles ne font pas mal ?", a: "Pas toujours. Si elles sont bien placées et ne posent pas de problème, elles peuvent rester. L'évaluation permet de le déterminer." },
      ],
    },
  },
  {
    service: "implantes-cirugia-oral",
    index: 2,
    slug: "cirugia-oral-maxilofacial",
    booking: { s: "cirugia-oral", withOption: true },
    es: {
      summary: "Tratamiento quirúrgico de problemas de la boca, los maxilares y la cara, realizado por una cirujana especialista.",
      what: "La cirugía oral y maxilofacial es la especialidad que trata quirúrgicamente las enfermedades, lesiones y alteraciones de la boca, los maxilares y la cara. Incluye procedimientos como la extracción de dientes retenidos (por ejemplo, caninos), el tratamiento de quistes y lesiones de la boca, la corrección de frenillos, la preparación del hueso para prótesis o implantes, y la valoración de alteraciones de la mordida, entre otros.",
      art: {
        labels: [
          { t: "Articulación", s: "abrir y cerrar la boca" },
          { t: "Maxilar", s: "hueso superior" },
          { t: "Boca y encías", s: "quistes, lesiones, frenillos" },
          { t: "Mandíbula", s: "hueso inferior y mordida" },
        ],
        caption: "Una sola especialista para la boca, los maxilares y la cara.",
      },
      facts: [
        { i: "xray", t: "Estudios", s: "Radiografía o tomografía según el caso" },
        { i: "plan", t: "Plan claro", s: "Le explicamos opciones y tiempos" },
        { i: "anest", t: "Anestesia", s: "Adecuada a cada procedimiento" },
        { i: "follow", t: "Seguimiento", s: "Controles hasta su recuperación" },
      ],
      forWho: [
        "Pacientes referidos por su odontólogo para un procedimiento quirúrgico.",
        "Dientes retenidos que no han salido, como los caninos.",
        "Lesiones, quistes o bultos en la boca o los maxilares.",
        "Frenillos que dificultan el habla, la higiene o el uso de prótesis.",
        "Alteraciones de la mordida o de los maxilares que requieren valoración.",
      ],
      steps: [
        { t: "Valoración especializada", d: "La doctora evalúa su caso, revisa los estudios necesarios y le explica las opciones de tratamiento." },
        { t: "Plan quirúrgico", d: "Se define el procedimiento, el tipo de anestesia y los cuidados previos, adaptados a su caso." },
        { t: "Procedimiento", d: "Se realiza en el centro con las medidas de seguridad y comodidad adecuadas." },
        { t: "Seguimiento", d: "Controles posteriores para asegurar una buena recuperación." },
      ],
      recovery: "La recuperación depende del procedimiento. La doctora le indicará los cuidados, la medicación y el tiempo estimado de reposo para su caso.",
      faqs: [
        { q: "¿Qué se necesita en la primera consulta?", a: "Una radiografía panorámica. Hágasela antes y tráigala el día de su consulta, para que la doctora evalúe su caso con detalle. Traiga también otros estudios que tenga y la lista de los medicamentos que toma.", viz: { kind: "flow", items: [{ t: "Antes de la consulta", s: "Hágase la radiografía panorámica" }, { t: "El día de la consulta", s: "Entréguela a la doctora" }] } },
        { q: "¿Necesito una referencia de mi odontólogo?", a: "No es obligatorio. Puede agendar una consulta directamente y la doctora evaluará su caso." },
        { q: "¿Cuánto cuesta?", a: "Depende del procedimiento. Después de la valoración, el centro le confirmará el costo de su tratamiento." },
      ],
    },
    en: {
      summary: "Surgical treatment of problems of the mouth, jaws and face, performed by a specialist surgeon.",
      what: "Oral and maxillofacial surgery is the specialty that surgically treats diseases, injuries and conditions of the mouth, jaws and face. It includes procedures such as removing impacted teeth (for example, canines), treating cysts and lesions of the mouth, correcting frenulums, preparing the bone for prostheses or implants, and assessing bite problems, among others.",
      art: {
        labels: [
          { t: "Jaw joint", s: "opening and closing" },
          { t: "Upper jaw", s: "maxilla" },
          { t: "Mouth and gums", s: "cysts, lesions, frenulum" },
          { t: "Lower jaw", s: "mandible and bite" },
        ],
        caption: "One specialist for the mouth, the jaws and the face.",
      },
      facts: [
        { i: "xray", t: "Imaging", s: "X-ray or CT scan as needed" },
        { i: "plan", t: "Clear plan", s: "We explain options and timing" },
        { i: "anest", t: "Anesthesia", s: "Suited to each procedure" },
        { i: "follow", t: "Follow-up", s: "Check-ups until you recover" },
      ],
      forWho: [
        "Patients referred by their dentist for a surgical procedure.",
        "Impacted teeth that have not come in, such as canines.",
        "Lesions, cysts or lumps in the mouth or jaws.",
        "Frenulums that affect speech, hygiene or the use of prostheses.",
        "Bite or jaw problems that need assessment.",
      ],
      steps: [
        { t: "Specialist assessment", d: "The doctor evaluates your case, reviews the necessary studies and explains the treatment options." },
        { t: "Surgical plan", d: "The procedure, type of anesthesia and preparation are defined for your case." },
        { t: "Procedure", d: "Performed at the clinic with appropriate safety and comfort measures." },
        { t: "Follow-up", d: "Follow-up visits to ensure a good recovery." },
      ],
      recovery: "Recovery depends on the procedure. The doctor will tell you the care, medication and estimated rest time for your case.",
      faqs: [
        { q: "What do I need for the first consultation?", a: "A panoramic X-ray. Have it taken beforehand and bring it on the day of your consultation, so the doctor can assess your case in detail. Also bring any other studies you have and a list of the medications you take.", viz: { kind: "flow", items: [{ t: "Before the consultation", s: "Have your panoramic X-ray taken" }, { t: "On consultation day", s: "Hand it to the doctor" }] } },
        { q: "Do I need a referral from my dentist?", a: "It is not required. You can book a consultation directly and the doctor will assess your case." },
        { q: "How much does it cost?", a: "It depends on the procedure. After the assessment, the clinic will confirm the cost of your treatment." },
      ],
    },
    fr: {
      summary: "Traitement chirurgical des problèmes de la bouche, des mâchoires et du visage, réalisé par une chirurgienne spécialiste.",
      what: "La chirurgie buccale et maxillo-faciale est la spécialité qui traite chirurgicalement les maladies, blessures et affections de la bouche, des mâchoires et du visage. Elle comprend des interventions comme le retrait de dents incluses (par exemple les canines), le traitement des kystes et lésions de la bouche, la correction des freins, la préparation de l'os pour des prothèses ou des implants et l'évaluation des problèmes d'occlusion, entre autres.",
      art: {
        labels: [
          { t: "Articulation", s: "ouvrir, fermer" },
          { t: "Maxillaire", s: "en haut" },
          { t: "Bouche", s: "kystes, freins" },
          { t: "Mandibule", s: "occlusion" },
        ],
        caption: "Une spécialiste pour la bouche, les mâchoires et le visage.",
      },
      facts: [
        { i: "xray", t: "Imagerie", s: "Radiographie ou scanner selon le besoin" },
        { i: "plan", t: "Un plan clair", s: "Nous expliquons options et délais" },
        { i: "anest", t: "Anesthésie", s: "Adaptée à chaque intervention" },
        { i: "follow", t: "Suivi", s: "Des contrôles jusqu'à votre rétablissement" },
      ],
      forWho: [
        "Les patients adressés par leur dentiste pour une intervention chirurgicale.",
        "Les dents incluses qui ne sont pas sorties, comme les canines.",
        "Les lésions, kystes ou bosses dans la bouche ou les mâchoires.",
        "Les freins qui gênent la parole, l'hygiène ou le port de prothèses.",
        "Les problèmes d'occlusion ou de mâchoire à évaluer.",
      ],
      steps: [
        { t: "Évaluation spécialisée", d: "La docteure évalue votre cas, examine les examens nécessaires et vous explique les options de traitement." },
        { t: "Plan chirurgical", d: "L'intervention, le type d'anesthésie et la préparation sont définis pour votre cas." },
        { t: "Intervention", d: "Réalisée à la clinique avec les mesures de sécurité et de confort adaptées." },
        { t: "Suivi", d: "Des visites de contrôle pour assurer une bonne récupération." },
      ],
      recovery: "La récupération dépend de l'intervention. La docteure vous indiquera les soins, les médicaments et le temps de repos estimé pour votre cas.",
      faqs: [
        { q: "Que faut-il pour la première consultation ?", a: "Une radiographie panoramique. Faites-la avant et apportez-la le jour de la consultation, pour que la docteure puisse évaluer votre cas en détail. Apportez aussi vos autres examens et la liste des médicaments que vous prenez.", viz: { kind: "flow", items: [{ t: "Avant la consultation", s: "Faites votre radiographie panoramique" }, { t: "Le jour de la consultation", s: "Remettez-la à la docteure" }] } },
        { q: "Ai-je besoin d'une lettre de mon dentiste ?", a: "Ce n'est pas obligatoire. Vous pouvez réserver une consultation directement et la docteure évaluera votre cas." },
        { q: "Combien ça coûte ?", a: "Cela dépend de l'intervention. Après l'évaluation, la clinique vous confirmera le coût de votre traitement." },
      ],
    },
  },
  // ───────── CIRUGÍA ESTÉTICA FACIAL ─────────
  {
    service: "implantes-cirugia-oral",
    index: 3,
    slug: "frenilectomia-labial",
    booking: { s: "cirugia-oral", withOption: true },
    es: {
      summary: "Corrección del frenillo del labio superior o inferior cuando es grueso, corto o está muy pegado a la encía.",
      what: "El frenillo labial es el pliegue de tejido que une el labio con la encía. Cuando es grueso, corto o se inserta muy cerca de los dientes, puede separar los dientes de adelante, tirar de la encía o dificultar la higiene y el movimiento del labio. La frenilectomía labial lo libera o lo retira en una cirugía breve con anestesia local. Se puede realizar en el frenillo superior o en el inferior.",
      art: {
        labels: [
          { t: "Labio", s: "se mueve con libertad" },
          { t: "Frenillo", s: "banda que tira" },
          { t: "Encía", s: "entre los dientes" },
          { t: "Liberación", s: "con anestesia local" },
        ],
        caption: "El frenillo grueso tira de la encía y separa los dientes. Al liberarlo, el labio y la encía quedan libres.",
      },
      facts: [
        { i: "anest", t: "Anestesia local", s: "Sin dolor durante el procedimiento" },
        { i: "time", t: "Cirugía breve", s: "Se realiza en el consultorio" },
        { i: "home", t: "Ambulatorio", s: "Se va a casa el mismo día" },
        { i: "tag", t: "RD$15,000", s: "Por frenillo, superior o inferior" },
      ],
      forWho: [
        "Separación entre los dientes de adelante relacionada con el frenillo.",
        "Frenillo que tira de la encía o la hace retroceder.",
        "Dificultad para mover el labio o para limpiar bien la zona.",
        "Indicación de su odontólogo u ortodoncista, por ejemplo antes o después de la ortodoncia.",
      ],
      steps: [
        { t: "Valoración", d: "La doctora evalúa el frenillo, la encía y los dientes, y le indica si conviene tratar el superior, el inferior o ambos." },
        { t: "Frenilectomía", d: "Con anestesia local se libera o retira el frenillo y la zona se cierra con puntos finos." },
        { t: "Indicaciones y control", d: "Se le explican los cuidados en casa y se programa un control para revisar la cicatrización." },
      ],
      recovery: "Las molestias suelen ser leves los primeros días y se controlan con los medicamentos que indique la doctora. Se recomienda dieta blanda, buena higiene y evitar estirar el labio mientras cicatriza.",
      care: {
        expect: [
          { ic: "shield", t: "Durante el procedimiento", s: "Con anestesia local, no debe sentir dolor." },
          { ic: "leaf", t: "Primeros días", s: "Molestias leves y algo de inflamación, que se controlan con los medicamentos indicados." },
          { ic: "crown", t: "Con el tiempo", s: "La zona cicatriza y el movimiento queda libre." },
        ],
        items: [
          { ic: "pill", t: "Medicamentos", s: "Los que indique la doctora" },
          { ic: "bowl", t: "Dieta blanda", s: "Alimentos suaves" },
          { ic: "brush", t: "Buena higiene", s: "Para cuidar la zona" },
          { ic: "calendar", t: "Controles", s: "Asista a su revisión" },
        ],
      },
      price: {
        lines: [
          { label: "Frenillo superior", value: "RD$15,000" },
          { label: "Frenillo inferior", value: "RD$15,000" },
        ],
        note: "Precio por frenillo, con anestesia local. Si ya le indicaron la frenilectomía, puede agendarla directamente como procedimiento.",
      },
      faqs: [
        { q: "¿Duele?", a: "No durante el procedimiento, porque se realiza con anestesia local. Después puede haber molestias leves, que se controlan con medicamentos.", viz: { kind: "flow", items: [{ t: "Durante", s: "Sin dolor, con anestesia local" }, { t: "Después", s: "Molestias leves, con medicamentos" }] } },
        { q: "¿Necesito radiografía?", a: "No. El frenillo es un tejido blando, así que no hace falta radiografía previa: la doctora lo evalúa directamente en la consulta." },
        { q: "¿Qué frenillo necesito tratar?", a: "La doctora lo determina en la valoración: puede ser el superior, el inferior o, en algunos casos, ambos. Cada frenillo tiene un costo de RD$15,000.", viz: { kind: "chips", items: [{ t: "Frenillo superior" }, { t: "Frenillo inferior" }] } },
        { q: "¿Cuándo puedo volver a mis actividades?", a: "Al ser una cirugía breve y ambulatoria, por lo general puede retomar su rutina pronto, siguiendo los cuidados que le indique la doctora." },
      ],
    },
    en: {
      summary: "Correction of the upper or lower lip frenulum when it is thick, short or attached too close to the gum.",
      what: "The lip frenulum is the fold of tissue that connects the lip to the gum. When it is thick, short or attached too close to the teeth, it can separate the front teeth, pull on the gum or make cleaning and lip movement harder. A lip frenectomy releases or removes it in a short procedure under local anesthesia. It can be done on the upper or the lower frenulum.",
      art: {
        labels: [
          { t: "Lip", s: "moves freely" },
          { t: "Frenulum", s: "a band that pulls" },
          { t: "Gum", s: "between the teeth" },
          { t: "Release", s: "under local anesthesia" },
        ],
        caption: "A thick frenulum pulls on the gum and separates the teeth. Once released, the lip and gum are free.",
      },
      facts: [
        { i: "anest", t: "Local anesthesia", s: "No pain during the procedure" },
        { i: "time", t: "Short surgery", s: "Done in the office" },
        { i: "home", t: "Outpatient", s: "You go home the same day" },
        { i: "tag", t: "RD$15,000", s: "Per frenulum, upper or lower" },
      ],
      forWho: [
        "A gap between the front teeth related to the frenulum.",
        "A frenulum that pulls on the gum or makes it recede.",
        "Difficulty moving the lip or cleaning the area well.",
        "A recommendation from your dentist or orthodontist, for example before or after braces.",
      ],
      steps: [
        { t: "Assessment", d: "The doctor assesses the frenulum, gum and teeth, and tells you whether the upper, the lower or both should be treated." },
        { t: "Frenectomy", d: "Under local anesthesia, the frenulum is released or removed and the area is closed with fine stitches." },
        { t: "Instructions and follow-up", d: "You receive home-care instructions and a follow-up visit is scheduled to check healing." },
      ],
      recovery: "Discomfort is usually mild during the first days and is controlled with the medication the doctor prescribes. A soft diet, good hygiene and avoiding stretching the lip while it heals are recommended.",
      care: {
        expect: [
          { ic: "shield", t: "During the procedure", s: "With local anesthesia, you should not feel pain." },
          { ic: "leaf", t: "First days", s: "Mild discomfort and some swelling, controlled with the prescribed medication." },
          { ic: "crown", t: "Over time", s: "The area heals and movement is free." },
        ],
        items: [
          { ic: "pill", t: "Medication", s: "As prescribed by the doctor" },
          { ic: "bowl", t: "Soft diet", s: "Gentle foods" },
          { ic: "brush", t: "Good hygiene", s: "To care for the area" },
          { ic: "calendar", t: "Follow-up", s: "Attend your check-up" },
        ],
      },
      price: {
        lines: [
          { label: "Upper frenulum", value: "RD$15,000" },
          { label: "Lower frenulum", value: "RD$15,000" },
        ],
        note: "Price per frenulum, local anesthesia included. If the frenectomy has already been recommended, you can book it directly as a procedure.",
      },
      faqs: [
        { q: "Does it hurt?", a: "Not during the procedure, because it is done under local anesthesia. Afterwards there may be mild discomfort, controlled with medication.", viz: { kind: "flow", items: [{ t: "During", s: "No pain, local anesthesia" }, { t: "After", s: "Mild discomfort, medication" }] } },
        { q: "Do I need an X-ray?", a: "No. The frenulum is soft tissue, so no X-ray is needed beforehand: the doctor assesses it directly at the consultation." },
        { q: "Which frenulum do I need treated?", a: "The doctor determines this at the assessment: it may be the upper, the lower or, in some cases, both. Each frenulum costs RD$15,000.", viz: { kind: "chips", items: [{ t: "Upper frenulum" }, { t: "Lower frenulum" }] } },
        { q: "When can I return to my activities?", a: "Since it is a short outpatient procedure, you can usually get back to your routine soon, following the care instructions the doctor gives you." },
      ],
    },
    fr: {
      summary: "Correction du frein de la lèvre supérieure ou inférieure lorsqu'il est épais, court ou attaché trop près de la gencive.",
      what: "Le frein labial est le repli de tissu qui relie la lèvre à la gencive. Lorsqu'il est épais, court ou attaché trop près des dents, il peut écarter les dents de devant, tirer sur la gencive ou gêner le nettoyage et le mouvement de la lèvre. La frénectomie labiale le libère ou le retire lors d'une courte intervention sous anesthésie locale. Elle peut se faire sur le frein supérieur ou inférieur.",
      art: {
        labels: [
          { t: "Lèvre", s: "bouge librement" },
          { t: "Frein", s: "une bride qui tire" },
          { t: "Gencive", s: "entre les dents" },
          { t: "Libération", s: "sous anesthésie locale" },
        ],
        caption: "Un frein épais tire sur la gencive et écarte les dents. Une fois libéré, la lèvre et la gencive sont libres.",
      },
      facts: [
        { i: "anest", t: "Anesthésie locale", s: "Aucune douleur pendant l'intervention" },
        { i: "time", t: "Chirurgie courte", s: "Réalisée au cabinet" },
        { i: "home", t: "En ambulatoire", s: "Vous rentrez chez vous le jour même" },
        { i: "tag", t: "RD$15,000", s: "Par frein, supérieur ou inférieur" },
      ],
      forWho: [
        "Un espace entre les dents de devant lié au frein.",
        "Un frein qui tire sur la gencive ou la fait reculer.",
        "Une difficulté à bouger la lèvre ou à bien nettoyer la zone.",
        "Une recommandation de votre dentiste ou orthodontiste, par exemple avant ou après un appareil dentaire.",
      ],
      steps: [
        { t: "Évaluation", d: "La docteure évalue le frein, la gencive et les dents, et vous indique s'il faut traiter le supérieur, l'inférieur ou les deux." },
        { t: "Frénectomie", d: "Sous anesthésie locale, le frein est libéré ou retiré et la zone est refermée avec des points fins." },
        { t: "Consignes et suivi", d: "Vous recevez des consignes de soins à domicile et une visite de contrôle est prévue pour vérifier la cicatrisation." },
      ],
      recovery: "La gêne est généralement légère les premiers jours et se contrôle avec les médicaments prescrits par la docteure. Une alimentation molle, une bonne hygiène et éviter d'étirer la lèvre pendant la cicatrisation sont recommandés.",
      care: {
        expect: [
          { ic: "shield", t: "Pendant l'intervention", s: "Avec l'anesthésie locale, vous ne devriez pas avoir mal." },
          { ic: "leaf", t: "Premiers jours", s: "Une gêne légère et un peu de gonflement, contrôlés avec les médicaments prescrits." },
          { ic: "crown", t: "Avec le temps", s: "La zone cicatrise et le mouvement est libre." },
        ],
        items: [
          { ic: "pill", t: "Médicaments", s: "Selon la prescription de la docteure" },
          { ic: "bowl", t: "Alimentation molle", s: "Des aliments doux" },
          { ic: "brush", t: "Bonne hygiène", s: "Pour prendre soin de la zone" },
          { ic: "calendar", t: "Suivi", s: "Venez à votre contrôle" },
        ],
      },
      price: {
        lines: [
          { label: "Frein supérieur", value: "RD$15,000" },
          { label: "Frein inférieur", value: "RD$15,000" },
        ],
        note: "Prix par frein, anesthésie locale comprise. Si la frénectomie vous a déjà été recommandée, vous pouvez la réserver directement comme intervention.",
      },
      faqs: [
        { q: "Est-ce douloureux ?", a: "Pas pendant l'intervention, car elle se fait sous anesthésie locale. Ensuite, il peut y avoir une gêne légère, contrôlée avec des médicaments.", viz: { kind: "flow", items: [{ t: "Pendant", s: "Sans douleur, anesthésie locale" }, { t: "Après", s: "Gêne légère, médicaments" }] } },
        { q: "Ai-je besoin d'une radiographie ?", a: "Non. Le frein est un tissu mou, il n'y a donc pas besoin de radiographie avant : la docteure l'évalue directement en consultation." },
        { q: "Quel frein dois-je faire traiter ?", a: "La docteure le détermine lors de l'évaluation : ce peut être le supérieur, l'inférieur ou, dans certains cas, les deux. Chaque frein coûte RD$15,000.", viz: { kind: "chips", items: [{ t: "Frein supérieur" }, { t: "Frein inférieur" }] } },
        { q: "Quand puis-je reprendre mes activités ?", a: "Comme c'est une intervention courte et ambulatoire, vous pouvez en général reprendre vite votre routine, en suivant les consignes de la docteure." },
      ],
    },
  },
  {
    service: "implantes-cirugia-oral",
    index: 4,
    slug: "frenilectomia-lingual",
    booking: { s: "cirugia-oral", withOption: true },
    es: {
      summary: "Liberación del frenillo de la lengua cuando es corto o grueso y limita sus movimientos.",
      what: "El frenillo lingual es el pliegue que une la parte de abajo de la lengua con el piso de la boca. Cuando es corto o grueso, lo que se conoce como anquiloglosia o «lengua atada», limita los movimientos de la lengua y puede afectar el habla, la deglución o la higiene. La frenilectomía lingual libera la lengua en una cirugía breve con anestesia local.",
      art: {
        labels: [
          { t: "Lengua", s: "se eleva con libertad" },
          { t: "Frenillo", s: "corto, la sujeta" },
          { t: "Piso de boca", s: "donde se une" },
          { t: "Liberación", s: "con anestesia local" },
        ],
        caption: "Un frenillo corto sujeta la lengua al piso de la boca. Al liberarlo, la lengua se mueve con libertad.",
      },
      facts: [
        { i: "anest", t: "Anestesia local", s: "Sin dolor durante el procedimiento" },
        { i: "sparkle", t: "Más movilidad", s: "La lengua queda libre" },
        { i: "home", t: "Ambulatorio", s: "Se va a casa el mismo día" },
        { i: "tag", t: "RD$25,000", s: "Procedimiento completo" },
      ],
      forWho: [
        "Dificultad para sacar la lengua o elevarla hacia el paladar.",
        "La punta de la lengua toma forma de corazón al sacarla.",
        "Dificultad para pronunciar algunos sonidos, cuando el especialista lo relaciona con el frenillo.",
        "Indicación de su odontólogo, ortodoncista o terapista del lenguaje.",
      ],
      steps: [
        { t: "Valoración", d: "La doctora evalúa el frenillo y el movimiento de la lengua para confirmar si la frenilectomía es la mejor opción." },
        { t: "Frenilectomía", d: "Con anestesia local se libera el frenillo y la zona se cierra con puntos finos." },
        { t: "Indicaciones y control", d: "Se le explican los cuidados en casa y, si la doctora lo indica, ejercicios para la lengua. Se programa un control para revisar la cicatrización." },
      ],
      recovery: "Las molestias suelen ser leves los primeros días y se controlan con los medicamentos que indique la doctora. Se recomienda dieta blanda, buena higiene y seguir los ejercicios que le indiquen.",
      care: {
        expect: [
          { ic: "shield", t: "Durante el procedimiento", s: "Con anestesia local, no debe sentir dolor." },
          { ic: "leaf", t: "Primeros días", s: "Molestias leves y algo de inflamación, que se controlan con los medicamentos indicados." },
          { ic: "crown", t: "Con el tiempo", s: "La zona cicatriza y el movimiento queda libre." },
        ],
        items: [
          { ic: "pill", t: "Medicamentos", s: "Los que indique la doctora" },
          { ic: "bowl", t: "Dieta blanda", s: "Alimentos suaves" },
          { ic: "brush", t: "Buena higiene", s: "Para cuidar la zona" },
          { ic: "calendar", t: "Controles", s: "Asista a su revisión" },
        ],
      },
      price: {
        lines: [{ label: "Frenilectomía lingual", value: "RD$25,000" }],
        note: "Con anestesia local. Si ya le indicaron la frenilectomía, puede agendarla directamente como procedimiento.",
      },
      faqs: [
        { q: "¿Duele?", a: "No durante el procedimiento, porque se realiza con anestesia local. Después puede haber molestias leves, que se controlan con medicamentos.", viz: { kind: "flow", items: [{ t: "Durante", s: "Sin dolor, con anestesia local" }, { t: "Después", s: "Molestias leves, con medicamentos" }] } },
        { q: "¿Necesito radiografía?", a: "No. El frenillo es un tejido blando, así que no hace falta radiografía previa: la doctora lo evalúa directamente en la consulta." },
        { q: "¿Mejora el habla?", a: "La cirugía libera el movimiento de la lengua. Cuando hay dificultades del habla, en algunos casos también se recomienda terapia del lenguaje. La doctora le orientará según su caso." },
        { q: "¿Cuándo puedo volver a mis actividades?", a: "Al ser una cirugía breve y ambulatoria, por lo general puede retomar su rutina pronto, siguiendo los cuidados que le indique la doctora." },
      ],
    },
    en: {
      summary: "Release of the tongue frenulum when it is short or thick and limits movement.",
      what: "The tongue frenulum is the fold that connects the underside of the tongue to the floor of the mouth. When it is short or thick, known as ankyloglossia or \"tongue-tie\", it limits tongue movement and can affect speech, swallowing or oral hygiene. A tongue frenectomy releases the tongue in a short procedure under local anesthesia.",
      art: {
        labels: [
          { t: "Tongue", s: "lifts freely" },
          { t: "Frenulum", s: "short, holds it down" },
          { t: "Mouth floor", s: "where it attaches" },
          { t: "Release", s: "under local anesthesia" },
        ],
        caption: "A short frenulum ties the tongue to the floor of the mouth. Once released, the tongue moves freely.",
      },
      facts: [
        { i: "anest", t: "Local anesthesia", s: "No pain during the procedure" },
        { i: "sparkle", t: "More mobility", s: "The tongue is set free" },
        { i: "home", t: "Outpatient", s: "You go home the same day" },
        { i: "tag", t: "RD$25,000", s: "Complete procedure" },
      ],
      forWho: [
        "Difficulty sticking the tongue out or lifting it toward the palate.",
        "The tip of the tongue looks heart-shaped when stuck out.",
        "Difficulty pronouncing some sounds, when a specialist links it to the frenulum.",
        "A recommendation from your dentist, orthodontist or speech therapist.",
      ],
      steps: [
        { t: "Assessment", d: "The doctor assesses the frenulum and tongue movement to confirm whether a frenectomy is the best option." },
        { t: "Frenectomy", d: "Under local anesthesia, the frenulum is released and the area is closed with fine stitches." },
        { t: "Instructions and follow-up", d: "You receive home-care instructions and, if the doctor recommends them, tongue exercises. A follow-up visit is scheduled to check healing." },
      ],
      recovery: "Discomfort is usually mild during the first days and is controlled with the medication the doctor prescribes. A soft diet, good hygiene and following the recommended exercises are advised.",
      care: {
        expect: [
          { ic: "shield", t: "During the procedure", s: "With local anesthesia, you should not feel pain." },
          { ic: "leaf", t: "First days", s: "Mild discomfort and some swelling, controlled with the prescribed medication." },
          { ic: "crown", t: "Over time", s: "The area heals and movement is free." },
        ],
        items: [
          { ic: "pill", t: "Medication", s: "As prescribed by the doctor" },
          { ic: "bowl", t: "Soft diet", s: "Gentle foods" },
          { ic: "brush", t: "Good hygiene", s: "To care for the area" },
          { ic: "calendar", t: "Follow-up", s: "Attend your check-up" },
        ],
      },
      price: {
        lines: [{ label: "Tongue frenectomy", value: "RD$25,000" }],
        note: "Under local anesthesia. If the frenectomy has already been recommended, you can book it directly as a procedure.",
      },
      faqs: [
        { q: "Does it hurt?", a: "Not during the procedure, because it is done under local anesthesia. Afterwards there may be mild discomfort, controlled with medication.", viz: { kind: "flow", items: [{ t: "During", s: "No pain, local anesthesia" }, { t: "After", s: "Mild discomfort, medication" }] } },
        { q: "Do I need an X-ray?", a: "No. The frenulum is soft tissue, so no X-ray is needed beforehand: the doctor assesses it directly at the consultation." },
        { q: "Will it improve speech?", a: "The surgery frees the tongue's movement. When there are speech difficulties, speech therapy is sometimes recommended as well. The doctor will guide you according to your case." },
        { q: "When can I return to my activities?", a: "Since it is a short outpatient procedure, you can usually get back to your routine soon, following the care instructions the doctor gives you." },
      ],
    },
    fr: {
      summary: "Libération du frein de la langue lorsqu'il est court ou épais et limite ses mouvements.",
      what: "Le frein de la langue est le repli qui relie le dessous de la langue au plancher de la bouche. Lorsqu'il est court ou épais, ce qu'on appelle ankyloglossie ou « langue attachée », il limite les mouvements de la langue et peut gêner la parole, la déglutition ou l'hygiène buccale. La frénectomie linguale libère la langue lors d'une courte intervention sous anesthésie locale.",
      art: {
        labels: [
          { t: "Langue", s: "se lève librement" },
          { t: "Frein", s: "courte, la retient" },
          { t: "Plancher", s: "point d'attache" },
          { t: "Libération", s: "sous anesthésie locale" },
        ],
        caption: "Un frein court attache la langue au plancher de la bouche. Une fois libérée, la langue bouge librement.",
      },
      facts: [
        { i: "anest", t: "Anesthésie locale", s: "Aucune douleur pendant l'intervention" },
        { i: "sparkle", t: "Plus de mobilité", s: "La langue est libérée" },
        { i: "home", t: "En ambulatoire", s: "Vous rentrez chez vous le jour même" },
        { i: "tag", t: "RD$25,000", s: "Intervention complète" },
      ],
      forWho: [
        "Une difficulté à tirer la langue ou à la lever vers le palais.",
        "Le bout de la langue prend une forme de cœur quand on la tire.",
        "Une difficulté à prononcer certains sons, lorsqu'un spécialiste l'attribue au frein.",
        "Une recommandation de votre dentiste, orthodontiste ou orthophoniste.",
      ],
      steps: [
        { t: "Évaluation", d: "La docteure évalue le frein et les mouvements de la langue pour confirmer si la frénectomie est la meilleure option." },
        { t: "Frénectomie", d: "Sous anesthésie locale, le frein est libéré et la zone est refermée avec des points fins." },
        { t: "Consignes et suivi", d: "Vous recevez des consignes de soins à domicile et, si la docteure les recommande, des exercices de la langue. Une visite de contrôle est prévue pour vérifier la cicatrisation." },
      ],
      recovery: "La gêne est généralement légère les premiers jours et se contrôle avec les médicaments prescrits par la docteure. Une alimentation molle, une bonne hygiène et les exercices recommandés sont conseillés.",
      care: {
        expect: [
          { ic: "shield", t: "Pendant l'intervention", s: "Avec l'anesthésie locale, vous ne devriez pas avoir mal." },
          { ic: "leaf", t: "Premiers jours", s: "Une gêne légère et un peu de gonflement, contrôlés avec les médicaments prescrits." },
          { ic: "crown", t: "Avec le temps", s: "La zone cicatrise et le mouvement est libre." },
        ],
        items: [
          { ic: "pill", t: "Médicaments", s: "Selon la prescription de la docteure" },
          { ic: "bowl", t: "Alimentation molle", s: "Des aliments doux" },
          { ic: "brush", t: "Bonne hygiène", s: "Pour prendre soin de la zone" },
          { ic: "calendar", t: "Suivi", s: "Venez à votre contrôle" },
        ],
      },
      price: {
        lines: [{ label: "Frénectomie linguale", value: "RD$25,000" }],
        note: "Sous anesthésie locale. Si la frénectomie vous a déjà été recommandée, vous pouvez la réserver directement comme intervention.",
      },
      faqs: [
        { q: "Est-ce douloureux ?", a: "Pas pendant l'intervention, car elle se fait sous anesthésie locale. Ensuite, il peut y avoir une gêne légère, contrôlée avec des médicaments.", viz: { kind: "flow", items: [{ t: "Pendant", s: "Sans douleur, anesthésie locale" }, { t: "Après", s: "Gêne légère, médicaments" }] } },
        { q: "Ai-je besoin d'une radiographie ?", a: "Non. Le frein est un tissu mou, il n'y a donc pas besoin de radiographie avant : la docteure l'évalue directement en consultation." },
        { q: "Est-ce que cela améliorera la parole ?", a: "La chirurgie libère les mouvements de la langue. En cas de difficultés de prononciation, une rééducation orthophonique est parfois aussi recommandée. La docteure vous orientera selon votre cas." },
        { q: "Quand puis-je reprendre mes activités ?", a: "Comme c'est une intervention courte et ambulatoire, vous pouvez en général reprendre vite votre routine, en suivant les consignes de la docteure." },
      ],
    },
  },
  {
    service: "implantes-cirugia-oral",
    index: 5,
    slug: "lesiones-en-la-boca",
    booking: { s: "cirugia-oral", withOption: true },
    es: {
      summary: "Valoración de bultos, manchas o llagas en la boca y biopsia cuando hace falta, para saber con certeza qué son.",
      what: "Una lesión en la boca es cualquier cambio que aparece en la encía, el paladar, la lengua, los labios o el interior de las mejillas: un bulto, una mancha, una llaga o una herida que no sana. Muchas son benignas, pero a simple vista no siempre se puede saber qué son. La doctora, como cirujana maxilofacial, las examina y, cuando hace falta, toma una biopsia: una pequeña muestra que se envía a un laboratorio de patología para tener un diagnóstico exacto y decidir el tratamiento.",
      art: {
        labels: [
          { t: "Paladar", s: "bultos o manchas" },
          { t: "Lengua", s: "manchas o llagas" },
          { t: "Labios", s: "y mejillas por dentro" },
          { t: "Encía", s: "bultos o heridas" },
        ],
        caption: "Pueden aparecer en cualquier zona de la boca. Si una lesión no sana en 2 semanas, conviene que la valore un especialista.",
      },
      facts: [
        { i: "xray", t: "Panorámica", s: "Tráigala a su consulta" },
        { i: "plan", t: "Valoración", s: "La doctora examina la lesión" },
        { i: "anest", t: "Biopsia", s: "Con anestesia local, si hace falta" },
        { i: "follow", t: "Laboratorio", s: "Diagnóstico de patología" },
      ],
      forWho: [
        "Un bulto o abultamiento en la encía, el paladar, la lengua o el interior de las mejillas.",
        "Manchas blancas, rojas u oscuras que no desaparecen.",
        "Llagas o heridas que no sanan en 2 semanas.",
        "Zonas endurecidas, que sangran o que cambian de tamaño o de color.",
        "Indicación de su odontólogo para valorar una lesión o hacer una biopsia.",
      ],
      steps: [
        { t: "Valoración", d: "La doctora examina la boca, le pregunta desde cuándo tiene la lesión y cómo ha cambiado, y revisa su radiografía panorámica." },
        { t: "Biopsia, si hace falta", d: "Con anestesia local se toma una pequeña muestra de la lesión, o se retira completa, según lo que la doctora considere mejor para su caso." },
        { t: "Laboratorio", d: "La muestra se envía a un laboratorio de patología, donde se analiza para saber exactamente qué es." },
        { t: "Resultado y plan", d: "La doctora le explica el resultado y le indica el tratamiento o el seguimiento que necesita." },
      ],
      recovery: "Si se toma una biopsia, las molestias suelen ser leves los primeros días y se controlan con los medicamentos que indique la doctora. Cuando llega el resultado del laboratorio, la doctora se lo explica y le indica los siguientes pasos.",
      care: {
        expect: [
          { ic: "shield", t: "Durante la biopsia", s: "Con anestesia local, no debe sentir dolor." },
          { ic: "leaf", t: "Primeros días", s: "Molestias leves en la zona, que se controlan con los medicamentos indicados." },
          { ic: "crown", t: "El resultado", s: "La doctora se lo explica y le indica los siguientes pasos." },
        ],
        items: [
          { ic: "pill", t: "Medicamentos", s: "Los que indique la doctora" },
          { ic: "bowl", t: "Dieta blanda", s: "Alimentos suaves" },
          { ic: "brush", t: "Buena higiene", s: "Para cuidar la zona" },
          { ic: "calendar", t: "Resultado", s: "Asista a su cita de control" },
        ],
      },
      price: {
        lines: [{ label: "Biopsia y análisis", value: "A confirmar en la valoración" }],
        note: "El costo depende de cada caso y la doctora se lo confirma en la consulta.",
      },
      faqs: [
        { q: "¿Cuándo debo consultar?", a: "Cuando un bulto, una mancha o una llaga no sana en 2 semanas, o si crece, sangra, duele o cambia de color. No espere a que moleste: cuanto antes se valore, mejor.", viz: { kind: "chips", items: [{ t: "No sana en 2 semanas" }, { t: "Crece o cambia" }, { t: "Sangra o duele" }, { t: "Zona endurecida" }] } },
        { q: "¿Qué es una biopsia?", a: "Es tomar una pequeña muestra de la lesión, con anestesia local, para analizarla en un laboratorio de patología. Es la forma de saber con certeza qué es y cuál es el mejor tratamiento.", viz: { kind: "flow", items: [{ t: "Muestra", s: "Con anestesia local" }, { t: "Laboratorio", s: "Análisis de patología" }, { t: "Resultado", s: "La doctora se lo explica" }] } },
        { q: "¿Qué se necesita en la primera consulta?", a: "Una radiografía panorámica. Hágasela antes y tráigala el día de su consulta, para que la doctora evalúe su caso con detalle. Traiga también otros estudios que tenga y la lista de los medicamentos que toma." },
        { q: "¿Toda lesión en la boca es grave?", a: "No. La mayoría son benignas, como las aftas, las mordeduras o algunos bultos de tejido blando. Pero a simple vista no siempre se pueden diferenciar, por eso es importante que las valore un especialista." },
        { q: "¿Duele la biopsia?", a: "No durante el procedimiento, porque se realiza con anestesia local. Después puede haber molestias leves, que se controlan con medicamentos." },
      ],
    },
    en: {
      summary: "Assessment of lumps, patches or sores in the mouth, with a biopsy when needed, to know for certain what they are.",
      what: "A mouth lesion is any change that appears on the gums, palate, tongue, lips or inside the cheeks: a lump, a patch, a sore or a wound that does not heal. Many are benign, but you cannot always tell what they are just by looking. As a maxillofacial surgeon, the doctor examines them and, when needed, takes a biopsy: a small sample sent to a pathology laboratory to get an exact diagnosis and decide on the treatment.",
      art: {
        labels: [
          { t: "Palate", s: "lumps or patches" },
          { t: "Tongue", s: "patches or sores" },
          { t: "Lips", s: "and inner cheeks" },
          { t: "Gums", s: "lumps or wounds" },
        ],
        caption: "They can appear anywhere in the mouth. If a lesion does not heal within 2 weeks, it should be assessed by a specialist.",
      },
      facts: [
        { i: "xray", t: "Panoramic X-ray", s: "Bring it to your visit" },
        { i: "plan", t: "Assessment", s: "The doctor examines the lesion" },
        { i: "anest", t: "Biopsy", s: "Under local anesthesia, if needed" },
        { i: "follow", t: "Laboratory", s: "Pathology diagnosis" },
      ],
      forWho: [
        "A lump or swelling on the gums, palate, tongue or inside the cheeks.",
        "White, red or dark patches that do not go away.",
        "Sores or wounds that do not heal within 2 weeks.",
        "Hardened areas, or areas that bleed or change in size or color.",
        "A recommendation from your dentist to assess a lesion or take a biopsy.",
      ],
      steps: [
        { t: "Assessment", d: "The doctor examines your mouth, asks how long you have had the lesion and how it has changed, and reviews your panoramic X-ray." },
        { t: "Biopsy, if needed", d: "Under local anesthesia, a small sample of the lesion is taken, or the whole lesion is removed, depending on what the doctor considers best for your case." },
        { t: "Laboratory", d: "The sample is sent to a pathology laboratory, where it is analyzed to find out exactly what it is." },
        { t: "Result and plan", d: "The doctor explains the result and the treatment or follow-up you need." },
      ],
      recovery: "If a biopsy is taken, discomfort is usually mild during the first days and is controlled with the medication the doctor prescribes. When the laboratory result arrives, the doctor explains it and tells you the next steps.",
      care: {
        expect: [
          { ic: "shield", t: "During the biopsy", s: "With local anesthesia, you should feel no pain." },
          { ic: "leaf", t: "First days", s: "Mild discomfort in the area, controlled with the prescribed medication." },
          { ic: "crown", t: "The result", s: "The doctor explains it and tells you the next steps." },
        ],
        items: [
          { ic: "pill", t: "Medication", s: "As prescribed by the doctor" },
          { ic: "bowl", t: "Soft diet", s: "Gentle foods" },
          { ic: "brush", t: "Good hygiene", s: "To care for the area" },
          { ic: "calendar", t: "Result", s: "Attend your follow-up visit" },
        ],
      },
      price: {
        lines: [{ label: "Biopsy and analysis", value: "To be confirmed at the assessment" }],
        note: "The cost depends on each case and the doctor confirms it at the consultation.",
      },
      faqs: [
        { q: "When should I see a specialist?", a: "When a lump, patch or sore does not heal within 2 weeks, or if it grows, bleeds, hurts or changes color. Don't wait until it bothers you: the sooner it is assessed, the better.", viz: { kind: "chips", items: [{ t: "Not healed in 2 weeks" }, { t: "Grows or changes" }, { t: "Bleeds or hurts" }, { t: "Hardened area" }] } },
        { q: "What is a biopsy?", a: "It means taking a small sample of the lesion, under local anesthesia, to analyze it in a pathology laboratory. It is the way to know for certain what it is and what the best treatment is.", viz: { kind: "flow", items: [{ t: "Sample", s: "Under local anesthesia" }, { t: "Laboratory", s: "Pathology analysis" }, { t: "Result", s: "The doctor explains it" }] } },
        { q: "What do I need for the first consultation?", a: "A panoramic X-ray. Have it taken beforehand and bring it on the day of your consultation, so the doctor can assess your case in detail. Also bring any other studies you have and a list of the medications you take." },
        { q: "Is every mouth lesion serious?", a: "No. Most are benign, such as canker sores, bite injuries or some soft-tissue lumps. But they cannot always be told apart just by looking, which is why a specialist should assess them." },
        { q: "Does the biopsy hurt?", a: "Not during the procedure, because it is done under local anesthesia. Afterwards there may be mild discomfort, which is controlled with medication." },
      ],
    },
    fr: {
      summary: "Évaluation des boules, taches ou plaies dans la bouche, avec biopsie si nécessaire, pour savoir avec certitude de quoi il s'agit.",
      what: "Une lésion de la bouche est tout changement qui apparaît sur la gencive, le palais, la langue, les lèvres ou l'intérieur des joues : une boule, une tache, une plaie ou une blessure qui ne guérit pas. Beaucoup sont bénignes, mais on ne peut pas toujours savoir à l'œil nu de quoi il s'agit. La docteure, chirurgienne maxillo-faciale, les examine et, si nécessaire, réalise une biopsie : un petit prélèvement envoyé à un laboratoire d'anatomopathologie pour obtenir un diagnostic précis et décider du traitement.",
      art: {
        labels: [
          { t: "Palais", s: "boules ou taches" },
          { t: "Langue", s: "taches ou plaies" },
          { t: "Lèvres", s: "et intérieur des joues" },
          { t: "Gencive", s: "boules ou blessures" },
        ],
        caption: "Elles peuvent apparaître n'importe où dans la bouche. Si une lésion ne guérit pas en 2 semaines, il vaut mieux la faire évaluer par un spécialiste.",
      },
      facts: [
        { i: "xray", t: "Panoramique", s: "Apportez-la à la consultation" },
        { i: "plan", t: "Évaluation", s: "La docteure examine la lésion" },
        { i: "anest", t: "Biopsie", s: "Sous anesthésie locale, si besoin" },
        { i: "follow", t: "Laboratoire", s: "Diagnostic d'anatomopathologie" },
      ],
      forWho: [
        "Une boule ou un gonflement sur la gencive, le palais, la langue ou l'intérieur des joues.",
        "Des taches blanches, rouges ou foncées qui ne disparaissent pas.",
        "Des plaies ou blessures qui ne guérissent pas en 2 semaines.",
        "Des zones durcies, qui saignent ou qui changent de taille ou de couleur.",
        "Une recommandation de votre dentiste pour évaluer une lésion ou faire une biopsie.",
      ],
      steps: [
        { t: "Évaluation", d: "La docteure examine votre bouche, vous demande depuis quand vous avez la lésion et comment elle a évolué, et consulte votre radiographie panoramique." },
        { t: "Biopsie, si besoin", d: "Sous anesthésie locale, un petit prélèvement de la lésion est réalisé, ou la lésion est retirée entièrement, selon ce que la docteure juge le mieux pour votre cas." },
        { t: "Laboratoire", d: "Le prélèvement est envoyé à un laboratoire d'anatomopathologie, où il est analysé pour savoir exactement de quoi il s'agit." },
        { t: "Résultat et plan", d: "La docteure vous explique le résultat et le traitement ou le suivi nécessaire." },
      ],
      recovery: "En cas de biopsie, la gêne est généralement légère les premiers jours et se contrôle avec les médicaments prescrits par la docteure. Quand le résultat du laboratoire arrive, la docteure vous l'explique et vous indique les étapes suivantes.",
      care: {
        expect: [
          { ic: "shield", t: "Pendant la biopsie", s: "Sous anesthésie locale, vous ne devriez rien sentir." },
          { ic: "leaf", t: "Premiers jours", s: "Légère gêne dans la zone, contrôlée avec les médicaments prescrits." },
          { ic: "crown", t: "Le résultat", s: "La docteure vous l'explique et vous indique la suite." },
        ],
        items: [
          { ic: "pill", t: "Médicaments", s: "Ceux prescrits par la docteure" },
          { ic: "bowl", t: "Alimentation douce", s: "Aliments mous" },
          { ic: "brush", t: "Bonne hygiène", s: "Pour protéger la zone" },
          { ic: "calendar", t: "Résultat", s: "Venez à votre rendez-vous de suivi" },
        ],
      },
      price: {
        lines: [{ label: "Biopsie et analyse", value: "À confirmer lors de l'évaluation" }],
        note: "Le coût dépend de chaque cas et la docteure vous le confirme à la consultation.",
      },
      faqs: [
        { q: "Quand faut-il consulter ?", a: "Quand une boule, une tache ou une plaie ne guérit pas en 2 semaines, ou si elle grossit, saigne, fait mal ou change de couleur. N'attendez pas qu'elle vous gêne : plus tôt elle est évaluée, mieux c'est.", viz: { kind: "chips", items: [{ t: "Pas guérie en 2 semaines" }, { t: "Grossit ou change" }, { t: "Saigne ou fait mal" }, { t: "Zone durcie" }] } },
        { q: "Qu'est-ce qu'une biopsie ?", a: "C'est prélever un petit échantillon de la lésion, sous anesthésie locale, pour l'analyser dans un laboratoire d'anatomopathologie. C'est la façon de savoir avec certitude de quoi il s'agit et quel est le meilleur traitement.", viz: { kind: "flow", items: [{ t: "Prélèvement", s: "Sous anesthésie locale" }, { t: "Laboratoire", s: "Analyse" }, { t: "Résultat", s: "La docteure l'explique" }] } },
        { q: "Que faut-il pour la première consultation ?", a: "Une radiographie panoramique. Faites-la avant et apportez-la le jour de la consultation, pour que la docteure puisse évaluer votre cas en détail. Apportez aussi vos autres examens et la liste des médicaments que vous prenez." },
        { q: "Toute lésion de la bouche est-elle grave ?", a: "Non. La plupart sont bénignes, comme les aphtes, les morsures ou certaines boules de tissu mou. Mais on ne peut pas toujours les distinguer à l'œil nu, c'est pourquoi un spécialiste doit les évaluer." },
        { q: "La biopsie fait-elle mal ?", a: "Pas pendant l'intervention, car elle se fait sous anesthésie locale. Ensuite, il peut y avoir une légère gêne, contrôlée avec des médicaments." },
      ],
    },
  },
  {
    service: "implantes-cirugia-oral",
    index: 6,
    slug: "procesos-infecciosos",
    booking: { s: "cirugia-oral", withOption: true },
    es: {
      summary: "Tratamiento de infecciones de la boca y de complicaciones después de una extracción: dolor que no cede, hinchazón, pus o mal sabor.",
      what: "Después de extraer un diente o una cordal, la zona suele sanar en pocos días. A veces no ocurre así: puede quedar un resto de raíz o de hueso, el coágulo puede perderse (alveolitis) o la zona puede infectarse y formar un absceso. También hay infecciones que empiezan en un diente o en la encía. La doctora, como cirujana maxilofacial, busca la causa con la radiografía y la trata: limpia la zona, retira lo que haya quedado, drena el pus si hace falta e indica los medicamentos adecuados.",
      art: {
        labels: [
          { t: "Alvéolo", s: "donde estaba el diente" },
          { t: "Resto de raíz", s: "puede infectarse" },
          { t: "Infección", s: "dolor, hinchazón, pus" },
          { t: "Limpieza", s: "y cicatrización" },
        ],
        caption: "Se encuentra la causa, se limpia la zona y el alvéolo puede cicatrizar.",
      },
      facts: [
        { i: "xray", t: "Panorámica", s: "Para encontrar la causa" },
        { i: "plan", t: "Se trata la causa", s: "No solo los síntomas" },
        { i: "anest", t: "Anestesia local", s: "Para limpiar y drenar" },
        { i: "follow", t: "Seguimiento", s: "Hasta que sane" },
      ],
      forWho: [
        "Dolor que no cede o que empeora varios días después de una extracción.",
        "Hinchazón en la encía, la cara o debajo de la mandíbula.",
        "Pus, mal sabor o mal olor que no desaparecen.",
        "Un hueco que no cierra o restos que se sienten en la zona de la extracción.",
        "Infecciones que vuelven aunque haya tomado antibióticos.",
      ],
      alert: "Si tiene fiebre alta, la hinchazón crece rápido o llega al cuello, le cuesta tragar o abrir la boca, o tiene dificultad para respirar, es una urgencia: busque atención de inmediato.",
      steps: [
        { t: "Valoración", d: "La doctora examina la zona, le pregunta qué tratamiento le hicieron y cuándo, y revisa su radiografía panorámica para encontrar la causa." },
        { t: "Limpieza y drenaje", d: "Con anestesia local se limpia la zona, se retiran los restos de raíz o de hueso si los hay y, si hay pus, se drena." },
        { t: "Medicamentos", d: "La doctora indica los medicamentos adecuados para controlar la infección y el dolor." },
        { t: "Seguimiento", d: "Se revisa la zona en las citas de control hasta que sane por completo." },
      ],
      recovery: "Al tratar la causa, el dolor y la hinchazón suelen mejorar en pocos días. Es importante tomar los medicamentos tal como los indique la doctora, mantener la zona limpia y asistir a los controles.",
      care: {
        expect: [
          { ic: "shield", t: "Durante el tratamiento", s: "Con anestesia local, no debe sentir dolor." },
          { ic: "leaf", t: "Primeros días", s: "El dolor y la hinchazón van bajando con los medicamentos indicados." },
          { ic: "crown", t: "Con el tiempo", s: "La zona cicatriza y deja de molestar." },
        ],
        items: [
          { ic: "pill", t: "Medicamentos", s: "Completos, como los indique la doctora" },
          { ic: "bowl", t: "Dieta blanda", s: "Alimentos suaves" },
          { ic: "brush", t: "Buena higiene", s: "Enjuagues según indicaciones" },
          { ic: "calendar", t: "Controles", s: "Asista a sus citas de control" },
        ],
      },
      price: {
        lines: [{ label: "Valoración y tratamiento", value: "A confirmar en la valoración" }],
        note: "El costo depende de la causa y del tratamiento que necesite; la doctora se lo confirma en la consulta.",
      },
      faqs: [
        { q: "¿Es normal que duela después de una extracción?", a: "Las molestias de los primeros 2 o 3 días son normales y van bajando. Si el dolor aumenta pasados esos días, o aparecen hinchazón, pus o mal sabor, conviene que lo valore un especialista.", viz: { kind: "flow", items: [{ t: "Días 1 a 3", s: "Molestias que van bajando" }, { t: "Después", s: "Si aumenta, consulte" }] } },
        { q: "¿Qué es la alveolitis?", a: "Es cuando el coágulo que se forma en el hueco de la extracción se pierde o no se forma bien. El hueso queda expuesto y aparece un dolor intenso a los pocos días. Se trata limpiando la zona y protegiéndola para que sane." },
        { q: "¿Basta con tomar antibióticos?", a: "Muchas veces no. Si la infección se debe a un resto de raíz, un absceso o un hueco que no sana, el antibiótico puede calmarla un tiempo, pero vuelve. Por eso la doctora busca y trata la causa.", viz: { kind: "chips", items: [{ t: "Encontrar la causa" }, { t: "Limpiar la zona" }, { t: "Medicamentos" }] } },
        { q: "¿Qué se necesita en la primera consulta?", a: "Una radiografía panorámica. Hágasela antes y tráigala el día de la consulta, para que la doctora pueda encontrar la causa. Si tiene informes o radiografías de la extracción anterior, tráigalos también, junto con la lista de medicamentos que toma.", viz: { kind: "flow", items: [{ t: "Antes de la consulta", s: "Hágase la panorámica" }, { t: "El día de la consulta", s: "Entréguesela a la doctora" }] } },
        { q: "¿Cuándo es una urgencia?", a: "Si tiene fiebre alta, la hinchazón crece rápido o se extiende a la cara o el cuello, le cuesta tragar o abrir la boca, o tiene dificultad para respirar. En esos casos busque atención de inmediato.", viz: { kind: "chips", items: [{ t: "Fiebre alta" }, { t: "Hinchazón que crece" }, { t: "Dificultad para tragar" }, { t: "Dificultad para respirar" }] } },
      ],
    },
    en: {
      summary: "Treatment of mouth infections and complications after an extraction: pain that won't settle, swelling, pus or a bad taste.",
      what: "After a tooth or wisdom tooth is removed, the area usually heals within a few days. Sometimes it doesn't: a fragment of root or bone may be left behind, the blood clot may be lost (dry socket), or the area may become infected and form an abscess. Some infections also start in a tooth or the gum. As a maxillofacial surgeon, the doctor finds the cause with an X-ray and treats it: she cleans the area, removes whatever was left behind, drains the pus if needed and prescribes the right medication.",
      art: {
        labels: [
          { t: "Socket", s: "where the tooth was" },
          { t: "Root fragment", s: "can get infected" },
          { t: "Infection", s: "pain, swelling, pus" },
          { t: "Cleaning", s: "and healing" },
        ],
        caption: "The cause is found, the area is cleaned and the socket can heal.",
      },
      facts: [
        { i: "xray", t: "Panoramic X-ray", s: "To find the cause" },
        { i: "plan", t: "Treats the cause", s: "Not just the symptoms" },
        { i: "anest", t: "Local anesthesia", s: "To clean and drain" },
        { i: "follow", t: "Follow-up", s: "Until it heals" },
      ],
      forWho: [
        "Pain that won't settle or gets worse several days after an extraction.",
        "Swelling of the gum, the face or under the jaw.",
        "Pus, a bad taste or a bad smell that won't go away.",
        "A socket that won't close, or fragments you can feel where the tooth was removed.",
        "Infections that come back even after taking antibiotics.",
      ],
      alert: "If you have a high fever, swelling that grows quickly or reaches the neck, trouble swallowing or opening your mouth, or difficulty breathing, it is an emergency: seek care right away.",
      steps: [
        { t: "Assessment", d: "The doctor examines the area, asks what treatment you had and when, and reviews your panoramic X-ray to find the cause." },
        { t: "Cleaning and drainage", d: "Under local anesthesia, the area is cleaned, any root or bone fragments are removed and, if there is pus, it is drained." },
        { t: "Medication", d: "The doctor prescribes the right medication to control the infection and the pain." },
        { t: "Follow-up", d: "The area is checked at follow-up visits until it has fully healed." },
      ],
      recovery: "Once the cause is treated, pain and swelling usually improve within a few days. It is important to take your medication exactly as the doctor prescribes, keep the area clean and attend your follow-up visits.",
      care: {
        expect: [
          { ic: "shield", t: "During treatment", s: "With local anesthesia, you shouldn't feel pain." },
          { ic: "leaf", t: "First few days", s: "Pain and swelling ease with the prescribed medication." },
          { ic: "crown", t: "Over time", s: "The area heals and stops bothering you." },
        ],
        items: [
          { ic: "pill", t: "Medication", s: "The full course, as prescribed" },
          { ic: "bowl", t: "Soft diet", s: "Soft foods" },
          { ic: "brush", t: "Good hygiene", s: "Rinses as instructed" },
          { ic: "calendar", t: "Follow-ups", s: "Attend your follow-up visits" },
        ],
      },
      price: {
        lines: [{ label: "Assessment and treatment", value: "Confirmed at your assessment" }],
        note: "The cost depends on the cause and the treatment you need; the doctor confirms it at your visit.",
      },
      faqs: [
        { q: "Is it normal to have pain after an extraction?", a: "Some discomfort in the first 2 or 3 days is normal and eases off. If the pain gets worse after that, or swelling, pus or a bad taste appear, it is best to have a specialist check it.", viz: { kind: "flow", items: [{ t: "Days 1 to 3", s: "Discomfort that eases" }, { t: "After that", s: "If it gets worse, see us" }] } },
        { q: "What is a dry socket?", a: "It's when the blood clot that forms in the extraction socket is lost or doesn't form properly. The bone is left exposed and intense pain appears a few days later. It is treated by cleaning the area and protecting it so it can heal." },
        { q: "Are antibiotics enough?", a: "Often not. If the infection comes from a root fragment, an abscess or a socket that won't heal, antibiotics may calm it for a while, but it comes back. That's why the doctor looks for and treats the cause.", viz: { kind: "chips", items: [{ t: "Find the cause" }, { t: "Clean the area" }, { t: "Medication" }] } },
        { q: "What do I need for the first visit?", a: "A panoramic X-ray. Have it taken beforehand and bring it on the day of your visit, so the doctor can find the cause. If you have reports or X-rays from the earlier extraction, bring them too, along with a list of the medications you take.", viz: { kind: "flow", items: [{ t: "Before your visit", s: "Get the panoramic X-ray" }, { t: "On the day", s: "Give it to the doctor" }] } },
        { q: "When is it an emergency?", a: "If you have a high fever, swelling that grows quickly or spreads to the face or neck, trouble swallowing or opening your mouth, or difficulty breathing. In those cases, seek care right away.", viz: { kind: "chips", items: [{ t: "High fever" }, { t: "Growing swelling" }, { t: "Trouble swallowing" }, { t: "Difficulty breathing" }] } },
      ],
    },
    fr: {
      summary: "Traitement des infections de la bouche et des complications après une extraction : douleur qui ne passe pas, gonflement, pus ou mauvais goût.",
      what: "Après l'extraction d'une dent ou d'une dent de sagesse, la zone cicatrise en général en quelques jours. Parfois, ce n'est pas le cas : un fragment de racine ou d'os peut rester, le caillot peut se perdre (alvéolite) ou la zone peut s'infecter et former un abcès. Certaines infections commencent aussi dans une dent ou la gencive. En tant que chirurgienne maxillo-faciale, la docteure recherche la cause avec la radiographie et la traite : elle nettoie la zone, retire ce qui est resté, draine le pus si besoin et prescrit les médicaments adaptés.",
      art: {
        labels: [
          { t: "Alvéole", s: "où était la dent" },
          { t: "Fragment", s: "de racine, peut s'infecter" },
          { t: "Infection", s: "douleur, gonflement, pus" },
          { t: "Nettoyage", s: "et cicatrisation" },
        ],
        caption: "La cause est trouvée, la zone est nettoyée et l'alvéole peut cicatriser.",
      },
      facts: [
        { i: "xray", t: "Panoramique", s: "Pour trouver la cause" },
        { i: "plan", t: "On traite la cause", s: "Pas seulement les symptômes" },
        { i: "anest", t: "Anesthésie locale", s: "Pour nettoyer et drainer" },
        { i: "follow", t: "Suivi", s: "Jusqu'à la guérison" },
      ],
      forWho: [
        "Une douleur qui ne passe pas ou qui s'aggrave plusieurs jours après une extraction.",
        "Un gonflement de la gencive, du visage ou sous la mâchoire.",
        "Du pus, un mauvais goût ou une mauvaise odeur qui ne disparaissent pas.",
        "Un trou qui ne se referme pas ou des fragments que l'on sent à l'endroit de l'extraction.",
        "Des infections qui reviennent malgré les antibiotiques.",
      ],
      alert: "En cas de forte fièvre, de gonflement qui grossit vite ou atteint le cou, de difficulté à avaler ou à ouvrir la bouche, ou de difficulté à respirer, c'est une urgence : faites-vous soigner immédiatement.",
      steps: [
        { t: "Évaluation", d: "La docteure examine la zone, vous demande quel traitement vous avez reçu et quand, et consulte votre radiographie panoramique pour trouver la cause." },
        { t: "Nettoyage et drainage", d: "Sous anesthésie locale, la zone est nettoyée, les fragments de racine ou d'os sont retirés s'il y en a et, s'il y a du pus, il est drainé." },
        { t: "Médicaments", d: "La docteure prescrit les médicaments adaptés pour contrôler l'infection et la douleur." },
        { t: "Suivi", d: "La zone est contrôlée lors des visites de suivi jusqu'à sa guérison complète." },
      ],
      recovery: "Une fois la cause traitée, la douleur et le gonflement s'améliorent en général en quelques jours. Il est important de prendre les médicaments comme la docteure les prescrit, de garder la zone propre et de venir aux contrôles.",
      care: {
        expect: [
          { ic: "shield", t: "Pendant le traitement", s: "Avec l'anesthésie locale, vous ne devriez pas avoir mal." },
          { ic: "leaf", t: "Premiers jours", s: "La douleur et le gonflement diminuent avec les médicaments prescrits." },
          { ic: "crown", t: "Avec le temps", s: "La zone cicatrise et ne gêne plus." },
        ],
        items: [
          { ic: "pill", t: "Médicaments", s: "Le traitement complet, comme prescrit" },
          { ic: "bowl", t: "Alimentation molle", s: "Des aliments doux" },
          { ic: "brush", t: "Bonne hygiène", s: "Bains de bouche selon les consignes" },
          { ic: "calendar", t: "Contrôles", s: "Venez à vos rendez-vous de suivi" },
        ],
      },
      price: {
        lines: [{ label: "Évaluation et traitement", value: "À confirmer lors de l'évaluation" }],
        note: "Le coût dépend de la cause et du traitement nécessaire ; la docteure vous le confirme à la consultation.",
      },
      faqs: [
        { q: "Est-il normal d'avoir mal après une extraction ?", a: "Une gêne les 2 ou 3 premiers jours est normale et diminue. Si la douleur augmente après ces jours, ou si un gonflement, du pus ou un mauvais goût apparaissent, il vaut mieux consulter un spécialiste.", viz: { kind: "flow", items: [{ t: "Jours 1 à 3", s: "Une gêne qui diminue" }, { t: "Ensuite", s: "Si elle augmente, consultez" }] } },
        { q: "Qu'est-ce qu'une alvéolite ?", a: "C'est lorsque le caillot qui se forme dans le trou de l'extraction se perd ou se forme mal. L'os reste exposé et une douleur intense apparaît quelques jours après. Elle se traite en nettoyant la zone et en la protégeant pour qu'elle cicatrise." },
        { q: "Les antibiotiques suffisent-ils ?", a: "Souvent non. Si l'infection vient d'un fragment de racine, d'un abcès ou d'un trou qui ne cicatrise pas, l'antibiotique peut la calmer un temps, mais elle revient. C'est pourquoi la docteure recherche et traite la cause.", viz: { kind: "chips", items: [{ t: "Trouver la cause" }, { t: "Nettoyer la zone" }, { t: "Médicaments" }] } },
        { q: "Que faut-il pour la première consultation ?", a: "Une radiographie panoramique. Faites-la avant et apportez-la le jour de la consultation, pour que la docteure puisse trouver la cause. Si vous avez des comptes rendus ou des radiographies de l'extraction précédente, apportez-les aussi, avec la liste des médicaments que vous prenez.", viz: { kind: "flow", items: [{ t: "Avant la consultation", s: "Faites la panoramique" }, { t: "Le jour de la consultation", s: "Remettez-la à la docteure" }] } },
        { q: "Quand est-ce une urgence ?", a: "En cas de forte fièvre, de gonflement qui grossit vite ou s'étend au visage ou au cou, de difficulté à avaler ou à ouvrir la bouche, ou de difficulté à respirer. Dans ces cas, faites-vous soigner immédiatement.", viz: { kind: "chips", items: [{ t: "Forte fièvre" }, { t: "Gonflement qui grossit" }, { t: "Difficulté à avaler" }, { t: "Difficulté à respirer" }] } },
      ],
    },
  },
  {
    service: "implantes-cirugia-oral",
    index: 7,
    slug: "limpieza-dental",
    booking: { s: "cirugia-oral", withOption: true },
    es: {
      summary: "Elimine el sarro y la placa, y salga con los dientes pulidos y la encía más sana, en una sola visita.",
      what: "La limpieza dental (profilaxis) elimina la placa y el sarro que se acumulan en los dientes y debajo del borde de la encía, donde el cepillo no llega. Se hace con un aparato de ultrasonido e instrumentos finos y, al final, se pulen los dientes. Ayuda a prevenir la inflamación y el sangrado de las encías, el mal aliento y las caries, y es especialmente importante si tiene implantes. Si solo viene a la limpieza, no necesita consulta previa: paga solo la limpieza.",
      art: {
        labels: [
          { t: "Ultrasonido", s: "desprende el sarro" },
          { t: "Pulido", s: "dientes lisos" },
          { t: "Sarro", s: "en el borde de la encía" },
          { t: "Encía", s: "se desinflama" },
        ],
        caption: "El ultrasonido desprende el sarro, se pulen los dientes y la encía se desinflama.",
      },
      facts: [
        { i: "tag", t: "RD$3,500", s: "Sin costo de consulta" },
        { i: "home", t: "El mismo día", s: "Puede agendar para hoy" },
        { i: "time", t: "Una sola visita", s: "Sesión breve" },
        { i: "follow", t: "Cada 6 a 12 meses", s: "Según le indique la doctora" },
      ],
      forWho: [
        "Sarro o manchas en los dientes (café, té, tabaco).",
        "Encías que sangran al cepillarse o están inflamadas.",
        "Mal aliento que no mejora.",
        "Pacientes con implantes, coronas o puentes, para cuidarlos.",
        "Su limpieza de rutina, cada 6 a 12 meses.",
      ],
      steps: [
        { t: "Revisión", d: "La doctora revisa sus dientes y encías antes de empezar." },
        { t: "Ultrasonido", d: "Se desprende el sarro de los dientes y de debajo del borde de la encía." },
        { t: "Pulido", d: "Se pulen los dientes para quitar las manchas superficiales y dejar la superficie lisa." },
        { t: "Recomendaciones", d: "Le damos consejos de cepillado e hilo dental y le indicamos cuándo volver." },
      ],
      recovery: "Puede volver a su rutina de inmediato. Es normal algo de sensibilidad o un leve sangrado de la encía ese día, sobre todo si había mucho sarro. Evite café, té o vino tinto unas horas para conservar el pulido.",
      care: {
        expect: [
          { ic: "shield", t: "Durante la limpieza", s: "Se siente la vibración y algo de sensibilidad; no debe doler." },
          { ic: "leaf", t: "Ese día", s: "Algo de sensibilidad o un leve sangrado, que pasan pronto." },
          { ic: "crown", t: "Después", s: "Dientes lisos y encías más sanas." },
        ],
        items: [
          { ic: "brush", t: "Cepillado e hilo", s: "Todos los días" },
          { ic: "bowl", t: "Evite manchar", s: "Café, té o vino, unas horas" },
          { ic: "pill", t: "Sensibilidad", s: "Pasta para dientes sensibles, si hace falta" },
          { ic: "calendar", t: "Próxima limpieza", s: "En 6 a 12 meses" },
        ],
      },
      price: {
        lines: [{ label: "Limpieza dental", value: "RD$3,500" }],
        note: "Si solo viene a la limpieza, no paga consulta. Si además quiere una consulta para otro tratamiento, se suma el costo de la consulta (RD$3,000).",
      },
      faqs: [
        { q: "¿Necesito una consulta antes?", a: "No. Si solo viene a la limpieza, la agenda directamente y paga solo la limpieza (RD$3,500). Si además quiere que la doctora valore otro tratamiento en la misma visita, se suma la consulta.", viz: { kind: "flow", items: [{ t: "Solo limpieza", s: "RD$3,500" }, { t: "Limpieza + consulta", s: "RD$3,500 + RD$3,000" }] } },
        { q: "¿Duele?", a: "No suele doler. Se siente la vibración del ultrasonido y, si hay mucho sarro o la encía está inflamada, algo de sensibilidad que pasa pronto." },
        { q: "¿Cada cuánto debo hacerme una limpieza?", a: "Lo habitual es cada 6 a 12 meses. Si tiene implantes, encías delicadas o se le acumula mucho sarro, la doctora puede indicarle hacerla más seguido.", viz: { kind: "chips", items: [{ t: "Cada 6 a 12 meses" }, { t: "Más seguido con implantes" }] } },
        { q: "¿La limpieza blanquea los dientes?", a: "Quita las manchas superficiales (café, té, tabaco) y los dientes se ven más limpios y brillantes, pero no cambia el color natural del diente como lo hace un blanqueamiento." },
        { q: "¿Necesito radiografía?", a: "No para la limpieza. Si la doctora ve algo que deba estudiarse, se lo indicará." },
      ],
    },
    en: {
      summary: "Remove tartar and plaque and leave with polished teeth and healthier gums, in a single visit.",
      what: "A dental cleaning (prophylaxis) removes the plaque and tartar that build up on the teeth and below the gum line, where a toothbrush can't reach. It is done with an ultrasonic scaler and fine instruments, and the teeth are polished at the end. It helps prevent gum inflammation and bleeding, bad breath and cavities, and it is especially important if you have implants. If you only come for the cleaning, you don't need a prior consultation: you pay only for the cleaning.",
      art: {
        labels: [
          { t: "Ultrasound", s: "loosens the tartar" },
          { t: "Polishing", s: "smooth teeth" },
          { t: "Tartar", s: "at the gum line" },
          { t: "Gum", s: "less inflamed" },
        ],
        caption: "The ultrasonic tip loosens the tartar, the teeth are polished and the gums calm down.",
      },
      facts: [
        { i: "tag", t: "RD$3,500", s: "No consultation fee" },
        { i: "home", t: "Same day", s: "You can book for today" },
        { i: "time", t: "One visit", s: "A short session" },
        { i: "follow", t: "Every 6 to 12 months", s: "As the doctor advises" },
      ],
      forWho: [
        "Tartar or stains on the teeth (coffee, tea, tobacco).",
        "Gums that bleed when brushing or are inflamed.",
        "Bad breath that doesn't improve.",
        "Patients with implants, crowns or bridges, to look after them.",
        "Your routine cleaning, every 6 to 12 months.",
      ],
      steps: [
        { t: "Check-up", d: "The doctor checks your teeth and gums before starting." },
        { t: "Ultrasonic scaling", d: "Tartar is removed from the teeth and from below the gum line." },
        { t: "Polishing", d: "The teeth are polished to remove surface stains and leave them smooth." },
        { t: "Advice", d: "We give you brushing and flossing tips and tell you when to come back." },
      ],
      recovery: "You can go back to your routine right away. Some sensitivity or slight gum bleeding that day is normal, especially if there was a lot of tartar. Avoid coffee, tea or red wine for a few hours to keep the polish.",
      care: {
        expect: [
          { ic: "shield", t: "During the cleaning", s: "You feel the vibration and some sensitivity; it shouldn't hurt." },
          { ic: "leaf", t: "That day", s: "Some sensitivity or slight bleeding, which pass quickly." },
          { ic: "crown", t: "Afterwards", s: "Smooth teeth and healthier gums." },
        ],
        items: [
          { ic: "brush", t: "Brush and floss", s: "Every day" },
          { ic: "bowl", t: "Avoid staining", s: "Coffee, tea or wine, for a few hours" },
          { ic: "pill", t: "Sensitivity", s: "Toothpaste for sensitive teeth, if needed" },
          { ic: "calendar", t: "Next cleaning", s: "In 6 to 12 months" },
        ],
      },
      price: {
        lines: [{ label: "Dental cleaning", value: "RD$3,500" }],
        note: "If you only come for the cleaning, there is no consultation fee. If you also want a consultation for another treatment, the consultation fee (RD$3,000) is added.",
      },
      faqs: [
        { q: "Do I need a consultation first?", a: "No. If you only come for the cleaning, you book it directly and pay only for the cleaning (RD$3,500). If you also want the doctor to assess another treatment at the same visit, the consultation is added.", viz: { kind: "flow", items: [{ t: "Cleaning only", s: "RD$3,500" }, { t: "Cleaning + consultation", s: "RD$3,500 + RD$3,000" }] } },
        { q: "Does it hurt?", a: "It usually doesn't hurt. You feel the vibration of the ultrasonic scaler and, if there is a lot of tartar or the gums are inflamed, some sensitivity that passes quickly." },
        { q: "How often should I have a cleaning?", a: "Usually every 6 to 12 months. If you have implants, delicate gums or build up a lot of tartar, the doctor may recommend more frequent cleanings.", viz: { kind: "chips", items: [{ t: "Every 6 to 12 months" }, { t: "More often with implants" }] } },
        { q: "Does a cleaning whiten the teeth?", a: "It removes surface stains (coffee, tea, tobacco), so the teeth look cleaner and brighter, but it doesn't change the natural colour of the tooth the way whitening does." },
        { q: "Do I need an X-ray?", a: "Not for the cleaning. If the doctor sees something that needs to be checked, she will let you know." },
      ],
    },
    fr: {
      summary: "Éliminez le tartre et la plaque, et repartez avec des dents polies et des gencives plus saines, en une seule visite.",
      what: "Le nettoyage dentaire (détartrage) élimine la plaque et le tartre qui s'accumulent sur les dents et sous le bord de la gencive, là où la brosse n'arrive pas. Il se fait avec un appareil à ultrasons et des instruments fins, puis les dents sont polies. Il aide à prévenir l'inflammation et le saignement des gencives, la mauvaise haleine et les caries, et il est particulièrement important si vous avez des implants. Si vous venez seulement pour le nettoyage, pas besoin de consultation préalable : vous ne payez que le nettoyage.",
      art: {
        labels: [
          { t: "Ultrasons", s: "décollent le tartre" },
          { t: "Polissage", s: "dents lisses" },
          { t: "Tartre", s: "au bord de la gencive" },
          { t: "Gencive", s: "moins enflammée" },
        ],
        caption: "Les ultrasons décollent le tartre, les dents sont polies et la gencive se dégonfle.",
      },
      facts: [
        { i: "tag", t: "RD$3,500", s: "Sans frais de consultation" },
        { i: "home", t: "Le jour même", s: "Réservable pour aujourd'hui" },
        { i: "time", t: "Une seule visite", s: "Une séance courte" },
        { i: "follow", t: "Tous les 6 à 12 mois", s: "Selon l'avis de la docteure" },
      ],
      forWho: [
        "Du tartre ou des taches sur les dents (café, thé, tabac).",
        "Des gencives qui saignent au brossage ou qui sont enflammées.",
        "Une mauvaise haleine qui ne s'améliore pas.",
        "Les patients avec implants, couronnes ou bridges, pour les entretenir.",
        "Votre nettoyage de routine, tous les 6 à 12 mois.",
      ],
      steps: [
        { t: "Contrôle", d: "La docteure examine vos dents et vos gencives avant de commencer." },
        { t: "Ultrasons", d: "Le tartre est retiré des dents et sous le bord de la gencive." },
        { t: "Polissage", d: "Les dents sont polies pour enlever les taches superficielles et laisser une surface lisse." },
        { t: "Conseils", d: "Nous vous donnons des conseils de brossage et de fil dentaire et vous indiquons quand revenir." },
      ],
      recovery: "Vous pouvez reprendre vos activités tout de suite. Un peu de sensibilité ou un léger saignement de la gencive ce jour-là sont normaux, surtout s'il y avait beaucoup de tartre. Évitez café, thé ou vin rouge quelques heures pour garder le polissage.",
      care: {
        expect: [
          { ic: "shield", t: "Pendant le nettoyage", s: "On sent la vibration et un peu de sensibilité ; cela ne doit pas faire mal." },
          { ic: "leaf", t: "Ce jour-là", s: "Un peu de sensibilité ou un léger saignement, qui passent vite." },
          { ic: "crown", t: "Ensuite", s: "Des dents lisses et des gencives plus saines." },
        ],
        items: [
          { ic: "brush", t: "Brosse et fil", s: "Tous les jours" },
          { ic: "bowl", t: "Évitez de tacher", s: "Café, thé ou vin, quelques heures" },
          { ic: "pill", t: "Sensibilité", s: "Dentifrice pour dents sensibles, si besoin" },
          { ic: "calendar", t: "Prochain nettoyage", s: "Dans 6 à 12 mois" },
        ],
      },
      price: {
        lines: [{ label: "Nettoyage dentaire", value: "RD$3,500" }],
        note: "Si vous venez seulement pour le nettoyage, vous ne payez pas de consultation. Si vous souhaitez aussi une consultation pour un autre soin, le prix de la consultation (RD$3,000) s'ajoute.",
      },
      faqs: [
        { q: "Faut-il une consultation avant ?", a: "Non. Si vous venez seulement pour le nettoyage, vous le réservez directement et ne payez que le nettoyage (RD$3,500). Si vous souhaitez aussi que la docteure évalue un autre soin lors de la même visite, la consultation s'ajoute.", viz: { kind: "flow", items: [{ t: "Nettoyage seul", s: "RD$3,500" }, { t: "Nettoyage + consultation", s: "RD$3,500 + RD$3,000" }] } },
        { q: "Est-ce douloureux ?", a: "En général non. On sent la vibration des ultrasons et, s'il y a beaucoup de tartre ou si la gencive est enflammée, un peu de sensibilité qui passe vite." },
        { q: "À quelle fréquence faire un nettoyage ?", a: "En général tous les 6 à 12 mois. Si vous avez des implants, des gencives fragiles ou beaucoup de tartre, la docteure peut vous conseiller de le faire plus souvent.", viz: { kind: "chips", items: [{ t: "Tous les 6 à 12 mois" }, { t: "Plus souvent avec des implants" }] } },
        { q: "Le nettoyage blanchit-il les dents ?", a: "Il enlève les taches superficielles (café, thé, tabac) et les dents paraissent plus propres et plus brillantes, mais il ne change pas la couleur naturelle de la dent comme un blanchiment." },
        { q: "Faut-il une radiographie ?", a: "Pas pour le nettoyage. Si la docteure voit quelque chose à examiner, elle vous le dira." },
      ],
    },
  },
  {
    service: "cirugia-estetica-facial",
    index: 0,
    slug: "lipopapada-perfilamiento-mandibular",
    booking: { s: "estetica-facial", withOption: true },
    es: {
      summary: "Reduzca la grasa bajo el mentón y defina el contorno de la mandíbula para un perfil más armónico.",
      what: "La lipopapada es una liposucción localizada que retira la grasa acumulada bajo el mentón a través de incisiones muy pequeñas. Se puede combinar con el perfilamiento mandibular, que trabaja la grasa del borde de la mandíbula para marcar mejor el ángulo entre el cuello y la cara. El objetivo es un perfil más definido sin perder la naturalidad del rostro.",
      art: {
        labels: [
          { t: "Papada", s: "grasa bajo el mentón" },
          { t: "Incisión", s: "mínima, bajo el mentón" },
          { t: "Mandíbula", s: "contorno más definido" },
        ],
        caption: "Se retira la grasa bajo el mentón para un perfil más definido.",
      },
      facts: [
        { i: "anest", t: "Anestesia local", s: "Con o sin sedación, según el caso" },
        { i: "scar", t: "Incisiones mínimas", s: "Casi imperceptibles" },
        { i: "band", t: "3 días de reposo", s: "Desde el día 4, vida normal" },
        { i: "follow", t: "Resultado final", s: "Cuando baja la inflamación" },
      ],
      forWho: [
        "Personas con grasa acumulada bajo el mentón que no disminuye con dieta ni ejercicio.",
        "Quienes desean un contorno de mandíbula más definido.",
        "Pacientes con buena elasticidad de la piel (si hay mucha flacidez, la doctora puede sugerir combinarla con otro procedimiento).",
        "Personas con buena salud general y expectativas realistas.",
      ],
      steps: [
        { t: "Valoración", d: "La doctora evalúa la cantidad de grasa, la calidad de la piel y las proporciones de su rostro para definir el plan." },
        { t: "Procedimiento", d: "A través de pequeñas incisiones, casi imperceptibles, se aspira la grasa bajo el mentón y en el borde de la mandíbula. Se realiza con anestesia local, con o sin sedación según el caso." },
        { t: "Vendaje o mentonera", d: "Al terminar se coloca una prenda de compresión que ayuda a que la piel se adapte al nuevo contorno." },
        { t: "Controles", d: "La doctora revisa la evolución en las citas de seguimiento hasta ver el resultado final." },
      ],
      recovery: "Los primeros 3 días son de reposo, con la faja (mentonera) puesta todo el día. Desde el día 4 puede retomar sus actividades normales con cuidado, usando la faja todas las noches y, de día, mientras esté en casa, durante una semana. El ejercicio intenso, como el gimnasio o correr, se retoma a partir de la tercera semana. Es normal tener algo de inflamación y moretones los primeros días; el contorno final se aprecia a medida que baja la inflamación. Esta recuperación es la misma para la lipopapada y el perfilamiento mandibular.",
      care: {
        expect: [
          { ic: "bed", t: "Días 1 a 3: reposo", s: "Con la faja (mentonera) puesta todo el día." },
          { ic: "moon", t: "Del día 4 al 10", s: "Vuelve a sus actividades con cuidado; la faja, por las noches y en casa." },
          { ic: "run", t: "Desde la 3.ª semana", s: "Ya puede ir al gimnasio, correr y hacer ejercicio intenso." },
          { ic: "sparkle", t: "Resultado final", s: "El contorno se define a medida que baja la inflamación." },
        ],
        items: [
          { ic: "band", t: "Faja o mentonera", s: "3 días todo el día; luego 1 semana de noche y en casa" },
          { ic: "pill", t: "Medicamentos", s: "Los que indique la doctora" },
          { ic: "pause", t: "Sin ejercicio intenso", s: "Hasta la 3.ª semana" },
          { ic: "calendar", t: "Controles", s: "Asista a sus citas de seguimiento" },
        ],
      },
      faqs: [
        { q: "¿Cuántos días de reposo necesito?", a: "Tres días de reposo, con la faja puesta todo el día. Desde el cuarto día puede volver al trabajo y a sus actividades con cuidado, usando la faja todas las noches y, de día, mientras esté en casa, durante una semana. Para el gimnasio o correr, espere a la tercera semana.", viz: { kind: "flow", items: [{ t: "Días 1 a 3", s: "Reposo con faja" }, { t: "Día 4", s: "Vida normal; faja de noche y en casa" }, { t: "Semana 3", s: "Ejercicio intenso" }] } },
        { q: "¿Deja cicatrices?", a: "Las incisiones son muy pequeñas y se ubican en zonas discretas, como debajo del mentón, por lo que suelen ser poco visibles." },
        { q: "¿El resultado es permanente?", a: "Las células de grasa retiradas no vuelven a formarse. Mantener un peso estable ayuda a conservar el resultado." },
        { q: "¿Cuándo veré el resultado?", a: "Se nota un cambio desde las primeras semanas, pero el contorno final se aprecia cuando baja por completo la inflamación." },
        { q: "¿Cuánto cuesta?", a: "Depende de cada caso. Después de la valoración, el centro le confirmará el costo de su tratamiento." },
      ],
    },
    en: {
      summary: "Reduce fat under the chin and define the jawline for a more balanced profile.",
      what: "Double-chin liposuction removes fat stored under the chin through very small incisions. It can be combined with jawline contouring, which treats the fat along the edge of the jaw to better define the angle between the neck and the face. The goal is a sharper profile that still looks natural.",
      art: {
        labels: [
          { t: "Double chin", s: "fat under the chin" },
          { t: "Incision", s: "tiny, under the chin" },
          { t: "Jawline", s: "sharper contour" },
        ],
        caption: "Fat under the chin is removed for a sharper profile.",
      },
      facts: [
        { i: "anest", t: "Local anesthesia", s: "With or without sedation" },
        { i: "scar", t: "Tiny incisions", s: "Barely visible" },
        { i: "band", t: "3 days of rest", s: "Back to normal from day 4" },
        { i: "follow", t: "Final result", s: "Once the swelling goes down" },
      ],
      forWho: [
        "People with fat under the chin that does not go away with diet or exercise.",
        "Those who want a more defined jawline.",
        "Patients with good skin elasticity (if there is a lot of sagging, the doctor may suggest combining it with another procedure).",
        "People in good general health with realistic expectations.",
      ],
      steps: [
        { t: "Assessment", d: "The doctor evaluates the amount of fat, skin quality and your facial proportions to define the plan." },
        { t: "Procedure", d: "Through tiny, barely visible incisions, fat is suctioned from under the chin and along the jawline. It is done under local anesthesia, with or without sedation depending on the case." },
        { t: "Bandage or chin strap", d: "A compression garment is placed at the end to help the skin adapt to the new contour." },
        { t: "Follow-up", d: "The doctor checks your progress at follow-up visits until the final result." },
      ],
      recovery: "The first 3 days are for rest, wearing the compression garment (chin strap) all day. From day 4 you can return to your normal activities with care, wearing the garment every night and, during the day, while you are at home, for one week. Intense exercise, such as the gym or running, can be resumed from the third week. Some swelling and bruising during the first days are normal; the final contour shows as the swelling goes down. Recovery is the same for chin liposuction and jawline contouring.",
      care: {
        expect: [
          { ic: "bed", t: "Days 1 to 3: rest", s: "Wearing the chin strap all day." },
          { ic: "moon", t: "Days 4 to 10", s: "Back to your activities with care; the strap at night and at home." },
          { ic: "run", t: "From week 3", s: "You can go back to the gym, running and intense exercise." },
          { ic: "sparkle", t: "Final result", s: "The contour takes shape as the swelling goes down." },
        ],
        items: [
          { ic: "band", t: "Chin strap", s: "All day for 3 days; then 1 week at night and at home" },
          { ic: "pill", t: "Medication", s: "As prescribed by the doctor" },
          { ic: "pause", t: "No intense exercise", s: "Until week 3" },
          { ic: "calendar", t: "Check-ups", s: "Attend your follow-up visits" },
        ],
      },
      faqs: [
        { q: "How many days of rest do I need?", a: "Three days of rest, wearing the chin strap all day. From the fourth day you can go back to work and your activities with care, wearing the strap every night and, during the day, while you are at home, for one week. For the gym or running, wait until the third week.", viz: { kind: "flow", items: [{ t: "Days 1 to 3", s: "Rest with strap" }, { t: "Day 4", s: "Normal life; strap at night and at home" }, { t: "Week 3", s: "Intense exercise" }] } },
        { q: "Does it leave scars?", a: "The incisions are very small and placed in discreet areas, such as under the chin, so they are usually barely visible." },
        { q: "Is the result permanent?", a: "The fat cells removed do not grow back. Keeping a stable weight helps maintain the result." },
        { q: "When will I see the result?", a: "A change is noticeable within the first weeks, but the final contour shows once the swelling has fully gone down." },
        { q: "How much does it cost?", a: "It depends on each case. After the assessment, the clinic will confirm the cost of your treatment." },
      ],
    },
    fr: {
      summary: "Réduisez la graisse sous le menton et dessinez la ligne de la mâchoire pour un profil plus équilibré.",
      what: "La liposuccion du double menton retire la graisse accumulée sous le menton par de toutes petites incisions. Elle peut se combiner avec la définition de la mâchoire, qui traite la graisse le long du bord de la mâchoire pour mieux marquer l'angle entre le cou et le visage. L'objectif est un profil plus net qui reste naturel.",
      art: {
        labels: [
          { t: "Double menton", s: "graisse sous le menton" },
          { t: "Incision", s: "minuscule, sous le menton" },
          { t: "Mâchoire", s: "contour plus net" },
        ],
        caption: "La graisse sous le menton est retirée pour un profil plus net.",
      },
      facts: [
        { i: "anest", t: "Anesthésie locale", s: "Avec ou sans sédation" },
        { i: "scar", t: "Incisions minuscules", s: "À peine visibles" },
        { i: "band", t: "3 jours de repos", s: "Vie normale dès le jour 4" },
        { i: "follow", t: "Résultat final", s: "Une fois le gonflement résorbé" },
      ],
      forWho: [
        "Les personnes avec de la graisse sous le menton qui ne disparaît pas avec le régime ou le sport.",
        "Celles qui veulent une mâchoire plus dessinée.",
        "Les patients avec une bonne élasticité de la peau (en cas de fort relâchement, la docteure peut proposer de la combiner avec une autre intervention).",
        "Les personnes en bonne santé générale avec des attentes réalistes.",
      ],
      steps: [
        { t: "Évaluation", d: "La docteure évalue la quantité de graisse, la qualité de la peau et les proportions de votre visage pour définir le plan." },
        { t: "Intervention", d: "Par de minuscules incisions à peine visibles, la graisse est aspirée sous le menton et le long de la mâchoire. L'intervention se fait sous anesthésie locale, avec ou sans sédation selon le cas." },
        { t: "Bandage ou mentonnière", d: "Un vêtement de compression est posé à la fin pour aider la peau à s'adapter au nouveau contour." },
        { t: "Suivi", d: "La docteure vérifie votre évolution lors des visites de contrôle jusqu'au résultat final." },
      ],
      recovery: "Les 3 premiers jours sont consacrés au repos, avec la mentonnière portée toute la journée. Dès le jour 4, vous pouvez reprendre vos activités normales avec prudence, en portant la mentonnière toutes les nuits et, le jour, quand vous êtes chez vous, pendant une semaine. L'exercice intense, comme la salle de sport ou la course, reprend à partir de la troisième semaine. Un peu de gonflement et quelques bleus les premiers jours sont normaux ; le contour final apparaît à mesure que le gonflement diminue. La récupération est la même pour la liposuccion du double menton et le remodelage de la mâchoire.",
      care: {
        expect: [
          { ic: "bed", t: "Jours 1 à 3 : repos", s: "Avec la mentonnière toute la journée." },
          { ic: "moon", t: "Du jour 4 au jour 10", s: "Reprise des activités avec prudence ; la mentonnière la nuit et à la maison." },
          { ic: "run", t: "Dès la 3e semaine", s: "Salle de sport, course et exercice intense possibles." },
          { ic: "sparkle", t: "Résultat final", s: "Le contour se dessine à mesure que le gonflement diminue." },
        ],
        items: [
          { ic: "band", t: "Mentonnière", s: "3 jours en continu ; puis 1 semaine la nuit et à la maison" },
          { ic: "pill", t: "Médicaments", s: "Ceux prescrits par la docteure" },
          { ic: "pause", t: "Pas d'exercice intense", s: "Jusqu'à la 3e semaine" },
          { ic: "calendar", t: "Contrôles", s: "Venez à vos rendez-vous de suivi" },
        ],
      },
      faqs: [
        { q: "Combien de jours de repos faut-il ?", a: "Trois jours de repos, avec la mentonnière toute la journée. Dès le quatrième jour, vous pouvez reprendre le travail et vos activités avec prudence, en portant la mentonnière toutes les nuits et, le jour, quand vous êtes chez vous, pendant une semaine. Pour la salle de sport ou la course, attendez la troisième semaine.", viz: { kind: "flow", items: [{ t: "Jours 1 à 3", s: "Repos avec mentonnière" }, { t: "Jour 4", s: "Vie normale ; mentonnière la nuit et à la maison" }, { t: "Semaine 3", s: "Exercice intense" }] } },
        { q: "Est-ce que cela laisse des cicatrices ?", a: "Les incisions sont très petites et placées dans des zones discrètes, comme sous le menton, elles sont donc généralement à peine visibles." },
        { q: "Le résultat est-il définitif ?", a: "Les cellules graisseuses retirées ne repoussent pas. Garder un poids stable aide à conserver le résultat." },
        { q: "Quand verrai-je le résultat ?", a: "Le changement se remarque dès les premières semaines, mais le contour final apparaît une fois le gonflement complètement résorbé." },
        { q: "Combien ça coûte ?", a: "Cela dépend de chaque cas. Après l'évaluation, la clinique vous confirmera le coût de votre traitement." },
      ],
    },
  },
  {
    service: "cirugia-estetica-facial",
    index: 1,
    slug: "platismoplastia",
    booking: { s: "estetica-facial", withOption: true },
    es: {
      summary: "Corrija las bandas verticales del cuello y defina el ángulo entre el cuello y la mandíbula.",
      what: "El platisma es un músculo delgado que cubre la parte delantera del cuello. Con los años, sus bordes se separan y se marcan como bandas verticales, y el cuello pierde definición. La platismoplastia une y tensa este músculo, por lo general a través de una pequeña incisión bajo el mentón, para devolverle al cuello un contorno más firme y joven.",
      art: {
        labels: [
          { t: "Bandas", s: "músculo separado" },
          { t: "Unión central", s: "el músculo se tensa" },
          { t: "Incisión", s: "discreta, bajo el mentón" },
        ],
        caption: "Se unen los bordes del músculo para un cuello más firme y definido.",
      },
      facts: [
        { i: "scar", t: "Incisión discreta", s: "Bajo el mentón" },
        { i: "plan", t: "Combinable", s: "Con lipopapada o lifting" },
        { i: "band", t: "Vendaje", s: "Los primeros días" },
        { i: "follow", t: "Controles", s: "Hasta el resultado final" },
      ],
      forWho: [
        "Personas con bandas verticales visibles en el cuello.",
        "Quienes notan pérdida de definición entre el cuello y la mandíbula.",
        "Pacientes que desean mejorar el cuello sin un lifting completo (la doctora valora si es suficiente o conviene combinarlo).",
        "Personas con buena salud general.",
      ],
      steps: [
        { t: "Valoración", d: "La doctora examina el músculo, la piel y la grasa del cuello para decidir la técnica más adecuada." },
        { t: "Procedimiento", d: "A través de una incisión discreta bajo el mentón se unen y tensan los bordes del músculo. Puede combinarse con lipopapada. La anestesia se define según el caso." },
        { t: "Vendaje", d: "Se coloca una prenda de compresión para proteger la zona y ayudar a que el cuello se adapte." },
        { t: "Controles", d: "Se retiran los puntos y se revisa la evolución en las citas de seguimiento." },
      ],
      recovery: "Durante los primeros días puede haber inflamación, sensación de tirantez y algunos moretones. Se recomienda mantener la cabeza elevada al dormir y evitar esfuerzos durante el tiempo que indique la doctora. El resultado se va definiendo a medida que baja la inflamación.",
      faqs: [
        { q: "¿Es lo mismo que un lifting de cuello?", a: "No exactamente. La platismoplastia trabaja el músculo; el lifting también retira y reposiciona la piel. En la valoración la doctora le dirá qué necesita su caso." },
        { q: "¿Se nota la cicatriz?", a: "La incisión se ubica bajo el mentón, una zona poco visible, y con el tiempo suele quedar muy discreta." },
        { q: "¿Se puede combinar con otros procedimientos?", a: "Sí. Con frecuencia se combina con lipopapada o con lifting facial y de cuello." },
        { q: "¿Cuánto cuesta?", a: "Depende de cada caso. Después de la valoración, el centro le confirmará el costo de su tratamiento." },
      ],
    },
    en: {
      summary: "Correct vertical neck bands and define the angle between the neck and the jaw.",
      what: "The platysma is a thin muscle covering the front of the neck. Over the years its edges separate and show as vertical bands, and the neck loses definition. Platysmaplasty joins and tightens this muscle, usually through a small incision under the chin, to give the neck a firmer, younger contour.",
      art: {
        labels: [
          { t: "Neck bands", s: "separated muscle" },
          { t: "Central repair", s: "muscle is tightened" },
          { t: "Incision", s: "discreet, under the chin" },
        ],
        caption: "The muscle edges are joined for a firmer, more defined neck.",
      },
      facts: [
        { i: "scar", t: "Discreet incision", s: "Under the chin" },
        { i: "plan", t: "Can be combined", s: "With chin liposuction or a lift" },
        { i: "band", t: "Bandage", s: "For the first days" },
        { i: "follow", t: "Follow-up", s: "Until the final result" },
      ],
      forWho: [
        "People with visible vertical bands on the neck.",
        "Those who notice a loss of definition between the neck and the jaw.",
        "Patients who want to improve the neck without a full lift (the doctor assesses whether it is enough or should be combined).",
        "People in good general health.",
      ],
      steps: [
        { t: "Assessment", d: "The doctor examines the muscle, skin and fat of the neck to choose the most suitable technique." },
        { t: "Procedure", d: "Through a discreet incision under the chin, the edges of the muscle are joined and tightened. It can be combined with double-chin liposuction. Anesthesia is decided case by case." },
        { t: "Bandage", d: "A compression garment protects the area and helps the neck adapt." },
        { t: "Follow-up", d: "Stitches are removed and progress is checked at follow-up visits." },
      ],
      recovery: "During the first days there may be swelling, a feeling of tightness and some bruising. Keeping your head elevated while sleeping and avoiding strain for as long as the doctor indicates is recommended. The result becomes clearer as swelling goes down.",
      faqs: [
        { q: "Is it the same as a neck lift?", a: "Not exactly. Platysmaplasty works on the muscle; a lift also removes and repositions skin. At the assessment the doctor will tell you what your case needs." },
        { q: "Is the scar visible?", a: "The incision is under the chin, a barely visible area, and it usually becomes very discreet over time." },
        { q: "Can it be combined with other procedures?", a: "Yes. It is often combined with double-chin liposuction or a face and neck lift." },
        { q: "How much does it cost?", a: "It depends on each case. After the assessment, the clinic will confirm the cost of your treatment." },
      ],
    },
    fr: {
      summary: "Corrigez les cordes verticales du cou et définissez l'angle entre le cou et la mâchoire.",
      what: "Le platysma est un muscle fin qui recouvre l'avant du cou. Avec les années, ses bords se séparent et apparaissent comme des cordes verticales, et le cou perd sa définition. La platysmaplastie réunit et retend ce muscle, en général par une petite incision sous le menton, pour donner au cou un contour plus ferme et plus jeune.",
      art: {
        labels: [
          { t: "Cordes du cou", s: "muscle séparé" },
          { t: "Réparation", s: "muscle retendu" },
          { t: "Incision", s: "discrète, sous le menton" },
        ],
        caption: "Les bords du muscle sont réunis pour un cou plus ferme et mieux dessiné.",
      },
      facts: [
        { i: "scar", t: "Incision discrète", s: "Sous le menton" },
        { i: "plan", t: "Peut se combiner", s: "Avec la liposuccion du menton ou un lifting" },
        { i: "band", t: "Bandage", s: "Les premiers jours" },
        { i: "follow", t: "Suivi", s: "Jusqu'au résultat final" },
      ],
      forWho: [
        "Les personnes avec des cordes verticales visibles sur le cou.",
        "Celles qui remarquent une perte de définition entre le cou et la mâchoire.",
        "Les patients qui veulent améliorer le cou sans lifting complet (la docteure évalue si cela suffit ou s'il faut combiner).",
        "Les personnes en bonne santé générale.",
      ],
      steps: [
        { t: "Évaluation", d: "La docteure examine le muscle, la peau et la graisse du cou pour choisir la technique la plus adaptée." },
        { t: "Intervention", d: "Par une incision discrète sous le menton, les bords du muscle sont réunis et retendus. Elle peut se combiner avec la liposuccion du double menton. L'anesthésie est décidée au cas par cas." },
        { t: "Bandage", d: "Un vêtement de compression protège la zone et aide le cou à s'adapter." },
        { t: "Suivi", d: "Les points sont retirés et l'évolution est vérifiée lors des visites de contrôle." },
      ],
      recovery: "Les premiers jours, il peut y avoir un gonflement, une sensation de tiraillement et quelques bleus. Il est recommandé de dormir la tête surélevée et d'éviter les efforts le temps indiqué par la docteure. Le résultat se précise à mesure que le gonflement diminue.",
      faqs: [
        { q: "Est-ce la même chose qu'un lifting du cou ?", a: "Pas exactement. La platysmaplastie agit sur le muscle ; un lifting retire et repositionne aussi la peau. Lors de l'évaluation, la docteure vous dira ce dont votre cas a besoin." },
        { q: "La cicatrice est-elle visible ?", a: "L'incision est sous le menton, une zone peu visible, et elle devient en général très discrète avec le temps." },
        { q: "Peut-on la combiner avec d'autres interventions ?", a: "Oui. Elle se combine souvent avec la liposuccion du double menton ou un lifting du visage et du cou." },
        { q: "Combien ça coûte ?", a: "Cela dépend de chaque cas. Après l'évaluation, la clinique vous confirmera le coût de votre traitement." },
      ],
    },
  },
  {
    service: "cirugia-estetica-facial",
    index: 2,
    slug: "blefaroplastia",
    booking: { s: "estetica-facial", withOption: true },
    es: {
      summary: "Retire el exceso de piel o las bolsas de los párpados para una mirada más descansada.",
      what: "La blefaroplastia es la cirugía de los párpados. En el párpado superior retira el exceso de piel que hace ver la mirada cansada y que, en algunos casos, llega a molestar la visión. En el párpado inferior corrige las bolsas. Las incisiones siguen los pliegues naturales del ojo, por lo que la cicatriz queda muy disimulada.",
      art: {
        labels: [
          { t: "Pliegue", s: "aquí queda la cicatriz" },
          { t: "Exceso de piel", s: "se retira" },
          { t: "Bolsas", s: "se corrigen" },
        ],
        caption: "Se retira la piel sobrante y la cicatriz queda en el pliegue natural del párpado.",
      },
      facts: [
        { i: "anest", t: "Anestesia local", s: "Con o sin sedación" },
        { i: "scar", t: "Cicatriz oculta", s: "En el pliegue del párpado" },
        { i: "time", t: "Puntos", s: "Se retiran en pocos días" },
        { i: "follow", t: "1 a 2 semanas", s: "De inflamación y moretones" },
      ],
      forWho: [
        "Personas con piel sobrante en los párpados superiores.",
        "Quienes tienen bolsas marcadas bajo los ojos.",
        "Quienes sienten que su mirada se ve cansada aunque hayan descansado.",
        "Personas sin enfermedades oculares activas (se revisa en la valoración).",
      ],
      steps: [
        { t: "Valoración", d: "La doctora evalúa los párpados, la piel y las bolsas, y revisa su historia de salud ocular." },
        { t: "Procedimiento", d: "Se realiza con anestesia local, con o sin sedación. Se retira el exceso de piel y, si es necesario, se corrigen las bolsas a través de incisiones en los pliegues naturales." },
        { t: "Retiro de puntos", d: "Los puntos se retiran pocos días después, según indique la doctora." },
        { t: "Controles", d: "Se revisa la cicatrización y la evolución hasta el resultado final." },
      ],
      recovery: "Es normal tener inflamación y moretones alrededor de los ojos durante la primera o segunda semana. Ayudan las compresas frías, dormir con la cabeza elevada y evitar el esfuerzo. Se recomienda no usar lentes de contacto ni maquillaje en la zona hasta que la doctora lo indique.",
      faqs: [
        { q: "¿Se ven las cicatrices?", a: "Las incisiones siguen el pliegue natural del párpado o se ubican junto a las pestañas, por lo que con el tiempo quedan muy disimuladas." },
        { q: "¿Cuándo puedo volver a mis actividades?", a: "Muchas personas retoman las actividades tranquilas en pocos días. La doctora le indicará cuándo volver al ejercicio." },
        { q: "¿Puedo hacerme los párpados superiores e inferiores juntos?", a: "Sí, se pueden tratar en el mismo procedimiento si su caso lo requiere." },
        { q: "¿Cuánto cuesta?", a: "Depende de cada caso. Después de la valoración, el centro le confirmará el costo de su tratamiento." },
      ],
    },
    en: {
      summary: "Remove excess skin or bags from the eyelids for a more rested look.",
      what: "Blepharoplasty is eyelid surgery. On the upper eyelid it removes the excess skin that makes the eyes look tired and, in some cases, can even get in the way of vision. On the lower eyelid it corrects under-eye bags. The incisions follow the natural folds of the eye, so the scar is very well hidden.",
      art: {
        labels: [
          { t: "Eyelid crease", s: "where the scar hides" },
          { t: "Excess skin", s: "removed" },
          { t: "Bags", s: "corrected" },
        ],
        caption: "Excess skin is removed and the scar sits in the natural eyelid crease.",
      },
      facts: [
        { i: "anest", t: "Local anesthesia", s: "With or without sedation" },
        { i: "scar", t: "Hidden scar", s: "In the eyelid crease" },
        { i: "time", t: "Stitches", s: "Removed within a few days" },
        { i: "follow", t: "1 to 2 weeks", s: "Of swelling and bruising" },
      ],
      forWho: [
        "People with excess skin on the upper eyelids.",
        "Those with noticeable bags under the eyes.",
        "Those who feel their eyes look tired even when rested.",
        "People without active eye disease (checked at the assessment).",
      ],
      steps: [
        { t: "Assessment", d: "The doctor evaluates the eyelids, skin and bags, and reviews your eye health history." },
        { t: "Procedure", d: "It is done under local anesthesia, with or without sedation. Excess skin is removed and, if needed, the bags are corrected through incisions in the natural folds." },
        { t: "Stitch removal", d: "Stitches are removed a few days later, as the doctor indicates." },
        { t: "Follow-up", d: "Healing and progress are checked until the final result." },
      ],
      recovery: "Swelling and bruising around the eyes during the first one or two weeks are normal. Cold compresses, sleeping with your head elevated and avoiding strain help. Avoid contact lenses and makeup in the area until the doctor says otherwise.",
      faqs: [
        { q: "Are the scars visible?", a: "The incisions follow the natural eyelid crease or sit just below the lashes, so over time they become very discreet." },
        { q: "When can I return to my activities?", a: "Many people return to light activities within a few days. The doctor will tell you when you can exercise again." },
        { q: "Can I have upper and lower eyelids done together?", a: "Yes, both can be treated in the same procedure if your case requires it." },
        { q: "How much does it cost?", a: "It depends on each case. After the assessment, the clinic will confirm the cost of your treatment." },
      ],
    },
    fr: {
      summary: "Retirez l'excès de peau ou les poches des paupières pour un regard plus reposé.",
      what: "La blépharoplastie est la chirurgie des paupières. Sur la paupière supérieure, elle retire l'excès de peau qui donne un air fatigué et, dans certains cas, peut même gêner la vue. Sur la paupière inférieure, elle corrige les poches sous les yeux. Les incisions suivent les plis naturels de l'œil, la cicatrice est donc très bien cachée.",
      art: {
        labels: [
          { t: "Pli de la paupière", s: "où se cache la cicatrice" },
          { t: "Excès de peau", s: "removed" },
          { t: "Poches", s: "corrected" },
        ],
        caption: "L'excès de peau est retiré et la cicatrice se place dans le pli naturel de la paupière.",
      },
      facts: [
        { i: "anest", t: "Anesthésie locale", s: "Avec ou sans sédation" },
        { i: "scar", t: "Cicatrice cachée", s: "Dans le pli de la paupière" },
        { i: "time", t: "Points", s: "Retirés en quelques jours" },
        { i: "follow", t: "1 à 2 semaines", s: "De gonflement et de bleus" },
      ],
      forWho: [
        "Les personnes avec un excès de peau sur les paupières supérieures.",
        "Celles qui ont des poches marquées sous les yeux.",
        "Celles qui trouvent leur regard fatigué même reposées.",
        "Les personnes sans maladie oculaire active (vérifié lors de l'évaluation).",
      ],
      steps: [
        { t: "Évaluation", d: "La docteure évalue les paupières, la peau et les poches, et revoit vos antécédents de santé oculaire." },
        { t: "Intervention", d: "L'intervention se fait sous anesthésie locale, avec ou sans sédation. L'excès de peau est retiré et, si besoin, les poches sont corrigées par des incisions dans les plis naturels." },
        { t: "Retrait des points", d: "Les points sont retirés quelques jours plus tard, selon les indications de la docteure." },
        { t: "Suivi", d: "La cicatrisation et l'évolution sont vérifiées jusqu'au résultat final." },
      ],
      recovery: "Un gonflement et des bleus autour des yeux pendant la première ou les deux premières semaines sont normaux. Les compresses froides, dormir la tête surélevée et éviter les efforts aident. Évitez les lentilles de contact et le maquillage sur la zone jusqu'à ce que la docteure vous le permette.",
      faqs: [
        { q: "Les cicatrices sont-elles visibles ?", a: "Les incisions suivent le pli naturel de la paupière ou se situent juste sous les cils, elles deviennent donc très discrètes avec le temps." },
        { q: "Quand puis-je reprendre mes activités ?", a: "Beaucoup de personnes reprennent des activités légères en quelques jours. La docteure vous dira quand reprendre le sport." },
        { q: "Puis-je faire les paupières supérieures et inférieures en même temps ?", a: "Oui, les deux peuvent être traitées lors de la même intervention si votre cas le demande." },
        { q: "Combien ça coûte ?", a: "Cela dépend de chaque cas. Après l'évaluation, la clinique vous confirmera le coût de votre traitement." },
      ],
    },
  },
  {
    service: "cirugia-estetica-facial",
    index: 3,
    slug: "otoplastia",
    booking: { s: "estetica-facial", withOption: true },
    es: {
      summary: "Corrija las orejas prominentes y llévelas a una posición más armónica con el rostro.",
      what: "La otoplastia remodela el cartílago de la oreja para acercarla a la cabeza o corregir su forma. Es una de las cirugías más agradecidas, porque con un cambio pequeño se logra mucha armonía en el rostro. La incisión se hace por detrás de la oreja, donde la cicatriz queda oculta.",
      art: {
        labels: [
          { t: "Prominente", s: "posición anterior" },
          { t: "Nueva posición", s: "más cerca de la cabeza" },
          { t: "Incisión", s: "oculta tras la oreja" },
        ],
        caption: "El cartílago se remodela para que la oreja quede más cerca de la cabeza.",
      },
      facts: [
        { i: "scar", t: "Cicatriz oculta", s: "Detrás de la oreja" },
        { i: "band", t: "Banda elástica", s: "Para dormir, las primeras semanas" },
        { i: "people", t: "Niños y adultos", s: "Desde la edad que indique la doctora" },
        { i: "follow", t: "Resultado duradero", s: "En la gran mayoría de los casos" },
      ],
      forWho: [
        "Niños, a partir de la edad que indique la doctora, y adultos con orejas separadas o prominentes.",
        "Personas con orejas de forma o tamaño diferente entre sí.",
        "Quienes se sienten incómodos con la forma de sus orejas.",
        "Personas con buena salud general.",
      ],
      steps: [
        { t: "Valoración", d: "La doctora analiza la forma del cartílago y la posición de las orejas y le explica el resultado esperado." },
        { t: "Procedimiento", d: "A través de una incisión por detrás de la oreja se remodela el cartílago y se fija en su nueva posición. El tipo de anestesia depende de la edad y del caso." },
        { t: "Vendaje", d: "Se coloca un vendaje en la cabeza los primeros días y luego una banda elástica, sobre todo para dormir." },
        { t: "Controles", d: "Se retiran los puntos y se revisa la evolución hasta el resultado final." },
      ],
      recovery: "Las primeras noches puede haber molestias y sensibilidad, que se controlan con los medicamentos indicados. La banda elástica protege las orejas mientras cicatrizan, por el tiempo que indique la doctora. Se recomienda evitar golpes y deportes de contacto durante las primeras semanas.",
      faqs: [
        { q: "¿Desde qué edad se puede hacer?", a: "Se puede realizar en niños cuando la oreja ha alcanzado casi su tamaño adulto. La doctora le orientará según la edad y el caso." },
        { q: "¿Se ve la cicatriz?", a: "Queda por detrás de la oreja, en el pliegue con la cabeza, por lo que normalmente no se ve." },
        { q: "¿El resultado es permanente?", a: "Sí, en la gran mayoría de los casos el resultado se mantiene en el tiempo." },
        { q: "¿Cuánto cuesta?", a: "Depende de cada caso. Después de la valoración, el centro le confirmará el costo de su tratamiento." },
      ],
    },
    en: {
      summary: "Correct prominent ears and bring them into a more balanced position with the face.",
      what: "Otoplasty reshapes the ear cartilage to bring the ear closer to the head or correct its shape. It is one of the most rewarding surgeries, because a small change brings a lot of harmony to the face. The incision is made behind the ear, where the scar stays hidden.",
      art: {
        labels: [
          { t: "Prominent", s: "previous position" },
          { t: "New position", s: "closer to the head" },
          { t: "Incision", s: "hidden behind the ear" },
        ],
        caption: "The cartilage is reshaped so the ear sits closer to the head.",
      },
      facts: [
        { i: "scar", t: "Hidden scar", s: "Behind the ear" },
        { i: "band", t: "Headband", s: "For sleeping, first weeks" },
        { i: "people", t: "Children and adults", s: "From the age the doctor advises" },
        { i: "follow", t: "Lasting result", s: "In the vast majority of cases" },
      ],
      forWho: [
        "Children, from the age the doctor recommends, and adults with protruding or prominent ears.",
        "People whose ears differ in shape or size.",
        "Those who feel uncomfortable with the shape of their ears.",
        "People in good general health.",
      ],
      steps: [
        { t: "Assessment", d: "The doctor analyzes the cartilage shape and ear position and explains the expected result." },
        { t: "Procedure", d: "Through an incision behind the ear, the cartilage is reshaped and fixed in its new position. The type of anesthesia depends on age and the case." },
        { t: "Bandage", d: "A head bandage is worn for the first days, followed by an elastic headband, mainly for sleeping." },
        { t: "Follow-up", d: "Stitches are removed and progress is checked until the final result." },
      ],
      recovery: "The first nights may bring some discomfort and tenderness, controlled with the prescribed medication. The headband protects the ears while they heal, for as long as the doctor indicates. Avoid knocks and contact sports during the first weeks.",
      faqs: [
        { q: "From what age can it be done?", a: "It can be done in children once the ear has nearly reached its adult size. The doctor will advise you based on age and the case." },
        { q: "Is the scar visible?", a: "It sits behind the ear, in the fold with the head, so it is normally not visible." },
        { q: "Is the result permanent?", a: "Yes, in the vast majority of cases the result lasts over time." },
        { q: "How much does it cost?", a: "It depends on each case. After the assessment, the clinic will confirm the cost of your treatment." },
      ],
    },
    fr: {
      summary: "Corrigez les oreilles décollées et rapprochez-les dans une position plus harmonieuse avec le visage.",
      what: "L'otoplastie remodèle le cartilage de l'oreille pour la rapprocher de la tête ou en corriger la forme. C'est l'une des chirurgies les plus gratifiantes, car un petit changement apporte beaucoup d'harmonie au visage. L'incision se fait derrière l'oreille, où la cicatrice reste cachée.",
      art: {
        labels: [
          { t: "Décollée", s: "position d'avant" },
          { t: "Nouvelle position", s: "plus près de la tête" },
          { t: "Incision", s: "cachée derrière l'oreille" },
        ],
        caption: "Le cartilage est remodelé pour que l'oreille se place plus près de la tête.",
      },
      facts: [
        { i: "scar", t: "Cicatrice cachée", s: "Derrière l'oreille" },
        { i: "band", t: "Bandeau", s: "Pour dormir, les premières semaines" },
        { i: "people", t: "Enfants et adultes", s: "À partir de l'âge conseillé par la docteure" },
        { i: "follow", t: "Résultat durable", s: "Dans la grande majorité des cas" },
      ],
      forWho: [
        "Les enfants, à partir de l'âge recommandé par la docteure, et les adultes aux oreilles décollées ou proéminentes.",
        "Les personnes dont les oreilles diffèrent de forme ou de taille.",
        "Celles qui se sentent mal à l'aise avec la forme de leurs oreilles.",
        "Les personnes en bonne santé générale.",
      ],
      steps: [
        { t: "Évaluation", d: "La docteure analyse la forme du cartilage et la position de l'oreille, et vous explique le résultat attendu." },
        { t: "Intervention", d: "Par une incision derrière l'oreille, le cartilage est remodelé et fixé dans sa nouvelle position. Le type d'anesthésie dépend de l'âge et du cas." },
        { t: "Bandage", d: "Un bandage de tête se porte les premiers jours, puis un bandeau élastique, surtout pour dormir." },
        { t: "Suivi", d: "Les points sont retirés et l'évolution est vérifiée jusqu'au résultat final." },
      ],
      recovery: "Les premières nuits peuvent être un peu inconfortables et sensibles, ce qui se contrôle avec les médicaments prescrits. Le bandeau protège les oreilles pendant la cicatrisation, le temps indiqué par la docteure. Évitez les chocs et les sports de contact les premières semaines.",
      faqs: [
        { q: "À partir de quel âge peut-on la faire ?", a: "Elle peut se faire chez l'enfant une fois que l'oreille a presque atteint sa taille adulte. La docteure vous conseillera selon l'âge et le cas." },
        { q: "La cicatrice est-elle visible ?", a: "Elle se trouve derrière l'oreille, dans le pli avec la tête, elle n'est donc normalement pas visible." },
        { q: "Le résultat est-il définitif ?", a: "Oui, dans la grande majorité des cas, le résultat dure dans le temps." },
        { q: "Combien ça coûte ?", a: "Cela dépend de chaque cas. Après l'évaluation, la clinique vous confirmera le coût de votre traitement." },
      ],
    },
  },
  {
    service: "cirugia-estetica-facial",
    index: 4,
    slug: "bichectomia",
    booking: { s: "estetica-facial", withOption: true },
    es: {
      summary: "Afine las mejillas y estilice el rostro retirando las bolsas de Bichat, sin cicatrices visibles.",
      what: "Las bolsas de Bichat son depósitos de grasa ubicados en la parte baja de las mejillas. Cuando son grandes, dan un aspecto de cara redonda o de mejillas muy llenas. La bichectomía retira parte de esa grasa a través de una pequeña incisión por dentro de la boca, por lo que no deja cicatrices en la piel.",
      art: {
        labels: [
          { t: "Contorno", s: "rostro más estilizado" },
          { t: "Bichat", s: "grasa de la mejilla" },
          { t: "Incisión", s: "por dentro de la boca" },
        ],
        caption: "Se reduce la grasa de las mejillas desde dentro de la boca, sin cicatrices en la piel.",
      },
      facts: [
        { i: "scar", t: "Sin cicatriz visible", s: "La incisión es dentro de la boca" },
        { i: "anest", t: "Anestesia local", s: "Procedimiento corto" },
        { i: "plan", t: "Valoración cuidadosa", s: "No todos los rostros lo necesitan" },
        { i: "follow", t: "Resultado progresivo", s: "Se afina en los meses siguientes" },
      ],
      forWho: [
        "Personas con mejillas muy llenas o rostro redondeado por las bolsas de Bichat.",
        "Quienes desean un rostro más estilizado y pómulos más marcados.",
        "Personas que se muerden con frecuencia la parte interna de las mejillas.",
        "Pacientes en los que la doctora confirme que la grasa de Bichat es la causa del volumen (no todos los rostros redondos lo son).",
      ],
      steps: [
        { t: "Valoración", d: "La doctora analiza la estructura de su rostro para confirmar si la bichectomía le favorece, pensando también en cómo envejecerá su cara." },
        { t: "Procedimiento", d: "Con anestesia local, se hace una pequeña incisión dentro de la boca y se retira la cantidad adecuada de grasa. Es un procedimiento corto." },
        { t: "Cuidados", d: "Se indica dieta blanda, higiene oral cuidadosa y los medicamentos necesarios." },
        { t: "Controles", d: "Se revisa la cicatrización de la boca y la evolución del contorno." },
      ],
      recovery: "La inflamación de las mejillas es normal durante los primeros días o semanas. Se recomienda dieta blanda y enjuagues según las indicaciones. El rostro se va afinando de forma progresiva y el resultado final se aprecia en los meses siguientes.",
      faqs: [
        { q: "¿Deja cicatriz?", a: "No en la piel. La incisión es por dentro de la boca y cicatriza sin marcas visibles." },
        { q: "¿Es para todo el mundo?", a: "No. En algunos rostros retirar esta grasa no es conveniente. Por eso la doctora lo evalúa con cuidado en la valoración." },
        { q: "¿Cuándo veré el resultado?", a: "El cambio es progresivo: se nota en las primeras semanas y el contorno final aparece en los meses siguientes." },
        { q: "¿Cuánto cuesta?", a: "Depende de cada caso. Después de la valoración, el centro le confirmará el costo de su tratamiento." },
      ],
    },
    en: {
      summary: "Slim the cheeks and refine the face by removing the buccal fat pads, with no visible scars.",
      what: "The buccal fat pads (Bichat's fat pads) are fat deposits in the lower cheeks. When they are large, they give a round face or very full cheeks. Buccal fat removal takes out part of this fat through a small incision inside the mouth, so it leaves no scars on the skin.",
      art: {
        labels: [
          { t: "Contour", s: "slimmer face" },
          { t: "Buccal fat", s: "cheek fat pad" },
          { t: "Incision", s: "inside the mouth" },
        ],
        caption: "Cheek fat is reduced from inside the mouth, with no scars on the skin.",
      },
      facts: [
        { i: "scar", t: "No visible scar", s: "The incision is inside the mouth" },
        { i: "anest", t: "Local anesthesia", s: "A short procedure" },
        { i: "plan", t: "Careful assessment", s: "Not every face needs it" },
        { i: "follow", t: "Gradual result", s: "Refines over the following months" },
      ],
      forWho: [
        "People with very full cheeks or a round face due to buccal fat.",
        "Those who want a more sculpted face and more defined cheekbones.",
        "People who often bite the inside of their cheeks.",
        "Patients in whom the doctor confirms that buccal fat is the cause of the volume (not every round face is).",
      ],
      steps: [
        { t: "Assessment", d: "The doctor analyzes your facial structure to confirm whether buccal fat removal suits you, also considering how your face will age." },
        { t: "Procedure", d: "Under local anesthesia, a small incision is made inside the mouth and the right amount of fat is removed. It is a short procedure." },
        { t: "Care", d: "A soft diet, careful oral hygiene and the necessary medication are prescribed." },
        { t: "Follow-up", d: "Healing inside the mouth and the evolution of the contour are checked." },
      ],
      recovery: "Cheek swelling is normal during the first days or weeks. A soft diet and rinses as instructed are recommended. The face slims gradually and the final result shows over the following months.",
      faqs: [
        { q: "Does it leave a scar?", a: "Not on the skin. The incision is inside the mouth and heals without visible marks." },
        { q: "Is it for everyone?", a: "No. For some faces removing this fat is not advisable, which is why the doctor assesses it carefully." },
        { q: "When will I see the result?", a: "The change is gradual: noticeable in the first weeks, with the final contour over the following months." },
        { q: "How much does it cost?", a: "It depends on each case. After the assessment, the clinic will confirm the cost of your treatment." },
      ],
    },
    fr: {
      summary: "Affinez les joues et le visage en retirant les boules de Bichat, sans cicatrices visibles.",
      what: "Les boules de Bichat sont des amas de graisse situés dans le bas des joues. Lorsqu'elles sont volumineuses, elles donnent un visage rond ou des joues très pleines. La bichectomie retire une partie de cette graisse par une petite incision à l'intérieur de la bouche, elle ne laisse donc pas de cicatrice sur la peau.",
      art: {
        labels: [
          { t: "Contour", s: "visage plus fin" },
          { t: "Boule de Bichat", s: "amas graisseux de la joue" },
          { t: "Incision", s: "à l'intérieur de la bouche" },
        ],
        caption: "La graisse des joues est réduite par l'intérieur de la bouche, sans cicatrice sur la peau.",
      },
      facts: [
        { i: "scar", t: "Pas de cicatrice visible", s: "L'incision est à l'intérieur de la bouche" },
        { i: "anest", t: "Anesthésie locale", s: "Une intervention courte" },
        { i: "plan", t: "Une évaluation attentive", s: "Tous les visages n'en ont pas besoin" },
        { i: "follow", t: "Résultat progressif", s: "S'affine au fil des mois suivants" },
      ],
      forWho: [
        "Les personnes aux joues très pleines ou au visage rond à cause des boules de Bichat.",
        "Celles qui veulent un visage plus sculpté et des pommettes plus marquées.",
        "Les personnes qui se mordent souvent l'intérieur des joues.",
        "Les patients chez qui la docteure confirme que les boules de Bichat sont la cause du volume (tous les visages ronds ne le sont pas).",
      ],
      steps: [
        { t: "Évaluation", d: "La docteure analyse la structure de votre visage pour confirmer si la bichectomie vous convient, en tenant compte aussi de la façon dont votre visage vieillira." },
        { t: "Intervention", d: "Sous anesthésie locale, une petite incision est faite à l'intérieur de la bouche et la quantité de graisse adaptée est retirée. C'est une intervention courte." },
        { t: "Soins", d: "Une alimentation molle, une hygiène buccale soigneuse et les médicaments nécessaires sont prescrits." },
        { t: "Suivi", d: "La cicatrisation à l'intérieur de la bouche et l'évolution du contour sont vérifiées." },
      ],
      recovery: "Le gonflement des joues est normal les premiers jours ou semaines. Une alimentation molle et des bains de bouche selon les consignes sont recommandés. Le visage s'affine progressivement et le résultat final apparaît au cours des mois suivants.",
      faqs: [
        { q: "Est-ce que cela laisse une cicatrice ?", a: "Pas sur la peau. L'incision est à l'intérieur de la bouche et cicatrise sans marque visible." },
        { q: "Est-ce pour tout le monde ?", a: "Non. Pour certains visages, retirer cette graisse n'est pas conseillé ; c'est pourquoi la docteure l'évalue avec soin." },
        { q: "Quand verrai-je le résultat ?", a: "Le changement est progressif : visible dès les premières semaines, avec le contour final au cours des mois suivants." },
        { q: "Combien ça coûte ?", a: "Cela dépend de chaque cas. Après l'évaluation, la clinique vous confirmera le coût de votre traitement." },
      ],
    },
  },
  {
    service: "cirugia-estetica-facial",
    index: 5,
    slug: "lifting-facial-cuello",
    booking: { s: "estetica-facial", withOption: true },
    es: {
      summary: "Trate la flacidez del rostro y el cuello reposicionando los tejidos, con un resultado natural.",
      what: "Con el paso del tiempo, la piel y los tejidos de la cara pierden firmeza y descienden: se marcan los surcos, se pierde la línea de la mandíbula y aparece flacidez en el cuello. El lifting facial y de cuello reposiciona los tejidos profundos y retira el exceso de piel. Las incisiones se ubican alrededor de la oreja y en la línea del cabello, donde quedan disimuladas. El objetivo es verse descansado y más joven, no diferente.",
      art: {
        labels: [
          { t: "Reposición", s: "tejidos hacia arriba" },
          { t: "Incisión", s: "alrededor de la oreja" },
          { t: "Cuello", s: "contorno más firme" },
        ],
        caption: "Los tejidos se reposicionan hacia arriba y atrás para un resultado natural.",
      },
      facts: [
        { i: "plan", t: "Plan a medida", s: "Rostro, cuello o ambos" },
        { i: "scar", t: "Incisiones ocultas", s: "Alrededor de la oreja y el cabello" },
        { i: "time", t: "Recuperación", s: "Vida social en unas semanas" },
        { i: "follow", t: "Resultado natural", s: "Descansado, no diferente" },
      ],
      forWho: [
        "Personas con flacidez moderada o marcada en el rostro y el cuello.",
        "Quienes han perdido la definición de la línea de la mandíbula.",
        "Pacientes en los que los tratamientos sin cirugía ya no dan el resultado deseado.",
        "Personas con buena salud general. Se recomienda no fumar antes ni después de la cirugía.",
      ],
      steps: [
        { t: "Valoración y estudios", d: "La doctora evalúa su rostro, su piel y su salud general, y solicita los estudios necesarios para operar con seguridad." },
        { t: "Planificación", d: "Se define qué zonas tratar (rostro, cuello o ambas) y si conviene combinarlo con otros procedimientos, como blefaroplastia o lipopapada." },
        { t: "Cirugía", d: "Se reposicionan los tejidos y se retira la piel sobrante. El tipo de anestesia se decide según el caso." },
        { t: "Recuperación y controles", d: "Se colocan vendajes y se dan las indicaciones de cuidado. La doctora revisa la evolución en cada control." },
      ],
      recovery: "Es la cirugía de este grupo con la recuperación más larga. Es normal la inflamación, los moretones y la sensación de tirantez durante las primeras semanas. Se recomienda reposo relativo, dormir con la cabeza elevada y seguir al pie de la letra las indicaciones. La mayoría de las personas se siente lista para su vida social en unas semanas, y el resultado se sigue afinando durante los meses siguientes.",
      faqs: [
        { q: "¿Voy a quedar con la cara estirada?", a: "No es el objetivo. La técnica reposiciona los tejidos profundos en lugar de solo tensar la piel, para lograr un resultado natural." },
        { q: "¿Cuánto dura el resultado?", a: "El lifting no detiene el envejecimiento, pero el rostro sigue viéndose más joven de lo que se vería sin la cirugía durante muchos años." },
        { q: "¿Necesito quedarme varios días si vengo de fuera?", a: "Sí, conviene planificar su estadía para asistir a los primeros controles. El centro le ayuda a coordinar las fechas." },
        { q: "¿Cuánto cuesta?", a: "Depende de cada caso. Después de la valoración, el centro le confirmará el costo de su tratamiento." },
      ],
    },
    en: {
      summary: "Treat sagging of the face and neck by repositioning the tissues, with a natural result.",
      what: "Over time, the skin and tissues of the face lose firmness and descend: folds deepen, the jawline loses definition and the neck sags. A face and neck lift repositions the deeper tissues and removes excess skin. The incisions are placed around the ear and along the hairline, where they stay hidden. The goal is to look rested and younger, not different.",
      art: {
        labels: [
          { t: "Lift", s: "tissues moved upward" },
          { t: "Incision", s: "around the ear" },
          { t: "Neck", s: "firmer contour" },
        ],
        caption: "The tissues are repositioned upward and back for a natural result.",
      },
      facts: [
        { i: "plan", t: "Tailored plan", s: "Face, neck or both" },
        { i: "scar", t: "Hidden incisions", s: "Around the ear and hairline" },
        { i: "time", t: "Recovery", s: "Social life within a few weeks" },
        { i: "follow", t: "Natural result", s: "Rested, not different" },
      ],
      forWho: [
        "People with moderate or marked sagging of the face and neck.",
        "Those who have lost definition along the jawline.",
        "Patients for whom non-surgical treatments no longer give the desired result.",
        "People in good general health. Not smoking before and after surgery is recommended.",
      ],
      steps: [
        { t: "Assessment and tests", d: "The doctor evaluates your face, skin and general health, and orders the tests needed to operate safely." },
        { t: "Planning", d: "Together you define which areas to treat (face, neck or both) and whether to combine it with other procedures, such as blepharoplasty or double-chin liposuction." },
        { t: "Surgery", d: "The tissues are repositioned and excess skin is removed. The type of anesthesia is decided case by case." },
        { t: "Recovery and follow-up", d: "Bandages are placed and care instructions given. The doctor checks your progress at each follow-up." },
      ],
      recovery: "This is the procedure in this group with the longest recovery. Swelling, bruising and a feeling of tightness during the first weeks are normal. Relative rest, sleeping with your head elevated and following the instructions closely are recommended. Most people feel ready for social life within a few weeks, and the result keeps refining over the following months.",
      faqs: [
        { q: "Will my face look pulled?", a: "That is not the goal. The technique repositions the deeper tissues instead of just tightening the skin, for a natural result." },
        { q: "How long does the result last?", a: "A lift does not stop aging, but your face keeps looking younger than it would have without surgery for many years." },
        { q: "Do I need to stay several days if I'm visiting?", a: "Yes, it is best to plan your stay so you can attend the first follow-ups. The clinic will help you coordinate the dates." },
        { q: "How much does it cost?", a: "It depends on each case. After the assessment, the clinic will confirm the cost of your treatment." },
      ],
    },
    fr: {
      summary: "Traitez le relâchement du visage et du cou en repositionnant les tissus, avec un résultat naturel.",
      what: "Avec le temps, la peau et les tissus du visage perdent de leur fermeté et descendent : les plis se creusent, la mâchoire perd sa définition et le cou se relâche. Un lifting du visage et du cou repositionne les tissus profonds et retire l'excès de peau. Les incisions se placent autour de l'oreille et le long de la racine des cheveux, où elles restent cachées. L'objectif est d'avoir l'air reposé et plus jeune, pas différent.",
      art: {
        labels: [
          { t: "Lifting", s: "tissus remontés" },
          { t: "Incision", s: "autour de l'oreille" },
          { t: "Cou", s: "contour plus ferme" },
        ],
        caption: "Les tissus sont repositionnés vers le haut et l'arrière pour un résultat naturel.",
      },
      facts: [
        { i: "plan", t: "Plan sur mesure", s: "Visage, cou ou les deux" },
        { i: "scar", t: "Incisions cachées", s: "Autour de l'oreille et à la racine des cheveux" },
        { i: "time", t: "Récupération", s: "Vie sociale en quelques semaines" },
        { i: "follow", t: "Résultat naturel", s: "Reposé(e), pas différent(e)" },
      ],
      forWho: [
        "Les personnes avec un relâchement modéré ou marqué du visage et du cou.",
        "Celles qui ont perdu la définition de la mâchoire.",
        "Les patients pour qui les soins sans chirurgie ne donnent plus le résultat souhaité.",
        "Les personnes en bonne santé générale. Il est recommandé de ne pas fumer avant et après la chirurgie.",
      ],
      steps: [
        { t: "Évaluation et examens", d: "La docteure évalue votre visage, votre peau et votre santé générale, et demande les examens nécessaires pour opérer en toute sécurité." },
        { t: "Planification", d: "Ensemble, vous définissez les zones à traiter (visage, cou ou les deux) et s'il faut combiner avec d'autres interventions, comme la blépharoplastie ou la liposuccion du double menton." },
        { t: "Chirurgie", d: "Les tissus sont repositionnés et l'excès de peau est retiré. Le type d'anesthésie est décidé au cas par cas." },
        { t: "Récupération et suivi", d: "Des bandages sont posés et des consignes de soins vous sont données. La docteure vérifie votre évolution à chaque contrôle." },
      ],
      recovery: "C'est l'intervention de ce groupe qui demande la plus longue récupération. Un gonflement, des bleus et une sensation de tiraillement les premières semaines sont normaux. Un repos relatif, dormir la tête surélevée et suivre de près les consignes sont recommandés. La plupart des gens se sentent prêts pour la vie sociale en quelques semaines, et le résultat continue de s'affiner au cours des mois suivants.",
      faqs: [
        { q: "Mon visage aura-t-il l'air tiré ?", a: "Ce n'est pas le but. La technique repositionne les tissus profonds au lieu de simplement tendre la peau, pour un résultat naturel." },
        { q: "Combien de temps dure le résultat ?", a: "Un lifting n'arrête pas le vieillissement, mais votre visage continue de paraître plus jeune qu'il ne l'aurait été sans chirurgie pendant de nombreuses années." },
        { q: "Dois-je rester plusieurs jours si je viens de l'étranger ?", a: "Oui, il vaut mieux prévoir votre séjour pour assister aux premiers contrôles. La clinique vous aidera à coordonner les dates." },
        { q: "Combien ça coûte ?", a: "Cela dépend de chaque cas. Après l'évaluation, la clinique vous confirmera le coût de votre traitement." },
      ],
    },
  },
  {
    service: "cirugia-estetica-facial",
    index: 6,
    slug: "lobuloplastia",
    booking: { s: "estetica-facial", withOption: true },
    es: {
      summary: "Repare el lóbulo de la oreja rasgado o estirado por el uso de aretes, en un procedimiento corto.",
      what: "El uso de aretes pesados, un tirón accidental o las expansiones pueden rasgar o alargar el agujero del lóbulo. La lobuloplastia cierra y remodela el lóbulo para devolverle una forma natural. Es un procedimiento sencillo, con anestesia local, que se realiza en el consultorio.",
      art: {
        labels: [
          { t: "Perforación", s: "lejos de la cicatriz" },
          { t: "Cierre", s: "con puntos finos" },
          { t: "Lóbulo rasgado", s: "por aretes pesados" },
        ],
        caption: "El lóbulo se cierra con puntos finos y, al cicatrizar, se puede volver a perforar.",
      },
      facts: [
        { i: "anest", t: "Anestesia local", s: "En el consultorio" },
        { i: "home", t: "Mismo día", s: "Vuelve a sus actividades" },
        { i: "time", t: "Puntos", s: "Se retiran en una semana" },
        { i: "tag", t: "RD$10,000", s: "Por oreja" },
      ],
      forWho: [
        "Personas con el lóbulo rasgado total o parcialmente.",
        "Quienes tienen el agujero del arete muy alargado.",
        "Personas que usaron expansiones y desean cerrar el lóbulo.",
        "Quienes desean volver a usar aretes (se puede volver a perforar después de cicatrizar).",
      ],
      steps: [
        { t: "Valoración", d: "La doctora revisa el lóbulo y le explica cómo quedará. Si ya le indicaron el procedimiento, puede agendarlo directamente." },
        { t: "Procedimiento", d: "Con anestesia local, se cierra el lóbulo con puntos finos. Dura poco tiempo y se va a casa el mismo día." },
        { t: "Retiro de puntos", d: "Los puntos se retiran alrededor de una semana después." },
        { t: "Nueva perforación", d: "Si desea usar aretes, la doctora le indicará cuándo y dónde volver a perforar, fuera de la cicatriz." },
      ],
      recovery: "La recuperación es rápida. Puede volver a sus actividades el mismo día. Se recomienda mantener la herida limpia, no usar aretes en esa oreja hasta que la doctora lo indique y evitar tirones o golpes en la zona.",
      price: {
        lines: [{ label: "Por oreja", value: "RD$10,000" }],
        note: "Si ya le indicaron el procedimiento, puede agendarlo directamente: no paga consulta.",
      },
      faqs: [
        { q: "¿Duele?", a: "Se aplica anestesia local, así que no debe sentir dolor durante el procedimiento. Después puede haber una molestia leve." },
        { q: "¿Puedo volver a usar aretes?", a: "Sí. Una vez cicatrizado, se puede perforar de nuevo en una zona distinta a la cicatriz. La doctora le indicará el momento adecuado." },
        { q: "¿Se pueden hacer las dos orejas el mismo día?", a: "Sí. El costo es por oreja." },
      ],
    },
    en: {
      summary: "Repair an earlobe torn or stretched by earrings in a short procedure.",
      what: "Heavy earrings, an accidental tug or ear gauges can tear or stretch the earlobe hole. Lobuloplasty closes and reshapes the earlobe to restore a natural shape. It is a simple procedure, under local anesthesia, done in the office.",
      art: {
        labels: [
          { t: "Piercing", s: "away from the scar" },
          { t: "Closure", s: "with fine stitches" },
          { t: "Torn earlobe", s: "from heavy earrings" },
        ],
        caption: "The earlobe is closed with fine stitches and, once healed, can be pierced again.",
      },
      facts: [
        { i: "anest", t: "Local anesthesia", s: "In the office" },
        { i: "home", t: "Same day", s: "Back to your activities" },
        { i: "time", t: "Stitches", s: "Removed in about a week" },
        { i: "tag", t: "RD$10,000", s: "Per ear" },
      ],
      forWho: [
        "People with a fully or partially torn earlobe.",
        "Those with a very stretched earring hole.",
        "People who used ear gauges and want to close the earlobe.",
        "Those who want to wear earrings again (the ear can be re-pierced after healing).",
      ],
      steps: [
        { t: "Assessment", d: "The doctor examines the earlobe and explains how it will look. If the procedure has already been recommended, you can book it directly." },
        { t: "Procedure", d: "Under local anesthesia, the earlobe is closed with fine stitches. It is quick and you go home the same day." },
        { t: "Stitch removal", d: "Stitches are removed about a week later." },
        { t: "New piercing", d: "If you want to wear earrings, the doctor will tell you when and where to re-pierce, away from the scar." },
      ],
      recovery: "Recovery is quick. You can return to your activities the same day. Keep the wound clean, do not wear earrings on that ear until the doctor says so, and avoid pulling or knocking the area.",
      price: {
        lines: [{ label: "Per ear", value: "RD$10,000" }],
        note: "If the procedure has already been recommended, you can book it directly: no consultation fee.",
      },
      faqs: [
        { q: "Does it hurt?", a: "Local anesthesia is applied, so you should not feel pain during the procedure. Mild discomfort afterwards is possible." },
        { q: "Can I wear earrings again?", a: "Yes. Once healed, the ear can be pierced again in a spot away from the scar. The doctor will tell you when." },
        { q: "Can both ears be done on the same day?", a: "Yes. The price is per ear." },
      ],
    },
    fr: {
      summary: "Réparez un lobe d'oreille déchiré ou distendu par des boucles d'oreilles, lors d'une courte intervention.",
      what: "Des boucles d'oreilles lourdes, un arrachement accidentel ou des écarteurs peuvent déchirer ou distendre le trou du lobe. La lobuloplastie referme et remodèle le lobe pour lui rendre une forme naturelle. C'est une intervention simple, sous anesthésie locale, réalisée au cabinet.",
      art: {
        labels: [
          { t: "Piercing", s: "à distance de la cicatrice" },
          { t: "Fermeture", s: "avec des points fins" },
          { t: "Lobe déchiré", s: "boucles lourdes" },
        ],
        caption: "Le lobe est refermé avec des points fins et, une fois cicatrisé, peut être percé à nouveau.",
      },
      facts: [
        { i: "anest", t: "Anesthésie locale", s: "Au cabinet" },
        { i: "home", t: "Le jour même", s: "Retour à vos activités" },
        { i: "time", t: "Points", s: "Retirés au bout d'une semaine environ" },
        { i: "tag", t: "RD$10,000", s: "Par oreille" },
      ],
      forWho: [
        "Les personnes au lobe déchiré complètement ou en partie.",
        "Celles dont le trou de boucle d'oreille est très distendu.",
        "Les personnes qui ont porté des écarteurs et veulent refermer le lobe.",
        "Celles qui veulent porter à nouveau des boucles d'oreilles (l'oreille peut être repercée après cicatrisation).",
      ],
      steps: [
        { t: "Évaluation", d: "La docteure examine le lobe et vous explique le résultat. Si l'intervention vous a déjà été recommandée, vous pouvez la réserver directement." },
        { t: "Intervention", d: "Sous anesthésie locale, le lobe est refermé avec des points fins. C'est rapide et vous rentrez chez vous le jour même." },
        { t: "Retrait des points", d: "Les points sont retirés environ une semaine plus tard." },
        { t: "Nouveau perçage", d: "Si vous voulez porter des boucles d'oreilles, la docteure vous dira quand et où repercer, à distance de la cicatrice." },
      ],
      recovery: "La récupération est rapide. Vous pouvez reprendre vos activités le jour même. Gardez la plaie propre, ne portez pas de boucle d'oreille de ce côté jusqu'à l'accord de la docteure, et évitez de tirer ou de cogner la zone.",
      price: {
        lines: [{ label: "Par oreille", value: "RD$10,000" }],
        note: "Si l'intervention vous a déjà été recommandée, vous pouvez la réserver directement : sans frais de consultation.",
      },
      faqs: [
        { q: "Est-ce douloureux ?", a: "Une anesthésie locale est appliquée, vous ne devriez donc pas avoir mal pendant l'intervention. Une légère gêne ensuite est possible." },
        { q: "Pourrai-je porter à nouveau des boucles d'oreilles ?", a: "Oui. Une fois cicatrisée, l'oreille peut être repercée à un endroit éloigné de la cicatrice. La docteure vous dira quand." },
        { q: "Peut-on faire les deux oreilles le même jour ?", a: "Oui. Le prix est par oreille." },
      ],
    },
  },
  {
    service: "cirugia-estetica-facial",
    index: 7,
    slug: "eliminacion-verrugas",
    booking: { s: "estetica-facial", withOption: true },
    es: {
      summary: "Retire verrugas y pequeñas lesiones benignas de la piel del rostro y el cuerpo de forma segura.",
      what: "Las verrugas y otras lesiones benignas de la piel, como los fibromas o \"acrocordones\", pueden ser molestas, rozar con la ropa o simplemente no gustar. La doctora las retira con la técnica más adecuada para cada lesión, cuidando que la piel cicatrice de la forma más discreta posible. Se cobra por área, de modo que una sola sesión puede incluir varias lesiones pequeñas agrupadas.",
      art: {
        labels: [
          { t: "Un área", s: "lesiones agrupadas" },
          { t: "Lesiones", s: "verrugas o fibromas" },
          { t: "Piel lisa", s: "la marca se aclara" },
        ],
        caption: "Las lesiones de un área se retiran en una sola sesión y la piel cicatriza de forma discreta.",
      },
      facts: [
        { i: "anest", t: "Anestesia local", s: "Procedimiento rápido" },
        { i: "tag", t: "RD$8,000", s: "Por área" },
        { i: "time", t: "1 a 2 semanas", s: "Para cicatrizar" },
        { i: "plan", t: "Estudio si hace falta", s: "La lesión se envía a análisis" },
      ],
      forWho: [
        "Personas con verrugas en el rostro, el cuello o el cuerpo.",
        "Quienes tienen pequeñas lesiones agrupadas, por ejemplo en el cuello o las axilas.",
        "Lesiones que se irritan, sangran al rozar o molestan con la ropa o las joyas.",
        "Cualquier lesión que haya cambiado de forma, color o tamaño debe valorarse antes de retirarla.",
      ],
      steps: [
        { t: "Valoración", d: "La doctora examina las lesiones, confirma que son aptas para retirarse y define la técnica. Si alguna lo requiere, se envía a estudio." },
        { t: "Procedimiento", d: "Con anestesia local, se retiran las lesiones del área tratada. Es rápido y se va a casa el mismo día." },
        { t: "Cuidados", d: "Se indican los cuidados de la piel y la protección solar para una buena cicatrización." },
        { t: "Control", d: "La doctora revisa la zona y la cicatrización." },
      ],
      recovery: "La piel suele cicatrizar en una a dos semanas, según el tamaño y la zona. Se recomienda mantener la zona limpia, no retirar las costras y usar protector solar para que la marca quede lo más discreta posible.",
      price: {
        lines: [{ label: "Por área", value: "RD$8,000" }],
        note: "Un área es una zona del rostro o del cuerpo (por ejemplo, el cuello). La doctora confirma las áreas en la valoración.",
      },
      faqs: [
        { q: "¿Qué cuenta como un área?", a: "Una zona concreta del rostro o del cuerpo, como el cuello, una mejilla o una axila. Si tiene varias lesiones pequeñas en esa zona, se tratan juntas." },
        { q: "¿Pueden volver a salir?", a: "Algunas verrugas son causadas por un virus y pueden reaparecer. La doctora le explicará cómo reducir ese riesgo." },
        { q: "¿Queda marca?", a: "Puede quedar una marca pequeña que se va aclarando con el tiempo, sobre todo si se protege del sol." },
      ],
    },
    en: {
      summary: "Safely remove warts and small benign skin lesions from the face and body.",
      what: "Warts and other benign skin lesions, such as skin tags, can be bothersome, rub against clothing or simply be unwanted. The doctor removes them with the most suitable technique for each lesion, taking care that the skin heals as discreetly as possible. The price is per area, so one session can include several small clustered lesions.",
      art: {
        labels: [
          { t: "One area", s: "clustered lesions" },
          { t: "Lesions", s: "warts or skin tags" },
          { t: "Smooth skin", s: "the mark fades" },
        ],
        caption: "Lesions in one area are removed in a single session and the skin heals discreetly.",
      },
      facts: [
        { i: "anest", t: "Local anesthesia", s: "A quick procedure" },
        { i: "tag", t: "RD$8,000", s: "Per area" },
        { i: "time", t: "1 to 2 weeks", s: "To heal" },
        { i: "plan", t: "Analysis if needed", s: "The lesion is sent to the lab" },
      ],
      forWho: [
        "People with warts on the face, neck or body.",
        "Those with small clustered lesions, for example on the neck or underarms.",
        "Lesions that get irritated, bleed when rubbed or bother you with clothing or jewelry.",
        "Any lesion that has changed in shape, color or size should be assessed before removal.",
      ],
      steps: [
        { t: "Assessment", d: "The doctor examines the lesions, confirms they are suitable for removal and chooses the technique. If any needs it, it is sent for analysis." },
        { t: "Procedure", d: "Under local anesthesia, the lesions in the treated area are removed. It is quick and you go home the same day." },
        { t: "Care", d: "Skin care and sun protection instructions are given for good healing." },
        { t: "Follow-up", d: "The doctor checks the area and the healing." },
      ],
      recovery: "The skin usually heals in one to two weeks, depending on size and area. Keep the area clean, do not pick at scabs and use sunscreen so the mark stays as discreet as possible.",
      price: {
        lines: [{ label: "Per area", value: "RD$8,000" }],
        note: "An area is one zone of the face or body (for example, the neck). The doctor confirms the areas at the assessment.",
      },
      faqs: [
        { q: "What counts as an area?", a: "One specific zone of the face or body, such as the neck, a cheek or an underarm. Several small lesions in that zone are treated together." },
        { q: "Can they come back?", a: "Some warts are caused by a virus and can reappear. The doctor will explain how to reduce that risk." },
        { q: "Will there be a mark?", a: "There may be a small mark that fades over time, especially if protected from the sun." },
      ],
    },
    fr: {
      summary: "Retirez en toute sécurité les verrues et petites lésions bénignes de la peau du visage et du corps.",
      what: "Les verrues et autres lésions bénignes de la peau, comme les acrochordons, peuvent gêner, frotter contre les vêtements ou simplement être indésirables. La docteure les retire avec la technique la plus adaptée à chaque lésion, en veillant à ce que la peau cicatrise le plus discrètement possible. Le prix est par zone : une séance peut donc inclure plusieurs petites lésions groupées.",
      art: {
        labels: [
          { t: "Une zone", s: "lésions groupées" },
          { t: "Lésions", s: "verrues ou acrochordons" },
          { t: "Peau lisse", s: "la marque s'estompe" },
        ],
        caption: "Les lésions d'une zone sont retirées en une seule séance et la peau cicatrise discrètement.",
      },
      facts: [
        { i: "anest", t: "Anesthésie locale", s: "Une intervention rapide" },
        { i: "tag", t: "RD$8,000", s: "Par zone" },
        { i: "time", t: "1 à 2 semaines", s: "Pour cicatriser" },
        { i: "plan", t: "Analyse si besoin", s: "La lésion est envoyée au laboratoire" },
      ],
      forWho: [
        "Les personnes avec des verrues sur le visage, le cou ou le corps.",
        "Celles qui ont de petites lésions groupées, par exemple sur le cou ou sous les aisselles.",
        "Les lésions qui s'irritent, saignent au frottement ou gênent avec les vêtements ou les bijoux.",
        "Toute lésion qui a changé de forme, de couleur ou de taille doit être évaluée avant d'être retirée.",
      ],
      steps: [
        { t: "Évaluation", d: "La docteure examine les lésions, confirme qu'elles peuvent être retirées et choisit la technique. Si l'une d'elles le nécessite, elle est envoyée en analyse." },
        { t: "Intervention", d: "Sous anesthésie locale, les lésions de la zone traitée sont retirées. C'est rapide et vous rentrez chez vous le jour même." },
        { t: "Soins", d: "Des consignes de soin de la peau et de protection solaire vous sont données pour une bonne cicatrisation." },
        { t: "Suivi", d: "La docteure vérifie la zone et la cicatrisation." },
      ],
      recovery: "La peau cicatrise en général en une à deux semaines, selon la taille et la zone. Gardez la zone propre, ne touchez pas aux croûtes et utilisez une protection solaire pour que la marque reste la plus discrète possible.",
      price: {
        lines: [{ label: "Par zone", value: "RD$8,000" }],
        note: "Une zone est une partie du visage ou du corps (par exemple, le cou). La docteure confirme les zones lors de l'évaluation.",
      },
      faqs: [
        { q: "Qu'est-ce qui compte comme une zone ?", a: "Une partie précise du visage ou du corps, comme le cou, une joue ou une aisselle. Plusieurs petites lésions dans cette partie sont traitées ensemble." },
        { q: "Peuvent-elles revenir ?", a: "Certaines verrues sont causées par un virus et peuvent réapparaître. La docteure vous expliquera comment réduire ce risque." },
        { q: "Restera-t-il une marque ?", a: "Il peut rester une petite marque qui s'estompe avec le temps, surtout si on la protège du soleil." },
      ],
    },
  },
  // ───────── MEDICINA ESTÉTICA ─────────
  {
    service: "medicina-estetica",
    index: 0,
    slug: "botox",
    booking: { s: "medicina-estetica", withOption: true },
    es: {
      summary: "Suavice las líneas de expresión de la frente, el entrecejo y el contorno de los ojos, y levante las comisuras de la boca, con un resultado natural.",
      what: "La toxina botulínica, conocida como bótox, relaja de forma temporal los músculos que forman las arrugas de expresión al gesticular. Así la piel se ve más lisa y el rostro más descansado, sin perder la expresión. En la parte baja del rostro, relaja el músculo que tira de las comisuras de la boca hacia abajo: las comisuras dejan de caer y el rostro deja de verse triste o cansado. También suaviza las líneas finas alrededor de los labios. Se aplica con microinyecciones en puntos precisos, en una sesión corta y sin cirugía.",
      art: {
        labels: [
          { t: "Frente", s: "líneas horizontales" },
          { t: "Entrecejo", s: "líneas verticales" },
          { t: "Patas de gallo", s: "contorno de los ojos" },
          { t: "Comisuras", s: "expresión menos triste" },
        ],
        caption: "Microinyecciones en puntos precisos relajan el músculo: las líneas se suavizan y las comisuras dejan de caer.",
      },
      facts: [
        { i: "tag", t: "RD$28,000", s: "Incluye el retoque" },
        { i: "time", t: "Efecto en días", s: "Completo a las 2 semanas" },
        { i: "home", t: "Sin reposo", s: "Vuelve a sus actividades" },
        { i: "follow", t: "3 a 4 meses", s: "Duración habitual del efecto" },
      ],
      forWho: [
        "Personas con líneas en la frente, el entrecejo o las \"patas de gallo\".",
        "Comisuras de la boca caídas que dan una expresión triste o cansada, y líneas finas alrededor de los labios.",
        "Quienes desean prevenir que las líneas de expresión se marquen más.",
        "Quienes buscan un resultado natural, sin perder la expresión del rostro.",
        "No se recomienda durante el embarazo o la lactancia (se revisa en la valoración).",
      ],
      steps: [
        { t: "Valoración", d: "La doctora observa cómo se mueve su rostro al gesticular y define los puntos y la dosis para su caso." },
        { t: "Aplicación", d: "Con agujas muy finas se aplican pequeñas cantidades en los músculos seleccionados. Toma pocos minutos." },
        { t: "Efecto", d: "El resultado empieza a notarse a los pocos días y se completa alrededor de las dos semanas." },
        { t: "Retoque", d: "A las 2 semanas se revisa el resultado y, si hace falta, se hace un retoque. Está incluido en el precio." },
      ],
      recovery: "Puede volver a sus actividades enseguida. Pueden aparecer pequeñas marcas en los puntos de aplicación, que desaparecen en horas. Las primeras horas se recomienda no acostarse, no masajear la zona y evitar el ejercicio intenso, según las indicaciones de la doctora.",
      price: {
        lines: [{ label: "Tratamiento con bótox", value: "RD$28,000" }],
        note: "Incluye la aplicación y un retoque a las 2 semanas. El precio es el mismo si se tratan también las comisuras y el contorno de los labios.",
      },
      faqs: [
        { q: "¿Voy a quedar con la cara congelada?", a: "No es el objetivo. La dosis se ajusta para suavizar las líneas manteniendo una expresión natural." },
        { q: "¿Cuánto dura el efecto?", a: "Suele durar entre 3 y 4 meses, aunque varía según cada persona. Con aplicaciones regulares, muchas personas notan que el efecto se mantiene más tiempo." },
        { q: "¿Duele?", a: "Las agujas son muy finas y la molestia es mínima. La aplicación dura pocos minutos." },
        { q: "¿El bótox sirve para los surcos que van de la nariz a la boca?", a: "Esos surcos se deben sobre todo a la pérdida de volumen y se tratan con ácido hialurónico. El bótox en las comisuras puede ayudar como complemento. La doctora le indicará la mejor combinación para su caso." },
      ],
    },
    en: {
      summary: "Soften expression lines on the forehead, between the brows and around the eyes, and lift the corners of the mouth, with a natural result.",
      what: "Botulinum toxin, known as Botox, temporarily relaxes the muscles that create expression lines when you make facial movements. The skin looks smoother and the face more rested, without losing your expression. In the lower face, it relaxes the muscle that pulls the corners of the mouth down: the corners stop drooping and the face no longer looks sad or tired. It also softens fine lines around the lips. It is applied with micro-injections at precise points, in a short session with no surgery.",
      art: {
        labels: [
          { t: "Forehead", s: "horizontal lines" },
          { t: "Frown lines", s: "between the brows" },
          { t: "Crow's feet", s: "around the eyes" },
          { t: "Mouth corners", s: "a less sad expression" },
        ],
        caption: "Micro-injections at precise points relax the muscle: lines soften and the mouth corners stop drooping.",
      },
      facts: [
        { i: "tag", t: "RD$28,000", s: "Touch-up included" },
        { i: "time", t: "Effect in days", s: "Complete at 2 weeks" },
        { i: "home", t: "No downtime", s: "Back to your activities" },
        { i: "follow", t: "3 to 4 months", s: "Usual duration of the effect" },
      ],
      forWho: [
        "People with lines on the forehead, between the brows or crow's feet.",
        "Drooping mouth corners that give a sad or tired look, and fine lines around the lips.",
        "Those who want to prevent expression lines from deepening.",
        "Those looking for a natural result that keeps their expression.",
        "Not recommended during pregnancy or breastfeeding (checked at the assessment).",
      ],
      steps: [
        { t: "Assessment", d: "The doctor observes how your face moves and defines the points and dose for your case." },
        { t: "Application", d: "Small amounts are applied to the selected muscles with very fine needles. It takes a few minutes." },
        { t: "Effect", d: "The result starts to show within a few days and is complete at about two weeks." },
        { t: "Touch-up", d: "At 2 weeks the result is reviewed and, if needed, touched up. This is included in the price." },
      ],
      recovery: "You can return to your activities right away. Small marks may appear at the injection points and disappear within hours. For the first hours, avoid lying down, massaging the area and intense exercise, as the doctor indicates.",
      price: {
        lines: [{ label: "Botox treatment", value: "RD$28,000" }],
        note: "Includes the application and a touch-up after 2 weeks. The price is the same if the mouth corners and lip lines are also treated.",
      },
      faqs: [
        { q: "Will my face look frozen?", a: "That is not the goal. The dose is adjusted to soften lines while keeping a natural expression." },
        { q: "How long does it last?", a: "It usually lasts 3 to 4 months, though it varies by person. With regular treatments, many people find the effect lasts longer." },
        { q: "Does it hurt?", a: "The needles are very fine and discomfort is minimal. The application takes a few minutes." },
        { q: "Does Botox help the folds from the nose to the mouth?", a: "Those folds are mainly caused by volume loss and are treated with hyaluronic acid. Botox in the mouth corners can help as a complement. The doctor will recommend the best combination for your case." },
      ],
    },
    fr: {
      summary: "Atténuez les rides d'expression du front, entre les sourcils et autour des yeux, et relevez les coins de la bouche, avec un résultat naturel.",
      what: "La toxine botulique, connue sous le nom de Botox, détend temporairement les muscles qui créent les rides d'expression quand vous bougez le visage. La peau paraît plus lisse et le visage plus reposé, sans perdre votre expression. Dans le bas du visage, elle détend le muscle qui tire les coins de la bouche vers le bas : les coins cessent de tomber et le visage ne paraît plus triste ou fatigué. Elle atténue aussi les ridules autour des lèvres. Elle s'applique par micro-injections à des points précis, lors d'une courte séance sans chirurgie.",
      art: {
        labels: [
          { t: "Front", s: "rides horizontales" },
          { t: "Rides du lion", s: "entre les sourcils" },
          { t: "Pattes d'oie", s: "autour des yeux" },
          { t: "Commissures", s: "air moins triste" },
        ],
        caption: "Des micro-injections à des points précis détendent le muscle : les rides s'atténuent et les coins de la bouche ne tombent plus.",
      },
      facts: [
        { i: "tag", t: "RD$28,000", s: "Retouche incluse" },
        { i: "time", t: "Effet en quelques jours", s: "Complet à 2 semaines" },
        { i: "home", t: "Sans arrêt d'activité", s: "Retour à vos activités" },
        { i: "follow", t: "3 à 4 mois", s: "Durée habituelle de l'effet" },
      ],
      forWho: [
        "Les personnes avec des rides sur le front, entre les sourcils ou des pattes d'oie.",
        "Les coins de la bouche tombants qui donnent un air triste ou fatigué, et les ridules autour des lèvres.",
        "Celles qui veulent éviter que les rides d'expression se creusent.",
        "Celles qui cherchent un résultat naturel qui garde leur expression.",
        "Déconseillé pendant la grossesse ou l'allaitement (vérifié lors de l'évaluation).",
      ],
      steps: [
        { t: "Évaluation", d: "La docteure observe les mouvements de votre visage et définit les points et la dose pour votre cas." },
        { t: "Application", d: "De petites quantités sont appliquées dans les muscles choisis avec des aiguilles très fines. Cela prend quelques minutes." },
        { t: "Effet", d: "Le résultat commence à se voir en quelques jours et est complet au bout d'environ deux semaines." },
        { t: "Retouche", d: "À 2 semaines, le résultat est revu et, si besoin, retouché. C'est inclus dans le prix." },
      ],
      recovery: "Vous pouvez reprendre vos activités tout de suite. De petites marques peuvent apparaître aux points d'injection et disparaissent en quelques heures. Les premières heures, évitez de vous allonger, de masser la zone et le sport intense, selon les indications de la docteure.",
      price: {
        lines: [{ label: "Traitement au Botox", value: "RD$28,000" }],
        note: "Comprend l'application et une retouche au bout de 2 semaines. Le prix est le même si l'on traite aussi les coins de la bouche et les rides des lèvres.",
      },
      faqs: [
        { q: "Mon visage aura-t-il l'air figé ?", a: "Ce n'est pas le but. La dose est ajustée pour atténuer les rides tout en gardant une expression naturelle." },
        { q: "Combien de temps ça dure ?", a: "En général 3 à 4 mois, mais cela varie selon les personnes. Avec des séances régulières, beaucoup constatent que l'effet dure plus longtemps." },
        { q: "Est-ce douloureux ?", a: "Les aiguilles sont très fines et la gêne est minime. L'application prend quelques minutes." },
        { q: "Le Botox aide-t-il pour les sillons du nez à la bouche ?", a: "Ces sillons sont surtout dus à une perte de volume et se traitent à l'acide hyaluronique. Le Botox dans les coins de la bouche peut aider en complément. La docteure vous recommandera la meilleure combinaison pour votre cas." },
      ],
    },
  },
  {
    service: "medicina-estetica",
    index: 1,
    slug: "armonizacion-facial",
    booking: { s: "medicina-estetica", withOption: true },
    es: {
      summary: "Un plan que combina tratamientos para equilibrar las proporciones de su rostro, sin cirugía.",
      what: "La armonización facial no es un solo tratamiento, sino un plan. La doctora analiza las proporciones de su rostro (frente, pómulos, nariz, labios, mentón y mandíbula) y combina técnicas como el bótox, el ácido hialurónico y los hilos para equilibrarlas. Por su formación en cirugía maxilofacial, conoce en detalle la estructura del rostro, lo que permite planificar cambios sutiles y naturales.",
      art: {
        labels: [
          { t: "Proporciones", s: "tercios del rostro" },
          { t: "Pómulos", s: "volumen y soporte" },
          { t: "Mentón", s: "perfil equilibrado" },
        ],
        caption: "Se analizan las proporciones del rostro y se combinan tratamientos para equilibrarlas.",
      },
      facts: [
        { i: "plan", t: "Plan a medida", s: "Según sus proporciones" },
        { i: "follow", t: "Por etapas", s: "En una o varias citas" },
        { i: "home", t: "Sin cirugía", s: "Vuelve a sus actividades" },
        { i: "sparkle", t: "Resultado natural", s: "Se ve como usted, más armónico" },
      ],
      forWho: [
        "Personas que sienten que algún rasgo no está en equilibrio con el resto del rostro.",
        "Quienes desean un cambio global y natural, no un solo detalle.",
        "Quienes prefieren tratamientos sin cirugía y con recuperación rápida.",
        "No se recomienda durante el embarazo o la lactancia.",
      ],
      steps: [
        { t: "Análisis del rostro", d: "La doctora estudia sus proporciones y escucha lo que usted desea mejorar." },
        { t: "Plan personalizado", d: "Se define qué tratamientos combinar, en qué orden y en cuántas sesiones." },
        { t: "Tratamiento", d: "Se aplican los tratamientos del plan, en una o varias citas según el caso." },
        { t: "Revisión", d: "Se evalúa el resultado y se hacen los ajustes necesarios." },
      ],
      recovery: "Depende de los tratamientos que incluya el plan. En general, puede volver a sus actividades el mismo día. Es normal algo de inflamación o pequeños moretones durante unos días.",
      faqs: [
        { q: "¿Cuánto cuesta?", a: "Depende de los tratamientos que incluya su plan. Después de la valoración, el centro le confirmará el costo." },
        { q: "¿Voy a verme diferente?", a: "La idea es verse como usted, pero más armónico y descansado. Los cambios se planifican para que sean naturales." },
        { q: "¿Se hace todo en una sola cita?", a: "A veces sí, pero muchas veces conviene repartirlo en varias citas para ir viendo la evolución." },
      ],
    },
    en: {
      summary: "A plan that combines treatments to balance your facial proportions, without surgery.",
      what: "Facial harmonization is not a single treatment but a plan. The doctor analyzes your facial proportions (forehead, cheekbones, nose, lips, chin and jaw) and combines techniques such as Botox, hyaluronic acid and threads to balance them. Her training in maxillofacial surgery gives her detailed knowledge of the facial structure, which allows subtle, natural changes to be planned.",
      art: {
        labels: [
          { t: "Proportions", s: "facial thirds" },
          { t: "Cheekbones", s: "volume and support" },
          { t: "Chin", s: "balanced profile" },
        ],
        caption: "Your facial proportions are analyzed and treatments are combined to balance them.",
      },
      facts: [
        { i: "plan", t: "Tailored plan", s: "Based on your proportions" },
        { i: "follow", t: "In stages", s: "One or several visits" },
        { i: "home", t: "No surgery", s: "Back to your activities" },
        { i: "sparkle", t: "Natural result", s: "You, more balanced" },
      ],
      forWho: [
        "People who feel a feature is out of balance with the rest of the face.",
        "Those who want an overall, natural change rather than a single detail.",
        "Those who prefer non-surgical treatments with quick recovery.",
        "Not recommended during pregnancy or breastfeeding.",
      ],
      steps: [
        { t: "Facial analysis", d: "The doctor studies your proportions and listens to what you want to improve." },
        { t: "Personalized plan", d: "Together you define which treatments to combine, in what order and over how many sessions." },
        { t: "Treatment", d: "The treatments in the plan are applied, in one or several visits depending on the case." },
        { t: "Review", d: "The result is evaluated and any necessary adjustments are made." },
      ],
      recovery: "It depends on the treatments in the plan. In general, you can return to your activities the same day. Some swelling or small bruises for a few days are normal.",
      faqs: [
        { q: "How much does it cost?", a: "It depends on the treatments in your plan. After the assessment, the clinic will confirm the cost." },
        { q: "Will I look different?", a: "The idea is to look like yourself, but more balanced and rested. Changes are planned to be natural." },
        { q: "Is everything done in one visit?", a: "Sometimes, but it is often better to spread it over several visits to follow the progress." },
      ],
    },
    fr: {
      summary: "Un plan qui combine des soins pour équilibrer les proportions de votre visage, sans chirurgie.",
      what: "L'harmonisation du visage n'est pas un soin unique mais un plan. La docteure analyse les proportions de votre visage (front, pommettes, nez, lèvres, menton et mâchoire) et combine des techniques comme le Botox, l'acide hyaluronique et les fils pour les équilibrer. Sa formation en chirurgie maxillo-faciale lui donne une connaissance détaillée de la structure du visage, ce qui permet de planifier des changements subtils et naturels.",
      art: {
        labels: [
          { t: "Proportions", s: "tiers du visage" },
          { t: "Pommettes", s: "volume et soutien" },
          { t: "Menton", s: "profil équilibré" },
        ],
        caption: "Les proportions de votre visage sont analysées et les soins sont combinés pour les équilibrer.",
      },
      facts: [
        { i: "plan", t: "Plan sur mesure", s: "Selon vos proportions" },
        { i: "follow", t: "Par étapes", s: "Une ou plusieurs visites" },
        { i: "home", t: "Sans chirurgie", s: "Retour à vos activités" },
        { i: "sparkle", t: "Résultat naturel", s: "Vous, en plus harmonieux" },
      ],
      forWho: [
        "Les personnes qui trouvent qu'un trait est en déséquilibre avec le reste du visage.",
        "Celles qui veulent un changement global et naturel plutôt qu'un seul détail.",
        "Celles qui préfèrent des soins sans chirurgie avec une récupération rapide.",
        "Déconseillé pendant la grossesse ou l'allaitement.",
      ],
      steps: [
        { t: "Analyse du visage", d: "La docteure étudie vos proportions et écoute ce que vous souhaitez améliorer." },
        { t: "Plan personnalisé", d: "Ensemble, vous définissez les soins à combiner, dans quel ordre et en combien de séances." },
        { t: "Traitement", d: "Les soins du plan sont appliqués, en une ou plusieurs visites selon le cas." },
        { t: "Bilan", d: "Le résultat est évalué et les ajustements nécessaires sont faits." },
      ],
      recovery: "Cela dépend des soins du plan. En général, vous pouvez reprendre vos activités le jour même. Un peu de gonflement ou de petits bleus pendant quelques jours sont normaux.",
      faqs: [
        { q: "Combien ça coûte ?", a: "Cela dépend des soins de votre plan. Après l'évaluation, la clinique vous confirmera le coût." },
        { q: "Est-ce que j'aurai l'air différent(e) ?", a: "L'idée est que vous restiez vous-même, mais plus équilibré(e) et reposé(e). Les changements sont prévus pour être naturels." },
        { q: "Tout se fait-il en une visite ?", a: "Parfois, mais il vaut souvent mieux répartir sur plusieurs visites pour suivre l'évolution." },
      ],
    },
  },
  {
    service: "medicina-estetica",
    index: 2,
    slug: "acido-hialuronico-rellenos",
    booking: { s: "medicina-estetica", withOption: true },
    es: {
      summary: "Devuelva volumen e hidratación a labios, pómulos, mentón y surcos con un resultado inmediato y natural.",
      what: "El ácido hialurónico es una sustancia que el cuerpo produce de forma natural y que retiene agua en la piel. Con los años disminuye, y el rostro pierde volumen. Los rellenos de ácido hialurónico se aplican en zonas concretas para devolver volumen, perfilar o suavizar surcos. El producto que usamos incluye anestésico (lidocaína) para que la aplicación sea más cómoda. El precio es por área tratada.",
      art: {
        labels: [
          { t: "Ojeras", s: "" },
          { t: "Pómulos", s: "" },
          { t: "Surcos nasogenianos", s: "" },
          { t: "Labios", s: "" },
          { t: "Líneas de marioneta", s: "" },
          { t: "Mentón", s: "" },
          { t: "Perfilamiento mandibular", s: "" },
        ],
        caption: "Las 7 áreas que se pueden tratar con ácido hialurónico.",
      },
      facts: [
        { i: "tag", t: "RD$30,000", s: "1 área · desde 2: RD$25,000 c/u" },
        { i: "sparkle", t: "Resultado inmediato", s: "Se ve al terminar" },
        { i: "anest", t: "Con lidocaína", s: "Aplicación más cómoda" },
        { i: "plan", t: "7 áreas", s: "Puede combinar varias" },
      ],
      forWho: [
        "Pómulos que han perdido volumen.",
        "Labios que desea perfilar o hidratar.",
        "Surcos nasogenianos (de la nariz a la boca) y líneas de marioneta.",
        "Perfilamiento de la mandíbula, mentón y ojeras hundidas.",
        "No se recomienda durante el embarazo o la lactancia.",
      ],
      steps: [
        { t: "Valoración", d: "La doctora analiza su rostro y define en qué áreas y con qué cantidad conviene trabajar." },
        { t: "Preparación", d: "Se limpia la zona y, si hace falta, se aplica crema anestésica." },
        { t: "Aplicación", d: "Con aguja fina o cánula se aplica el producto en las áreas elegidas, modelando el resultado." },
        { t: "Revisión", d: "En el control se revisa el resultado una vez que baja la inflamación." },
      ],
      recovery: "El resultado se ve de inmediato, aunque las primeras horas o días puede haber algo de inflamación o pequeños moretones. Se recomienda evitar el ejercicio intenso, el calor fuerte y los masajes en la zona durante los primeros días.",
      price: {
        lines: [
          { label: "1 área", value: "RD$30,000" },
          { label: "Desde 2 áreas", value: "RD$25,000 c/u" },
        ],
        note: "Ejemplos: 2 áreas RD$50,000 · 3 áreas RD$75,000. Son 7 áreas: ojeras, pómulos, surcos nasogenianos, labios, líneas de marioneta, mentón y perfilamiento mandibular.",
      },
      faqs: [
        { q: "¿Cuánto dura el relleno?", a: "Depende del área y de cada persona. En general, el resultado se mantiene varios meses y se va absorbiendo de forma natural." },
        { q: "¿Se ve natural?", a: "Sí. La cantidad se ajusta a sus proporciones para lograr un resultado armónico, sin exagerar." },
        { q: "¿Qué cuenta como un área?", a: "Cada zona de la lista es un área: por ejemplo, labios o pómulos. Si trata dos zonas, son dos áreas." },
        { q: "¿Hay descuento si trato varias áreas?", a: "Sí. Una sola área cuesta RD$30,000. A partir de dos áreas, cada una cuesta RD$25,000: dos áreas, RD$50,000; tres áreas, RD$75,000, y así hasta las 7." },
      ],
    },
    en: {
      summary: "Restore volume and hydration to lips, cheeks, chin and folds with an immediate, natural result.",
      what: "Hyaluronic acid is a substance the body produces naturally that holds water in the skin. It decreases with age, and the face loses volume. Hyaluronic acid fillers are applied to specific areas to restore volume, contour or soften folds. The product we use contains an anesthetic (lidocaine) for a more comfortable application. The price is per area treated.",
      art: {
        labels: [
          { t: "Under-eye", s: "" },
          { t: "Cheekbones", s: "" },
          { t: "Nasolabial folds", s: "" },
          { t: "Lips", s: "" },
          { t: "Marionette lines", s: "" },
          { t: "Chin", s: "" },
          { t: "Jawline contouring", s: "" },
        ],
        caption: "The 7 areas that can be treated with hyaluronic acid.",
      },
      facts: [
        { i: "tag", t: "RD$30,000", s: "1 area · from 2: RD$25,000 each" },
        { i: "sparkle", t: "Immediate result", s: "Visible right away" },
        { i: "anest", t: "With lidocaine", s: "A more comfortable application" },
        { i: "plan", t: "7 areas", s: "You can combine several" },
      ],
      forWho: [
        "Cheekbones that have lost volume.",
        "Lips you want to contour or hydrate.",
        "Nasolabial folds (nose to mouth) and marionette lines.",
        "Jawline contouring, chin and hollow under-eyes.",
        "Not recommended during pregnancy or breastfeeding.",
      ],
      steps: [
        { t: "Assessment", d: "The doctor analyzes your face and defines which areas to treat and how much product to use." },
        { t: "Preparation", d: "The area is cleaned and, if needed, numbing cream is applied." },
        { t: "Application", d: "The product is applied with a fine needle or cannula to the chosen areas, shaping the result." },
        { t: "Review", d: "At the follow-up, the result is checked once the swelling has gone down." },
      ],
      recovery: "The result is visible right away, though there may be some swelling or small bruises in the first hours or days. Avoid intense exercise, strong heat and massaging the area for the first days.",
      price: {
        lines: [
          { label: "1 area", value: "RD$30,000" },
          { label: "From 2 areas", value: "RD$25,000 each" },
        ],
        note: "Examples: 2 areas RD$50,000 · 3 areas RD$75,000. There are 7 areas: under-eyes, cheekbones, nasolabial folds, lips, marionette lines, chin and jawline contouring.",
      },
      faqs: [
        { q: "How long does a filler last?", a: "It depends on the area and the person. In general, the result lasts several months and is gradually absorbed naturally." },
        { q: "Does it look natural?", a: "Yes. The amount is adjusted to your proportions for a balanced result, without overdoing it." },
        { q: "What counts as an area?", a: "Each zone on the list is one area, for example lips or cheekbones. Two zones are two areas." },
        { q: "Is there a discount for several areas?", a: "Yes. A single area costs RD$30,000. From two areas on, each one costs RD$25,000: two areas, RD$50,000; three areas, RD$75,000, and so on up to all 7." },
      ],
    },
    fr: {
      summary: "Redonnez volume et hydratation aux lèvres, aux pommettes, au menton et aux sillons, avec un résultat immédiat et naturel.",
      what: "L'acide hyaluronique est une substance que le corps produit naturellement et qui retient l'eau dans la peau. Il diminue avec l'âge, et le visage perd du volume. Les injections d'acide hyaluronique s'appliquent sur des zones précises pour redonner du volume, dessiner un contour ou atténuer des sillons. Le produit que nous utilisons contient un anesthésiant (lidocaïne) pour une application plus confortable. Le prix est par zone traitée.",
      art: {
        labels: [
          { t: "Cernes", s: "" },
          { t: "Pommettes", s: "" },
          { t: "Sillons nasogéniens", s: "" },
          { t: "Lèvres", s: "" },
          { t: "Plis d'amertume", s: "" },
          { t: "Menton", s: "" },
          { t: "Définition de la mâchoire", s: "" },
        ],
        caption: "Les 7 zones qui peuvent être traitées à l'acide hyaluronique.",
      },
      facts: [
        { i: "tag", t: "RD$30,000", s: "1 zone · dès 2 : RD$25,000 chacune" },
        { i: "sparkle", t: "Résultat immédiat", s: "Visible tout de suite" },
        { i: "anest", t: "Avec lidocaïne", s: "Une application plus confortable" },
        { i: "plan", t: "7 zones", s: "Vous pouvez en combiner plusieurs" },
      ],
      forWho: [
        "Les pommettes qui ont perdu du volume.",
        "Les lèvres que vous voulez dessiner ou hydrater.",
        "Les sillons nasogéniens (du nez à la bouche) et les plis d'amertume.",
        "La définition de la mâchoire, le menton et les cernes creux.",
        "Déconseillé pendant la grossesse ou l'allaitement.",
      ],
      steps: [
        { t: "Évaluation", d: "La docteure analyse votre visage et définit les zones à traiter et la quantité de produit." },
        { t: "Préparation", d: "La zone est nettoyée et, si besoin, une crème anesthésiante est appliquée." },
        { t: "Application", d: "Le produit est appliqué avec une aiguille fine ou une canule dans les zones choisies, en modelant le résultat." },
        { t: "Bilan", d: "Au contrôle, le résultat est vérifié une fois le gonflement résorbé." },
      ],
      recovery: "Le résultat se voit tout de suite, même s'il peut y avoir un peu de gonflement ou de petits bleus les premières heures ou jours. Évitez le sport intense, la forte chaleur et les massages de la zone les premiers jours.",
      price: {
        lines: [
          { label: "1 zone", value: "RD$30,000" },
          { label: "À partir de 2 zones", value: "RD$25,000 chacune" },
        ],
        note: "Exemples : 2 zones RD$50,000 · 3 zones RD$75,000. Il y a 7 zones : cernes, pommettes, sillons nasogéniens, lèvres, plis d'amertume, menton et définition de la mâchoire.",
      },
      faqs: [
        { q: "Combien de temps dure une injection ?", a: "Cela dépend de la zone et de la personne. En général, le résultat dure plusieurs mois et se résorbe progressivement de façon naturelle." },
        { q: "Le résultat est-il naturel ?", a: "Oui. La quantité est ajustée à vos proportions pour un résultat équilibré, sans excès." },
        { q: "Qu'est-ce qui compte comme une zone ?", a: "Chaque zone de la liste compte pour une, par exemple les lèvres ou les pommettes. Deux zones comptent pour deux." },
        { q: "Y a-t-il une réduction pour plusieurs zones ?", a: "Oui. Une seule zone coûte RD$30,000. À partir de deux zones, chacune coûte RD$25,000 : deux zones, RD$50,000 ; trois zones, RD$75,000, et ainsi de suite jusqu'aux 7." },
      ],
    },
  },
  {
    service: "medicina-estetica",
    index: 3,
    slug: "rejuvenecimiento-facial",
    booking: { s: "medicina-estetica", withOption: true },
    es: {
      summary: "Protocolos para mejorar la textura, la firmeza y la luminosidad de la piel, adaptados a su tipo de piel.",
      what: "Con el tiempo, el sol y el estrés, la piel pierde luminosidad, firmeza y uniformidad. El rejuvenecimiento facial reúne tratamientos que trabajan la calidad de la piel desde distintos ángulos. La doctora diseña el protocolo según su tipo de piel y lo que desea mejorar, y lo complementa con productos profesionales para el cuidado en casa.",
      art: {
        labels: [
          { t: "Textura", s: "más uniforme" },
          { t: "Luminosidad", s: "brillo natural" },
          { t: "Firmeza", s: "líneas finas suavizadas" },
        ],
        caption: "Un protocolo a medida mejora la textura, la firmeza y la luminosidad de la piel.",
      },
      facts: [
        { i: "plan", t: "Protocolo a medida", s: "Según su tipo de piel" },
        { i: "time", t: "Por sesiones", s: "La doctora indica la frecuencia" },
        { i: "home", t: "Sin reposo", s: "Vuelve a sus actividades" },
        { i: "sun", t: "Protector solar", s: "Todos los días" },
      ],
      forWho: [
        "Personas con piel opaca, cansada o con textura irregular.",
        "Quienes notan pérdida de firmeza o líneas finas.",
        "Quienes desean mantener su piel cuidada de forma regular.",
        "Como complemento de otros tratamientos, como el bótox o los rellenos.",
      ],
      steps: [
        { t: "Valoración de la piel", d: "La doctora evalúa su tipo de piel, sus necesidades y sus hábitos de cuidado." },
        { t: "Protocolo personalizado", d: "Se define qué tratamientos incluir y con qué frecuencia." },
        { t: "Sesiones", d: "Se realizan las sesiones del protocolo en el centro." },
        { t: "Cuidado en casa", d: "Se recomiendan los productos adecuados para mantener y potenciar el resultado." },
      ],
      recovery: "En la mayoría de los protocolos puede volver a sus actividades el mismo día. Es importante usar protector solar a diario y seguir las indicaciones de cuidado.",
      faqs: [
        { q: "¿Cuánto cuesta?", a: "Depende del protocolo que necesite su piel. Después de la valoración, el centro le confirmará el costo." },
        { q: "¿Cuántas sesiones necesito?", a: "Depende de su piel y del objetivo. La doctora le indicará el número de sesiones y la frecuencia." },
        { q: "¿Se puede combinar con otros tratamientos?", a: "Sí. Con frecuencia se combina con bótox, rellenos o PRP facial para un resultado más completo." },
      ],
    },
    en: {
      summary: "Protocols to improve skin texture, firmness and radiance, adapted to your skin type.",
      what: "Over time, sun and stress make the skin lose radiance, firmness and evenness. Facial rejuvenation brings together treatments that work on skin quality from different angles. The doctor designs the protocol around your skin type and what you want to improve, and complements it with professional products for home care.",
      art: {
        labels: [
          { t: "Texture", s: "more even" },
          { t: "Radiance", s: "natural glow" },
          { t: "Firmness", s: "fine lines softened" },
        ],
        caption: "A tailored protocol improves skin texture, firmness and radiance.",
      },
      facts: [
        { i: "plan", t: "Tailored protocol", s: "Based on your skin type" },
        { i: "time", t: "In sessions", s: "The doctor sets the frequency" },
        { i: "home", t: "No downtime", s: "Back to your activities" },
        { i: "sun", t: "Sunscreen", s: "Every day" },
      ],
      forWho: [
        "People with dull, tired or uneven skin.",
        "Those noticing a loss of firmness or fine lines.",
        "Those who want to care for their skin on a regular basis.",
        "As a complement to other treatments, such as Botox or fillers.",
      ],
      steps: [
        { t: "Skin assessment", d: "The doctor evaluates your skin type, needs and skincare habits." },
        { t: "Personalized protocol", d: "Together you define which treatments to include and how often." },
        { t: "Sessions", d: "The protocol sessions are carried out at the clinic." },
        { t: "Home care", d: "The right products are recommended to maintain and enhance the result." },
      ],
      recovery: "With most protocols you can return to your activities the same day. Using sunscreen daily and following the care instructions is important.",
      faqs: [
        { q: "How much does it cost?", a: "It depends on the protocol your skin needs. After the assessment, the clinic will confirm the cost." },
        { q: "How many sessions do I need?", a: "It depends on your skin and your goal. The doctor will tell you the number of sessions and how often." },
        { q: "Can it be combined with other treatments?", a: "Yes. It is often combined with Botox, fillers or facial PRP for a more complete result." },
      ],
    },
    fr: {
      summary: "Des protocoles pour améliorer la texture, la fermeté et l'éclat de la peau, adaptés à votre type de peau.",
      what: "Avec le temps, le soleil et le stress font perdre à la peau son éclat, sa fermeté et son uniformité. Le rajeunissement du visage réunit des soins qui agissent sur la qualité de la peau sous différents angles. La docteure conçoit le protocole selon votre type de peau et ce que vous voulez améliorer, et le complète avec des produits professionnels pour les soins à la maison.",
      art: {
        labels: [
          { t: "Texture", s: "plus uniforme" },
          { t: "Éclat", s: "éclat naturel" },
          { t: "Fermeté", s: "ridules atténuées" },
        ],
        caption: "Un protocole sur mesure améliore la texture, la fermeté et l'éclat de la peau.",
      },
      facts: [
        { i: "plan", t: "Protocole sur mesure", s: "Selon votre type de peau" },
        { i: "time", t: "En séances", s: "La docteure fixe la fréquence" },
        { i: "home", t: "Sans arrêt d'activité", s: "Retour à vos activités" },
        { i: "sun", t: "Protection solaire", s: "Tous les jours" },
      ],
      forWho: [
        "Les personnes à la peau terne, fatiguée ou irrégulière.",
        "Celles qui remarquent une perte de fermeté ou des ridules.",
        "Celles qui veulent prendre soin de leur peau de façon régulière.",
        "En complément d'autres soins, comme le Botox ou les injections.",
      ],
      steps: [
        { t: "Bilan de la peau", d: "La docteure évalue votre type de peau, vos besoins et vos habitudes de soin." },
        { t: "Protocole personnalisé", d: "Ensemble, vous définissez les soins à inclure et leur fréquence." },
        { t: "Séances", d: "Les séances du protocole se font à la clinique." },
        { t: "Soins à la maison", d: "Les produits adaptés vous sont recommandés pour entretenir et renforcer le résultat." },
      ],
      recovery: "Avec la plupart des protocoles, vous pouvez reprendre vos activités le jour même. Il est important d'utiliser une protection solaire tous les jours et de suivre les consignes de soin.",
      faqs: [
        { q: "Combien ça coûte ?", a: "Cela dépend du protocole dont votre peau a besoin. Après l'évaluation, la clinique vous confirmera le coût." },
        { q: "Combien de séances me faut-il ?", a: "Cela dépend de votre peau et de votre objectif. La docteure vous indiquera le nombre de séances et leur fréquence." },
        { q: "Peut-on le combiner avec d'autres soins ?", a: "Oui. Il se combine souvent avec le Botox, les injections ou le PRP du visage pour un résultat plus complet." },
      ],
    },
  },
  {
    service: "medicina-estetica",
    index: 4,
    slug: "prp-capilar",
    booking: { s: "medicina-estetica", withOption: true },
    es: {
      summary: "Frene la caída y estimule el crecimiento del cabello con plasma de su propia sangre, en un programa planificado.",
      what: "El PRP (plasma rico en plaquetas) se obtiene de una pequeña muestra de su propia sangre, que se procesa para concentrar las plaquetas y sus factores de crecimiento. Aplicado en el cuero cabelludo, ayuda a fortalecer el folículo, reducir la caída y mejorar la densidad del cabello. Como es de su propia sangre, es un tratamiento seguro y bien tolerado. El mejor resultado se logra con un programa: una fase inicial de sesiones mensuales y luego sesiones de mantenimiento.",
      art: {
        labels: [
          { t: "Su plasma", s: "de su propia sangre" },
          { t: "Folículo", s: "se fortalece" },
          { t: "Cabello", s: "más denso" },
        ],
        caption: "El plasma de su propia sangre estimula los folículos para frenar la caída y ganar densidad.",
      },
      facts: [
        { i: "drop", t: "Su propia sangre", s: "Seguro y bien tolerado" },
        { i: "plan", t: "Programa 12 meses", s: "6 sesiones · RD$45,000" },
        { i: "time", t: "Primeros cambios", s: "Desde el 2.º o 3.er mes" },
        { i: "home", t: "Sin reposo", s: "Vuelve a sus actividades" },
      ],
      forWho: [
        "Personas con caída del cabello o pérdida de densidad.",
        "Cabello que se ve más fino, sobre todo en la coronilla o las entradas.",
        "Hombres y mujeres en las primeras etapas de la alopecia.",
        "Como complemento de otros tratamientos capilares que indique la doctora.",
      ],
      steps: [
        { t: "Valoración", d: "La doctora evalúa su cuero cabelludo y el tipo de caída para confirmar si el PRP es adecuado para usted." },
        { t: "Extracción y preparación", d: "Se toma una pequeña muestra de sangre y se procesa en el momento para obtener el plasma rico en plaquetas." },
        { t: "Aplicación", d: "El plasma se aplica en las zonas del cuero cabelludo que lo necesitan, con agujas muy finas." },
        { t: "Programa", d: "En el programa de 12 meses: 4 sesiones mensuales y mantenimiento en los meses 8 y 12, en total 6 sesiones." },
      ],
      recovery: "Puede volver a sus actividades el mismo día. Puede haber sensibilidad leve en el cuero cabelludo durante unas horas. Se recomienda no lavar el cabello ni usar productos en la zona hasta el día siguiente. Los primeros cambios suelen verse a partir del segundo o tercer mes, con más densidad entre los 3 y 6 meses y un resultado más completo entre los 6 y 12 meses.",
      price: {
        lines: [
          { label: "Sesión individual", value: "RD$10,000" },
          { label: "Plan inicial 3 meses (3 sesiones)", value: "RD$25,000" },
          { label: "Programa capilar 12 meses (6 sesiones)", value: "RD$45,000" },
          { label: "Mantenimiento (por sesión)", value: "RD$8,000" },
        ],
        note: "Los planes se pagan completos al inicio. El mantenimiento es para pacientes que completaron un plan.",
      },
      faqs: [
        { q: "¿Por qué 6 sesiones y no una cada mes durante todo el año?", a: "Las guías y los estudios recomiendan una fase inicial de 3 a 5 sesiones mensuales y luego mantenimiento cada 4 a 6 meses. No hay evidencia de que hacer sesiones todos los meses mejore el resultado." },
        { q: "¿Cuándo veré resultados?", a: "Los primeros cambios suelen notarse a partir del segundo o tercer mes. El resultado más completo se aprecia entre los 6 y 12 meses." },
        { q: "¿Duele?", a: "Puede haber una molestia leve durante la aplicación. Las agujas son muy finas y la sesión es corta." },
        { q: "¿El resultado es permanente?", a: "El PRP ayuda a mantener el cabello, pero la caída puede continuar con el tiempo. Por eso se recomiendan sesiones de mantenimiento." },
      ],
    },
    en: {
      summary: "Reduce hair loss and stimulate growth with plasma from your own blood, in a planned program.",
      what: "PRP (platelet-rich plasma) is obtained from a small sample of your own blood, processed to concentrate the platelets and their growth factors. Applied to the scalp, it helps strengthen the follicles, reduce hair loss and improve hair density. Because it comes from your own blood, it is safe and well tolerated. The best result comes from a program: an initial phase of monthly sessions followed by maintenance sessions.",
      art: {
        labels: [
          { t: "Your plasma", s: "from your own blood" },
          { t: "Follicle", s: "strengthened" },
          { t: "Hair", s: "denser" },
        ],
        caption: "Plasma from your own blood stimulates the follicles to reduce hair loss and gain density.",
      },
      facts: [
        { i: "drop", t: "Your own blood", s: "Safe and well tolerated" },
        { i: "plan", t: "12-month program", s: "6 sessions · RD$45,000" },
        { i: "time", t: "First changes", s: "From month 2 or 3" },
        { i: "home", t: "No downtime", s: "Back to your activities" },
      ],
      forWho: [
        "People with hair loss or loss of density.",
        "Hair that looks thinner, especially at the crown or hairline.",
        "Men and women in the early stages of hair loss.",
        "As a complement to other hair treatments the doctor recommends.",
      ],
      steps: [
        { t: "Assessment", d: "The doctor evaluates your scalp and type of hair loss to confirm whether PRP is right for you." },
        { t: "Blood draw and preparation", d: "A small blood sample is taken and processed on the spot to obtain the platelet-rich plasma." },
        { t: "Application", d: "The plasma is applied to the areas of the scalp that need it, with very fine needles." },
        { t: "Program", d: "In the 12-month program: 4 monthly sessions plus maintenance in months 8 and 12, 6 sessions in total." },
      ],
      recovery: "You can return to your activities the same day. There may be mild scalp tenderness for a few hours. Avoid washing your hair or using products on the area until the next day. First changes are usually seen from the second or third month, with more density between months 3 and 6 and a fuller result between months 6 and 12.",
      price: {
        lines: [
          { label: "Single session", value: "RD$10,000" },
          { label: "3-month starter plan (3 sessions)", value: "RD$25,000" },
          { label: "12-month hair program (6 sessions)", value: "RD$45,000" },
          { label: "Maintenance (per session)", value: "RD$8,000" },
        ],
        note: "Plans are paid in full at the start. Maintenance is for patients who completed a plan.",
      },
      faqs: [
        { q: "Why 6 sessions instead of one every month all year?", a: "Guidelines and studies recommend an initial phase of 3 to 5 monthly sessions followed by maintenance every 4 to 6 months. There is no evidence that monthly sessions all year improve the result." },
        { q: "When will I see results?", a: "First changes are usually noticeable from the second or third month. The fullest result shows between months 6 and 12." },
        { q: "Does it hurt?", a: "There may be mild discomfort during the application. The needles are very fine and the session is short." },
        { q: "Is the result permanent?", a: "PRP helps preserve your hair, but hair loss can continue over time. That is why maintenance sessions are recommended." },
      ],
    },
    fr: {
      summary: "Réduisez la chute des cheveux et stimulez la pousse avec le plasma de votre propre sang, dans un programme planifié.",
      what: "Le PRP (plasma riche en plaquettes) s'obtient à partir d'un petit prélèvement de votre propre sang, traité pour concentrer les plaquettes et leurs facteurs de croissance. Appliqué sur le cuir chevelu, il aide à renforcer les follicules, à réduire la chute et à améliorer la densité des cheveux. Comme il vient de votre propre sang, il est sûr et bien toléré. Le meilleur résultat vient d'un programme : une phase initiale de séances mensuelles, suivie de séances d'entretien.",
      art: {
        labels: [
          { t: "Votre plasma", s: "de votre propre sang" },
          { t: "Follicule", s: "strengthened" },
          { t: "Cheveu", s: "denser" },
        ],
        caption: "Le plasma de votre propre sang stimule les follicules pour réduire la chute et gagner en densité.",
      },
      facts: [
        { i: "drop", t: "Votre propre sang", s: "Sûr et bien toléré" },
        { i: "plan", t: "Programme de 12 mois", s: "6 séances · RD$45,000" },
        { i: "time", t: "Premiers changements", s: "Dès le 2e ou 3e mois" },
        { i: "home", t: "Sans arrêt d'activité", s: "Retour à vos activités" },
      ],
      forWho: [
        "Les personnes qui perdent leurs cheveux ou de la densité.",
        "Les cheveux qui paraissent plus fins, surtout au sommet du crâne ou sur la ligne frontale.",
        "Les hommes et les femmes au début de la chute.",
        "En complément d'autres traitements capillaires recommandés par la docteure.",
      ],
      steps: [
        { t: "Évaluation", d: "La docteure évalue votre cuir chevelu et votre type de chute pour confirmer si le PRP vous convient." },
        { t: "Prise de sang et préparation", d: "Un petit échantillon de sang est prélevé et traité sur place pour obtenir le plasma riche en plaquettes." },
        { t: "Application", d: "Le plasma est appliqué sur les zones du cuir chevelu qui en ont besoin, avec des aiguilles très fines." },
        { t: "Programme", d: "Dans le programme de 12 mois : 4 séances mensuelles plus entretien aux mois 8 et 12, soit 6 séances au total." },
      ],
      recovery: "Vous pouvez reprendre vos activités le jour même. Le cuir chevelu peut être un peu sensible quelques heures. Évitez de vous laver les cheveux ou d'appliquer des produits sur la zone jusqu'au lendemain. Les premiers changements se voient en général dès le deuxième ou troisième mois, avec plus de densité entre le 3e et le 6e mois et un résultat plus fourni entre le 6e et le 12e mois.",
      price: {
        lines: [
          { label: "Séance unique", value: "RD$10,000" },
          { label: "Plan de départ de 3 mois (3 séances)", value: "RD$25,000" },
          { label: "Programme capillaire de 12 mois (6 séances)", value: "RD$45,000" },
          { label: "Entretien (par séance)", value: "RD$8,000" },
        ],
        note: "Les plans se paient en entier au départ. L'entretien est réservé aux patients qui ont terminé un plan.",
      },
      faqs: [
        { q: "Pourquoi 6 séances plutôt qu'une par mois toute l'année ?", a: "Les recommandations et les études préconisent une phase initiale de 3 à 5 séances mensuelles suivie d'un entretien tous les 4 à 6 mois. Rien ne montre que des séances mensuelles toute l'année améliorent le résultat." },
        { q: "Quand verrai-je les résultats ?", a: "Les premiers changements se remarquent en général dès le deuxième ou troisième mois. Le résultat le plus complet apparaît entre le 6e et le 12e mois." },
        { q: "Est-ce douloureux ?", a: "Il peut y avoir une légère gêne pendant l'application. Les aiguilles sont très fines et la séance est courte." },
        { q: "Le résultat est-il définitif ?", a: "Le PRP aide à préserver vos cheveux, mais la chute peut continuer avec le temps. C'est pourquoi des séances d'entretien sont recommandées." },
      ],
    },
  },
  {
    service: "medicina-estetica",
    index: 5,
    slug: "prp-facial",
    booking: { s: "medicina-estetica", withOption: true },
    es: {
      summary: "Estimule la regeneración de la piel del rostro y ayude a aclarar manchas como el melasma, con los componentes de su propia sangre.",
      what: "El PRP facial utiliza plasma rico en plaquetas obtenido de una pequeña muestra de su propia sangre. Aplicado en la piel del rostro, sus factores de crecimiento estimulan la producción de colágeno y la renovación de la piel. Ayuda a mejorar la textura, la luminosidad y la firmeza de forma progresiva y natural. También puede ayudar a aclarar manchas como el melasma («paño»), sobre todo combinado con el tratamiento que indique la doctora y con protector solar todos los días. La doctora tiene experiencia en el uso de derivados plaquetarios, tema de su tesis de especialidad.",
      art: {
        labels: [
          { t: "Su plasma", s: "factores de crecimiento" },
          { t: "Aplicación", s: "microinyecciones" },
          { t: "Luminosidad", s: "piel renovada" },
        ],
        caption: "Los factores de crecimiento de su plasma estimulan el colágeno y renuevan la piel.",
      },
      facts: [
        { i: "drop", t: "Su propia sangre", s: "Riesgo muy bajo de reacciones" },
        { i: "tag", t: "RD$10,000", s: "Por sesión" },
        { i: "time", t: "Por sesiones", s: "La doctora indica cuántas" },
        { i: "sparkle", t: "Cambio progresivo", s: "En las semanas siguientes" },
      ],
      forWho: [
        "Piel opaca, cansada o con textura irregular.",
        "Manchas en el rostro, como el melasma («paño»).",
        "Líneas finas y pérdida de firmeza.",
        "Quienes prefieren un tratamiento a partir de su propia sangre.",
        "Como complemento de otros tratamientos de rejuvenecimiento.",
      ],
      steps: [
        { t: "Valoración", d: "La doctora evalúa su piel y le indica cuántas sesiones conviene hacer." },
        { t: "Extracción y preparación", d: "Se toma una pequeña muestra de sangre y se procesa en el momento para obtener el plasma." },
        { t: "Aplicación", d: "El plasma se aplica en la piel del rostro con microinyecciones o técnicas que favorecen su absorción." },
        { t: "Seguimiento", d: "Se revisa la evolución de la piel entre sesiones." },
      ],
      recovery: "Es normal un enrojecimiento leve o pequeñas marcas durante unas horas o un día. Se recomienda no maquillarse el mismo día, evitar el sol y usar protector solar. Los cambios en la piel se van notando de forma progresiva en las semanas siguientes.",
      price: {
        lines: [{ label: "Por sesión", value: "RD$10,000" }],
        note: "La doctora le indicará cuántas sesiones necesita su piel.",
      },
      faqs: [
        { q: "¿Es seguro?", a: "Sí. Como se usa plasma de su propia sangre, el riesgo de reacciones es muy bajo." },
        { q: "¿El PRP ayuda con las manchas?", a: "Puede ayudar, sobre todo con el melasma («paño»): en los estudios, las manchas se aclaran después de varias sesiones, en especial cuando se combina con otros tratamientos para manchas. El resultado es progresivo y depende del tipo de mancha, y el protector solar diario es imprescindible para mantenerlo. La doctora valora su mancha y le indica la mejor combinación.", viz: { kind: "chips", items: [{ t: "Melasma («paño»)" }, { t: "Varias sesiones" }, { t: "Protector solar diario" }] } },
        { q: "¿Cuántas sesiones necesito?", a: "Depende de su piel y del objetivo. Por lo general se recomienda una serie de sesiones; la doctora le indicará cuántas." },
        { q: "¿Se puede combinar con otros tratamientos?", a: "Sí. Se combina bien con bótox, rellenos y protocolos de rejuvenecimiento." },
      ],
    },
    en: {
      summary: "Stimulate skin regeneration on the face and help lighten dark patches such as melasma, with components from your own blood.",
      what: "Facial PRP uses platelet-rich plasma obtained from a small sample of your own blood. Applied to the facial skin, its growth factors stimulate collagen production and skin renewal. It helps improve texture, radiance and firmness gradually and naturally. It can also help lighten dark patches such as melasma, especially combined with the treatment the doctor recommends and daily sunscreen. The doctor is experienced in the use of platelet concentrates, the subject of her specialty thesis.",
      art: {
        labels: [
          { t: "Your plasma", s: "growth factors" },
          { t: "Application", s: "micro-injections" },
          { t: "Radiance", s: "renewed skin" },
        ],
        caption: "The growth factors in your plasma stimulate collagen and renew the skin.",
      },
      facts: [
        { i: "drop", t: "Your own blood", s: "Very low risk of reactions" },
        { i: "tag", t: "RD$10,000", s: "Per session" },
        { i: "time", t: "In sessions", s: "The doctor says how many" },
        { i: "sparkle", t: "Gradual change", s: "Over the following weeks" },
      ],
      forWho: [
        "Dull, tired or uneven skin.",
        "Dark patches on the face, such as melasma.",
        "Fine lines and loss of firmness.",
        "Those who prefer a treatment made from their own blood.",
        "As a complement to other rejuvenation treatments.",
      ],
      steps: [
        { t: "Assessment", d: "The doctor evaluates your skin and recommends how many sessions to do." },
        { t: "Blood draw and preparation", d: "A small blood sample is taken and processed on the spot to obtain the plasma." },
        { t: "Application", d: "The plasma is applied to the facial skin with micro-injections or techniques that help absorption." },
        { t: "Follow-up", d: "Skin progress is checked between sessions." },
      ],
      recovery: "Mild redness or small marks for a few hours or a day are normal. Avoid makeup the same day, avoid the sun and use sunscreen. Changes in the skin show gradually over the following weeks.",
      price: {
        lines: [{ label: "Per session", value: "RD$10,000" }],
        note: "The doctor will tell you how many sessions your skin needs.",
      },
      faqs: [
        { q: "Is it safe?", a: "Yes. Because it uses plasma from your own blood, the risk of reactions is very low." },
        { q: "Does PRP help with dark spots?", a: "It can help, especially with melasma: in studies, the patches lighten after several sessions, particularly when combined with other treatments for pigmentation. The result is gradual and depends on the type of spot, and daily sunscreen is essential to keep it. The doctor assesses your spots and recommends the best combination.", viz: { kind: "chips", items: [{ t: "Melasma" }, { t: "Several sessions" }, { t: "Daily sunscreen" }] } },
        { q: "How many sessions do I need?", a: "It depends on your skin and your goal. A series of sessions is usually recommended; the doctor will tell you how many." },
        { q: "Can it be combined with other treatments?", a: "Yes. It combines well with Botox, fillers and rejuvenation protocols." },
      ],
    },
    fr: {
      summary: "Stimulez la régénération de la peau du visage et aidez à éclaircir les taches comme le mélasma, avec des composants de votre propre sang.",
      what: "Le PRP du visage utilise le plasma riche en plaquettes obtenu à partir d'un petit prélèvement de votre propre sang. Appliqué sur la peau du visage, ses facteurs de croissance stimulent la production de collagène et le renouvellement de la peau. Il aide à améliorer la texture, l'éclat et la fermeté de façon progressive et naturelle. Il peut aussi aider à éclaircir les taches comme le mélasma, surtout associé au traitement indiqué par la docteure et à une protection solaire quotidienne. La docteure a l'expérience des concentrés de plaquettes, sujet de sa thèse de spécialité.",
      art: {
        labels: [
          { t: "Votre plasma", s: "facteurs de croissance" },
          { t: "Application", s: "micro-injections" },
          { t: "Éclat", s: "peau renouvelée" },
        ],
        caption: "Les facteurs de croissance de votre plasma stimulent le collagène et renouvellent la peau.",
      },
      facts: [
        { i: "drop", t: "Votre propre sang", s: "Risque de réaction très faible" },
        { i: "tag", t: "RD$10,000", s: "Par séance" },
        { i: "time", t: "En séances", s: "La docteure indique combien" },
        { i: "sparkle", t: "Changement progressif", s: "Au fil des semaines suivantes" },
      ],
      forWho: [
        "Peau terne, fatiguée ou irrégulière.",
        "Des taches sur le visage, comme le mélasma.",
        "Ridules et perte de fermeté.",
        "Celles qui préfèrent un soin fait à partir de leur propre sang.",
        "En complément d'autres soins de rajeunissement.",
      ],
      steps: [
        { t: "Évaluation", d: "La docteure évalue votre peau et recommande le nombre de séances." },
        { t: "Prise de sang et préparation", d: "Un petit échantillon de sang est prélevé et traité sur place pour obtenir le plasma." },
        { t: "Application", d: "Le plasma est appliqué sur la peau du visage par micro-injections ou par des techniques qui facilitent l'absorption." },
        { t: "Suivi", d: "L'évolution de la peau est vérifiée entre les séances." },
      ],
      recovery: "Une légère rougeur ou de petites marques pendant quelques heures ou une journée sont normales. Évitez le maquillage le jour même, évitez le soleil et utilisez une protection solaire. Les changements de la peau apparaissent progressivement au fil des semaines.",
      price: {
        lines: [{ label: "Par séance", value: "RD$10,000" }],
        note: "La docteure vous indiquera combien de séances votre peau nécessite.",
      },
      faqs: [
        { q: "Est-ce sûr ?", a: "Oui. Comme il utilise le plasma de votre propre sang, le risque de réaction est très faible." },
        { q: "Le PRP aide-t-il contre les taches ?", a: "Il peut aider, surtout pour le mélasma : dans les études, les taches s'éclaircissent après plusieurs séances, en particulier en association avec d'autres traitements des taches. Le résultat est progressif et dépend du type de tache, et une protection solaire quotidienne est indispensable pour le garder. La docteure évalue vos taches et vous indique la meilleure combinaison.", viz: { kind: "chips", items: [{ t: "Mélasma" }, { t: "Plusieurs séances" }, { t: "Protection solaire quotidienne" }] } },
        { q: "Combien de séances me faut-il ?", a: "Cela dépend de votre peau et de votre objectif. Une série de séances est généralement recommandée ; la docteure vous dira combien." },
        { q: "Peut-on le combiner avec d'autres soins ?", a: "Oui. Il se combine bien avec le Botox, les injections et les protocoles de rajeunissement." },
      ],
    },
  },
  {
    service: "medicina-estetica",
    index: 6,
    slug: "lifting-hilos-tensores",
    booking: { s: "medicina-estetica", withOption: true },
    es: {
      summary: "Reposicione y tense los tejidos del rostro con hilos reabsorbibles, para un efecto lifting sin cirugía.",
      what: "Los hilos tensores son hilos médicos reabsorbibles que se colocan bajo la piel con una aguja o cánula fina. Tienen pequeñas espículas que sujetan los tejidos y permiten reposicionarlos, por ejemplo para levantar el tercio medio del rostro o definir el óvalo facial. Con el tiempo el hilo se reabsorbe, y en el proceso estimula la formación de colágeno.",
      art: {
        labels: [
          { t: "Hilos", s: "reabsorbibles" },
          { t: "Sostén", s: "eleva los tejidos" },
          { t: "Óvalo", s: "contorno definido" },
        ],
        caption: "Los hilos sostienen y elevan los tejidos; al reabsorberse, estimulan colágeno.",
      },
      facts: [
        { i: "tag", t: "RD$31,000", s: "Precio del tratamiento" },
        { i: "anest", t: "Anestesia local", s: "Sin cirugía" },
        { i: "time", t: "Recuperación rápida", s: "Pocos días de inflamación" },
        { i: "sparkle", t: "Colágeno", s: "El hilo lo estimula al reabsorberse" },
      ],
      forWho: [
        "Personas con flacidez leve a moderada en el rostro.",
        "Quienes desean definir el óvalo facial o elevar las mejillas.",
        "Quienes buscan un efecto lifting sin cirugía y con recuperación rápida.",
        "Si la flacidez es marcada, la doctora puede recomendar el lifting quirúrgico.",
      ],
      steps: [
        { t: "Valoración", d: "La doctora evalúa la flacidez y define las zonas, la dirección y el número de hilos." },
        { t: "Preparación", d: "Se marca el recorrido de los hilos y se aplica anestesia local." },
        { t: "Colocación", d: "Los hilos se introducen bajo la piel y se ajustan para reposicionar los tejidos." },
        { t: "Revisión", d: "En el control se revisa el resultado y la evolución." },
      ],
      recovery: "Puede haber inflamación, pequeños moretones o sensación de tirantez durante los primeros días. Se recomienda evitar gestos exagerados, masajes faciales, el ejercicio intenso y dormir boca abajo durante el tiempo que indique la doctora.",
      price: {
        lines: [{ label: "Lifting con hilos tensores", value: "RD$31,000" }],
      },
      faqs: [
        { q: "¿Cuánto dura el resultado?", a: "El efecto de sostén dura varios meses, y el colágeno que se forma ayuda a prolongarlo. La duración varía según cada persona." },
        { q: "¿Es lo mismo que un lifting quirúrgico?", a: "No. Los hilos dan un efecto más sutil y temporal, sin cirugía. Para flacidez marcada, el lifting quirúrgico da un resultado mayor." },
        { q: "¿Se notan los hilos?", a: "No. Quedan bajo la piel y no se ven ni se palpan una vez que baja la inflamación." },
      ],
    },
    en: {
      summary: "Reposition and tighten facial tissues with absorbable threads for a lifting effect without surgery.",
      what: "Tensor threads are absorbable medical threads placed under the skin with a fine needle or cannula. They have small barbs that hold the tissues and allow them to be repositioned, for example to lift the midface or define the facial oval. Over time the thread is absorbed, stimulating collagen formation in the process.",
      art: {
        labels: [
          { t: "Threads", s: "absorbable" },
          { t: "Support", s: "lifts the tissues" },
          { t: "Oval", s: "defined contour" },
        ],
        caption: "The threads support and lift the tissues; as they absorb, they stimulate collagen.",
      },
      facts: [
        { i: "tag", t: "RD$31,000", s: "Treatment price" },
        { i: "anest", t: "Local anesthesia", s: "No surgery" },
        { i: "time", t: "Quick recovery", s: "A few days of swelling" },
        { i: "sparkle", t: "Collagen", s: "Stimulated as the thread absorbs" },
      ],
      forWho: [
        "People with mild to moderate facial sagging.",
        "Those who want to define the facial oval or lift the cheeks.",
        "Those looking for a lifting effect without surgery and with quick recovery.",
        "If sagging is marked, the doctor may recommend a surgical lift.",
      ],
      steps: [
        { t: "Assessment", d: "The doctor evaluates the sagging and defines the areas, direction and number of threads." },
        { t: "Preparation", d: "The path of the threads is marked and local anesthesia is applied." },
        { t: "Placement", d: "The threads are inserted under the skin and adjusted to reposition the tissues." },
        { t: "Review", d: "The result and progress are checked at the follow-up." },
      ],
      recovery: "There may be swelling, small bruises or a feeling of tightness during the first days. Avoid exaggerated facial movements, facial massage, intense exercise and sleeping face down for as long as the doctor indicates.",
      price: {
        lines: [{ label: "Thread lift", value: "RD$31,000" }],
      },
      faqs: [
        { q: "How long does the result last?", a: "The lifting effect lasts several months, and the collagen formed helps extend it. Duration varies from person to person." },
        { q: "Is it the same as a surgical lift?", a: "No. Threads give a subtler, temporary effect without surgery. For marked sagging, a surgical lift gives a greater result." },
        { q: "Can the threads be seen?", a: "No. They sit under the skin and cannot be seen or felt once the swelling goes down." },
      ],
    },
    fr: {
      summary: "Repositionnez et retendez les tissus du visage avec des fils résorbables, pour un effet lifting sans chirurgie.",
      what: "Les fils tenseurs sont des fils médicaux résorbables placés sous la peau avec une aiguille fine ou une canule. Ils ont de petits crans qui retiennent les tissus et permettent de les repositionner, par exemple pour remonter le milieu du visage ou dessiner l'ovale. Avec le temps, le fil se résorbe en stimulant la formation de collagène.",
      art: {
        labels: [
          { t: "Fils", s: "absorbable" },
          { t: "Soutien", s: "remonte les tissus" },
          { t: "Ovale", s: "contour dessiné" },
        ],
        caption: "Les fils soutiennent et remontent les tissus ; en se résorbant, ils stimulent le collagène.",
      },
      facts: [
        { i: "tag", t: "RD$31,000", s: "Prix du soin" },
        { i: "anest", t: "Anesthésie locale", s: "Sans chirurgie" },
        { i: "time", t: "Récupération rapide", s: "Quelques jours de gonflement" },
        { i: "sparkle", t: "Collagène", s: "Stimulé à mesure que le fil se résorbe" },
      ],
      forWho: [
        "Les personnes avec un relâchement du visage léger à modéré.",
        "Celles qui veulent dessiner l'ovale du visage ou remonter les joues.",
        "Celles qui cherchent un effet lifting sans chirurgie et avec une récupération rapide.",
        "Si le relâchement est marqué, la docteure peut recommander un lifting chirurgical.",
      ],
      steps: [
        { t: "Évaluation", d: "La docteure évalue le relâchement et définit les zones, la direction et le nombre de fils." },
        { t: "Préparation", d: "Le trajet des fils est marqué et une anesthésie locale est appliquée." },
        { t: "Pose", d: "Les fils sont insérés sous la peau et ajustés pour repositionner les tissus." },
        { t: "Bilan", d: "Le résultat et l'évolution sont vérifiés au contrôle." },
      ],
      recovery: "Il peut y avoir un gonflement, de petits bleus ou une sensation de tiraillement les premiers jours. Évitez les mouvements exagérés du visage, les massages du visage, le sport intense et de dormir sur le ventre, le temps indiqué par la docteure.",
      price: {
        lines: [{ label: "Lifting par fils", value: "RD$31,000" }],
      },
      faqs: [
        { q: "Combien de temps dure le résultat ?", a: "L'effet lifting dure plusieurs mois, et le collagène formé aide à le prolonger. La durée varie selon les personnes." },
        { q: "Est-ce la même chose qu'un lifting chirurgical ?", a: "Non. Les fils donnent un effet plus subtil et temporaire, sans chirurgie. En cas de relâchement marqué, un lifting chirurgical donne un résultat plus important." },
        { q: "Les fils se voient-ils ?", a: "Non. Ils sont sous la peau et ne se voient ni ne se sentent une fois le gonflement résorbé." },
      ],
    },
  },
  {
    service: "medicina-estetica",
    index: 7,
    slug: "bioestimulacion-colageno-hilos",
    booking: { s: "medicina-estetica", withOption: true },
    es: {
      summary: "Mejore la firmeza y la calidad de la piel estimulando su propio colágeno con hilos finos.",
      what: "La bioestimulación con hilos utiliza hilos muy finos y reabsorbibles, sin espículas, que se colocan bajo la piel formando una malla. A diferencia de los hilos tensores, su función no es levantar, sino estimular la producción de colágeno. El resultado es una piel más firme, más densa y de mejor calidad, que mejora de forma progresiva.",
      art: {
        labels: [
          { t: "Hilos finos", s: "en forma de malla" },
          { t: "Colágeno", s: "se forma de nuevo" },
          { t: "Piel", s: "más firme y densa" },
        ],
        caption: "La malla de hilos estimula colágeno nuevo y la piel gana firmeza poco a poco.",
      },
      facts: [
        { i: "tag", t: "RD$24,500", s: "Precio del tratamiento" },
        { i: "plan", t: "Combinable", s: "Con hilos tensores" },
        { i: "time", t: "Progresivo", s: "Mejora en semanas y meses" },
        { i: "home", t: "Pocos días", s: "De inflamación leve" },
      ],
      forWho: [
        "Piel con pérdida de firmeza o aspecto flácido leve.",
        "Zonas como las mejillas, el cuello o el contorno de la boca.",
        "Quienes desean mejorar la calidad de la piel de forma gradual y natural.",
        "Como complemento del lifting con hilos tensores o de otros tratamientos.",
      ],
      steps: [
        { t: "Valoración", d: "La doctora evalúa la piel y define las zonas a tratar." },
        { t: "Preparación", d: "Se limpia la zona y se aplica anestesia local o crema anestésica." },
        { t: "Colocación", d: "Los hilos finos se colocan bajo la piel formando una malla en la zona tratada." },
        { t: "Evolución", d: "El colágeno se va formando en las semanas siguientes y la piel mejora de forma progresiva." },
      ],
      recovery: "Es normal algo de inflamación o pequeños moretones durante unos días. Puede volver a sus actividades en poco tiempo. Se recomienda evitar masajes y el ejercicio intenso los primeros días.",
      price: {
        lines: [{ label: "Bioestimulación de colágeno con hilos", value: "RD$24,500" }],
      },
      faqs: [
        { q: "¿Cuál es la diferencia con los hilos tensores?", a: "Los hilos tensores levantan y reposicionan los tejidos. Los de bioestimulación no levantan; mejoran la firmeza y la calidad de la piel al estimular colágeno." },
        { q: "¿Cuándo veré el resultado?", a: "El cambio es progresivo: se va notando en las semanas y meses siguientes, a medida que se forma el nuevo colágeno." },
        { q: "¿Se pueden combinar ambos tipos de hilos?", a: "Sí. Con frecuencia se combinan para levantar y, a la vez, mejorar la calidad de la piel." },
      ],
    },
    en: {
      summary: "Improve skin firmness and quality by stimulating your own collagen with fine threads.",
      what: "Thread biostimulation uses very fine, absorbable, smooth threads placed under the skin in a mesh pattern. Unlike tensor threads, their purpose is not to lift but to stimulate collagen production. The result is firmer, denser, better-quality skin that improves gradually.",
      art: {
        labels: [
          { t: "Fine threads", s: "in a mesh" },
          { t: "Collagen", s: "new collagen forms" },
          { t: "Skin", s: "firmer and denser" },
        ],
        caption: "The thread mesh stimulates new collagen and the skin gradually gains firmness.",
      },
      facts: [
        { i: "tag", t: "RD$24,500", s: "Treatment price" },
        { i: "plan", t: "Can be combined", s: "With tensor threads" },
        { i: "time", t: "Gradual", s: "Improves over weeks and months" },
        { i: "home", t: "A few days", s: "Of mild swelling" },
      ],
      forWho: [
        "Skin with loss of firmness or mild sagging.",
        "Areas such as the cheeks, neck or around the mouth.",
        "Those who want to improve skin quality gradually and naturally.",
        "As a complement to a thread lift or other treatments.",
      ],
      steps: [
        { t: "Assessment", d: "The doctor evaluates the skin and defines the areas to treat." },
        { t: "Preparation", d: "The area is cleaned and local anesthesia or numbing cream is applied." },
        { t: "Placement", d: "The fine threads are placed under the skin in a mesh across the treated area." },
        { t: "Progress", d: "Collagen forms over the following weeks and the skin improves gradually." },
      ],
      recovery: "Some swelling or small bruises for a few days are normal. You can return to your activities quickly. Avoid massage and intense exercise for the first days.",
      price: {
        lines: [{ label: "Collagen biostimulation with threads", value: "RD$24,500" }],
      },
      faqs: [
        { q: "What is the difference from tensor threads?", a: "Tensor threads lift and reposition tissues. Biostimulation threads do not lift; they improve firmness and skin quality by stimulating collagen." },
        { q: "When will I see the result?", a: "The change is gradual: it shows over the following weeks and months as new collagen forms." },
        { q: "Can both types of threads be combined?", a: "Yes. They are often combined to lift and, at the same time, improve skin quality." },
      ],
    },
    fr: {
      summary: "Améliorez la fermeté et la qualité de la peau en stimulant votre propre collagène avec des fils fins.",
      what: "La biostimulation par fils utilise des fils très fins, résorbables et lisses, placés sous la peau en maillage. Contrairement aux fils tenseurs, leur but n'est pas de remonter mais de stimuler la production de collagène. Le résultat est une peau plus ferme, plus dense et de meilleure qualité, qui s'améliore progressivement.",
      art: {
        labels: [
          { t: "Fils fins", s: "en maillage" },
          { t: "Collagène", s: "il se renouvelle" },
          { t: "Peau", s: "plus ferme et plus dense" },
        ],
        caption: "Le maillage de fils stimule un nouveau collagène et la peau gagne progressivement en fermeté.",
      },
      facts: [
        { i: "tag", t: "RD$24,500", s: "Prix du soin" },
        { i: "plan", t: "Peut se combiner", s: "Avec les fils tenseurs" },
        { i: "time", t: "Progressif", s: "S'améliore au fil des semaines et des mois" },
        { i: "home", t: "Quelques jours", s: "De léger gonflement" },
      ],
      forWho: [
        "Une peau qui perd de sa fermeté ou un léger relâchement.",
        "Des zones comme les joues, le cou ou le contour de la bouche.",
        "Celles qui veulent améliorer la qualité de leur peau de façon progressive et naturelle.",
        "En complément d'un lifting par fils ou d'autres soins.",
      ],
      steps: [
        { t: "Évaluation", d: "La docteure évalue la peau et définit les zones à traiter." },
        { t: "Préparation", d: "La zone est nettoyée et une anesthésie locale ou une crème anesthésiante est appliquée." },
        { t: "Pose", d: "Les fils fins sont placés sous la peau en maillage sur la zone traitée." },
        { t: "Évolution", d: "Le collagène se forme au fil des semaines suivantes et la peau s'améliore progressivement." },
      ],
      recovery: "Un peu de gonflement ou de petits bleus pendant quelques jours sont normaux. Vous pouvez reprendre vite vos activités. Évitez les massages et le sport intense les premiers jours.",
      price: {
        lines: [{ label: "Biostimulation du collagène par fils", value: "RD$24,500" }],
      },
      faqs: [
        { q: "Quelle différence avec les fils tenseurs ?", a: "Les fils tenseurs remontent et repositionnent les tissus. Les fils de biostimulation ne remontent pas ; ils améliorent la fermeté et la qualité de la peau en stimulant le collagène." },
        { q: "Quand verrai-je le résultat ?", a: "Le changement est progressif : il apparaît au fil des semaines et des mois, à mesure que le nouveau collagène se forme." },
        { q: "Peut-on combiner les deux types de fils ?", a: "Oui. Ils se combinent souvent pour remonter et, en même temps, améliorer la qualité de la peau." },
      ],
    },
  },
  // ───────── CIRUGÍA RECONSTRUCTIVA ─────────
  {
    service: "cirugia-reconstructiva",
    index: 0,
    slug: "fracturas-traumatismos-faciales",
    booking: { s: "reconstructiva", withOption: true },
    es: {
      summary: "Tratamiento de fracturas de la mandíbula, los pómulos, la nariz y otras lesiones de la cara, cuidando la función y la estética.",
      what: "Un golpe, una caída, un accidente de tránsito o una práctica deportiva pueden fracturar los huesos de la cara o lesionar sus tejidos. El tratamiento busca devolver los huesos a su posición, recuperar la mordida, la respiración y la movilidad, y lograr que el rostro conserve su forma. La doctora se formó como cirujana maxilofacial con residencia en el Hospital Dr. Darío Contreras, centro de referencia en traumatología del país.",
      art: {
        labels: [
          { t: "Fractura", s: "el hueso se desplaza" },
          { t: "Placa", s: "titanio, fija el hueso" },
          { t: "Consolidación", s: "el hueso se une" },
        ],
        caption: "El hueso vuelve a su posición y se fija con placas de titanio mientras consolida.",
      },
      facts: [
        { i: "xray", t: "Diagnóstico preciso", s: "Radiografía o tomografía" },
        { i: "titanium", t: "Placas de titanio", s: "Pueden quedarse de por vida" },
        { i: "time", t: "Consolidación", s: "El hueso tarda varias semanas" },
        { i: "follow", t: "Controles", s: "Hasta recuperar la función" },
      ],
      forWho: [
        "Fracturas de mandíbula, maxilar, pómulos, nariz o del contorno de los ojos.",
        "Dientes que ya no encajan como antes después de un golpe.",
        "Heridas en la cara que requieren reparación cuidadosa.",
        "Secuelas de fracturas antiguas que no consolidaron bien.",
      ],
      alert: "Ante un golpe reciente con sangrado, dificultad para respirar, pérdida de conocimiento o problemas de visión, acuda primero a emergencias.",
      steps: [
        { t: "Evaluación", d: "La doctora examina la lesión y solicita radiografías o tomografía para conocer con precisión el tipo de fractura." },
        { t: "Plan de tratamiento", d: "Según la fractura, se decide entre un tratamiento conservador o una cirugía para reposicionar y fijar los huesos." },
        { t: "Tratamiento", d: "Cuando hace falta cirugía, los huesos se reposicionan y se fijan con placas y tornillos de titanio, buscando incisiones discretas." },
        { t: "Seguimiento", d: "Se controla la consolidación del hueso, la mordida y la cicatrización hasta recuperar la función." },
      ],
      recovery: "Depende del tipo de fractura. En las primeras semanas suele indicarse dieta blanda o líquida, reposo relativo, buena higiene oral y los medicamentos necesarios. El hueso tarda varias semanas en consolidar, por lo que es importante asistir a todos los controles.",
      faqs: [
        { q: "¿Debo ir a emergencias o venir al centro?", a: "Si el golpe es reciente y hay sangrado abundante, dificultad para respirar, pérdida de conocimiento o problemas de visión, acuda primero a emergencias. Después, la doctora puede encargarse del tratamiento maxilofacial." },
        { q: "¿Qué se necesita en la primera consulta?", a: "Si el golpe es reciente y es una urgencia, no espere a tener estudios: llame o escríbanos de inmediato y la doctora le indicará qué hacer. Para una consulta programada, por ejemplo por una fractura antigua, hágase una radiografía antes y tráigala el día de su cita.", viz: { kind: "chips", items: [{ t: "Urgencia: llame de inmediato" }, { t: "Consulta programada: traiga su radiografía" }] } },
        { q: "¿Las placas se retiran?", a: "En la mayoría de los casos las placas de titanio pueden quedarse de forma permanente sin causar molestias. La doctora le indicará si su caso requiere retirarlas." },
        { q: "¿Se puede corregir una fractura antigua?", a: "En muchos casos sí. La doctora evalúa la secuela y le explica las opciones para mejorar la función y la forma." },
        { q: "¿Cuánto cuesta?", a: "Depende del tipo de lesión y del tratamiento. Después de la evaluación, el centro le confirmará el costo." },
      ],
    },
    en: {
      summary: "Treatment of fractures of the jaw, cheekbones, nose and other facial injuries, caring for both function and appearance.",
      what: "A blow, a fall, a traffic accident or a sports injury can fracture the facial bones or damage the facial tissues. Treatment aims to return the bones to their position, restore the bite, breathing and movement, and preserve the shape of the face. The doctor trained as a maxillofacial surgeon with a residency at Hospital Dr. Darío Contreras, the country's reference center for trauma.",
      art: {
        labels: [
          { t: "Fracture", s: "displaced bone" },
          { t: "Plate", s: "titanium fixation" },
          { t: "Healing", s: "the bone knits" },
        ],
        caption: "The bone is returned to its position and fixed with titanium plates while it heals.",
      },
      facts: [
        { i: "xray", t: "Precise diagnosis", s: "X-ray or CT scan" },
        { i: "titanium", t: "Titanium plates", s: "Can stay for life" },
        { i: "time", t: "Bone healing", s: "Takes several weeks" },
        { i: "follow", t: "Follow-up", s: "Until function is restored" },
      ],
      forWho: [
        "Fractures of the jaw, upper jaw, cheekbones, nose or around the eyes.",
        "Teeth that no longer fit together as before after a blow.",
        "Facial wounds that need careful repair.",
        "After-effects of old fractures that did not heal properly.",
      ],
      alert: "After a recent blow with bleeding, difficulty breathing, loss of consciousness or vision problems, go to the emergency room first.",
      steps: [
        { t: "Evaluation", d: "The doctor examines the injury and orders X-rays or a CT scan to know the exact type of fracture." },
        { t: "Treatment plan", d: "Depending on the fracture, either conservative treatment or surgery to reposition and fix the bones is chosen." },
        { t: "Treatment", d: "When surgery is needed, the bones are repositioned and fixed with titanium plates and screws, using discreet incisions." },
        { t: "Follow-up", d: "Bone healing, bite and scarring are monitored until function is restored." },
      ],
      recovery: "It depends on the type of fracture. During the first weeks, a soft or liquid diet, relative rest, good oral hygiene and the necessary medication are usually prescribed. Bone takes several weeks to heal, so attending every follow-up is important.",
      faqs: [
        { q: "Should I go to the ER or come to the clinic?", a: "If the injury is recent and there is heavy bleeding, difficulty breathing, loss of consciousness or vision problems, go to the emergency room first. The doctor can then take care of the maxillofacial treatment." },
        { q: "What do I need for the first consultation?", a: "If the injury is recent and it is an emergency, do not wait for studies: call or message us right away and the doctor will tell you what to do. For a scheduled consultation, for example for an old fracture, have an X-ray taken beforehand and bring it on the day of your appointment.", viz: { kind: "chips", items: [{ t: "Emergency: call right away" }, { t: "Scheduled visit: bring your X-ray" }] } },
        { q: "Are the plates removed?", a: "In most cases titanium plates can stay permanently without causing problems. The doctor will tell you if your case requires removal." },
        { q: "Can an old fracture be corrected?", a: "In many cases, yes. The doctor assesses the after-effects and explains the options to improve function and shape." },
        { q: "How much does it cost?", a: "It depends on the injury and the treatment. After the evaluation, the clinic will confirm the cost." },
      ],
    },
    fr: {
      summary: "Traitement des fractures de la mâchoire, des pommettes, du nez et d'autres blessures du visage, en prenant soin de la fonction comme de l'apparence.",
      what: "Un coup, une chute, un accident de la route ou une blessure sportive peuvent fracturer les os du visage ou abîmer ses tissus. Le traitement vise à remettre les os en place, à rétablir l'occlusion, la respiration et les mouvements, et à préserver la forme du visage. La docteure s'est formée en chirurgie maxillo-faciale avec une résidence à l'hôpital Dr Darío Contreras, centre de référence du pays pour les traumatismes.",
      art: {
        labels: [
          { t: "Fracture", s: "os déplacé" },
          { t: "Plaque", s: "fixation en titane" },
          { t: "Consolidation", s: "l'os se ressoude" },
        ],
        caption: "L'os est remis en place et fixé avec des plaques en titane pendant qu'il se consolide.",
      },
      facts: [
        { i: "xray", t: "Diagnostic précis", s: "Radiographie ou scanner" },
        { i: "titanium", t: "Plaques en titane", s: "Peuvent rester à vie" },
        { i: "time", t: "Consolidation osseuse", s: "Prend plusieurs semaines" },
        { i: "follow", t: "Suivi", s: "Jusqu'au retour de la fonction" },
      ],
      forWho: [
        "Les fractures de la mâchoire, du maxillaire, des pommettes, du nez ou du contour de l'œil.",
        "Les dents qui ne s'emboîtent plus comme avant après un coup.",
        "Les plaies du visage qui demandent une réparation soigneuse.",
        "Les séquelles de fractures anciennes mal consolidées.",
      ],
      alert: "Après un coup récent avec saignement, difficulté à respirer, perte de connaissance ou troubles de la vue, allez d'abord aux urgences.",
      steps: [
        { t: "Évaluation", d: "La docteure examine la blessure et demande des radiographies ou un scanner pour connaître le type exact de fracture." },
        { t: "Plan de traitement", d: "Selon la fracture, on choisit un traitement conservateur ou une chirurgie pour repositionner et fixer les os." },
        { t: "Traitement", d: "Quand la chirurgie est nécessaire, les os sont repositionnés et fixés avec des plaques et des vis en titane, par des incisions discrètes." },
        { t: "Suivi", d: "La consolidation osseuse, l'occlusion et la cicatrisation sont suivies jusqu'au retour de la fonction." },
      ],
      recovery: "Cela dépend du type de fracture. Les premières semaines, on prescrit en général une alimentation molle ou liquide, un repos relatif, une bonne hygiène buccale et les médicaments nécessaires. L'os met plusieurs semaines à se consolider, il est donc important de venir à chaque contrôle.",
      faqs: [
        { q: "Dois-je aller aux urgences ou venir à la clinique ?", a: "Si la blessure est récente et qu'il y a un saignement abondant, une difficulté à respirer, une perte de connaissance ou des troubles de la vue, allez d'abord aux urgences. La docteure pourra ensuite prendre en charge le traitement maxillo-facial." },
        { q: "Que faut-il pour la première consultation ?", a: "Si la blessure est récente et que c'est une urgence, n'attendez pas d'examens : appelez-nous ou écrivez-nous tout de suite et la docteure vous dira quoi faire. Pour une consultation programmée, par exemple pour une fracture ancienne, faites une radiographie avant et apportez-la le jour de votre rendez-vous.", viz: { kind: "chips", items: [{ t: "Urgence : appelez tout de suite" }, { t: "Visite programmée : apportez votre radiographie" }] } },
        { q: "Les plaques sont-elles retirées ?", a: "Dans la plupart des cas, les plaques en titane peuvent rester définitivement sans poser de problème. La docteure vous dira si votre cas nécessite de les retirer." },
        { q: "Peut-on corriger une fracture ancienne ?", a: "Dans bien des cas, oui. La docteure évalue les séquelles et vous explique les options pour améliorer la fonction et la forme." },
        { q: "Combien ça coûte ?", a: "Cela dépend de la blessure et du traitement. Après l'évaluation, la clinique vous confirmera le coût." },
      ],
    },
  },
  {
    service: "cirugia-reconstructiva",
    index: 1,
    slug: "malformaciones-faciales",
    booking: { s: "reconstructiva", withOption: true },
    es: {
      summary: "Corrección de alteraciones en el desarrollo de los maxilares y la cara para mejorar la mordida, la función y la armonía del rostro.",
      what: "Algunas personas nacen o crecen con los maxilares en una posición o tamaño que no corresponde: la mandíbula muy adelantada o atrasada, una mordida abierta o un rostro asimétrico. Estas alteraciones pueden afectar la masticación, la respiración, el habla y la apariencia. La cirugía de los maxilares (cirugía ortognática) los reposiciona para que la mordida y el rostro queden en equilibrio. Por lo general se planifica junto con el ortodoncista.",
      art: {
        labels: [
          { t: "Mandíbula", s: "adelantada" },
          { t: "Nueva posición", s: "mordida equilibrada" },
          { t: "Perfil", s: "más armónico" },
        ],
        caption: "La cirugía reposiciona los maxilares para que la mordida y el perfil queden en equilibrio.",
      },
      facts: [
        { i: "plan", t: "Con ortodoncia", s: "Antes y después de la cirugía" },
        { i: "xray", t: "Planificación digital", s: "Con estudios y tomografía" },
        { i: "scar", t: "Sin cicatriz visible", s: "Incisiones dentro de la boca" },
        { i: "follow", t: "Función y armonía", s: "Masticar, respirar y hablar mejor" },
      ],
      forWho: [
        "Mandíbula muy adelantada (prognatismo) o muy atrasada (retrognatismo).",
        "Mordida abierta o dientes que no encajan aunque se haya hecho ortodoncia.",
        "Asimetrías del rostro o de la mandíbula.",
        "Dificultad para masticar, respirar o hablar relacionada con la posición de los maxilares.",
        "Personas que ya terminaron su crecimiento (la edad se evalúa en cada caso).",
      ],
      steps: [
        { t: "Evaluación", d: "La doctora analiza su rostro, su mordida y sus estudios (fotos, modelos, tomografía) para entender la causa." },
        { t: "Planificación conjunta", d: "Con el ortodoncista se define el plan completo: la preparación con ortodoncia y la cirugía, planificada de forma digital." },
        { t: "Cirugía", d: "Los maxilares se reposicionan y se fijan con placas de titanio, por lo general a través de incisiones por dentro de la boca." },
        { t: "Recuperación y ortodoncia final", d: "Tras la cirugía, se controla la cicatrización y se completa el ajuste final de la mordida." },
      ],
      recovery: "Es una cirugía mayor que requiere una recuperación planificada. Las primeras semanas se indica dieta líquida o blanda y reposo relativo, y la inflamación disminuye de forma progresiva. La doctora le acompañará en cada etapa con controles frecuentes.",
      faqs: [
        { q: "¿Qué se necesita en la primera consulta?", a: "Una radiografía. Hágasela antes y tráigala el día de su consulta, para que la doctora evalúe su caso con detalle. Traiga también otros estudios que tenga y la lista de los medicamentos que toma.", viz: { kind: "flow", items: [{ t: "Antes de la consulta", s: "Hágase la radiografía" }, { t: "El día de la consulta", s: "Entréguela a la doctora" }] } },
        { q: "¿Necesito ortodoncia?", a: "En la mayoría de los casos sí. La ortodoncia prepara los dientes antes de la cirugía y ajusta la mordida al final." },
        { q: "¿Las cicatrices se ven?", a: "Por lo general las incisiones se hacen por dentro de la boca, por lo que no quedan cicatrices visibles en la cara." },
        { q: "¿El cambio es solo estético?", a: "No. El objetivo principal es mejorar la función (masticar, respirar, hablar), y como resultado el rostro también gana armonía." },
        { q: "¿Cuánto cuesta?", a: "Depende de cada caso. Después de la evaluación y los estudios, el centro le confirmará el costo." },
      ],
    },
    en: {
      summary: "Correction of developmental changes of the jaws and face to improve the bite, function and facial harmony.",
      what: "Some people are born with or develop jaws in a position or size that does not match: a jaw that sits too far forward or back, an open bite or an asymmetric face. These conditions can affect chewing, breathing, speech and appearance. Jaw surgery (orthognathic surgery) repositions the jaws so the bite and the face are in balance. It is usually planned together with the orthodontist.",
      art: {
        labels: [
          { t: "Lower jaw", s: "too far forward" },
          { t: "New position", s: "balanced bite" },
          { t: "Profile", s: "more harmonious" },
        ],
        caption: "Surgery repositions the jaws so the bite and the profile are in balance.",
      },
      facts: [
        { i: "plan", t: "With orthodontics", s: "Before and after surgery" },
        { i: "xray", t: "Digital planning", s: "With records and CT scan" },
        { i: "scar", t: "No visible scar", s: "Incisions inside the mouth" },
        { i: "follow", t: "Function and harmony", s: "Chew, breathe and speak better" },
      ],
      forWho: [
        "A lower jaw too far forward (prognathism) or too far back (retrognathism).",
        "An open bite, or teeth that do not fit together even after orthodontics.",
        "Asymmetry of the face or jaw.",
        "Difficulty chewing, breathing or speaking related to jaw position.",
        "People who have finished growing (age is assessed case by case).",
      ],
      steps: [
        { t: "Evaluation", d: "The doctor analyzes your face, bite and records (photos, models, CT scan) to understand the cause." },
        { t: "Joint planning", d: "Together with the orthodontist, the full plan is defined: orthodontic preparation and digitally planned surgery." },
        { t: "Surgery", d: "The jaws are repositioned and fixed with titanium plates, usually through incisions inside the mouth." },
        { t: "Recovery and final orthodontics", d: "After surgery, healing is monitored and the final bite adjustment is completed." },
      ],
      recovery: "This is major surgery that requires a planned recovery. For the first weeks a liquid or soft diet and relative rest are prescribed, and swelling decreases gradually. The doctor will accompany you at every stage with frequent follow-ups.",
      faqs: [
        { q: "What do I need for the first consultation?", a: "An X-ray. Have it taken beforehand and bring it on the day of your consultation, so the doctor can assess your case in detail. Also bring any other studies you have and a list of the medications you take.", viz: { kind: "flow", items: [{ t: "Before the consultation", s: "Have your X-ray taken" }, { t: "On consultation day", s: "Hand it to the doctor" }] } },
        { q: "Do I need orthodontics?", a: "In most cases, yes. Orthodontics prepares the teeth before surgery and adjusts the bite at the end." },
        { q: "Are the scars visible?", a: "The incisions are usually made inside the mouth, so there are no visible scars on the face." },
        { q: "Is the change only cosmetic?", a: "No. The main goal is to improve function (chewing, breathing, speaking), and as a result the face also gains harmony." },
        { q: "How much does it cost?", a: "It depends on each case. After the evaluation and records, the clinic will confirm the cost." },
      ],
    },
    fr: {
      summary: "Correction des troubles du développement des mâchoires et du visage pour améliorer l'occlusion, la fonction et l'harmonie du visage.",
      what: "Certaines personnes naissent ou se développent avec des mâchoires dont la position ou la taille ne correspondent pas : une mâchoire trop en avant ou en arrière, une béance ou un visage asymétrique. Ces troubles peuvent gêner la mastication, la respiration, la parole et l'apparence. La chirurgie des mâchoires (chirurgie orthognathique) repositionne les mâchoires pour que l'occlusion et le visage soient en équilibre. Elle se planifie en général avec l'orthodontiste.",
      art: {
        labels: [
          { t: "Mandibule", s: "trop en avant" },
          { t: "Nouvelle position", s: "occlusion équilibrée" },
          { t: "Profil", s: "plus harmonieux" },
        ],
        caption: "La chirurgie repositionne les mâchoires pour que l'occlusion et le profil soient en équilibre.",
      },
      facts: [
        { i: "plan", t: "Avec orthodontie", s: "Avant et après la chirurgie" },
        { i: "xray", t: "Planification numérique", s: "Avec bilans et scanner" },
        { i: "scar", t: "Pas de cicatrice visible", s: "Incisions à l'intérieur de la bouche" },
        { i: "follow", t: "Fonction et harmonie", s: "Mieux mâcher, respirer et parler" },
      ],
      forWho: [
        "Une mâchoire inférieure trop en avant (prognathie) ou trop en arrière (rétrognathie).",
        "Une béance, ou des dents qui ne s'emboîtent pas même après une orthodontie.",
        "Une asymétrie du visage ou de la mâchoire.",
        "Des difficultés à mâcher, respirer ou parler liées à la position de la mâchoire.",
        "Les personnes qui ont fini leur croissance (l'âge est évalué au cas par cas).",
      ],
      steps: [
        { t: "Évaluation", d: "La docteure analyse votre visage, votre occlusion et vos bilans (photos, modèles, scanner) pour comprendre la cause." },
        { t: "Planification commune", d: "Avec l'orthodontiste, on définit le plan complet : préparation orthodontique et chirurgie planifiée en numérique." },
        { t: "Chirurgie", d: "Les mâchoires sont repositionnées et fixées avec des plaques en titane, en général par des incisions à l'intérieur de la bouche." },
        { t: "Récupération et orthodontie finale", d: "Après la chirurgie, la cicatrisation est suivie et l'ajustement final de l'occlusion est réalisé." },
      ],
      recovery: "C'est une chirurgie importante qui demande une récupération planifiée. Les premières semaines, on prescrit une alimentation liquide ou molle et un repos relatif, et le gonflement diminue progressivement. La docteure vous accompagne à chaque étape avec des contrôles fréquents.",
      faqs: [
        { q: "Que faut-il pour la première consultation ?", a: "Une radiographie. Faites-la avant et apportez-la le jour de la consultation, pour que la docteure puisse évaluer votre cas en détail. Apportez aussi vos autres examens et la liste des médicaments que vous prenez.", viz: { kind: "flow", items: [{ t: "Avant la consultation", s: "Faites votre radiographie" }, { t: "Le jour de la consultation", s: "Remettez-la à la docteure" }] } },
        { q: "Ai-je besoin d'une orthodontie ?", a: "Dans la plupart des cas, oui. L'orthodontie prépare les dents avant la chirurgie et ajuste l'occlusion à la fin." },
        { q: "Les cicatrices sont-elles visibles ?", a: "Les incisions se font en général à l'intérieur de la bouche, il n'y a donc pas de cicatrice visible sur le visage." },
        { q: "Le changement est-il seulement esthétique ?", a: "Non. Le but principal est d'améliorer la fonction (mâcher, respirer, parler), et le visage y gagne aussi en harmonie." },
        { q: "Combien ça coûte ?", a: "Cela dépend de chaque cas. Après l'évaluation et les bilans, la clinique vous confirmera le coût." },
      ],
    },
  },
  {
    service: "cirugia-reconstructiva",
    index: 2,
    slug: "reconstruccion-maxilofacial",
    booking: { s: "reconstructiva", withOption: true },
    es: {
      summary: "Recupere la forma y la función de los maxilares y el rostro después de una lesión, una enfermedad o la pérdida de hueso.",
      what: "La reconstrucción maxilofacial restaura estructuras de la cara y los maxilares que se han perdido o dañado: hueso que desapareció tras perder dientes, defectos que quedan después de retirar quistes o lesiones, o secuelas de traumatismos. Para ello se utilizan injertos de hueso, materiales de regeneración y, cuando conviene, derivados de la propia sangre del paciente que favorecen la cicatrización. El objetivo es devolver la función y preparar el terreno, por ejemplo, para colocar implantes.",
      art: {
        labels: [
          { t: "Defecto", s: "hueso perdido" },
          { t: "Injerto", s: "rellena el espacio" },
          { t: "Hueso nuevo", s: "listo para implantes" },
        ],
        caption: "El injerto rellena el hueso perdido y, al integrarse, permite colocar implantes.",
      },
      facts: [
        { i: "xray", t: "Tomografía", s: "Para medir el defecto" },
        { i: "plan", t: "Injerto a medida", s: "Hueso propio o material aprobado" },
        { i: "time", t: "Integración", s: "Varios meses" },
        { i: "titanium", t: "Implantes después", s: "Si el plan lo incluye" },
      ],
      forWho: [
        "Pérdida de hueso en los maxilares que impide colocar implantes.",
        "Defectos después de retirar quistes, tumores benignos u otras lesiones.",
        "Secuelas de traumatismos o cirugías anteriores.",
        "Personas que desean recuperar la función y la forma de una zona del rostro.",
      ],
      steps: [
        { t: "Evaluación y estudios", d: "Con tomografía y otros estudios, la doctora mide el defecto y planifica la reconstrucción." },
        { t: "Plan personalizado", d: "Se elige la técnica y el material más adecuado: injerto de hueso, regeneración guiada u otras opciones." },
        { t: "Cirugía", d: "Se realiza la reconstrucción con la anestesia adecuada para el caso." },
        { t: "Integración y siguiente paso", d: "Se controla la cicatrización y la integración del injerto. Si el plan lo incluye, después se colocan los implantes." },
      ],
      recovery: "Depende del tipo de reconstrucción. Es habitual indicar dieta blanda, buena higiene y medicamentos durante los primeros días. Los injertos de hueso necesitan varios meses para integrarse antes del siguiente paso del tratamiento.",
      faqs: [
        { q: "¿Qué se necesita en la primera consulta?", a: "Una radiografía. Hágasela antes y tráigala el día de su consulta, para que la doctora evalúe su caso con detalle. Traiga también otros estudios que tenga y la lista de los medicamentos que toma.", viz: { kind: "flow", items: [{ t: "Antes de la consulta", s: "Hágase la radiografía" }, { t: "El día de la consulta", s: "Entréguela a la doctora" }] } },
        { q: "¿De dónde se obtiene el hueso para el injerto?", a: "Puede ser del propio paciente o de materiales de injerto seguros y aprobados. La doctora le explicará la mejor opción para su caso." },
        { q: "¿Podré ponerme implantes después?", a: "En muchos casos, sí. Uno de los objetivos de la reconstrucción es justamente crear el hueso necesario para colocarlos." },
        { q: "¿Cuánto tiempo dura todo el proceso?", a: "Depende del defecto y del plan. Si se coloca un injerto, se espera a que se integre antes del siguiente paso, lo que suele tomar varios meses." },
        { q: "¿Cuánto cuesta?", a: "Depende de cada caso. Después de la evaluación y los estudios, el centro le confirmará el costo." },
      ],
    },
    en: {
      summary: "Restore the form and function of the jaws and face after an injury, a disease or bone loss.",
      what: "Maxillofacial reconstruction restores facial and jaw structures that have been lost or damaged: bone that disappeared after losing teeth, defects left after removing cysts or lesions, or after-effects of trauma. Bone grafts, regenerative materials and, when appropriate, concentrates from the patient's own blood that support healing are used. The goal is to restore function and prepare the ground, for example, for dental implants.",
      art: {
        labels: [
          { t: "Defect", s: "lost bone" },
          { t: "Graft", s: "fills the space" },
          { t: "New bone", s: "ready for implants" },
        ],
        caption: "The graft fills the lost bone and, once integrated, allows implants to be placed.",
      },
      facts: [
        { i: "xray", t: "CT scan", s: "To measure the defect" },
        { i: "plan", t: "Tailored graft", s: "Your own bone or approved material" },
        { i: "time", t: "Integration", s: "Several months" },
        { i: "titanium", t: "Implants later", s: "If the plan includes them" },
      ],
      forWho: [
        "Bone loss in the jaws that prevents placing implants.",
        "Defects after removing cysts, benign tumors or other lesions.",
        "After-effects of trauma or previous surgery.",
        "People who want to restore the function and shape of an area of the face.",
      ],
      steps: [
        { t: "Evaluation and imaging", d: "Using a CT scan and other tests, the doctor measures the defect and plans the reconstruction." },
        { t: "Personalized plan", d: "The most suitable technique and material are chosen: bone graft, guided regeneration or other options." },
        { t: "Surgery", d: "The reconstruction is performed with the anesthesia appropriate for the case." },
        { t: "Integration and next step", d: "Healing and graft integration are monitored. If the plan includes it, implants are placed afterwards." },
      ],
      recovery: "It depends on the type of reconstruction. A soft diet, good hygiene and medication are usually prescribed for the first days. Bone grafts need several months to integrate before the next step of treatment.",
      faqs: [
        { q: "What do I need for the first consultation?", a: "An X-ray. Have it taken beforehand and bring it on the day of your consultation, so the doctor can assess your case in detail. Also bring any other studies you have and a list of the medications you take.", viz: { kind: "flow", items: [{ t: "Before the consultation", s: "Have your X-ray taken" }, { t: "On consultation day", s: "Hand it to the doctor" }] } },
        { q: "Where does the graft bone come from?", a: "It can come from the patient or from safe, approved graft materials. The doctor will explain the best option for your case." },
        { q: "Will I be able to get implants afterwards?", a: "In many cases, yes. One goal of reconstruction is precisely to build the bone needed to place them." },
        { q: "How long does the whole process take?", a: "It depends on the defect and the plan. If a graft is placed, it must integrate before the next step, which usually takes several months." },
        { q: "How much does it cost?", a: "It depends on each case. After the evaluation and imaging, the clinic will confirm the cost." },
      ],
    },
    fr: {
      summary: "Restaurez la forme et la fonction des mâchoires et du visage après une blessure, une maladie ou une perte osseuse.",
      what: "La reconstruction maxillo-faciale restaure les structures du visage et des mâchoires perdues ou abîmées : l'os disparu après la perte de dents, les défauts laissés par le retrait de kystes ou de lésions, ou les séquelles de traumatismes. On utilise des greffes osseuses, des matériaux de régénération et, si c'est indiqué, des concentrés issus du propre sang du patient qui favorisent la cicatrisation. L'objectif est de rétablir la fonction et de préparer le terrain, par exemple, pour des implants dentaires.",
      art: {
        labels: [
          { t: "Défaut", s: "os perdu" },
          { t: "Greffe", s: "comble l'espace" },
          { t: "Nouvel os", s: "prêt pour des implants" },
        ],
        caption: "La greffe comble l'os perdu et, une fois intégrée, permet de poser des implants.",
      },
      facts: [
        { i: "xray", t: "Scanner", s: "Pour mesurer le défaut" },
        { i: "plan", t: "Greffe sur mesure", s: "Votre propre os ou un matériau homologué" },
        { i: "time", t: "Intégration", s: "Plusieurs mois" },
        { i: "titanium", t: "Implants ensuite", s: "Si le plan les prévoit" },
      ],
      forWho: [
        "Une perte osseuse dans les mâchoires qui empêche de poser des implants.",
        "Des défauts après le retrait de kystes, de tumeurs bénignes ou d'autres lésions.",
        "Des séquelles de traumatismes ou de chirurgies antérieures.",
        "Les personnes qui veulent rétablir la fonction et la forme d'une zone du visage.",
      ],
      steps: [
        { t: "Évaluation et imagerie", d: "Avec un scanner et d'autres examens, la docteure mesure le défaut et planifie la reconstruction." },
        { t: "Plan personnalisé", d: "On choisit la technique et le matériau les plus adaptés : greffe osseuse, régénération guidée ou d'autres options." },
        { t: "Chirurgie", d: "La reconstruction est réalisée avec l'anesthésie adaptée au cas." },
        { t: "Intégration et étape suivante", d: "La cicatrisation et l'intégration de la greffe sont suivies. Si le plan le prévoit, les implants sont posés ensuite." },
      ],
      recovery: "Cela dépend du type de reconstruction. Une alimentation molle, une bonne hygiène et des médicaments sont en général prescrits les premiers jours. Les greffes osseuses ont besoin de plusieurs mois pour s'intégrer avant l'étape suivante du traitement.",
      faqs: [
        { q: "Que faut-il pour la première consultation ?", a: "Une radiographie. Faites-la avant et apportez-la le jour de la consultation, pour que la docteure puisse évaluer votre cas en détail. Apportez aussi vos autres examens et la liste des médicaments que vous prenez.", viz: { kind: "flow", items: [{ t: "Avant la consultation", s: "Faites votre radiographie" }, { t: "Le jour de la consultation", s: "Remettez-la à la docteure" }] } },
        { q: "D'où vient l'os de la greffe ?", a: "Il peut venir du patient ou de matériaux de greffe sûrs et homologués. La docteure vous expliquera la meilleure option pour votre cas." },
        { q: "Pourrai-je avoir des implants ensuite ?", a: "Dans bien des cas, oui. L'un des objectifs de la reconstruction est justement de construire l'os nécessaire pour les poser." },
        { q: "Combien de temps dure l'ensemble du processus ?", a: "Cela dépend du défaut et du plan. Si une greffe est posée, elle doit s'intégrer avant l'étape suivante, ce qui prend en général plusieurs mois." },
        { q: "Combien ça coûte ?", a: "Cela dépend de chaque cas. Après l'évaluation et l'imagerie, la clinique vous confirmera le coût." },
      ],
    },
  },
];

// Italiano en lib/treatments-it.ts (por slug)
export const treatments: Treatment[] = base.map((t) => ({ ...t, it: itTreatments[t.slug] ?? t.en, de: deTreatments[t.slug] ?? t.en }));

export function treatmentsFor(service: string) {
  return treatments.filter((t) => t.service === service);
}

export function findTreatment(service: string, slug: string) {
  return treatments.find((t) => t.service === service && t.slug === slug);
}

export function treatmentAt(service: string, index: number) {
  return treatments.find((t) => t.service === service && t.index === index);
}

// Enlace a la agenda con el servicio (y el tratamiento) ya marcados
const bookingIds: Record<string, string> = {
  "cirugia-estetica-facial": "estetica-facial",
  "medicina-estetica": "medicina-estetica",
  "cirugia-reconstructiva": "reconstructiva",
};

export function bookingHref(lang: Locale, service: string, index: number, option: string) {
  let s = bookingIds[service] ?? "cirugia-oral";
  let withOption = true;
  if (service === "implantes-cirugia-oral" && index === 0) {
    s = "implantes";
    withOption = false;
  }
  const q = new URLSearchParams({ s });
  if (withOption) q.set("o", option);
  return `/${lang}/agendar?${q.toString()}`;
}
