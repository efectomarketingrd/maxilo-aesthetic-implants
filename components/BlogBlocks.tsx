import Image from "next/image";
import Link from "next/link";
import InView from "./InView";
import type { CheckIcon } from "@/lib/blog";
import PlanFace from "./PlanFace";
import { site, waLink } from "@/lib/site";

// Bloques animados del blog (ver tipos en lib/blog.ts). Las animaciones arrancan al entrar en pantalla.

type Pair = { t: string; d: string };

// Mapa del bótox: ciclo de ~12 s que se repite mientras está en pantalla:
// líneas marcadas → puntos de aplicación zona por zona (y la leyenda se resalta) → líneas suavizadas.
export function BlogMap({ zones, caption, phases }: { zones: string[]; caption: string; phases?: [string, string] }) {
  return (
    <InView className="bb-map">
      <div className="bb-map__face">
        {phases && (
          <div className="bb-map__phase" aria-hidden="true">
            <span>{phases[0]}</span>
            <span>{phases[1]}</span>
          </div>
        )}
        <div className="pf-story">
          <PlanFace layers={[{ kind: "botox", on: zones.map((_, k) => k) }]} label={caption} combined />
        </div>
      </div>
      <div className="bb-map__legend">
        <ol>
          {zones.map((z, k) => (
            <li key={z} style={{ "--k": k } as React.CSSProperties}>
              <span>{k + 1}</span>
              {z}
            </li>
          ))}
        </ol>
        <figcaption>{caption}</figcaption>
      </div>
    </InView>
  );
}

export function BlogTimeline({ steps }: { steps: Pair[] }) {
  return (
    <InView className="bb-time">
      <ol>
        {steps.map((s, k) => (
          <li key={s.t} style={{ "--k": k } as React.CSSProperties}>
            <span className="bb-time__dot" aria-hidden="true" />
            <strong>{s.t}</strong>
            <p>{s.d}</p>
          </li>
        ))}
      </ol>
    </InView>
  );
}

export function BlogCompare({ yes, no }: { yes: { t: string; items: string[] }; no: { t: string; items: string[] } }) {
  const col = (c: { t: string; items: string[] }, ok: boolean) => (
    <div className={`bb-cmp__col ${ok ? "is-yes" : "is-no"}`}>
      <h3>{c.t}</h3>
      <ul>
        {c.items.map((x, k) => (
          <li key={x} style={{ "--k": k } as React.CSSProperties}>
            <span aria-hidden="true">
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                {ok ? <path d="M5 12.5l4.5 4.5L19 7.5" /> : <path d="M7 7l10 10M17 7L7 17" />}
              </svg>
            </span>
            {x}
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <InView className="bb-cmp">
      {col(yes, true)}
      {col(no, false)}
    </InView>
  );
}

const FACE = "M24 5 C33 5 38 12 37 21 C36 31 31 41 24 43 C17 41 12 31 11 21 C10 12 15 5 24 5 Z";

// Íconos de las tarjetas: se dibujan al aparecer y luego tienen un movimiento suave en bucle
function PointIcon({ ic }: { ic: "anatomy" | "needle" | "face" | "shield" }) {
  const d = (path: string, extra = "") => <path className={`bi-d ${extra}`} pathLength={1} d={path} />;
  return (
    <span className="bb-pts__ico" aria-hidden="true">
      <svg viewBox="0 0 48 48" width="38" height="38" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {ic === "anatomy" && (
          <>
            {d(FACE)}
            {d("M17 14 Q24 11 31 14")}
            {d("M15 23 Q19 28 21 34")}
            {d("M33 23 Q29 28 27 34")}
            {d("M11 27 L17 26 L21 21 M17 26 L20 31", "bi-nerve")}
            <circle className="bi-pulse" cx="21" cy="21" r="1.8" fill="currentColor" stroke="none" />
            <circle className="bi-pulse bi-pulse--b" cx="20" cy="31" r="1.8" fill="currentColor" stroke="none" />
          </>
        )}
        {ic === "needle" && (
          <>
            <g className="bi-push">
              {d("M30 10 L38 18 L22 34 L14 26 Z")}
              {d("M36 4 L44 12 M40 8 L34 14")}
              {d("M19 23 L23 27 M23 19 L27 23 M27 15 L31 19")}
              {d("M18 30 L9 39")}
            </g>
            <circle className="bi-pulse" cx="7" cy="41" r="2.2" fill="currentColor" stroke="none" />
            <circle className="bi-ring" cx="7" cy="41" r="4.5" />
          </>
        )}
        {ic === "face" && (
          <>
            {d(FACE)}
            <g strokeDasharray="2 2.5" opacity="0.7">
              <path d="M6 16 H42 M6 27 H42 M6 37 H42 M24 3 V45" />
            </g>
            <path className="bi-scan" d="M9 9 H39" strokeWidth="2.2" />
          </>
        )}
        {ic === "shield" && (
          <>
            {d("M24 5 L38 10 V22 C38 32 32 39 24 43 C16 39 10 32 10 22 V10 Z")}
            <path className="bi-beat" pathLength={1} d="M14 25 H19 L21 19 L25 31 L28 23 H34" />
          </>
        )}
      </svg>
    </span>
  );
}

export function BlogPoints({ points }: { points: (Pair & { ic?: "anatomy" | "needle" | "face" | "shield" })[] }) {
  return (
    <InView className="bb-pts">
      {points.map((p, k) => (
        <div key={p.t} className="bb-pts__card" style={{ "--k": k } as React.CSSProperties}>
          {p.ic && <PointIcon ic={p.ic} />}
          <b>{String(k + 1).padStart(2, "0")}</b>
          <h3>{p.t}</h3>
          <p>{p.d}</p>
        </div>
      ))}
    </InView>
  );
}

export function BlogFaq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="bb-faq">
      {items.map((f, k) => (
        <details key={f.q} open={k === 0}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function BlogRefs({ title, refs }: { title: string; refs: { t: string; url: string }[] }) {
  return (
    <div className="bb-refs">
      <p>{title}</p>
      <ol>
        {refs.map((r) => (
          <li key={r.url}>
            <a href={r.url} target="_blank" rel="noopener nofollow">
              {r.t}
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}

const CHECK_ICONS: Record<CheckIcon, string> = {
  person: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4.5 20.5c.8-3.8 3.8-6 7.5-6s6.7 2.2 7.5 6",
  box: "M4 8l8-4 8 4v8l-8 4-8-4z M4 8l8 4 8-4 M12 12v8",
  clipboard: "M8 5h8v3H8z M6 6.5H5v14h14v-14h-1 M8.5 13l2 2 4.5-4.5",
  clinic: "M4 20V9l8-5 8 5v11z M10 20v-5h4v5 M12 8.5v4 M10 10.5h4",
  tag: "M3.5 12.5V4h8.5l8.5 8.5-8.5 8.5z M8 8.5h.01",
  calendar: "M4 6h16v14H4z M4 10h16 M8 4v4 M16 4v4 M9 15l2 2 4-4",
};

// Lista de verificación: las tarjetas aparecen una a una, se marca un ✓ en cada una y se llena la barra.
export type ChecklistSend = { mail: string; wa: string; subject: string; msg: string };
export function BlogChecklist({ items, done, send }: { items: (Pair & { ic: CheckIcon })[]; done: string; send?: ChecklistSend }) {
  return (
    <InView className="bb-chk">
      <div className="bb-chk__grid">
        {items.map((it, k) => (
          <div key={it.t} className="bb-chk__card" style={{ "--k": k } as React.CSSProperties}>
            <span className="bb-chk__ico" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d={CHECK_ICONS[it.ic]} />
              </svg>
            </span>
            <div>
              <h3>{it.t}</h3>
              <p>{it.d}</p>
            </div>
            <span className="bb-chk__tick" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path pathLength={1} d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
          </div>
        ))}
      </div>
      <div className="bb-chk__bar" style={{ "--n": items.length } as React.CSSProperties}>
        <span className="bb-chk__fill" />
        <p>{done}</p>
      </div>
      {send && (
        <div className="bb-chk__send">
          <a className="bb-chk__btn bb-chk__btn--wa" href={waLink(send.msg)} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
              <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.2-.3-.2-.5-.3z" />
            </svg>
            {send.wa}
          </a>
          <a className="bb-chk__btn" href={`mailto:${site.email}?subject=${encodeURIComponent(send.subject)}`} data-track="email_click">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 6h18v12H3z M3 7l9 6 9-6" />
            </svg>
            {send.mail}
          </a>
        </div>
      )}
    </InView>
  );
}

// Tarjeta de la doctora: foto recortada sobre un círculo dorado, datos clave y botones.
export function BlogDoc({ eyebrow, name, role, text, chips, book, more, service, slug, lang, bookHref }: { eyebrow: string; name: string; role: string; text: string; chips: string[]; book: string; more: string; service: string; slug: string; lang: "es" | "en" | "fr" | "it" | "de"; bookHref: string }) {
  return (
    <InView className="bb-doc">
      <div className="bb-doc__photo">
        <span className="bb-doc__halo" aria-hidden="true" />
        <Image src="/brand/doctora-hd.png" alt={name} width={640} height={1062} sizes="(max-width: 640px) 50vw, 240px" />
      </div>
      <div className="bb-doc__body">
        <p className="bb-doc__eyebrow">{eyebrow}</p>
        <h3>{name}</h3>
        <p className="bb-doc__role">{role}</p>
        <p className="bb-doc__text">{text}</p>
        <ul className="bb-doc__chips">
          {chips.map((c, k) => (
            <li key={c} style={{ "--k": k } as React.CSSProperties}>
              {c}
            </li>
          ))}
        </ul>
        <div className="bb-doc__ctas">
          <Link className="btn btn--gold btn--sm h5-btn-shine" href={bookHref}>
            {book}
          </Link>
          <Link className="bb-doc__more" href={`/${lang}/servicios/${service}/${slug}`}>
            {more} →
          </Link>
        </div>
      </div>
    </InView>
  );
}

// Implante personalizado (subperióstico a medida). Dos ilustraciones animadas:
// "arch"    → arcada vista desde arriba: tomografía (barrido) → estructura de titanio que se dibuja → pilares → prótesis fija.
// "compare" → corte del hueso: con hueso suficiente (implante convencional) frente a poco hueso (implante personalizado).
type CiLabel = { t: string; s?: string };
const ARCH = "M40 224 C40 96 70 44 116 44 C162 44 192 96 192 224";
const POSTS: [number, number][] = [
  [57, 95],
  [102, 46],
  [130, 46],
  [175, 95],
];

export function BlogCustomImplant({ kind, labels, caption }: { kind: "arch" | "compare"; labels: CiLabel[]; caption: string }) {
  if (kind === "compare") return <BlogCiCompare labels={labels} caption={caption} />;
  const items = [
    { x: 108, y: 34, ly: 40, d: 3.4 },
    { x: 175, y: 95, ly: 100, d: 2.6 },
    { x: 190, y: 150, ly: 154, d: 1.8 },
    { x: 209, y: 200, ly: 206, d: 0.6 },
  ];
  return (
    <InView className="bb-ci">
      <svg viewBox="0 0 360 250" role="img" aria-label={`${caption} ${labels.map((l) => l.t).join(", ")}`}>
        <defs>
          <clipPath id="bbCiScan">
            <rect x="10" y="20" width="210" height="220" />
          </clipPath>
          {/* la prótesis cubre solo la mitad izquierda, para que se vean la estructura y los pilares */}
          <clipPath id="bbCiHalf">
            <rect x="0" y="0" width="118" height="250" />
          </clipPath>
        </defs>
        {/* hueso visto desde arriba */}
        <g className="bb-ci__in" style={{ "--d": 0 } as React.CSSProperties}>
          <path d={ARCH} fill="none" stroke="#d9cbb2" strokeWidth="40" strokeLinecap="round" />
          <path d={ARCH} fill="none" stroke="#f1e9db" strokeWidth="34" strokeLinecap="round" />
          <path d={ARCH} fill="none" stroke="#e3d6bf" strokeWidth="2" strokeDasharray="1 9" strokeLinecap="round" />
        </g>
        {/* barrido de la tomografía */}
        <g clipPath="url(#bbCiScan)">
          <rect className="bb-ci__scan" x="10" y="18" width="210" height="3" fill="#be9d61" opacity="0.8" />
        </g>
        {/* estructura de titanio a medida: rieles que se dibujan y travesaños */}
        <path className="bb-ci__rail" d={ARCH} pathLength={1} fill="none" stroke="#7f8a90" strokeWidth="22" strokeLinecap="round" />
        <path className="bb-ci__rail" d={ARCH} pathLength={1} fill="none" stroke="#f1e9db" strokeWidth="17" strokeLinecap="round" />
        <path className="bb-ci__rungs" d={ARCH} fill="none" stroke="#97a2a8" strokeWidth="17" strokeDasharray="2.4 7" />
        {/* pilares */}
        {POSTS.map(([x, y], k) => (
          <g key={k} className="bb-ci__post" style={{ "--k": k } as React.CSSProperties}>
            <circle cx={x} cy={y} r="7.5" fill="#d5dbde" stroke="#5f6a70" strokeWidth="1.6" />
            <circle cx={x} cy={y} r="2.6" fill="#5f6a70" />
          </g>
        ))}
        {/* prótesis fija */}
        <g className="bb-ci__pros" clipPath="url(#bbCiHalf)">
          <path d={ARCH} fill="none" stroke="#e7a69d" strokeWidth="42" strokeLinecap="round" opacity="0.55" />
          <path d={ARCH} fill="none" stroke="#ffffff" strokeWidth="30" strokeLinecap="round" />
          <path d={ARCH} fill="none" stroke="#d9d4cc" strokeWidth="30" strokeDasharray="1.2 15" />
        </g>
        {/* etiquetas */}
        {items.map((it, i) =>
          labels[i] ? (
            <g key={i} style={{ "--d": it.d } as React.CSSProperties}>
              <path className="bb-ci__lead" d={`M${it.x} ${it.y} L 214 ${it.ly} H230`} pathLength={1} fill="none" stroke="#be9d61" strokeWidth="1.2" />
              <circle className="bb-ci__lab" cx={it.x} cy={it.y} r="2.6" fill="#be9d61" />
              <text className="bb-ci__lab" x="236" y={it.ly - 2} fontSize="12.5" fontWeight="600" fill="#253035">
                {labels[i].t}
              </text>
              {labels[i].s && (
                <text className="bb-ci__lab" x="236" y={it.ly + 12} fontSize="10" fill="#6b6457">
                  {labels[i].s}
                </text>
              )}
            </g>
          ) : null,
        )}
      </svg>
      <figcaption className="bb-ci__cap">{caption}</figcaption>
    </InView>
  );
}

function BlogCiCompare({ labels, caption }: { labels: CiLabel[]; caption: string }) {
  const bone = (x: number, top: number) => (
    <>
      <rect x={x} y={top} width="150" height={196 - top} rx="10" fill="#f1e9db" stroke="#d9cbb2" strokeWidth="2" />
      {Array.from({ length: Math.floor((196 - top - 12) / 16) }).map((_, r) =>
        [18, 52, 86, 120].map((dx, c) => <circle key={`${r}-${c}`} cx={x + dx + (r % 2) * 14} cy={top + 14 + r * 16} r="2.4" fill="#e3d6bf" />),
      )}
    </>
  );
  const tooth = (x: number, y: number) => (
    <path d={`M${x - 22} ${y + 34} C${x - 26} ${y + 10}, ${x - 18} ${y}, ${x} ${y} C${x + 18} ${y}, ${x + 26} ${y + 10}, ${x + 22} ${y + 34} Z`} fill="#fff" stroke="#d9d4cc" strokeWidth="2" />
  );
  return (
    <InView className="bb-ci bb-ci--cmp">
      <svg viewBox="0 0 360 236" role="img" aria-label={`${labels.map((l) => `${l.t}: ${l.s ?? ""}`).join(". ")}`}>
        {/* izquierda: hueso suficiente + implante convencional */}
        <g className="bb-ci__in" style={{ "--d": 0 } as React.CSSProperties}>
          {bone(10, 74)}
          <rect x="10" y="62" width="150" height="16" rx="8" fill="#e7a69d" />
        </g>
        <g className="bb-ci__screw">
          <rect x="76" y="84" width="18" height="78" rx="6" fill="#a7b1b6" stroke="#5f6a70" strokeWidth="1.6" />
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <path key={k} d={`M74 ${96 + k * 11} H96`} stroke="#5f6a70" strokeWidth="1.6" />
          ))}
          <rect x="79" y="56" width="12" height="28" rx="3" fill="#d5dbde" stroke="#5f6a70" strokeWidth="1.4" />
        </g>
        <g className="bb-ci__crown">{tooth(85, 22)}</g>
        {/* derecha: poco hueso + estructura a medida */}
        <g className="bb-ci__in" style={{ "--d": 0.3 } as React.CSSProperties}>
          <rect x="200" y="74" width="150" height="78" rx="10" fill="none" stroke="#c9b99c" strokeWidth="1.5" strokeDasharray="4 5" />
          {bone(200, 152)}
        </g>
        <path className="bb-ci__plate" d="M206 160 Q206 151 216 151 H334 Q344 151 344 160" pathLength={1} fill="none" stroke="#7f8a90" strokeWidth="5" strokeLinecap="round" />
        <g className="bb-ci__in" style={{ "--d": 0.3 } as React.CSSProperties}>
          <rect x="200" y="138" width="150" height="16" rx="8" fill="#e7a69d" opacity="0.78" />
        </g>
        <g className="bb-ci__post2">
          <circle cx="222" cy="166" r="3" fill="#5f6a70" />
          <circle cx="328" cy="166" r="3" fill="#5f6a70" />
          <rect x="269" y="70" width="12" height="82" rx="3" fill="#d5dbde" stroke="#5f6a70" strokeWidth="1.4" />
        </g>
        <g className="bb-ci__crown2">{tooth(275, 36)}</g>
        {/* rótulos */}
        <text className="bb-ci__lab" x="85" y="222" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#253035" style={{ "--d": 1.6 } as React.CSSProperties}>
          {labels[0]?.t}
        </text>
        <text className="bb-ci__lab" x="275" y="222" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#253035" style={{ "--d": 3.2 } as React.CSSProperties}>
          {labels[1]?.t}
        </text>
        <text className="bb-ci__lab" x="318" y="112" textAnchor="middle" fontSize="10" fill="#8a7d63" style={{ "--d": 1.0 } as React.CSSProperties}>
          {labels[2]?.t}
        </text>
      </svg>
      <div className="bb-ci__legend">
        <p>
          <strong>{labels[0]?.t}:</strong> {labels[0]?.s}
        </p>
        <p>
          <strong>{labels[1]?.t}:</strong> {labels[1]?.s}
        </p>
      </div>
      <figcaption className="bb-ci__cap">{caption}</figcaption>
    </InView>
  );
}

// Recuperación en un vistazo: camino de momentos con una línea dorada que avanza, cuidados que se marcan ✓
// y, opcional, un dato destacado (p. ej. supervivencia) que aparece al final.
const REC_ICONS = [
  "M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z M9 12l2 2 4-4", // protección
  "M5 19c0-8 5-13 14-14 0 9-5 14-13 14z M5 19l8-8", // mejora
  "M4 6h16v14H4z M4 10h16 M8 4v4 M16 4v4 M9 15l2 2 4-4", // control
  "M8 4.5c-2.3 0-3.8 1.7-3.8 4.2 0 2.1.9 3.6 1.3 6.2.3 2.1.6 5.1 2.1 5.1 1.3 0 1.5-3 2.1-4.6.3-.8.7-1.3 1.3-1.3h1.6c.6 0 1 .5 1.3 1.3.6 1.6.8 4.6 2.1 4.6 1.5 0 1.8-3 2.1-5.1.4-2.6 1.3-4.1 1.3-6.2 0-2.5-1.5-4.2-3.8-4.2-1.7 0-2.4 1-4 1s-2.3-1-4-1z", // diente
  "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z", // brillo (piel)
];
export function BlogRecovery({ steps, care, careTitle, stat, icons }: { steps: Pair[]; care: string[]; careTitle: string; stat?: { n: string; t: string; note?: string }; icons?: number[] }) {
  return (
    <InView className="bb-rec">
      <ol className="bb-rec__path">
        {steps.map((s, i) => (
          <li key={s.t} style={{ "--i": i } as React.CSSProperties}>
            <span className="bb-rec__ico" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d={REC_ICONS[icons?.[i] ?? i % 4]} />
              </svg>
            </span>
            <strong>{s.t}</strong>
            <small>{s.d}</small>
          </li>
        ))}
      </ol>
      <p className="bb-rec__label">{careTitle}</p>
      <ul className="bb-rec__care">
        {care.map((c, i) => (
          <li key={c} style={{ "--i": i } as React.CSSProperties}>
            <span className="bb-rec__chk" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" pathLength={1} />
              </svg>
            </span>
            {c}
          </li>
        ))}
      </ul>
      {stat && (
        <div className="bb-rec__stat">
          <div className="bb-rec__num">
            <span>{stat.n}</span>
            <strong>{stat.t}</strong>
          </div>
          {stat.note && <p>{stat.note}</p>}
        </div>
      )}
    </InView>
  );
}

// Plan «Manchas y ojeras» en un rostro: ciclo de ~14 s que se repite mientras está en pantalla.
// 1) manchas (melasma) y ojeras visibles → 2) sesiones de PRP (puntos dorados) y las manchas se aclaran
// → 3) relleno de ojeras (hilo dorado) y la sombra desaparece → 4) resultado.
export function BlogSkinPlan({ phases, legend, caption }: { phases: string[]; legend: string[]; caption: string }) {
  const crescent = (x: number) => `M${x} 175.5 Q${x + 10} 189 ${x + 20} 175.5 Q${x + 10} 181 ${x} 175.5Z`;
  return (
    <InView className="bb-sp">
      <div className="bb-sp__face">
        <div className="bb-sp__phase" aria-hidden="true">
          {phases.map((p, k) => (
            <span key={p} style={{ "--k": k } as React.CSSProperties}>
              {p}
            </span>
          ))}
        </div>
        <div className="bb-sp__stage">
          <PlanFace layers={[{ kind: "prpfac", on: [0] }, { kind: "filler", on: [0] }]} label={caption} combined />
          <svg className="bb-sp__over" viewBox="34 84 168 240" aria-hidden="true">
            <defs>
              <filter id="bbspBlur" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="2.6" />
              </filter>
              <filter id="bbspBlur2" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="1.4" />
              </filter>
            </defs>
            <g className="bb-sp__spots" fill="#9a6a45" filter="url(#bbspBlur)">
              <ellipse cx="112" cy="136" rx="13" ry="5" />
              <ellipse cx="128" cy="139" rx="7" ry="3.5" />
              <ellipse cx="72" cy="204" rx="11" ry="8" />
              <ellipse cx="82" cy="215" rx="6" ry="4" />
              <ellipse cx="164" cy="204" rx="11" ry="8" />
              <ellipse cx="154" cy="215" rx="6" ry="4" />
              <ellipse cx="118" cy="224" rx="9" ry="2.6" />
            </g>
            <g className="bb-sp__circles" fill="#5e4b5c" filter="url(#bbspBlur2)">
              <path d={crescent(82)} />
              <path d={crescent(134)} />
            </g>
          </svg>
        </div>
      </div>
      <div className="bb-sp__legend">
        <ol>
          {legend.map((z, k) => (
            <li key={z} style={{ "--k": k } as React.CSSProperties}>
              <span>{k + 1}</span>
              {z}
            </li>
          ))}
        </ol>
        <figcaption>{caption}</figcaption>
      </div>
    </InView>
  );
}

// Los 3 tipos de ojeras: un ojo de cerca por tarjeta; la sombra aparece al entrar en pantalla
// y debajo, «Lo que ayuda».
export type EyeType = { t: string; s: string; help: string };
const EYE_KIND = ["pig", "vas", "str"] as const;
export function BlogEyes({ items, helpLabel }: { items: EyeType[]; helpLabel: string }) {
  return (
    <InView as="ul" className="bb-eyes">
      {items.map((it, i) => (
        <li key={it.t} className={`bb-eyes__card bb-eyes__card--${EYE_KIND[i % 3]}`} style={{ "--i": i } as React.CSSProperties}>
          <svg viewBox="0 0 140 76" aria-hidden="true">
            <defs>
              <filter id={`bbeye${i}`} x="-40%" y="-80%" width="180%" height="260%">
                <feGaussianBlur stdDeviation={i === 2 ? 2.2 : 3} />
              </filter>
            </defs>
            <rect width="140" height="76" rx="14" fill="#f3e7d6" />
            {/* sombra según el tipo */}
            <g className="bb-eyes__shade" filter={`url(#bbeye${i})`}>
              {i === 2 ? (
                <path d="M34 47 C 52 62, 88 62, 106 47" fill="none" stroke="#7b6a5c" strokeWidth="7" strokeLinecap="round" />
              ) : (
                <path d="M30 44 C 48 66, 92 66, 110 44 C 92 54, 48 54, 30 44 Z" fill={i === 0 ? "#8f5f3c" : "#6d5f8c"} />
              )}
            </g>
            {i === 1 && (
              <g className="bb-eyes__veins" fill="none" stroke="#7e74ad" strokeWidth="0.9" strokeLinecap="round">
                <path d="M46 52 q 6 3 10 1 q 4 -2 8 1" />
                <path d="M74 53 q 5 2 9 0 q 4 -2 8 1" />
              </g>
            )}
            {i === 2 && <path className="bb-eyes__groove" d="M40 49 C 56 58, 84 58, 100 49" fill="none" stroke="#5c4c40" strokeWidth="1.1" strokeLinecap="round" />}
            {/* ojo */}
            <path d="M28 38 C 46 18, 94 18, 112 38 C 94 50, 46 50, 28 38 Z" fill="#fff" stroke="#253035" strokeWidth="1.8" />
            <circle cx="70" cy="36" r="9" fill="#4a3a2e" />
            <circle cx="70" cy="36" r="4" fill="#1c2529" />
            <circle cx="73" cy="33" r="1.8" fill="#fff" />
            <path d="M28 38 C 46 18, 94 18, 112 38" fill="none" stroke="#253035" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M32 24 C 50 10, 90 10, 108 24" fill="none" stroke="#2e3b41" strokeWidth="2.2" strokeLinecap="round" opacity="0.55" />
          </svg>
          <strong>{it.t}</strong>
          <p>{it.s}</p>
          <p className="bb-eyes__help">
            <span>{helpLabel}</span>
            {it.help}
          </p>
        </li>
      ))}
    </InView>
  );
}

// Irrigador dental: corte de dos dientes con la encía; la boquilla entra, el chorro a pulsos
// arrastra los restos entre los dientes, la encía se desinflama y queda el brillo. Ciclo de 10 s.
export function BlogIrrigator({ legend, caption }: { legend: string[]; caption: string }) {
  const crown = (x: number) => `M${x} 122 C${x - 2} 92 ${x - 2} 62 ${x + 8} 46 C${x + 18} 30 ${x + 62} 30 ${x + 72} 46 C${x + 82} 62 ${x + 82} 92 ${x + 80} 122 Z`;
  return (
    <InView className="bb-irr">
      <figure className="bb-irr__fig">
        <svg viewBox="40 14 260 150" role="img" aria-label={caption}>
          <defs>
            <filter id="bbIrrBlur" x="-20%" y="-80%" width="140%" height="260%">
              <feGaussianBlur stdDeviation="2.4" />
            </filter>
            <linearGradient id="bbIrrTooth" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="1" stopColor="#efe8dc" />
            </linearGradient>
          </defs>
          <path d={crown(72)} fill="url(#bbIrrTooth)" stroke="#d8c39b" strokeWidth="1.6" />
          <path d={crown(170)} fill="url(#bbIrrTooth)" stroke="#d8c39b" strokeWidth="1.6" />
          {/* placa en el borde de la encía y entre los dientes */}
          <g className="bb-irr__debris" fill="#d6b65a">
            {[
              [158, 104, 5, 4],
              [166, 110, 4, 3],
              [152, 114, 4, 3],
              [138, 118, 5, 2.6],
              [184, 118, 5, 2.6],
              [161, 96, 3, 2.6],
            ].map(([cx, cy, rx, ry], k) => (
              <ellipse key={k} cx={cx} cy={cy} rx={rx} ry={ry} style={{ "--k": k } as React.CSSProperties} />
            ))}
          </g>
          {/* encía con la papila entre los dientes */}
          <path d="M44 124 Q100 112 140 118 Q154 120 161 104 Q168 120 182 118 Q222 112 296 124 L296 210 L44 210 Z" fill="#e9a5a0" />
          <path className="bb-irr__inflam" d="M112 121 Q136 115 150 116 Q156 112 161 106 Q166 112 172 116 Q186 115 210 121" fill="none" stroke="#d1544b" strokeWidth="9" strokeLinecap="round" filter="url(#bbIrrBlur)" />
          <path d="M44 150 Q170 136 296 150" fill="none" stroke="#d98d87" strokeWidth="1.2" opacity=".6" />
          {/* boquilla y chorro */}
          <g className="bb-irr__tool">
            <path d="M300 2 L214 70" stroke="#253035" strokeWidth="16" strokeLinecap="round" />
            <path d="M218 67 L184 92" stroke="#f8f6f2" strokeWidth="6" strokeLinecap="round" />
            <path d="M218 67 L184 92" stroke="#be9d61" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity=".8" />
            <circle cx="262" cy="32" r="3.4" fill="#be9d61" />
            <path className="bb-irr__jet" d="M183 93 L162 106" stroke="#7cc3e6" strokeWidth="4" strokeLinecap="round" strokeDasharray="5 5" />
          </g>
          <g className="bb-irr__drops" fill="#7cc3e6">
            <circle cx="150" cy="100" r="2" style={{ "--k": 0 } as React.CSSProperties} />
            <circle cx="172" cy="98" r="1.6" style={{ "--k": 1 } as React.CSSProperties} />
            <circle cx="146" cy="108" r="1.4" style={{ "--k": 2 } as React.CSSProperties} />
          </g>
          <g className="bb-irr__shine" fill="#be9d61">
            <path d="M104 52 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" style={{ "--k": 0 } as React.CSSProperties} />
            <path d="M226 58 l2.4 5.6 5.6 2.4 -5.6 2.4 -2.4 5.6 -2.4 -5.6 -5.6 -2.4 5.6 -2.4z" style={{ "--k": 1 } as React.CSSProperties} />
          </g>
        </svg>
      </figure>
      <div className="bb-irr__legend">
        <ol>
          {legend.map((z, k) => (
            <li key={z} style={{ "--k": k } as React.CSSProperties}>
              <span>{k + 1}</span>
              {z}
            </li>
          ))}
        </ol>
        <figcaption>{caption}</figcaption>
      </div>
    </InView>
  );
}

// Portátil o de sobremesa: dos tarjetas con su dibujo; la recomendada lleva una etiqueta.
type VsSide = { t: string; s: string; items: string[]; badge?: string; con?: string };
export function BlogVs({ a, b }: { a: VsSide; b: VsSide }) {
  const icon = (kind: "hand" | "desk") =>
    kind === "hand" ? (
      <svg viewBox="0 0 60 80" aria-hidden="true">
        <rect x="20" y="30" width="20" height="44" rx="9" fill="#253035" />
        <rect x="22" y="52" width="16" height="18" rx="6" fill="#7cc3e6" opacity=".55" />
        <path d="M30 30 L30 12" stroke="#f8f6f2" strokeWidth="4" strokeLinecap="round" />
        <path d="M30 30 L30 12" stroke="#be9d61" strokeWidth="1" fill="none" />
        <circle cx="30" cy="40" r="2.6" fill="#be9d61" />
        <path className="bb-vs__jet" d="M30 10 L30 2" stroke="#7cc3e6" strokeWidth="3" strokeLinecap="round" strokeDasharray="3 3" />
      </svg>
    ) : (
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <rect x="8" y="40" width="40" height="34" rx="7" fill="#253035" />
        <rect x="12" y="18" width="32" height="24" rx="5" fill="#7cc3e6" opacity=".5" />
        <circle cx="28" cy="58" r="4" fill="#be9d61" />
        <path d="M48 62 C60 62 62 50 62 40" stroke="#9aa5aa" strokeWidth="2" fill="none" />
        <rect x="57" y="22" width="10" height="20" rx="4" fill="#253035" />
        <path d="M62 22 L62 10" stroke="#f8f6f2" strokeWidth="3" strokeLinecap="round" />
        <path className="bb-vs__jet" d="M62 8 L62 2" stroke="#7cc3e6" strokeWidth="3" strokeLinecap="round" strokeDasharray="3 3" />
      </svg>
    );
  return (
    <InView className="bb-vs">
      {([a, b] as VsSide[]).map((x, k) => (
        <div key={x.t} className={`bb-vs__card${x.badge ? " is-pick" : ""}`} style={{ "--k": k } as React.CSSProperties}>
          {x.badge && <span className="bb-vs__badge">{x.badge}</span>}
          <div className="bb-vs__ic">{icon(k === 0 ? "hand" : "desk")}</div>
          <h3 className="bb-vs__t">{x.t}</h3>
          <p className="bb-vs__s">{x.s}</p>
          <ul>
            {x.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
            {x.con && <li className="is-con">{x.con}</li>}
          </ul>
        </div>
      ))}
    </InView>
  );
}
