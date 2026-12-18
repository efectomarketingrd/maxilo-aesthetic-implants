import { intlLocale, type Locale } from "./site";
import type { ServiceSlug } from "./content";
import { img } from "./images";
import { itPosts } from "./blog-it";
import { dePosts } from "./blog-de";

// ARTÍCULOS DEL BLOG
// Para publicar un artículo nuevo, agrega un objeto a la lista `posts`.
// Cada artículo tiene su versión en español (es) y, si se desea, en inglés (en).
// Si un artículo no tiene versión en inglés, solo aparece en el blog en español.
//
// Bloques del contenido:
//   { h: "Subtítulo" }            → subtítulo
//   { p: "Párrafo de texto" }     → párrafo
//   { ul: ["punto 1", "punto 2"] } → lista
//   { tip: "Texto destacado", img? } → recuadro de consejo (img: foto opcional, p. ej. "/brand/doctora-retrato.jpg")
// Bloques animados:
//   { map: "botox", caption }      → rostro con las zonas que se encienden (usa las zonas del armador de planes)
//   { timeline: [{ t, d }] }       → línea de tiempo animada
//   { compare: { yes, no } }       → dos columnas: sí / no
//   { points: [{ t, d, ic? }] }    → tarjetas numeradas (ic: anatomy | needle | face | shield → ícono animado)
//   { faq: [{ q, a }] }            → preguntas frecuentes (también van al schema FAQPage)
//   { refs: [{ t, url }] }         → fuentes
//   { doc: { eyebrow, name, role, text, chips, book, more, service, slug } } → tarjeta de la doctora con botones
//   { ci: "arch" | "compare", labels, caption } → implante personalizado animado (arcada desde arriba / corte del hueso)
//   { recovery: { steps, care, careTitle, stat?, icons? } } (icons: 0 protección, 1 mejora, 2 control, 3 diente, 4 brillo) → recuperación animada (camino + cuidados ✓ + dato destacado)
//   { checklist: { items: [{ ic, t, d }], done } } → lista de verificación animada (ic: person | box | clipboard | clinic | tag | calendar)
//   { skin: { phases, legend, caption } } → plan «Manchas y ojeras» en un rostro (manchas que se aclaran, ojeras que se rellenan)
//   { eyes: [{ t, s, help }] x3, helpLabel } → los 3 tipos de ojeras (pigmentadas, vasculares, hundidas)
//   { tv: "prp-facial", labels, caption } → infografía animada de un tratamiento (la misma de su página)
//   { irr: { legend, caption } } → irrigador dental animado (chorro entre dos dientes, restos que salen, encía que se calma)
//   { vs: { a, b } } → dos tarjetas para comparar (a = portátil, b = de sobremesa; badge opcional en la recomendada)
//   doc.plan → el botón Agendar abre la agenda con un plan recomendado (/agendar?plan=…)

type Pair = { t: string; d: string };
export type Block =
  | { h: string }
  | { p: string }
  | { ul: string[] }
  | { tip: string; img?: string }
  | { map: "botox"; caption: string; phases?: [string, string] }
  | { timeline: Pair[] }
  | { compare: { yes: { t: string; items: string[] }; no: { t: string; items: string[] } } }
  | { points: (Pair & { ic?: "anatomy" | "needle" | "face" | "shield" })[] }
  | { faq: { q: string; a: string }[] }
  | { refs: { t: string; url: string }[] }
  | { checklist: { items: (Pair & { ic: CheckIcon })[]; done: string; send?: { mail: string; wa: string; subject: string; msg: string } } }
  | { recovery: { steps: Pair[]; care: string[]; careTitle: string; stat?: { n: string; t: string; note?: string }; icons?: number[] } }
  | { ci: "arch" | "compare"; labels: { t: string; s?: string }[]; caption: string }
  | { skin: { phases: string[]; legend: string[]; caption: string } }
  | { eyes: { t: string; s: string; help: string }[]; helpLabel: string }
  | { tv: string; labels: { t: string; s: string }[]; caption: string }
  | { irr: { legend: string[]; caption: string } }
  | { vs: { a: { t: string; s: string; items: string[]; badge?: string; con?: string }; b: { t: string; s: string; items: string[]; badge?: string; con?: string } } }
  | { doc: { eyebrow: string; name: string; role: string; text: string; chips: string[]; book: string; more: string; service: ServiceSlug; slug: string; plan?: string } };

export type CheckIcon = "person" | "box" | "clipboard" | "clinic" | "tag" | "calendar";

export type PostVersion = {
  title: string;
  excerpt: string;
  category: string;
  body: Block[];
};

export type Post = {
  slug: string;
  date: string; // AAAA-MM-DD
  cover?: string; // ruta de la imagen en /public ("/blog/implantes.jpg") o URL de lib/images.ts
  service?: ServiceSlug; // servicio relacionado (muestra un botón hacia esa página)
  readMinutes: number;
  es: PostVersion;
  en?: PostVersion;
  fr?: PostVersion;
  it?: PostVersion;
  de?: PostVersion;
};

const basePosts: Post[] = [
  // Texto para revisión de la doctora (18 dic 2026). Solo ES/EN hasta que ella lo apruebe; luego FR/IT/DE.
  // Sin marcas hasta cerrar el acuerdo con el distribuidor; cuando haya unidades, añadir «Disponible en la clínica».
  {
    slug: "irrigador-dental-portatil-para-que-sirve-beneficios",
    date: "2026-12-18",
    cover: "https://d8j0ntlcm91z4.cloudfront.net/user_3LZ8my4o5R9prXx0ZTCU28u6qVU/hf_20261218_193407_3f789844-cd02-4147-8d69-e130e6fad93d.png", // Higgsfield, 18 dic 2026 (irrigador genérico sin marca, bodegón; variante 1 provisional hasta que Omar elija)
    service: "implantes-cirugia-oral",
    readMinutes: 6,
    es: {
      title: "Irrigador dental portátil: qué es, para qué sirve y quién lo necesita",
      excerpt: "Cómo limpia el irrigador entre los dientes y bajo la encía, qué dicen los estudios, si conviene portátil o de sobremesa, y cómo usarlo bien en cinco pasos.",
      category: "Higiene oral",
      body: [
        { p: "El cepillo limpia muy bien las caras de los dientes, pero no llega bien a los espacios entre ellos ni al borde de la encía, que es justo donde empiezan la inflamación, el sangrado y el mal aliento. El hilo dental ayuda, pero a muchas personas les cuesta usarlo todos los días. El irrigador dental es una forma más cómoda de limpiar esas zonas." },
        { irr: { legend: ["Un chorro de agua a pulsos entra entre los dientes", "Arrastra los restos de comida y la placa blanda", "La encía se desinflama y sangra menos"], caption: "El irrigador limpia donde el cepillo no llega: entre los dientes y bajo el borde de la encía." } },
        { h: "¿Qué es un irrigador dental?" },
        { p: "Es un aparato que lanza un chorro fino de agua a pulsos. Usted lo pasa por el borde de la encía y entre los dientes, y el agua arrastra los restos de comida y la placa blanda. También masajea la encía. Se usa junto con el cepillo, no en su lugar." },
        { h: "Lo que dicen los estudios" },
        {
          points: [
            { t: "Encías más sanas", d: "En un estudio con personas con gingivitis moderada, después de 4 semanas el irrigador redujo el sangrado de las encías más que el cepillo interdental.", ic: "shield" },
            { t: "Alrededor de los implantes", d: "Una revisión de estudios de 2025 encontró que el cepillado más el irrigador controla mejor la placa y la inflamación alrededor de los implantes que el cepillado solo.", ic: "anatomy" },
            { t: "Un complemento, no un sustituto", d: "No todos los estudios encuentran la misma diferencia. Lo que sí está claro es que funciona como ayuda del cepillado, nunca como reemplazo.", ic: "face" },
          ],
        },
        { tip: "El irrigador no elimina el sarro que ya está duro. Eso solo se quita en la limpieza dental en la clínica. Lo que hace el irrigador es ayudar a que se forme menos entre una limpieza y otra." },
        { h: "¿Para quién es especialmente útil?" },
        {
          ul: [
            "Personas con implantes dentales, coronas o puentes, donde la comida se queda atrapada con facilidad.",
            "Personas con brackets o retenedores.",
            "Quien tiene encías que sangran o se inflaman.",
            "Quien no logra usar el hilo dental todos los días, o tiene poca destreza en las manos.",
            "Quien viaja a menudo: los portátiles caben en el equipaje.",
          ],
        },
        { h: "¿Portátil o de sobremesa?" },
        {
          vs: {
            a: { t: "Portátil (inalámbrico)", s: "Recargable, del tamaño de un cepillo eléctrico.", badge: "Suficiente para la mayoría", items: ["Ocupa poco espacio en el baño", "Se puede usar en la ducha", "Ideal para viajar" ], con: "Depósito pequeño: a veces hay que rellenarlo a mitad de uso" },
            b: { t: "De sobremesa", s: "Se conecta a la corriente y tiene un depósito grande.", items: ["Más niveles de presión", "Depósito grande, sin rellenar", "Bueno para varias personas en casa" ], con: "Ocupa más espacio y no es para viajar" },
          },
        },
        { h: "Cómo usarlo bien en 5 pasos" },
        {
          timeline: [
            { t: "Llene el depósito", d: "Con agua tibia. Si la doctora se lo indica, puede añadir un enjuague." },
            { t: "Empiece suave", d: "Use la presión más baja los primeros días y súbala poco a poco." },
            { t: "Inclínese sobre el lavamanos", d: "Ponga la boquilla en la boca antes de encender y deje la boca entreabierta para que el agua caiga." },
            { t: "Recorra el borde de la encía", d: "Dirija el chorro a la línea de la encía y pare un segundo en cada espacio entre dientes, por fuera y por dentro." },
            { t: "Una vez al día", d: "Lo ideal es por la noche, junto con el cepillado. Todo toma uno o dos minutos." },
          ],
        },
        {
          compare: {
            yes: { t: "Buenas prácticas", items: ["Cepillarse siempre, también con irrigador", "Limpiar y secar el depósito", "Cambiar la boquilla cada 3 a 6 meses", "Usar una boquilla para cada persona"] },
            no: { t: "Errores comunes", items: ["Dejar de cepillarse porque «ya usa irrigador»", "Empezar con la presión al máximo", "Apuntar el chorro directo hacia dentro de la encía con fuerza", "Pensar que sustituye la limpieza en la clínica"] },
          },
        },
        { tip: "Es normal que la encía sangre un poco los primeros días si estaba inflamada. Debe mejorar con el uso diario. Si el sangrado sigue después de dos semanas, coménteselo a la doctora." },
        {
          doc: {
            eyebrow: "Higiene oral en Las Terrenas",
            name: "Dra. Celia Hernández Mauricio",
            role: "Cirujana maxilofacial · Maxilo Aesthetic Implants",
            text: "En su limpieza dental le revisamos las encías, eliminamos el sarro y le recomendamos el irrigador y la boquilla que mejor le convienen, sobre todo si tiene implantes.",
            chips: ["Limpieza dental · RD$3,500", "Sin consulta si es solo limpieza", "Puede ser el mismo día"],
            book: "Agendar mi limpieza",
            more: "Ver la limpieza dental",
            service: "implantes-cirugia-oral",
            slug: "limpieza-dental",
          },
        },
        { h: "Preguntas frecuentes" },
        {
          faq: [
            { q: "¿El irrigador reemplaza el hilo dental?", a: "Para muchas personas es una buena alternativa al hilo, sobre todo si no logran usarlo a diario o tienen implantes, puentes o brackets. Lo importante es limpiar entre los dientes todos los días con el método que usted sí va a usar. La doctora le indica qué le conviene." },
            { q: "¿Duele?", a: "No debería. Si la encía está inflamada, empiece con la presión más baja. Las primeras veces puede sangrar un poco y eso mejora con el uso." },
            { q: "¿Puedo usarlo si tengo implantes?", a: "Sí, y es especialmente útil alrededor de los implantes y las coronas. Use una presión baja o media y la boquilla que le recomiende la doctora." },
            { q: "¿Se le puede poner enjuague bucal?", a: "Algunos modelos lo permiten, diluido en agua. Revise las instrucciones del aparato y pregúntele a la doctora antes de usar enjuagues con medicamento." },
            { q: "¿Cada cuánto se cambia la boquilla?", a: "En general, cada 3 a 6 meses, o antes si se ve gastada. Cada persona debe tener su propia boquilla." },
          ],
        },
        {
          refs: [
            { t: "Efficacy of oral irrigators compared to other interdental aids for managing peri-implant diseases: a systematic review. BDJ Open, 2025.", url: "https://pubmed.ncbi.nlm.nih.gov/39880827/" },
            { t: "Efficacy of a water flosser compared to an interdental brush on gingival bleeding and gingival abrasion: a 4-week randomized controlled trial. Int J Dent Hyg, 2024.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11717974" },
            { t: "Optimizing implant hygiene: the added value of interproximal cleaning devices around implant-supported restorations. Int J Implant Dent, 2025.", url: "https://pubmed.ncbi.nlm.nih.gov/41114861/" },
            { t: "Oral irrigators: a scoping review of the literature. 2024.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11180943" },
          ],
        },
      ],
    },
    en: {
      title: "Portable water flosser: what it is, what it does and who needs one",
      excerpt: "How a water flosser cleans between teeth and below the gumline, what the studies say, portable or countertop, and how to use it well in five steps.",
      category: "Oral hygiene",
      body: [
        { p: "A toothbrush cleans the surfaces of the teeth very well, but it doesn't reach the spaces between them or the edge of the gum well, which is exactly where inflammation, bleeding and bad breath begin. Floss helps, but many people find it hard to use every day. A water flosser is a more comfortable way to clean those areas." },
        { irr: { legend: ["A pulsing stream of water reaches between the teeth", "It flushes out food debris and soft plaque", "The gum calms down and bleeds less"], caption: "A water flosser cleans where the brush can't reach: between the teeth and below the gumline." } },
        { h: "What is a water flosser?" },
        { p: "It is a device that sends a thin, pulsing stream of water. You guide it along the gumline and between the teeth, and the water flushes out food debris and soft plaque. It also massages the gums. It is used together with your toothbrush, not instead of it." },
        { h: "What the studies say" },
        {
          points: [
            { t: "Healthier gums", d: "In a study of people with moderate gingivitis, after 4 weeks the water flosser reduced gum bleeding more than an interdental brush.", ic: "shield" },
            { t: "Around implants", d: "A 2025 review of studies found that brushing plus a water flosser controls plaque and inflammation around implants better than brushing alone.", ic: "anatomy" },
            { t: "An add-on, not a replacement", d: "Not every study finds the same difference. What is clear is that it works as a help to brushing, never as a replacement.", ic: "face" },
          ],
        },
        { tip: "A water flosser does not remove tartar that has already hardened. That can only be removed with a dental cleaning at the clinic. What the water flosser does is help less of it build up between cleanings." },
        { h: "Who benefits most?" },
        {
          ul: [
            "People with dental implants, crowns or bridges, where food gets trapped easily.",
            "People with braces or retainers.",
            "Anyone whose gums bleed or get inflamed.",
            "Anyone who can't manage to floss every day, or has limited hand dexterity.",
            "Frequent travellers: portable models fit in your luggage.",
          ],
        },
        { h: "Portable or countertop?" },
        {
          vs: {
            a: { t: "Portable (cordless)", s: "Rechargeable, about the size of an electric toothbrush.", badge: "Enough for most people", items: ["Takes up little space in the bathroom", "Can be used in the shower", "Ideal for travel" ], con: "Small tank: sometimes you refill it halfway" },
            b: { t: "Countertop", s: "Plugs into the wall and has a large tank.", items: ["More pressure settings", "Large tank, no refilling", "Good for several people at home" ], con: "Takes more space and isn't for travel" },
          },
        },
        { h: "How to use it well in 5 steps" },
        {
          timeline: [
            { t: "Fill the tank", d: "With lukewarm water. If the doctor recommends it, you can add a rinse." },
            { t: "Start gently", d: "Use the lowest pressure for the first few days and increase it little by little." },
            { t: "Lean over the sink", d: "Put the tip in your mouth before switching it on and keep your lips slightly open so the water can drain." },
            { t: "Follow the gumline", d: "Aim the stream at the gumline and pause for a second at each space between the teeth, outside and inside." },
            { t: "Once a day", d: "Ideally at night, together with brushing. It takes one or two minutes." },
          ],
        },
        {
          compare: {
            yes: { t: "Good habits", items: ["Always brush, even with a water flosser", "Clean and dry the tank", "Replace the tip every 3 to 6 months", "One tip per person"] },
            no: { t: "Common mistakes", items: ["Stopping brushing because you \"already use a water flosser\"", "Starting at maximum pressure", "Forcing the stream straight into the gum", "Thinking it replaces cleanings at the clinic"] },
          },
        },
        { tip: "It's normal for the gums to bleed a little in the first days if they were inflamed. It should improve with daily use. If the bleeding continues after two weeks, tell the doctor." },
        {
          doc: {
            eyebrow: "Oral hygiene in Las Terrenas",
            name: "Dr. Celia Hernández Mauricio",
            role: "Oral and maxillofacial surgeon · Maxilo Aesthetic Implants",
            text: "At your dental cleaning we check your gums, remove tartar and recommend the water flosser and tip that suit you best, especially if you have implants.",
            chips: ["Dental cleaning · RD$3,500", "No consultation fee for a cleaning only", "Same-day possible"],
            book: "Book my cleaning",
            more: "See dental cleaning",
            service: "implantes-cirugia-oral",
            slug: "limpieza-dental",
          },
        },
        { h: "Frequently asked questions" },
        {
          faq: [
            { q: "Does a water flosser replace dental floss?", a: "For many people it is a good alternative to floss, especially if they can't manage to floss daily or have implants, bridges or braces. What matters is cleaning between your teeth every day with the method you will actually use. The doctor will tell you what suits you." },
            { q: "Does it hurt?", a: "It shouldn't. If your gums are inflamed, start at the lowest pressure. They may bleed a little the first few times, and that improves with use." },
            { q: "Can I use it if I have implants?", a: "Yes, and it is especially useful around implants and crowns. Use low or medium pressure and the tip the doctor recommends." },
            { q: "Can I put mouthwash in it?", a: "Some models allow it, diluted in water. Check the device instructions and ask the doctor before using medicated rinses." },
            { q: "How often should I replace the tip?", a: "Generally every 3 to 6 months, or sooner if it looks worn. Each person should have their own tip." },
          ],
        },
        {
          refs: [
            { t: "Efficacy of oral irrigators compared to other interdental aids for managing peri-implant diseases: a systematic review. BDJ Open, 2025.", url: "https://pubmed.ncbi.nlm.nih.gov/39880827/" },
            { t: "Efficacy of a water flosser compared to an interdental brush on gingival bleeding and gingival abrasion: a 4-week randomized controlled trial. Int J Dent Hyg, 2024.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11717974" },
            { t: "Optimizing implant hygiene: the added value of interproximal cleaning devices around implant-supported restorations. Int J Implant Dent, 2025.", url: "https://pubmed.ncbi.nlm.nih.gov/41114861/" },
            { t: "Oral irrigators: a scoping review of the literature. 2024.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11180943" },
          ],
        },
      ],
    },
  },
  // Texto para revisión de la doctora (12 dic 2026). Solo ES/EN hasta que ella lo apruebe; luego FR/IT/DE.
  {
    slug: "manchas-melasma-ojeras-prp-facial-acido-hialuronico",
    date: "2026-12-12",
    cover: "https://d8j0ntlcm91z4.cloudfront.net/user_3LZ8my4o5R9prXx0ZTCU28u6qVU/hf_20261212_232059_81e8be81-8581-4a94-90b3-460fa99c453f.png", // Higgsfield, 12 dic 2026 (bodegón: tubo de plasma, gotero de ácido hialurónico y protector con color; variante 1 elegida por Omar)
    service: "medicina-estetica",
    readMinutes: 7,
    es: {
      title: "Manchas (melasma) y ojeras: cómo ayudan el PRP facial y el ácido hialurónico",
      excerpt: "Por qué salen el paño y las ojeras, qué tipo tiene usted, cómo actúan el PRP facial y el relleno de ácido hialurónico, y cómo es el plan «Manchas y ojeras» paso a paso.",
      category: "Medicina estética",
      body: [
        { p: "El paño (melasma) y las ojeras son dos de las consultas más frecuentes en estética facial, y en un lugar con sol todo el año como Las Terrenas aparecen todavía más. Ninguno de los dos se resuelve con una crema milagrosa ni en una sola sesión. Lo que funciona es entender qué tipo de mancha y de ojera tiene, y tratarlas en orden." },
        { skin: { phases: ["Manchas y ojeras", "Sesiones de PRP facial", "Relleno de ojeras", "Piel más uniforme"], legend: ["PRP facial: frente, mejillas y mentón", "Ácido hialurónico: ojeras hundidas"], caption: "Primero el PRP aclara y da luz a la piel; después, el relleno corrige la sombra de las ojeras." } },
        { h: "¿Qué es el melasma, el «paño»?" },
        { p: "Son manchas marrones, casi siempre parecidas en los dos lados de la cara, que salen en las mejillas, la frente, el labio superior y el mentón. Es más frecuente en mujeres y en pieles morenas. No es peligroso, pero sí persistente: puede aclararse mucho y volver a oscurecerse si la piel no se protege." },
        {
          points: [
            { t: "El sol y la luz", d: "Los rayos UV, pero también la luz visible, oscurecen las manchas. Por eso empeoran en verano y en la playa." },
            { t: "Las hormonas", d: "El embarazo y los anticonceptivos pueden activarlo." },
            { t: "La herencia", d: "Si alguien en su familia tiene paño, usted tiene más probabilidad." },
            { t: "El calor", d: "El calor intenso también puede oscurecer las manchas, aunque no le dé el sol directo." },
          ],
        },
        { h: "¿Por qué salen las ojeras? Hay tres tipos" },
        { p: "No todas las ojeras son iguales, y eso cambia el tratamiento. Muchas personas tienen una mezcla de dos o de las tres." },
        {
          eyes: [
            { t: "Pigmentadas", s: "Color marrón, por exceso de pigmento en la piel bajo el ojo. Son frecuentes en pieles morenas.", help: "PRP facial y protector solar" },
            { t: "Vasculares", s: "Tono azulado o violáceo: la piel es fina y deja ver los vasos sanguíneos. Empeoran con el cansancio.", help: "Mejorar la calidad de la piel; la doctora valora cada caso" },
            { t: "Hundidas", s: "No es color, es sombra: con los años se pierde volumen y se forma un surco bajo el ojo.", help: "Ácido hialurónico" },
          ],
          helpLabel: "Lo que ayuda",
        },
        { tip: "Por eso el primer paso es la valoración: la doctora identifica qué tipo de mancha y de ojera tiene, y le indica qué tratamiento le conviene." },
        { h: "¿Cómo ayuda el PRP facial?" },
        { tv: "prp-facial", labels: [{ t: "Su plasma", s: "factores de crecimiento" }, { t: "Aplicación", s: "microinyecciones" }, { t: "Luminosidad", s: "piel renovada" }], caption: "Los factores de crecimiento de su plasma estimulan el colágeno y renuevan la piel." },
        { p: "El PRP (plasma rico en plaquetas) se obtiene de una pequeña muestra de su propia sangre, que se procesa en el momento. Aplicado en la piel del rostro, sus factores de crecimiento estimulan el colágeno y la renovación de la piel: mejoran la textura, la luminosidad y la firmeza de forma progresiva." },
        { p: "En el melasma, una revisión de 10 estudios con 395 pacientes encontró que las manchas se aclararon después del tratamiento con PRP, con efectos secundarios leves y pasajeros. Funciona mejor como parte de un plan, junto con el protector solar diario y el tratamiento que indique la doctora. El resultado es gradual y depende del tipo de mancha." },
        { h: "¿Y el ácido hialurónico en las ojeras?" },
        { p: "Cuando la ojera es hundida, la sombra no se quita aclarando la piel: hay que devolver el volumen. El ácido hialurónico es una sustancia que su cuerpo ya produce. Aplicado con aguja fina o cánula bajo el ojo, rellena el surco y la sombra desaparece. El resultado se ve al terminar, y el producto incluye anestésico para que sea más cómodo." },
        { p: "En los estudios, la mayoría de los pacientes queda satisfecha y el efecto suele durar entre 6 y 12 meses, según la persona. El relleno no aclara el pigmento: por eso, si su ojera es mixta, se combina con el PRP." },
        {
          compare: {
            yes: { t: "Lo que sí ayuda", items: ["Protector solar con color todos los días, también en casa", "Volver a aplicarlo cada 2 o 3 horas si está al sol", "Sombrero y lentes de sol", "El tratamiento que le indique la doctora", "Paciencia: el cambio es progresivo"] },
            no: { t: "Lo que empeora las manchas", items: ["Limón, bicarbonato u otros remedios caseros en la piel", "Cremas aclarantes sin indicación médica", "Exfoliar o frotar la piel con fuerza", "Sol sin protección, aunque sea poco rato", "Calor intenso, como saunas o cocinas muy calientes"] },
          },
        },
        { tip: "El protector solar con color (con óxidos de hierro) protege también de la luz visible, que oscurece el melasma. Un protector sin color no la bloquea." },
        { h: "El plan «Manchas y ojeras», paso a paso" },
        {
          timeline: [
            { t: "Valoración", d: "La doctora revisa sus manchas y sus ojeras, y le explica qué tratamiento conviene y cuántas sesiones." },
            { t: "Sesiones de PRP facial", d: "Varias sesiones separadas por algunas semanas. La piel gana luz y las manchas se aclaran poco a poco." },
            { t: "Relleno de ojeras", d: "Si sus ojeras son hundidas, se rellenan con ácido hialurónico. El cambio se ve al terminar." },
            { t: "Mantenimiento", d: "Protector solar todos los días y controles. El relleno suele durar de 6 a 12 meses." },
          ],
        },
        { h: "Después de cada sesión" },
        {
          recovery: {
            steps: [
              { t: "Mismo día", d: "Enrojecimiento leve o pequeñas marcas durante unas horas." },
              { t: "Primeros días", d: "Tras el relleno, puede haber algo de inflamación o un pequeño moretón." },
              { t: "Semanas siguientes", d: "La piel mejora de forma progresiva entre sesiones." },
              { t: "Control", d: "La doctora revisa la evolución y el resultado del relleno." },
            ],
            icons: [0, 1, 4, 2],
            careTitle: "Sus cuidados",
            care: ["No maquillarse el mismo día", "Evitar el sol directo", "Protector solar con color", "Sin ejercicio intenso ni masajes en la zona los primeros días"],
            stat: { n: "84 %", t: "de los pacientes, satisfechos con el relleno de ojeras", note: "Revisión de estudios con más de 1.900 pacientes. La doctora le explica qué esperar en su caso." },
          },
        },
        {
          doc: {
            eyebrow: "Manchas y ojeras en Las Terrenas",
            name: "Dra. Celia Hernández Mauricio",
            role: "Cirujana maxilofacial · Maxilo Aesthetic Implants",
            text: "Valora el tipo de mancha y de ojera, y le propone un plan por etapas con plasma de su propia sangre y ácido hialurónico. Tiene experiencia en derivados plaquetarios, tema de su tesis de especialidad.",
            chips: ["PRP facial · RD$10,000 por sesión", "Ojeras · RD$30,000", "Plan desde RD$40,000", "Con su propia sangre"],
            book: "Agendar con este plan",
            more: "Ver el PRP facial",
            service: "medicina-estetica",
            slug: "prp-facial",
            plan: "manchas",
          },
        },
        { h: "Preguntas frecuentes" },
        {
          faq: [
            { q: "¿El melasma se quita para siempre?", a: "El melasma se puede aclarar mucho, pero tiende a volver si la piel no se protege, porque el sol, la luz y las hormonas lo reactivan. Por eso el protector solar diario y los controles forman parte del tratamiento." },
            { q: "¿Cuántas sesiones de PRP necesito?", a: "Depende de su piel y del tipo de mancha. Por lo general se hace una serie de sesiones separadas por algunas semanas. La doctora le indica cuántas en la valoración." },
            { q: "¿Duele?", a: "Las molestias son leves y pasajeras. El ácido hialurónico que usamos lleva lidocaína, un anestésico local, y la doctora le explica cómo hacer más cómoda cada aplicación." },
            { q: "¿Cuánto cuesta el plan «Manchas y ojeras»?", a: "Cada sesión de PRP facial cuesta RD$10,000 y el relleno de ojeras, RD$30,000. Con una sesión de PRP y el relleno, el plan cuesta RD$40,000; cada sesión de PRP adicional son RD$10,000. La consulta de valoración es aparte." },
            { q: "¿Puedo hacerlo si estoy embarazada o lactando?", a: "El relleno de ácido hialurónico no se recomienda durante el embarazo ni la lactancia. Tampoco se recomienda el PRP si tiene ciertas enfermedades de la sangre o toma anticoagulantes. Coménteselo a la doctora en la valoración." },
            { q: "¿Sirve un protector solar cualquiera?", a: "Para el melasma conviene un protector de amplio espectro y con color, porque el color (óxidos de hierro) bloquea también la luz visible. Aplíquelo todos los días, aunque esté en casa o nublado." },
          ],
        },
        {
          refs: [
            { t: "Efficacy and Safety of Platelet-Rich Plasma in Melasma: A Systematic Review and Meta-Analysis. Dermatol Ther, 2021.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8484406" },
            { t: "Rejuvenating the periorbital area using platelet-rich plasma: a systematic review and meta-analysis. Arch Dermatol Res, 2021.", url: "https://pubmed.ncbi.nlm.nih.gov/33433716/" },
            { t: "Treatments of Periorbital Hyperpigmentation: A Systematic Review. Dermatol Surg, 2021.", url: "https://pubmed.ncbi.nlm.nih.gov/32740208/" },
            { t: "Nonsurgical Tear Trough Volumization: A Systematic Review of Patient Satisfaction. Aesthet Surg J, 2021.", url: "https://pubmed.ncbi.nlm.nih.gov/33693530/" },
            { t: "Dermal Fillers for Tear Trough Rejuvenation: A Systematic Review. Facial Plast Surg, 2022.", url: "https://www.thieme-connect.com/products/ejournals/html/10.1055/s-0041-1731348" },
            { t: "Photoprotection beyond ultraviolet radiation: A review of tinted sunscreens. J Am Acad Dermatol, 2021.", url: "https://pubmed.ncbi.nlm.nih.gov/32335182/" },
          ],
        },
      ],
    },
    en: {
      title: "Dark spots (melasma) and under-eye circles: how facial PRP and hyaluronic acid help",
      excerpt: "Why melasma and dark circles appear, which type you have, how facial PRP and hyaluronic acid filler work, and the «Dark spots and under-eyes» plan step by step.",
      category: "Aesthetic medicine",
      body: [
        { p: "Melasma and dark under-eye circles are two of the most common concerns in facial aesthetics, and in a place with sun all year round like Las Terrenas they are even more frequent. Neither one goes away with a miracle cream or in a single session. What works is understanding which type of spot and dark circle you have, and treating them in the right order." },
        { skin: { phases: ["Dark spots and circles", "Facial PRP sessions", "Under-eye filler", "More even skin"], legend: ["Facial PRP: forehead, cheeks and chin", "Hyaluronic acid: hollow under-eyes"], caption: "First, PRP lightens and brightens the skin; then filler corrects the under-eye shadow." } },
        { h: "What is melasma?" },
        { p: "Melasma causes brown patches, usually similar on both sides of the face, on the cheeks, forehead, upper lip and chin. It is more common in women and in darker skin. It is not dangerous, but it is persistent: it can lighten a lot and darken again if the skin is not protected." },
        {
          points: [
            { t: "Sun and light", d: "UV rays, and visible light too, darken the patches. That is why they get worse in summer and at the beach." },
            { t: "Hormones", d: "Pregnancy and birth control pills can trigger it." },
            { t: "Genetics", d: "If someone in your family has melasma, you are more likely to get it." },
            { t: "Heat", d: "Intense heat can also darken the patches, even without direct sun." },
          ],
        },
        { h: "Why do dark circles appear? There are three types" },
        { p: "Not all dark circles are the same, and that changes the treatment. Many people have a mix of two or all three." },
        {
          eyes: [
            { t: "Pigmented", s: "Brown in color, from excess pigment in the skin under the eye. Common in darker skin.", help: "Facial PRP and sunscreen" },
            { t: "Vascular", s: "Bluish or purplish: the skin is thin and the blood vessels show through. They get worse when you are tired.", help: "Improving skin quality; the doctor assesses each case" },
            { t: "Hollow", s: "It is not color, it is shadow: with age the area loses volume and a groove forms under the eye.", help: "Hyaluronic acid" },
          ],
          helpLabel: "What helps",
        },
        { tip: "That is why the first step is an assessment: the doctor identifies which type of spot and dark circle you have, and tells you which treatment suits you." },
        { h: "How does facial PRP help?" },
        { tv: "prp-facial", labels: [{ t: "Your plasma", s: "growth factors" }, { t: "Application", s: "micro-injections" }, { t: "Radiance", s: "renewed skin" }], caption: "The growth factors in your plasma stimulate collagen and renew the skin." },
        { p: "PRP (platelet-rich plasma) is obtained from a small sample of your own blood, processed on the spot. Applied to the facial skin, its growth factors stimulate collagen and skin renewal, gradually improving texture, radiance and firmness." },
        { p: "For melasma, a review of 10 studies with 395 patients found that the patches lightened after PRP treatment, with mild, temporary side effects. It works best as part of a plan, together with daily sunscreen and the treatment the doctor recommends. The result is gradual and depends on the type of spot." },
        { h: "And hyaluronic acid for under-eye circles?" },
        { p: "When the dark circle is hollow, lightening the skin will not remove the shadow: the volume has to be restored. Hyaluronic acid is a substance your body already produces. Applied under the eye with a fine needle or cannula, it fills the groove and the shadow disappears. The result is visible right away, and the product contains an anesthetic for a more comfortable application." },
        { p: "In studies, most patients are satisfied and the effect usually lasts 6 to 12 months, depending on the person. Filler does not lighten pigment: that is why, if your dark circles are mixed, it is combined with PRP." },
        {
          compare: {
            yes: { t: "What helps", items: ["Tinted sunscreen every day, even at home", "Reapplying every 2 to 3 hours in the sun", "A hat and sunglasses", "The treatment the doctor recommends", "Patience: the change is gradual"] },
            no: { t: "What makes spots worse", items: ["Lemon, baking soda or other home remedies on the skin", "Lightening creams without medical advice", "Scrubbing or rubbing the skin hard", "Unprotected sun, even briefly", "Intense heat, such as saunas or very hot kitchens"] },
          },
        },
        { tip: "Tinted sunscreen (with iron oxides) also protects against visible light, which darkens melasma. Untinted sunscreen does not block it." },
        { h: "The «Dark spots and under-eyes» plan, step by step" },
        {
          timeline: [
            { t: "Assessment", d: "The doctor examines your spots and dark circles, and explains which treatment suits you and how many sessions." },
            { t: "Facial PRP sessions", d: "Several sessions a few weeks apart. The skin gains radiance and the spots lighten little by little." },
            { t: "Under-eye filler", d: "If your dark circles are hollow, they are filled with hyaluronic acid. The change is visible right away." },
            { t: "Maintenance", d: "Daily sunscreen and check-ups. Filler usually lasts 6 to 12 months." },
          ],
        },
        { h: "After each session" },
        {
          recovery: {
            steps: [
              { t: "Same day", d: "Mild redness or small marks for a few hours." },
              { t: "First days", d: "After filler, there may be some swelling or a small bruise." },
              { t: "Following weeks", d: "The skin improves gradually between sessions." },
              { t: "Check-up", d: "The doctor reviews your progress and the filler result." },
            ],
            icons: [0, 1, 4, 2],
            careTitle: "Your care",
            care: ["No makeup the same day", "Avoid direct sun", "Tinted sunscreen", "No intense exercise or massage on the area for the first days"],
            stat: { n: "84 %", t: "of patients satisfied with under-eye filler", note: "Review of studies with more than 1,900 patients. The doctor explains what to expect in your case." },
          },
        },
        {
          doc: {
            eyebrow: "Dark spots and under-eye circles in Las Terrenas",
            name: "Dr. Celia Hernández Mauricio",
            role: "Maxillofacial surgeon · Maxilo Aesthetic Implants",
            text: "She assesses your type of spots and dark circles, and proposes a step-by-step plan with plasma from your own blood and hyaluronic acid. She is experienced in platelet concentrates, the subject of her specialty thesis.",
            chips: ["Facial PRP · RD$10,000 per session", "Under-eye · RD$30,000", "Plan from RD$40,000", "With your own blood"],
            book: "Book with this plan",
            more: "See facial PRP",
            service: "medicina-estetica",
            slug: "prp-facial",
            plan: "manchas",
          },
        },
        { h: "Frequently asked questions" },
        {
          faq: [
            { q: "Does melasma go away for good?", a: "Melasma can lighten a lot, but it tends to come back if the skin is not protected, because sun, light and hormones reactivate it. That is why daily sunscreen and check-ups are part of the treatment." },
            { q: "How many PRP sessions do I need?", a: "It depends on your skin and the type of spot. Usually a series of sessions a few weeks apart is done. The doctor tells you how many at your assessment." },
            { q: "Does it hurt?", a: "Discomfort is mild and brief. The hyaluronic acid we use contains lidocaine, a local anesthetic, and the doctor explains how to make each application more comfortable." },
            { q: "How much does the «Dark spots and under-eyes» plan cost?", a: "Each facial PRP session costs RD$10,000 and under-eye filler RD$30,000. With one PRP session and the filler, the plan costs RD$40,000; each additional PRP session is RD$10,000. The assessment consultation is separate." },
            { q: "Can I have it if I am pregnant or breastfeeding?", a: "Hyaluronic acid filler is not recommended during pregnancy or breastfeeding. PRP is not recommended either if you have certain blood disorders or take anticoagulants. Tell the doctor at your assessment." },
            { q: "Will any sunscreen do?", a: "For melasma, a broad-spectrum tinted sunscreen is best, because the tint (iron oxides) also blocks visible light. Apply it every day, even at home or when it is cloudy." },
          ],
        },
        {
          refs: [
            { t: "Efficacy and Safety of Platelet-Rich Plasma in Melasma: A Systematic Review and Meta-Analysis. Dermatol Ther, 2021.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8484406" },
            { t: "Rejuvenating the periorbital area using platelet-rich plasma: a systematic review and meta-analysis. Arch Dermatol Res, 2021.", url: "https://pubmed.ncbi.nlm.nih.gov/33433716/" },
            { t: "Treatments of Periorbital Hyperpigmentation: A Systematic Review. Dermatol Surg, 2021.", url: "https://pubmed.ncbi.nlm.nih.gov/32740208/" },
            { t: "Nonsurgical Tear Trough Volumization: A Systematic Review of Patient Satisfaction. Aesthet Surg J, 2021.", url: "https://pubmed.ncbi.nlm.nih.gov/33693530/" },
            { t: "Dermal Fillers for Tear Trough Rejuvenation: A Systematic Review. Facial Plast Surg, 2022.", url: "https://www.thieme-connect.com/products/ejournals/html/10.1055/s-0041-1731348" },
            { t: "Photoprotection beyond ultraviolet radiation: A review of tinted sunscreens. J Am Acad Dermatol, 2021.", url: "https://pubmed.ncbi.nlm.nih.gov/32335182/" },
          ],
        },
      ],
    },
  },
  {
    slug: "implantes-personalizados-cuando-no-hay-hueso-suficiente",
    date: "2026-12-03",
    cover: "https://d8j0ntlcm91z4.cloudfront.net/user_3LZ8my4o5R9prXx0ZTCU28u6qVU/hf_20261203_155351_bbd7ba4e-ebdb-484e-809b-05c0ce1f8cd7.png", // Higgsfield, 3 dic 2026 (maxilar con estructura de titanio y prótesis encima; guiada por una referencia de Omar, sin consultorio)
    service: "implantes-cirugia-oral",
    readMinutes: 7,
    es: {
      title: "Implantes personalizados: la solución cuando no hay hueso suficiente para implantes convencionales",
      excerpt: "Qué es un implante subperióstico a medida impreso en 3D, para quién es, cómo se diseña con sus estudios digitales y qué esperar de la cirugía y la recuperación.",
      category: "Implantes y cirugía oral",
      body: [
        { p: "Cuando se pierden los dientes durante muchos años, el hueso del maxilar se va reduciendo. Llega un punto en que no queda espacio suficiente para colocar implantes convencionales, y a muchas personas les dicen que necesitan varios injertos de hueso o que no tienen solución fija. Hoy existe otra alternativa: un implante diseñado a la medida exacta de su hueso." },
        { ci: "arch", labels: [{ t: "Prótesis fija", s: "sus dientes nuevos" }, { t: "Pilares", s: "anclajes de la prótesis" }, { t: "A su medida", s: "estructura de titanio 3D" }, { t: "Su hueso", s: "medido con tomografía" }], caption: "Diseñado con su tomografía, el implante se adapta a su hueso como una pieza única." },
        { h: "¿Qué es un implante personalizado?" },
        { p: "Es una estructura de titanio, fabricada con impresión 3D, que se diseña a partir de la tomografía de cada paciente. A diferencia del implante convencional, que se introduce dentro del hueso como un tornillo, el implante personalizado se apoya sobre el hueso, por debajo de la encía (por eso se llama subperióstico), y se fija con pequeños tornillos. De esa estructura salen los puntos de anclaje donde luego se sujeta la prótesis fija." },
        { p: "Al estar hecho a la medida de su anatomía, se adapta como una pieza única. Se puede usar en el maxilar superior o en el inferior." },
        { ci: "compare", labels: [{ t: "Hueso suficiente", s: "el implante convencional se coloca dentro del hueso." }, { t: "Poco hueso", s: "la estructura a medida se apoya sobre el hueso que queda y sostiene la prótesis." }, { t: "hueso perdido" }], caption: "Cuando el hueso se ha reducido, el implante personalizado aprovecha el que queda." },
        {
          compare: {
            yes: { t: "Implante personalizado", items: ["Diseñado a la medida con su tomografía", "Se apoya sobre el hueso que usted ya tiene", "Suele evitar los injertos de hueso grandes", "Una sola pieza para toda la arcada o una zona", "Pensado para casos con poco hueso"] },
            no: { t: "Implante convencional", items: ["Piezas estándar en varios tamaños", "Se coloca dentro del hueso", "Necesita una altura y un grosor mínimos de hueso", "Si falta hueso, primero se hace un injerto", "La opción habitual cuando hay hueso suficiente"] },
          },
        },
        { tip: "El implante convencional sigue siendo la primera opción cuando hay hueso suficiente. El personalizado es para los casos en que no lo hay. La doctora le indica cuál conviene en su caso." },
        { h: "¿Para quién es?" },
        {
          points: [
            { ic: "anatomy", t: "Poco hueso en el maxilar", d: "Personas que perdieron los dientes hace años y cuyo hueso ya no permite colocar implantes convencionales." },
            { ic: "face", t: "Sin dientes en una arcada", d: "Quienes han perdido todos los dientes de arriba o de abajo y desean una prótesis fija en lugar de una dentadura removible." },
            { ic: "needle", t: "Injertos que no funcionaron o que prefiere evitar", d: "Pacientes a los que les fallaron injertos de hueso, o que buscan una alternativa a varias cirugías de injerto." },
            { ic: "shield", t: "Casos complejos", d: "Situaciones después de traumatismos o cirugías en las que la anatomía del hueso cambió." },
          ],
        },
        { h: "Cómo es el proceso" },
        {
          timeline: [
            { t: "Valoración y estudios digitales", d: "Se toman una tomografía (archivo DICOM), un escáner intraoral (archivo STL) y fotografías de la boca. Con ellos, la doctora estudia su hueso en 3D." },
            { t: "Diseño y fabricación", d: "El implante y la prótesis se planifican en la computadora y el implante se imprime en titanio. Entre los estudios y la cirugía suelen pasar alrededor de 1 a 2 meses, según el caso." },
            { t: "Evaluación prequirúrgica", d: "Análisis de laboratorio y evaluaciones del cardiólogo y del neumólogo, para operar con total seguridad." },
            { t: "Cirugía", d: "Se coloca el implante, habitualmente con anestesia general. En muchos casos se instala una prótesis provisional poco después." },
            { t: "Prótesis definitiva", d: "Se coloca la prótesis fija definitiva, por ejemplo de zirconio, y siguen los controles." },
          ],
        },
        { h: "¿Por qué se piden tantas evaluaciones antes de operar?" },
        { p: "Al ser una cirugía más amplia que la de un implante convencional, y habitualmente con anestesia general, hay que confirmar que el corazón, los pulmones y los análisis de sangre están en orden. Los análisis suelen incluir hemograma, pruebas de coagulación, glicemia, función de los riñones y del hígado, tipo de sangre y pruebas de infecciones. No es un trámite: es parte de que la cirugía sea segura." },
        { h: "Recuperación" },
        {
          recovery: {
            steps: [
              { t: "Días 1 a 3", d: "Inflamación y molestias, controladas con medicamentos." },
              { t: "Primera semana", d: "La inflamación baja día a día." },
              { t: "Días 7 a 10", d: "Primeros controles. Si viene de fuera, la doctora le confirma cuándo puede viajar." },
              { t: "Prótesis definitiva", d: "Cuando la doctora lo indique, y siguen los controles." },
            ],
            careTitle: "Sus cuidados",
            care: ["Medicamentos indicados", "Dieta blanda", "Higiene cuidadosa", "Reposo relativo"],
            stat: { n: "+95 %", t: "de los implantes siguen firmes y funcionando", note: "Resultados de los estudios recientes. La doctora le explica qué esperar en su caso." },
          },
        },
        { h: "¿Vive fuera del país? Envíe sus estudios para una valoración a distancia" },
        {
          checklist: {
            items: [
              { ic: "clipboard", t: "Tomografía (DICOM)", d: "El archivo completo de su tomografía de los maxilares, no solo las imágenes." },
              { ic: "box", t: "Escáner intraoral (STL)", d: "Si ya se lo hicieron. Si no, se puede hacer en la valoración." },
              { ic: "person", t: "Fotografías de la boca", d: "Fotos claras de sus dientes o encías, de frente y de los lados." },
              { ic: "calendar", t: "Sus datos y fechas", d: "Su nombre, un teléfono y cuándo podría viajar." },
            ],
            done: "4 de 4: listo para enviar",
            send: { wa: "Enviar por WhatsApp", mail: "Enviar por correo", subject: "Valoración a distancia: implante personalizado", msg: "Hola, quiero una valoración a distancia para un implante personalizado. Les envío mis estudios (tomografía DICOM, escáner STL y fotos)." },
          },
        },
        { tip: "Con sus estudios, la doctora puede decirle si un implante personalizado es una opción para usted antes de que viaje. El costo se confirma en la valoración, porque cada implante se diseña para un solo paciente." },
        {
          doc: {
            eyebrow: "Implantes personalizados en Las Terrenas",
            name: "Dra. Celia Hernández Mauricio",
            role: "Cirujana maxilofacial · Maxilo Aesthetic Implants",
            text: "Estudia su caso con tomografía y escáner, planifica el implante a su medida, realiza la cirugía y le acompaña hasta su prótesis definitiva.",
            chips: ["Cirujana maxilofacial", "Planificación digital 3D", "Valoración a distancia", "Paquete con hospedaje"],
            book: "Agendar mi valoración",
            more: "Ver implantes dentales",
            service: "implantes-cirugia-oral",
            slug: "implantes-dentales",
          },
        },
        { h: "Preguntas frecuentes" },
        {
          faq: [
            { q: "¿El implante personalizado es lo mismo que un implante convencional?", a: "No. El convencional es un tornillo estándar que se coloca dentro del hueso. El personalizado es una estructura de titanio diseñada con su tomografía, que se apoya sobre el hueso. Se usa cuando no hay hueso suficiente para los convencionales." },
            { q: "¿Necesito injertos de hueso?", a: "Una de las ventajas del implante personalizado es que, en muchos casos, evita los injertos de hueso grandes, porque se adapta al hueso que usted ya tiene. La doctora lo confirma con sus estudios." },
            { q: "¿Cuánto tiempo dura todo el tratamiento?", a: "Desde los estudios hasta la cirugía suelen pasar alrededor de 1 a 2 meses, por el diseño y la fabricación. Después, la prótesis definitiva se coloca cuando la doctora lo indique. En la valoración le explica los tiempos de su caso." },
            { q: "¿Saldré con dientes después de la cirugía?", a: "En muchos casos se coloca una prótesis provisional poco después de la cirugía, para que no esté sin dientes. La doctora le indica si es posible en su caso." },
            { q: "¿Duele la cirugía?", a: "No durante el procedimiento, que habitualmente se realiza con anestesia general. Después hay inflamación y molestias los primeros días, que se controlan con medicamentos." },
            { q: "¿Cuánto cuesta un implante personalizado?", a: "Cada implante se diseña y se fabrica para un solo paciente, por eso el costo depende de su caso y se confirma en la valoración." },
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
    en: {
      title: "Custom implants: the solution when there isn't enough bone for conventional implants",
      excerpt: "What a custom 3D-printed subperiosteal implant is, who it is for, how it is designed from your digital scans, and what to expect from surgery and recovery.",
      category: "Implants and oral surgery",
      body: [
        { p: "When teeth have been missing for many years, the jawbone gradually shrinks. At some point there is not enough room left for conventional implants, and many people are told they need several bone grafts or that a fixed solution is not possible. Today there is another option: an implant designed to the exact shape of your bone." },
        { ci: "arch", labels: [{ t: "Fixed prosthesis", s: "your new teeth" }, { t: "Abutments", s: "prosthesis anchors" }, { t: "Custom framework", s: "3D-printed titanium" }, { t: "Your bone", s: "measured by CT scan" }], caption: "Designed from your CT scan, the implant fits your bone like a one-of-a-kind piece." },
        { h: "What is a custom implant?" },
        { p: "It is a titanium framework, made with 3D printing, designed from each patient's CT scan. Unlike a conventional implant, which goes into the bone like a screw, a custom implant rests on top of the bone, under the gum (which is why it is called subperiosteal), and is secured with small screws. The framework has anchor points where the fixed prosthesis is later attached." },
        { p: "Because it is made to fit your anatomy, it fits like a one-of-a-kind piece. It can be used in the upper or the lower jaw." },
        { ci: "compare", labels: [{ t: "Enough bone", s: "a conventional implant is placed inside the bone." }, { t: "Little bone", s: "the custom framework rests on the remaining bone and holds the prosthesis." }, { t: "lost bone" }], caption: "When the bone has shrunk, a custom implant makes use of what remains." },
        {
          compare: {
            yes: { t: "Custom implant", items: ["Designed to measure from your CT scan", "Rests on the bone you already have", "Often avoids large bone grafts", "One piece for the whole arch or an area", "Intended for cases with little bone"] },
            no: { t: "Conventional implant", items: ["Standard pieces in several sizes", "Placed inside the bone", "Needs a minimum bone height and width", "If bone is missing, a graft comes first", "The usual option when there is enough bone"] },
          },
        },
        { tip: "The conventional implant is still the first choice when there is enough bone. The custom implant is for cases where there isn't. The doctor will tell you which one suits your case." },
        { h: "Who is it for?" },
        {
          points: [
            { ic: "anatomy", t: "Little bone in the jaw", d: "People who lost their teeth years ago and whose bone no longer allows conventional implants." },
            { ic: "face", t: "No teeth in one arch", d: "Those who have lost all their upper or lower teeth and want a fixed prosthesis instead of a removable denture." },
            { ic: "needle", t: "Grafts that failed or that you prefer to avoid", d: "Patients whose bone grafts failed, or who are looking for an alternative to several grafting surgeries." },
            { ic: "shield", t: "Complex cases", d: "Situations after trauma or surgery in which the shape of the bone has changed." },
          ],
        },
        { h: "How the process works" },
        {
          timeline: [
            { t: "Assessment and digital scans", d: "A CT scan (DICOM file), an intraoral scan (STL file) and photographs of the mouth are taken. With them, the doctor studies your bone in 3D." },
            { t: "Design and manufacturing", d: "The implant and the prosthesis are planned on the computer and the implant is printed in titanium. Usually about 1 to 2 months pass between the scans and the surgery, depending on the case." },
            { t: "Pre-surgical evaluation", d: "Laboratory tests and evaluations by a cardiologist and a pulmonologist, so the surgery is completely safe." },
            { t: "Surgery", d: "The implant is placed, usually under general anesthesia. In many cases a provisional prosthesis is fitted shortly afterwards." },
            { t: "Final prosthesis", d: "The final fixed prosthesis, for example in zirconia, is placed, followed by check-ups." },
          ],
        },
        { h: "Why are so many evaluations needed before surgery?" },
        { p: "Because it is a larger surgery than a conventional implant, and usually under general anesthesia, it is important to confirm that the heart, lungs and blood tests are in order. Tests usually include a complete blood count, clotting tests, blood sugar, kidney and liver function, blood type and infection screening. It is not a formality: it is part of making the surgery safe." },
        { h: "Recovery" },
        {
          recovery: {
            steps: [
              { t: "Days 1 to 3", d: "Swelling and discomfort, controlled with medication." },
              { t: "First week", d: "Swelling goes down day by day." },
              { t: "Days 7 to 10", d: "First check-ups. If you came from abroad, the doctor confirms when you can travel." },
              { t: "Final prosthesis", d: "When the doctor indicates, followed by check-ups." },
            ],
            careTitle: "Your care",
            care: ["Prescribed medication", "Soft diet", "Careful hygiene", "Relative rest"],
            stat: { n: "95%+", t: "of implants remain stable and working", note: "Results from recent studies. The doctor will explain what to expect in your case." },
          },
        },
        { h: "Live abroad? Send your scans for a remote assessment" },
        {
          checklist: {
            items: [
              { ic: "clipboard", t: "CT scan (DICOM)", d: "The full file of your jaw CT scan, not just the images." },
              { ic: "box", t: "Intraoral scan (STL)", d: "If you already have one. If not, it can be done at the assessment." },
              { ic: "person", t: "Photos of your mouth", d: "Clear photos of your teeth or gums, from the front and the sides." },
              { ic: "calendar", t: "Your details and dates", d: "Your name, a phone number and when you could travel." },
            ],
            done: "4 of 4: ready to send",
            send: { wa: "Send via WhatsApp", mail: "Send by email", subject: "Remote assessment: custom implant", msg: "Hello, I would like a remote assessment for a custom implant. I am sending my scans (DICOM CT, STL scan and photos)." },
          },
        },
        { tip: "With your scans, the doctor can tell you whether a custom implant is an option for you before you travel. The cost is confirmed at the assessment, because each implant is designed for one patient only." },
        {
          doc: {
            eyebrow: "Custom implants in Las Terrenas",
            name: "Dr. Celia Hernández Mauricio",
            role: "Maxillofacial surgeon · Maxilo Aesthetic Implants",
            text: "She studies your case with a CT scan and an intraoral scan, plans the implant to your measurements, performs the surgery and stays with you until your final prosthesis.",
            chips: ["Maxillofacial surgeon", "3D digital planning", "Remote assessment", "Package with accommodation"],
            book: "Book my assessment",
            more: "See dental implants",
            service: "implantes-cirugia-oral",
            slug: "implantes-dentales",
          },
        },
        { h: "Frequently asked questions" },
        {
          faq: [
            { q: "Is a custom implant the same as a conventional implant?", a: "No. A conventional implant is a standard screw placed inside the bone. A custom implant is a titanium framework designed from your CT scan that rests on the bone. It is used when there is not enough bone for conventional implants." },
            { q: "Do I need bone grafts?", a: "One of the advantages of a custom implant is that, in many cases, it avoids large bone grafts, because it adapts to the bone you already have. The doctor confirms this with your scans." },
            { q: "How long does the whole treatment take?", a: "Usually about 1 to 2 months pass from the scans to the surgery, for the design and manufacturing. The final prosthesis is then placed when the doctor indicates. At the assessment she explains the timeline for your case." },
            { q: "Will I have teeth after the surgery?", a: "In many cases a provisional prosthesis is fitted shortly after surgery, so you are not left without teeth. The doctor will tell you whether this is possible in your case." },
            { q: "Does the surgery hurt?", a: "Not during the procedure, which is usually done under general anesthesia. Afterwards there is swelling and discomfort for the first few days, controlled with medication." },
            { q: "How much does a custom implant cost?", a: "Each implant is designed and made for one patient only, so the cost depends on your case and is confirmed at the assessment." },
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
    fr: {
      title: "Implants sur mesure : la solution quand l'os manque pour des implants classiques",
      excerpt: "Ce qu'est un implant sous-périosté sur mesure imprimé en 3D, pour qui il est indiqué, comment il est conçu à partir de vos examens numériques et à quoi s'attendre pour la chirurgie et la récupération.",
      category: "Implants et chirurgie buccale",
      body: [
        { p: "Quand des dents manquent depuis de nombreuses années, l'os de la mâchoire diminue peu à peu. Il arrive un moment où il ne reste plus assez de place pour des implants classiques, et l'on dit à beaucoup de personnes qu'il leur faut plusieurs greffes osseuses ou qu'une solution fixe n'est pas possible. Aujourd'hui, il existe une autre option : un implant conçu à la mesure exacte de votre os." },
        { ci: "arch", labels: [{ t: "Prothèse fixe", s: "vos nouvelles dents" }, { t: "Piliers", s: "ancrages de la prothèse" }, { t: "Sur mesure", s: "structure en titane 3D" }, { t: "Votre os", s: "mesuré au scanner" }], caption: "Conçu à partir de votre scanner, l'implant s'adapte à votre os comme une pièce unique." },
        { h: "Qu'est-ce qu'un implant sur mesure ?" },
        { p: "C'est une structure en titane, fabriquée par impression 3D, conçue à partir du scanner de chaque patient. Contrairement à l'implant classique, qui se place dans l'os comme une vis, l'implant sur mesure repose sur l'os, sous la gencive (d'où son nom de sous-périosté), et se fixe avec de petites vis. Cette structure porte les points d'ancrage où la prothèse fixe est ensuite attachée." },
        { p: "Fabriqué selon votre anatomie, il s'adapte comme une pièce unique. Il peut être utilisé au maxillaire supérieur ou inférieur." },
        { ci: "compare", labels: [{ t: "Os suffisant", s: "l'implant classique se place dans l'os." }, { t: "Peu d'os", s: "la structure sur mesure repose sur l'os restant et soutient la prothèse." }, { t: "os perdu" }], caption: "Quand l'os a diminué, l'implant sur mesure tire parti de ce qui reste." },
        {
          compare: {
            yes: { t: "Implant sur mesure", items: ["Conçu sur mesure à partir de votre scanner", "Repose sur l'os que vous avez déjà", "Évite souvent les grandes greffes osseuses", "Une seule pièce pour toute l'arcade ou une zone", "Pensé pour les cas avec peu d'os"] },
            no: { t: "Implant classique", items: ["Pièces standard de plusieurs tailles", "Placé dans l'os", "Nécessite une hauteur et une épaisseur d'os minimales", "S'il manque de l'os, une greffe d'abord", "L'option habituelle quand il y a assez d'os"] },
          },
        },
        { tip: "L'implant classique reste le premier choix quand il y a assez d'os. L'implant sur mesure est destiné aux cas où il n'y en a pas assez. La docteure vous indique celui qui convient à votre cas." },
        { h: "Pour qui ?" },
        {
          points: [
            { ic: "anatomy", t: "Peu d'os dans la mâchoire", d: "Les personnes qui ont perdu leurs dents il y a des années et dont l'os ne permet plus de poser des implants classiques." },
            { ic: "face", t: "Sans dents sur une arcade", d: "Celles qui ont perdu toutes les dents du haut ou du bas et souhaitent une prothèse fixe au lieu d'un dentier amovible." },
            { ic: "needle", t: "Greffes ayant échoué ou à éviter", d: "Les patients dont les greffes osseuses ont échoué, ou qui cherchent une alternative à plusieurs chirurgies de greffe." },
            { ic: "shield", t: "Cas complexes", d: "Les situations après un traumatisme ou une chirurgie qui ont modifié la forme de l'os." },
          ],
        },
        { h: "Comment se déroule le traitement" },
        {
          timeline: [
            { t: "Évaluation et examens numériques", d: "On réalise un scanner (fichier DICOM), une empreinte numérique intra-orale (fichier STL) et des photos de la bouche. La docteure étudie ainsi votre os en 3D." },
            { t: "Conception et fabrication", d: "L'implant et la prothèse sont planifiés sur ordinateur et l'implant est imprimé en titane. Il s'écoule en général environ 1 à 2 mois entre les examens et la chirurgie, selon le cas." },
            { t: "Bilan préopératoire", d: "Analyses de laboratoire et évaluations par un cardiologue et un pneumologue, pour opérer en toute sécurité." },
            { t: "Chirurgie", d: "L'implant est posé, généralement sous anesthésie générale. Dans de nombreux cas, une prothèse provisoire est mise en place peu après." },
            { t: "Prothèse définitive", d: "La prothèse fixe définitive, par exemple en zircone, est posée, puis viennent les contrôles." },
          ],
        },
        { h: "Pourquoi autant d'examens avant l'opération ?" },
        { p: "Comme il s'agit d'une chirurgie plus étendue qu'un implant classique, généralement sous anesthésie générale, il faut vérifier que le cœur, les poumons et les analyses de sang sont en ordre. Les analyses comprennent en général une numération sanguine, un bilan de coagulation, la glycémie, la fonction rénale et hépatique, le groupe sanguin et un dépistage des infections. Ce n'est pas une formalité : cela fait partie de la sécurité de la chirurgie." },
        { h: "Récupération" },
        {
          recovery: {
            steps: [
              { t: "Jours 1 à 3", d: "Gonflement et gêne, contrôlés par des médicaments." },
              { t: "Première semaine", d: "Le gonflement diminue jour après jour." },
              { t: "Jours 7 à 10", d: "Premiers contrôles. Si vous venez de l'étranger, la docteure confirme quand voyager." },
              { t: "Prothèse définitive", d: "Quand la docteure l'indique, puis les contrôles." },
            ],
            careTitle: "Vos soins",
            care: ["Médicaments prescrits", "Alimentation douce", "Hygiène soignée", "Repos relatif"],
            stat: { n: "+95 %", t: "des implants restent stables et fonctionnels", note: "Résultats des études récentes. La docteure vous explique à quoi vous attendre dans votre cas." },
          },
        },
        { h: "Vous vivez à l'étranger ? Envoyez vos examens pour une évaluation à distance" },
        {
          checklist: {
            items: [
              { ic: "clipboard", t: "Scanner (DICOM)", d: "Le fichier complet de votre scanner des mâchoires, pas seulement les images." },
              { ic: "box", t: "Empreinte numérique (STL)", d: "Si vous l'avez déjà. Sinon, elle peut être faite lors de l'évaluation." },
              { ic: "person", t: "Photos de la bouche", d: "Des photos nettes de vos dents ou gencives, de face et de profil." },
              { ic: "calendar", t: "Vos coordonnées et dates", d: "Votre nom, un téléphone et vos dates de voyage possibles." },
            ],
            done: "4 sur 4 : prêt à envoyer",
            send: { wa: "Envoyer par WhatsApp", mail: "Envoyer par e-mail", subject: "Valoración a distancia: implante personalizado (paciente de habla francesa)", msg: "Hola, quiero una valoración a distancia para un implante personalizado. Les envío mis estudios (tomografía DICOM, escáner STL y fotos). 🇫🇷 Paciente de habla francesa" },
          },
        },
        { tip: "Avec vos examens, la docteure peut vous dire si un implant sur mesure est une option pour vous avant votre voyage. Le coût est confirmé lors de l'évaluation, car chaque implant est conçu pour un seul patient." },
        {
          doc: {
            eyebrow: "Implants sur mesure à Las Terrenas",
            name: "Dre Celia Hernández Mauricio",
            role: "Chirurgienne maxillo-faciale · Maxilo Aesthetic Implants",
            text: "Elle étudie votre cas avec un scanner et une empreinte numérique, planifie l'implant à vos mesures, réalise la chirurgie et vous accompagne jusqu'à votre prothèse définitive.",
            chips: ["Chirurgienne maxillo-faciale", "Planification numérique 3D", "Évaluation à distance", "Forfait avec hébergement"],
            book: "Prendre rendez-vous",
            more: "Voir les implants dentaires",
            service: "implantes-cirugia-oral",
            slug: "implantes-dentales",
          },
        },
        { h: "Questions fréquentes" },
        {
          faq: [
            { q: "L'implant sur mesure est-il identique à un implant classique ?", a: "Non. L'implant classique est une vis standard placée dans l'os. L'implant sur mesure est une structure en titane conçue à partir de votre scanner, qui repose sur l'os. Il est utilisé quand l'os manque pour des implants classiques." },
            { q: "Ai-je besoin de greffes osseuses ?", a: "L'un des avantages de l'implant sur mesure est qu'il évite souvent les grandes greffes osseuses, car il s'adapte à l'os que vous avez déjà. La docteure le confirme avec vos examens." },
            { q: "Combien de temps dure le traitement ?", a: "Il s'écoule en général environ 1 à 2 mois entre les examens et la chirurgie, pour la conception et la fabrication. La prothèse définitive est ensuite posée quand la docteure l'indique. Lors de l'évaluation, elle vous explique les délais de votre cas." },
            { q: "Aurai-je des dents après la chirurgie ?", a: "Dans de nombreux cas, une prothèse provisoire est mise en place peu après la chirurgie, pour que vous ne restiez pas sans dents. La docteure vous dira si c'est possible dans votre cas." },
            { q: "La chirurgie fait-elle mal ?", a: "Pas pendant l'intervention, qui se fait généralement sous anesthésie générale. Ensuite, il y a un gonflement et une gêne les premiers jours, contrôlés par des médicaments." },
            { q: "Combien coûte un implant sur mesure ?", a: "Chaque implant est conçu et fabriqué pour un seul patient : le coût dépend de votre cas et il est confirmé lors de l'évaluation." },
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
  },
  {
    slug: "implantes-dentales-republica-dominicana-que-especialista-debe-colocarlos",
    date: "2026-11-20",
    cover: "https://d8j0ntlcm91z4.cloudfront.net/user_3LZ8my4o5R9prXx0ZTCU28u6qVU/hf_20261120_154245_108ca331-40bb-42f6-a929-d764449af1df.png", // Higgsfield, 20 nov 2026
    service: "implantes-cirugia-oral",
    readMinutes: 6,
    es: {
      title: "Implantes dentales en República Dominicana: ¿qué especialista debe colocarlos?",
      excerpt: "Qué es un implante, cuánto dura, quién está capacitado para colocarlo, las señales de alerta y por qué un cirujano maxilofacial es una opción segura.",
      category: "Implantes y cirugía oral",
      body: [
        { p: "Cada vez más personas eligen los implantes para reponer los dientes que les faltan, y en República Dominicana también llegan muchos pacientes del extranjero con ese fin. Un implante bien hecho puede acompañarle por muchos años. Por eso, antes de comparar precios, conviene hacerse una pregunta: ¿quién va a colocarlo?" },
        { h: "¿Qué es un implante dental?" },
        { p: "Es una pequeña pieza de titanio que se coloca en el hueso del maxilar y cumple la función de la raíz del diente. Con las semanas, el hueso se une al implante y, sobre él, se fija una corona o una prótesis hecha a medida. No depende de los dientes vecinos y no se mueve al comer ni al hablar." },
        { p: "Bien planificados y bien cuidados, los implantes tienen resultados muy estables: una revisión científica de 2019 calculó que entre el 93% y el 96% siguen funcionando a los 10 años." },
        { h: "Qué incluye un tratamiento con implantes" },
        {
          timeline: [
            { t: "Valoración", d: "Con su historia clínica y una radiografía panorámica (o una tomografía, si hace falta) se mide el hueso y se planifica cada implante." },
            { t: "Cirugía", d: "El implante se coloca en el hueso con anestesia local." },
            { t: "Integración", d: "Durante las semanas siguientes, el hueso se une al implante." },
            { t: "Corona definitiva", d: "Se coloca la corona o la prótesis final, y siguen los controles." },
          ],
        },
        { h: "¿Quién puede colocar implantes dentales?" },
        { p: "Colocar un implante es una cirugía. Exige conocer bien el hueso, los nervios y los senos maxilares, planificar con estudios de imagen y saber resolver una complicación. Por eso debe hacerlo un profesional de la odontología con especialidad o formación específica en implantes, y con experiencia en cirugía." },
        {
          compare: {
            yes: { t: "Profesionales capacitados", items: ["Cirujanos orales y maxilofaciales", "Periodoncistas", "Prostodoncistas y rehabilitadores orales con formación quirúrgica", "Odontólogos con formación específica en implantología"] },
            no: { t: "Señales de alerta", items: ["Le proponen operar sin radiografía ni estudios previos", "Le prometen dientes fijos el mismo día sin evaluar su hueso", "No le dicen la marca del implante que le van a colocar", "Un precio muy por debajo de lo habitual", "Nadie le habla de los controles después de la cirugía"] },
          },
        },
        { h: "¿Por qué un cirujano maxilofacial?" },
        { p: "El cirujano oral y maxilofacial es el especialista en la cirugía de la boca, los maxilares y la cara. Los implantes forman parte de su formación quirúrgica, igual que los injertos de hueso y el manejo de casos complejos." },
        {
          points: [
            { ic: "anatomy", t: "Hueso, nervios y senos maxilares", d: "Conoce a fondo las estructuras que hay que respetar al colocar un implante, porque opera en ellas todos los días." },
            { ic: "needle", t: "Cirugía e injertos de hueso", d: "Si falta hueso, puede valorar y realizar los injertos que su caso necesite antes o durante la colocación." },
            { ic: "face", t: "Su sonrisa dentro de su rostro", d: "Planifica pensando en la función, la encía y la armonía de la cara, no solo en el hueco del diente." },
            { ic: "shield", t: "Casos complejos y complicaciones", d: "Está preparado para atender pacientes con condiciones médicas y para resolver a tiempo cualquier complicación." },
          ],
        },
        { tip: "Un implante no es solo el tornillo: es un tratamiento completo. Pregunte quién hará la cirugía, quién hará la corona y cómo serán los controles." },
        { h: "Cómo elegir dónde ponerse implantes en República Dominicana" },
        {
          checklist: {
            items: [
              { ic: "person", t: "¿Quién lo coloca?", d: "Pregunte su nombre y su especialidad." },
              { ic: "clipboard", t: "Estudios antes de operar", d: "Radiografía panorámica y, si hace falta, tomografía." },
              { ic: "box", t: "Un implante identificado", d: "Que le digan la marca del implante y le entreguen sus datos." },
              { ic: "clinic", t: "Un lugar adecuado", d: "Un consultorio o centro con condiciones quirúrgicas y esterilización." },
              { ic: "tag", t: "Un presupuesto claro", d: "Que diga qué incluye: implante, pilar, corona y controles." },
              { ic: "calendar", t: "Seguimiento", d: "Pregunte cuándo serán las revisiones después de la cirugía." },
            ],
            done: "6 de 6: listo para elegir con seguridad",
          },
        },
        {
          doc: {
            eyebrow: "Dónde ponerse implantes en Las Terrenas",
            name: "Dra. Celia Hernández Mauricio",
            role: "Cirujana maxilofacial · Maxilo Aesthetic Implants",
            text: "Planifica cada implante con sus estudios de imagen, realiza la cirugía y le acompaña en los controles hasta su corona definitiva.",
            chips: ["Cirujana maxilofacial", "Valoración con radiografía panorámica", "Anestesia local", "Paquete con hospedaje"],
            book: "Agendar mi valoración",
            more: "Ver el tratamiento",
            service: "implantes-cirugia-oral",
            slug: "implantes-dentales",
          },
        },
        { h: "Preguntas frecuentes" },
        {
          faq: [
            { q: "¿Cualquier dentista puede colocar implantes?", a: "Colocar implantes no es una especialidad aparte, sino una cirugía que exige formación específica y experiencia. Antes de decidir, pregunte por la formación de quien lo hará y cuántos casos como el suyo atiende." },
            { q: "¿Cuánto dura un implante dental?", a: "Con buena planificación, buena higiene y controles, la mayoría siguen funcionando después de 10 años. Fumar, la diabetes sin control y la enfermedad de las encías aumentan el riesgo de que falle." },
            { q: "¿La colocación duele?", a: "No durante el procedimiento, porque se realiza con anestesia local. Después puede haber molestias leves y algo de inflamación, que se controlan con los medicamentos indicados." },
            { q: "¿Qué pasa si no tengo suficiente hueso?", a: "En muchos casos se puede preparar el hueso con un injerto. Es justamente una de las áreas de la cirugía maxilofacial. La doctora lo evalúa con sus estudios en la valoración." },
            { q: "¿Cuánto cuesta un implante en Las Terrenas?", a: "Depende de cuántos dientes se reponen, el tipo de implante, el material de la corona y el tiempo del tratamiento. En la valoración, la doctora le presenta las opciones con su costo. Desconfíe de un precio muy bajo que no explique qué incluye." },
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
    en: {
      title: "Dental implants in the Dominican Republic: which specialist should place them?",
      excerpt: "What an implant is, how long it lasts, who is qualified to place it, the warning signs and why a maxillofacial surgeon is a safe choice.",
      category: "Implants and oral surgery",
      body: [
        { p: "More and more people choose implants to replace missing teeth, and many patients also travel to the Dominican Republic for this. A well-placed implant can stay with you for many years. That is why, before comparing prices, it is worth asking one question: who is going to place it?" },
        { h: "What is a dental implant?" },
        { p: "It is a small titanium post placed in the jawbone that works as the root of a tooth. Over the following weeks, the bone bonds with the implant and a custom crown or prosthesis is fixed on top. It does not rely on neighboring teeth and does not move when you eat or speak." },
        { p: "When well planned and well cared for, implants have very stable results: a 2019 scientific review estimated that between 93% and 96% are still working after 10 years." },
        { h: "What an implant treatment includes" },
        {
          timeline: [
            { t: "Assessment", d: "With your medical history and a panoramic X-ray (or a CT scan if needed), the bone is measured and each implant is planned." },
            { t: "Surgery", d: "The implant is placed in the bone under local anesthesia." },
            { t: "Integration", d: "Over the following weeks, the bone bonds with the implant." },
            { t: "Final crown", d: "The final crown or prosthesis is placed, followed by check-ups." },
          ],
        },
        { h: "Who can place dental implants?" },
        { p: "Placing an implant is surgery. It requires solid knowledge of the bone, nerves and maxillary sinuses, planning with imaging and knowing how to handle a complication. That is why it should be done by a dental professional with a specialty or specific implant training, and with surgical experience." },
        {
          compare: {
            yes: { t: "Qualified professionals", items: ["Oral and maxillofacial surgeons", "Periodontists", "Prosthodontists and restorative dentists with surgical training", "Dentists with specific implant training"] },
            no: { t: "Warning signs", items: ["They offer surgery without an X-ray or prior imaging", "They promise fixed teeth the same day without assessing your bone", "They will not tell you the brand of the implant", "A price far below the usual", "Nobody mentions check-ups after surgery"] },
          },
        },
        { h: "Why a maxillofacial surgeon?" },
        { p: "The oral and maxillofacial surgeon specializes in surgery of the mouth, jaws and face. Implants are part of their surgical training, as are bone grafts and the management of complex cases." },
        {
          points: [
            { ic: "anatomy", t: "Bone, nerves and sinuses", d: "They know in depth the structures that must be protected when placing an implant, because they operate on them every day." },
            { ic: "needle", t: "Surgery and bone grafts", d: "If bone is missing, they can assess and perform the grafts your case needs before or during placement." },
            { ic: "face", t: "Your smile within your face", d: "They plan for function, gums and facial balance, not just the gap in your teeth." },
            { ic: "shield", t: "Complex cases and complications", d: "They are prepared to treat patients with medical conditions and to resolve any complication early." },
          ],
        },
        { tip: "An implant is not just the screw: it is a complete treatment. Ask who will do the surgery, who will make the crown and how the check-ups will work." },
        { h: "How to choose where to get implants in the Dominican Republic" },
        {
          checklist: {
            items: [
              { ic: "person", t: "Who places it?", d: "Ask for their name and specialty." },
              { ic: "clipboard", t: "Imaging before surgery", d: "A panoramic X-ray and, if needed, a CT scan." },
              { ic: "box", t: "An identified implant", d: "They should tell you the implant brand and give you its details." },
              { ic: "clinic", t: "The right place", d: "An office or clinic with surgical conditions and sterilization." },
              { ic: "tag", t: "A clear quote", d: "It should state what is included: implant, abutment, crown and check-ups." },
              { ic: "calendar", t: "Follow-up", d: "Ask when the reviews after surgery will be." },
            ],
            done: "6 of 6: ready to choose safely",
          },
        },
        {
          doc: {
            eyebrow: "Where to get implants in Las Terrenas",
            name: "Dr. Celia Hernández Mauricio",
            role: "Maxillofacial surgeon · Maxilo Aesthetic Implants",
            text: "She plans each implant with your imaging, performs the surgery and follows you through your check-ups until your final crown.",
            chips: ["Maxillofacial surgeon", "Assessment with a panoramic X-ray", "Local anesthesia", "Package with accommodation"],
            book: "Book my assessment",
            more: "See the treatment",
            service: "implantes-cirugia-oral",
            slug: "implantes-dentales",
          },
        },
        { h: "Frequently asked questions" },
        {
          faq: [
            { q: "Can any dentist place implants?", a: "Implant placement is not a separate specialty but a surgery that requires specific training and experience. Before deciding, ask about the training of the person who will do it and how many cases like yours they treat." },
            { q: "How long does a dental implant last?", a: "With good planning, good hygiene and check-ups, most are still working after 10 years. Smoking, uncontrolled diabetes and gum disease increase the risk of failure." },
            { q: "Does placement hurt?", a: "Not during the procedure, because it is done under local anesthesia. Afterwards there may be mild discomfort and some swelling, controlled with the prescribed medication." },
            { q: "What if I do not have enough bone?", a: "In many cases the bone can be prepared with a graft. This is precisely one of the areas of maxillofacial surgery. The doctor assesses it with your imaging at the consultation." },
            { q: "How much does an implant cost in Las Terrenas?", a: "It depends on how many teeth are replaced, the type of implant, the crown material and the treatment time. At the assessment, the doctor presents the options with their cost. Be wary of a very low price that does not explain what is included." },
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
    fr: {
      title: "Implants dentaires en République dominicaine : quel spécialiste doit les poser ?",
      excerpt: "Ce qu'est un implant, combien de temps il dure, qui est qualifié pour le poser, les signaux d'alerte et pourquoi un chirurgien maxillo-facial est un choix sûr.",
      category: "Implants et chirurgie buccale",
      body: [
        { p: "De plus en plus de personnes choisissent les implants pour remplacer les dents qui leur manquent, et beaucoup de patients viennent aussi en République dominicaine pour cela. Un implant bien posé peut vous accompagner pendant de nombreuses années. C'est pourquoi, avant de comparer les prix, il vaut la peine de se poser une question : qui va le poser ?" },
        { h: "Qu'est-ce qu'un implant dentaire ?" },
        { p: "C'est un petit pilier en titane placé dans l'os de la mâchoire, qui joue le rôle de racine de la dent. Au cours des semaines suivantes, l'os se lie à l'implant et on y fixe une couronne ou une prothèse sur mesure. Il ne dépend pas des dents voisines et ne bouge pas quand vous mangez ou parlez." },
        { p: "Bien planifiés et bien entretenus, les implants donnent des résultats très stables : une revue scientifique de 2019 a estimé qu'entre 93 % et 96 % fonctionnent encore au bout de 10 ans." },
        { h: "Ce que comprend un traitement par implants" },
        {
          timeline: [
            { t: "Évaluation", d: "Avec vos antécédents médicaux et une radiographie panoramique (ou un scanner si besoin), on mesure l'os et on planifie chaque implant." },
            { t: "Chirurgie", d: "L'implant est placé dans l'os sous anesthésie locale." },
            { t: "Intégration", d: "Au cours des semaines suivantes, l'os se lie à l'implant." },
            { t: "Couronne définitive", d: "La couronne ou la prothèse définitive est posée, puis viennent les contrôles." },
          ],
        },
        { h: "Qui peut poser des implants dentaires ?" },
        { p: "Poser un implant est une chirurgie. Cela demande une bonne connaissance de l'os, des nerfs et des sinus maxillaires, une planification avec imagerie et savoir gérer une complication. C'est pourquoi elle doit être réalisée par un professionnel dentaire avec une spécialité ou une formation spécifique en implantologie, et une expérience chirurgicale." },
        {
          compare: {
            yes: { t: "Professionnels qualifiés", items: ["Chirurgiens buccaux et maxillo-faciaux", "Parodontistes", "Prothésistes et dentistes en réhabilitation orale avec formation chirurgicale", "Dentistes avec une formation spécifique en implantologie"] },
            no: { t: "Signaux d'alerte", items: ["On vous propose d'opérer sans radiographie ni examen préalable", "On vous promet des dents fixes le jour même sans évaluer votre os", "On refuse de vous dire la marque de l'implant", "Un prix bien en dessous de l'habituel", "Personne ne parle des contrôles après la chirurgie"] },
          },
        },
        { h: "Pourquoi un chirurgien maxillo-facial ?" },
        { p: "Le chirurgien buccal et maxillo-facial est spécialisé dans la chirurgie de la bouche, des mâchoires et du visage. Les implants font partie de sa formation chirurgicale, tout comme les greffes osseuses et la prise en charge des cas complexes." },
        {
          points: [
            { ic: "anatomy", t: "Os, nerfs et sinus", d: "Il connaît en profondeur les structures à protéger lors de la pose d'un implant, car il opère sur elles tous les jours." },
            { ic: "needle", t: "Chirurgie et greffes osseuses", d: "S'il manque de l'os, il peut évaluer et réaliser les greffes dont votre cas a besoin avant ou pendant la pose." },
            { ic: "face", t: "Votre sourire dans votre visage", d: "Il planifie en pensant à la fonction, à la gencive et à l'équilibre du visage, pas seulement à l'espace de la dent." },
            { ic: "shield", t: "Cas complexes et complications", d: "Il est préparé à soigner des patients ayant des problèmes de santé et à résoudre à temps toute complication." },
          ],
        },
        { tip: "Un implant n'est pas seulement la vis : c'est un traitement complet. Demandez qui fera la chirurgie, qui fera la couronne et comment se dérouleront les contrôles." },
        { h: "Comment choisir où se faire poser des implants en République dominicaine" },
        {
          checklist: {
            items: [
              { ic: "person", t: "Qui le pose ?", d: "Demandez son nom et sa spécialité." },
              { ic: "clipboard", t: "Des examens avant d'opérer", d: "Une radiographie panoramique et, si besoin, un scanner." },
              { ic: "box", t: "Un implant identifié", d: "On doit vous dire la marque de l'implant et vous remettre ses références." },
              { ic: "clinic", t: "Un lieu adapté", d: "Un cabinet ou une clinique avec des conditions chirurgicales et de stérilisation." },
              { ic: "tag", t: "Un devis clair", d: "Il doit préciser ce qui est inclus : implant, pilier, couronne et contrôles." },
              { ic: "calendar", t: "Suivi", d: "Demandez quand auront lieu les contrôles après la chirurgie." },
            ],
            done: "6 sur 6 : prêt(e) à choisir en toute sécurité",
          },
        },
        {
          doc: {
            eyebrow: "Où se faire poser des implants à Las Terrenas",
            name: "Dre Celia Hernández Mauricio",
            role: "Chirurgienne maxillo-faciale · Maxilo Aesthetic Implants",
            text: "Elle planifie chaque implant avec vos examens, réalise la chirurgie et vous accompagne lors des contrôles jusqu'à votre couronne définitive.",
            chips: ["Chirurgienne maxillo-faciale", "Évaluation avec radiographie panoramique", "Anesthésie locale", "Forfait avec hébergement"],
            book: "Réserver mon évaluation",
            more: "Voir le soin",
            service: "implantes-cirugia-oral",
            slug: "implantes-dentales",
          },
        },
        { h: "Questions fréquentes" },
        {
          faq: [
            { q: "N'importe quel dentiste peut-il poser des implants ?", a: "La pose d'implants n'est pas une spécialité à part, mais une chirurgie qui demande une formation spécifique et de l'expérience. Avant de décider, renseignez-vous sur la formation de la personne qui la fera et sur le nombre de cas comme le vôtre qu'elle traite." },
            { q: "Combien de temps dure un implant dentaire ?", a: "Avec une bonne planification, une bonne hygiène et des contrôles, la plupart fonctionnent encore au bout de 10 ans. Le tabac, un diabète mal contrôlé et les maladies des gencives augmentent le risque d'échec." },
            { q: "La pose fait-elle mal ?", a: "Pas pendant l'intervention, car elle se fait sous anesthésie locale. Ensuite, il peut y avoir une gêne légère et un peu de gonflement, contrôlés avec les médicaments prescrits." },
            { q: "Et si je n'ai pas assez d'os ?", a: "Dans bien des cas, l'os peut être préparé par une greffe. C'est justement l'un des domaines de la chirurgie maxillo-faciale. La docteure l'évalue avec vos examens en consultation." },
            { q: "Combien coûte un implant à Las Terrenas ?", a: "Cela dépend du nombre de dents remplacées, du type d'implant, du matériau de la couronne et de la durée du traitement. Lors de l'évaluation, la docteure vous présente les options avec leur coût. Méfiez-vous d'un prix très bas qui n'explique pas ce qui est inclus." },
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
  },
  {
    slug: "botox-republica-dominicana-que-especialista-debe-aplicarlo",
    date: "2026-11-13",
    cover: "/blog/botox-republica-dominicana.jpg",
    service: "medicina-estetica",
    readMinutes: 6,
    es: {
      title: "Bótox en República Dominicana: ¿qué especialista debe aplicarlo?",
      excerpt: "Qué es el bótox, cuánto dura, quién está capacitado para aplicarlo en República Dominicana y por qué un cirujano maxilofacial es una opción segura.",
      category: "Medicina estética",
      body: [
        { p: "El bótox es uno de los tratamientos estéticos más solicitados en República Dominicana. También es de los que más se aplican en lugares que no son adecuados, como salones o gimnasios. Antes de decidir dónde hacerlo, la pregunta más importante es quién lo aplica." },
        { h: "¿Qué es el bótox y cómo actúa?" },
        { p: "El bótox es la toxina botulínica tipo A, un medicamento que se inyecta en cantidades muy pequeñas para relajar de forma temporal los músculos que forman las arrugas de expresión. No rellena: relaja. Por eso la piel se ve más lisa sin perder la expresión del rostro." },
        { p: "En Estados Unidos, la FDA aprobó su uso estético en el entrecejo en 2002, en las patas de gallo en 2013, en la frente en 2017 y en las bandas del cuello en 2024." },
        { map: "botox", caption: "Zonas del rostro que más se tratan con bótox.", phases: ["Líneas de expresión", "Músculo relajado, piel más lisa"] },
        { h: "Qué esperar después de la aplicación" },
        {
          timeline: [
            { t: "Día 0", d: "La aplicación dura pocos minutos y puede volver a sus actividades." },
            { t: "Días 2 y 3", d: "El efecto empieza a notarse." },
            { t: "Semana 2", d: "Efecto completo. Es el momento del control y del retoque, si hace falta." },
            { t: "3 a 4 meses", d: "Duración habitual. Varía según la persona y la zona." },
          ],
        },
        { h: "¿Quién puede aplicar bótox?" },
        { p: "Aunque la aplicación es rápida, el bótox es un medicamento de uso profesional. Inyectarlo bien exige conocer con precisión los músculos, los vasos y los nervios del rostro, calcular la dosis y saber qué hacer ante una reacción. Por eso debe aplicarlo un profesional de la salud con especialidad y formación específica." },
        {
          compare: {
            yes: { t: "Profesionales capacitados", items: ["Cirujanos orales y maxilofaciales", "Dermatólogos", "Cirujanos plásticos", "Médicos con formación en medicina estética"] },
            no: { t: "Señales de alerta", items: ["Salones de belleza, spas o gimnasios", "Personal sin formación clínica", "No le muestran el producto ni su registro", "Aplicaciones a domicilio sin condiciones sanitarias"] },
          },
        },
        { h: "¿Por qué un cirujano maxilofacial?" },
        { p: "El cirujano oral y maxilofacial es el especialista en la cirugía de la cara, la boca y los maxilares. Trabaja todos los días en las mismas zonas donde se aplica el bótox, y eso se nota en la seguridad y en el resultado." },
        {
          points: [
            { ic: "anatomy", t: "Anatomía facial a fondo", d: "Conoce los músculos de la expresión y de la masticación, y el recorrido de vasos y nervios, porque opera en esas zonas." },
            { ic: "needle", t: "Precisión con la aguja", d: "Está entrenado en técnicas de anestesia e infiltración en el rostro y la boca." },
            { ic: "face", t: "Visión del rostro completo", d: "Evalúa huesos, músculos y sonrisa en conjunto, para un resultado armónico y no solo para borrar una arruga." },
            { ic: "shield", t: "Manejo de complicaciones", d: "Como cirujano, sabe reconocer y tratar a tiempo una reacción o una complicación." },
          ],
        },
        { p: "Por su formación, el maxilofacial también conoce los usos de la toxina en los músculos de la masticación, por ejemplo en el bruxismo (apretar o rechinar los dientes). Si es su caso, coméntelo en la valoración." },
        { h: "Cómo elegir dónde aplicarse bótox en República Dominicana" },
        {
          checklist: {
            items: [
              { ic: "person", t: "¿Quién lo aplica?", d: "Pregunte su nombre y su especialidad." },
              { ic: "box", t: "El producto, a la vista", d: "Marca, lote, registro sanitario y fecha de vencimiento." },
              { ic: "clipboard", t: "Valoración previa", d: "Con su historia clínica, antes de aplicar." },
              { ic: "clinic", t: "Un lugar adecuado", d: "Un consultorio o centro médico, no un salón." },
              { ic: "tag", t: "Un precio razonable", d: "Desconfíe de precios muy por debajo de lo habitual." },
              { ic: "calendar", t: "Control y retoque", d: "Pregunte si incluye la revisión a las 2 semanas." },
            ],
            done: "6 de 6: lista para elegir con seguridad",
          },
        },
        {
          doc: {
            eyebrow: "Dónde aplicarse bótox en Las Terrenas",
            name: "Dra. Celia Hernández Mauricio",
            role: "Cirujana maxilofacial · Maxilo Aesthetic Implants",
            text: "Aplica toxina botulínica tipo A después de una valoración, en un entorno clínico y con seguimiento de su resultado.",
            chips: ["Neuronox · Medytox, Corea del Sur", "Valoración previa", "Retoque a las 2 semanas incluido", "RD$28,000"],
            book: "Agendar mi valoración",
            more: "Ver el tratamiento",
            service: "medicina-estetica",
            slug: "botox",
          },
        },
        { h: "Preguntas frecuentes" },
        {
          faq: [
            { q: "¿El bótox es seguro?", a: "Aplicado por un profesional capacitado, con un producto registrado y en la dosis adecuada, es uno de los tratamientos estéticos más estudiados. Sus efectos son temporales. Pueden aparecer molestias leves, como pequeños moretones o dolor de cabeza pasajero." },
            { q: "¿Quién no debe aplicarse bótox?", a: "No se recomienda durante el embarazo o la lactancia, ni en personas con ciertas enfermedades neuromusculares. Por eso la valoración previa es importante." },
            { q: "¿Cuánto dura el efecto?", a: "Suele durar entre 3 y 4 meses. Varía según la persona, la zona y la dosis." },
            { q: "¿Cuánto cuesta el bótox en Las Terrenas?", a: "En Maxilo Aesthetic Implants cuesta RD$28,000, con el retoque a las 2 semanas incluido, y es el mismo precio para las zonas que se traten. Un precio muy bajo puede ser una señal de alerta sobre el producto o quien lo aplica." },
            { q: "¿Voy a quedar con la cara congelada?", a: "No es el objetivo. La dosis se ajusta para suavizar las líneas y mantener una expresión natural." },
          ],
        },
        {
          refs: [
            { t: "Onset and Duration of AbobotulinumtoxinA for Aesthetic Use in the Upper Face: A Systematic Literature Review. J Clin Aesthet Dermatol, 2020.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7819591" },
            { t: "Historial de aprobaciones de Botox Cosmetic por la FDA (Drugs.com).", url: "https://www.drugs.com/history/botox-cosmetic.html" },
            { t: "Los riesgos de aplicar la medicina estética en República Dominicana. Listín Diario, 2024.", url: "https://listindiario.com/la-republica/20240316/riesgos-aplicar-medicina-estetica-republica-dominicana_800193.html" },
          ],
        },
      ],
    },
    en: {
      title: "Botox in the Dominican Republic: which specialist should do it?",
      excerpt: "What Botox is, how long it lasts, who is qualified to apply it in the Dominican Republic and why a maxillofacial surgeon is a safe choice.",
      category: "Aesthetic medicine",
      body: [
        { p: "Botox is one of the most requested aesthetic treatments in the Dominican Republic. It is also one of the most often applied in unsuitable places, such as salons or gyms. Before deciding where to get it, the most important question is who applies it." },
        { h: "What is Botox and how does it work?" },
        { p: "Botox is botulinum toxin type A, a medicine injected in very small amounts to temporarily relax the muscles that create expression lines. It does not fill: it relaxes. That is why the skin looks smoother without losing facial expression." },
        { p: "In the United States, the FDA approved its aesthetic use between the brows in 2002, for crow's feet in 2013, on the forehead in 2017 and for neck bands in 2024." },
        { map: "botox", caption: "The areas of the face most often treated with Botox.", phases: ["Expression lines", "Relaxed muscle, smoother skin"] },
        { h: "What to expect after treatment" },
        {
          timeline: [
            { t: "Day 0", d: "The application takes a few minutes and you can go back to your activities." },
            { t: "Days 2 and 3", d: "The effect starts to show." },
            { t: "Week 2", d: "Full effect. Time for the check-up and a touch-up if needed." },
            { t: "3 to 4 months", d: "Usual duration. It varies by person and area." },
          ],
        },
        { h: "Who can apply Botox?" },
        { p: "Although the application is quick, Botox is a professional-use medicine. Injecting it well requires precise knowledge of the facial muscles, vessels and nerves, the right dose and knowing what to do if there is a reaction. That is why it should be applied by a health professional with a specialty and specific training." },
        {
          compare: {
            yes: { t: "Qualified professionals", items: ["Oral and maxillofacial surgeons", "Dermatologists", "Plastic surgeons", "Physicians trained in aesthetic medicine"] },
            no: { t: "Warning signs", items: ["Beauty salons, spas or gyms", "Staff without clinical training", "They do not show you the product or its registration", "Home applications without sanitary conditions"] },
          },
        },
        { h: "Why a maxillofacial surgeon?" },
        { p: "The oral and maxillofacial surgeon specializes in surgery of the face, mouth and jaws. They work every day in the same areas where Botox is applied, and that shows in both safety and results." },
        {
          points: [
            { ic: "anatomy", t: "In-depth facial anatomy", d: "They know the muscles of expression and chewing, and the path of vessels and nerves, because they operate in those areas." },
            { ic: "needle", t: "Precision with the needle", d: "They are trained in anesthesia and infiltration techniques in the face and mouth." },
            { ic: "face", t: "A view of the whole face", d: "They assess bones, muscles and smile together, for a balanced result rather than just erasing a line." },
            { ic: "shield", t: "Managing complications", d: "As surgeons, they know how to recognize and treat a reaction or complication early." },
          ],
        },
        { p: "Thanks to their training, maxillofacial surgeons also know the uses of the toxin in the chewing muscles, for example for bruxism (clenching or grinding the teeth). If that is your case, mention it at your assessment." },
        { h: "How to choose where to get Botox in the Dominican Republic" },
        {
          checklist: {
            items: [
              { ic: "person", t: "Who applies it?", d: "Ask for their name and specialty." },
              { ic: "box", t: "The product, in plain view", d: "Brand, batch, sanitary registration and expiry date." },
              { ic: "clipboard", t: "A prior assessment", d: "With your medical history, before the injection." },
              { ic: "clinic", t: "The right place", d: "A medical office or clinic, not a salon." },
              { ic: "tag", t: "A reasonable price", d: "Be wary of prices far below the usual." },
              { ic: "calendar", t: "Check-up and touch-up", d: "Ask whether the 2-week review is included." },
            ],
            done: "6 of 6: ready to choose safely",
          },
        },
        {
          doc: {
            eyebrow: "Where to get Botox in Las Terrenas",
            name: "Dr. Celia Hernández Mauricio",
            role: "Maxillofacial surgeon · Maxilo Aesthetic Implants",
            text: "She applies botulinum toxin type A after an assessment, in a clinical setting and with follow-up of your result.",
            chips: ["Neuronox · Medytox, South Korea", "Prior assessment", "Touch-up at 2 weeks included", "RD$28,000"],
            book: "Book my assessment",
            more: "See the treatment",
            service: "medicina-estetica",
            slug: "botox",
          },
        },
        { h: "Frequently asked questions" },
        {
          faq: [
            { q: "Is Botox safe?", a: "Applied by a trained professional, with a registered product and the right dose, it is one of the most studied aesthetic treatments. Its effects are temporary. Mild discomfort may appear, such as small bruises or a passing headache." },
            { q: "Who should not get Botox?", a: "It is not recommended during pregnancy or breastfeeding, or for people with certain neuromuscular diseases. That is why the prior assessment matters." },
            { q: "How long does it last?", a: "It usually lasts 3 to 4 months. It varies by person, area and dose." },
            { q: "How much does Botox cost in Las Terrenas?", a: "At Maxilo Aesthetic Implants it costs RD$28,000, with the 2-week touch-up included, and it is the same price for the areas treated. A very low price can be a warning sign about the product or who applies it." },
            { q: "Will my face look frozen?", a: "That is not the goal. The dose is adjusted to soften lines and keep a natural expression." },
          ],
        },
        {
          refs: [
            { t: "Onset and Duration of AbobotulinumtoxinA for Aesthetic Use in the Upper Face: A Systematic Literature Review. J Clin Aesthet Dermatol, 2020.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7819591" },
            { t: "Botox Cosmetic FDA approval history (Drugs.com).", url: "https://www.drugs.com/history/botox-cosmetic.html" },
            { t: "Los riesgos de aplicar la medicina estética en República Dominicana. Listín Diario, 2024 (Spanish).", url: "https://listindiario.com/la-republica/20240316/riesgos-aplicar-medicina-estetica-republica-dominicana_800193.html" },
          ],
        },
      ],
    },
    fr: {
      title: "Botox en République dominicaine : quel spécialiste doit l'appliquer ?",
      excerpt: "Ce qu'est le Botox, combien de temps il dure, qui est qualifié pour l'appliquer en République dominicaine et pourquoi un chirurgien maxillo-facial est un choix sûr.",
      category: "Médecine esthétique",
      body: [
        { p: "Le Botox est l'un des soins esthétiques les plus demandés en République dominicaine. C'est aussi l'un de ceux que l'on applique le plus souvent dans des lieux inadaptés, comme des salons ou des salles de sport. Avant de décider où le faire, la question la plus importante est : qui l'applique ?" },
        { h: "Qu'est-ce que le Botox et comment agit-il ?" },
        { p: "Le Botox est la toxine botulique de type A, un médicament injecté en très petites quantités pour détendre temporairement les muscles qui créent les rides d'expression. Il ne comble pas : il détend. C'est pourquoi la peau paraît plus lisse sans que le visage perde son expression." },
        { p: "Aux États-Unis, la FDA a approuvé son usage esthétique entre les sourcils en 2002, pour les pattes d'oie en 2013, sur le front en 2017 et pour les cordes du cou en 2024." },
        { map: "botox", caption: "Les zones du visage les plus souvent traitées au Botox.", phases: ["Rides d'expression", "Muscle détendu, peau plus lisse"] },
        { h: "À quoi s'attendre après le soin" },
        {
          timeline: [
            { t: "Jour 0", d: "L'application prend quelques minutes et vous pouvez reprendre vos activités." },
            { t: "Jours 2 et 3", d: "L'effet commence à se voir." },
            { t: "Semaine 2", d: "Effet complet. C'est le moment du contrôle et d'une retouche si besoin." },
            { t: "3 à 4 mois", d: "Durée habituelle. Elle varie selon la personne et la zone." },
          ],
        },
        { h: "Qui peut appliquer le Botox ?" },
        { p: "Même si l'application est rapide, le Botox est un médicament à usage professionnel. Bien l'injecter demande une connaissance précise des muscles, des vaisseaux et des nerfs du visage, la bonne dose et savoir quoi faire en cas de réaction. C'est pourquoi il doit être appliqué par un professionnel de santé avec une spécialité et une formation spécifique." },
        {
          compare: {
            yes: { t: "Professionnels qualifiés", items: ["Chirurgiens buccaux et maxillo-faciaux", "Dermatologues", "Chirurgiens plasticiens", "Médecins formés en médecine esthétique"] },
            no: { t: "Signaux d'alerte", items: ["Salons de beauté, spas ou salles de sport", "Personnel sans formation clinique", "On ne vous montre pas le produit ni son enregistrement", "Applications à domicile sans conditions sanitaires"] },
          },
        },
        { h: "Pourquoi un chirurgien maxillo-facial ?" },
        { p: "Le chirurgien buccal et maxillo-facial est spécialisé dans la chirurgie du visage, de la bouche et des mâchoires. Il travaille tous les jours dans les zones mêmes où s'applique le Botox, et cela se voit autant en sécurité qu'en résultats." },
        {
          points: [
            { ic: "anatomy", t: "Anatomie du visage approfondie", d: "Il connaît les muscles de l'expression et de la mastication, et le trajet des vaisseaux et des nerfs, car il opère dans ces zones." },
            { ic: "needle", t: "Précision de l'aiguille", d: "Il est formé aux techniques d'anesthésie et d'infiltration du visage et de la bouche." },
            { ic: "face", t: "Une vision de tout le visage", d: "Il évalue ensemble os, muscles et sourire, pour un résultat équilibré plutôt que pour effacer une seule ride." },
            { ic: "shield", t: "Gestion des complications", d: "En tant que chirurgien, il sait reconnaître et traiter tôt une réaction ou une complication." },
          ],
        },
        { p: "Grâce à leur formation, les chirurgiens maxillo-faciaux connaissent aussi les usages de la toxine dans les muscles de la mastication, par exemple pour le bruxisme (serrer ou grincer des dents). Si c'est votre cas, mentionnez-le lors de votre évaluation." },
        { h: "Comment choisir où faire son Botox en République dominicaine" },
        {
          checklist: {
            items: [
              { ic: "person", t: "Qui l'applique ?", d: "Demandez son nom et sa spécialité." },
              { ic: "box", t: "Le produit, bien visible", d: "Marque, lot, enregistrement sanitaire et date d'expiration." },
              { ic: "clipboard", t: "Une évaluation préalable", d: "Avec vos antécédents médicaux, avant l'injection." },
              { ic: "clinic", t: "Un lieu adapté", d: "Un cabinet médical ou une clinique, pas un salon." },
              { ic: "tag", t: "Un prix raisonnable", d: "Méfiez-vous des prix bien en dessous de l'habituel." },
              { ic: "calendar", t: "Contrôle et retouche", d: "Demandez si le contrôle à 2 semaines est inclus." },
            ],
            done: "6 sur 6 : prêt(e) à choisir en toute sécurité",
          },
        },
        {
          doc: {
            eyebrow: "Où faire son Botox à Las Terrenas",
            name: "Dre Celia Hernández Mauricio",
            role: "Chirurgienne maxillo-faciale · Maxilo Aesthetic Implants",
            text: "Elle applique la toxine botulique de type A après une évaluation, dans un cadre clinique et avec un suivi de votre résultat.",
            chips: ["Neuronox · Medytox, Corée du Sud", "Évaluation préalable", "Retouche à 2 semaines incluse", "RD$28,000"],
            book: "Réserver mon évaluation",
            more: "Voir le soin",
            service: "medicina-estetica",
            slug: "botox",
          },
        },
        { h: "Questions fréquentes" },
        {
          faq: [
            { q: "Le Botox est-il sûr ?", a: "Appliqué par un professionnel formé, avec un produit enregistré et la bonne dose, c'est l'un des soins esthétiques les plus étudiés. Ses effets sont temporaires. Une gêne légère peut apparaître, comme de petits bleus ou un mal de tête passager." },
            { q: "Qui ne doit pas faire de Botox ?", a: "Il est déconseillé pendant la grossesse ou l'allaitement, et chez les personnes atteintes de certaines maladies neuromusculaires. C'est pourquoi l'évaluation préalable compte." },
            { q: "Combien de temps ça dure ?", a: "En général 3 à 4 mois. Cela varie selon la personne, la zone et la dose." },
            { q: "Combien coûte le Botox à Las Terrenas ?", a: "Chez Maxilo Aesthetic Implants, il coûte RD$28,000, retouche à 2 semaines incluse, et le prix est le même quelles que soient les zones traitées. Un prix très bas peut être un signal d'alerte sur le produit ou sur la personne qui l'applique." },
            { q: "Mon visage aura-t-il l'air figé ?", a: "Ce n'est pas le but. La dose est ajustée pour atténuer les rides et garder une expression naturelle." },
          ],
        },
        {
          refs: [
            { t: "Onset and Duration of AbobotulinumtoxinA for Aesthetic Use in the Upper Face: A Systematic Literature Review. J Clin Aesthet Dermatol, 2020.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7819591" },
            { t: "Botox Cosmetic FDA approval history (Drugs.com).", url: "https://www.drugs.com/history/botox-cosmetic.html" },
            { t: "Los riesgos de aplicar la medicina estética en República Dominicana. Listín Diario, 2024 (en espagnol).", url: "https://listindiario.com/la-republica/20240316/riesgos-aplicar-medicina-estetica-republica-dominicana_800193.html" },
          ],
        },
      ],
    },
  },
];

// Italiano en lib/blog-it.ts (por slug)
export const posts: Post[] = basePosts.map((p) => ({ ...p, it: p.it ?? itPosts[p.slug], de: p.de ?? dePosts[p.slug] }));

export function postsFor(lang: Locale) {
  return posts
    .filter((p) => p[lang])
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((p) => ({ ...p, v: p[lang] as PostVersion }));
}

export function findPost(lang: Locale, slug: string) {
  const p = posts.find((x) => x.slug === slug);
  if (!p || !p[lang]) return null;
  return { ...p, v: p[lang] as PostVersion };
}

export function formatDate(date: string, lang: Locale) {
  return new Date(`${date}T12:00:00`).toLocaleDateString(intlLocale(lang), {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
