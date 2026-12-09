"use client";

// Ficha «Antes de su consulta» en «Mi cita» (9 dic 2026): fecha de nacimiento, ciudad/sector, condiciones de salud
// y permiso para promociones. Se envía a /api/ficha, que completa la fila de la solicitud en la hoja del centro.
// No se pide cédula ni pasaporte (se piden en recepción).
import { useEffect, useState } from "react";
import type { Dict } from "@/lib/content";
import type { Locale } from "@/lib/site";

type Pre = Dict["booking"]["cita"]["pre"];

export default function PreVisitForm({ id, name, lang, k, mkt, mktNote }: { id: string; name: string; lang: Locale; k: Pre; mkt: string; mktNote: string }) {
  const [birth, setBirth] = useState("");
  const [address, setAddress] = useState("");
  const [health, setHealth] = useState<"" | "si" | "no">("");
  const [detail, setDetail] = useState("");
  const [promo, setPromo] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [nudge, setNudge] = useState(false);
  const key = `ficha-${id}`;

  useEffect(() => {
    try {
      if (localStorage.getItem(key)) setState("sent");
    } catch {}
  }, [key]);

  const today = new Date().toISOString().slice(0, 10);
  const minor = (() => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(birth)) return false;
    const [y, m, d] = birth.split("-").map(Number);
    const now = new Date();
    let a = now.getFullYear() - y;
    if (now.getMonth() + 1 < m || (now.getMonth() + 1 === m && now.getDate() < d)) a--;
    return a < 18;
  })();

  async function send() {
    if (!health) {
      setNudge(true);
      return;
    }
    setState("sending");
    try {
      const r = await fetch("/api/ficha", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, name, birth, address, health, healthDetail: health === "si" ? detail : "", marketing: promo && !minor, lang }),
      });
      if (!r.ok) throw new Error();
      setState("sent");
      try {
        localStorage.setItem(key, "1");
      } catch {}
    } catch {
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div className="mc-card pv pv--done" role="status">
        <span className="pv__ok" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <div>
          <p className="pv__t">{k.sent}</p>
          <p className="pv__note">{k.sentNote}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mc-card pv">
      <p className="pv__eyebrow">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 4h6v3H9zM7 5.5H5.5v15h13v-15H17M8.5 11h7M8.5 14.5h7M8.5 18h4" />
        </svg>
        {k.t}
      </p>
      <p className="pv__intro">{k.intro}</p>
      <div className="fields pv__fields">
        <label className="field">
          <span>
            {k.birth} <em className="field__opt">({k.optional})</em>
          </span>
          <input type="date" value={birth} onChange={(e) => setBirth(e.target.value)} min="1900-01-01" max={today} autoComplete="bday" />
        </label>
        <label className="field">
          <span>
            {k.address} <em className="field__opt">({k.optional})</em>
          </span>
          <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder={k.addressPh} autoComplete="address-level2" />
        </label>
        <div className={`pv__q ${nudge && !health ? "is-err" : ""}`} role="radiogroup" aria-label={k.healthQ}>
          <p>{k.healthQ} *</p>
          <div className="pv__yn">
            {(["si", "no"] as const).map((v) => (
              <button type="button" role="radio" aria-checked={health === v} key={v} className={health === v ? "is-on" : ""} onClick={() => setHealth(v)}>
                {v === "si" ? k.yes : k.no}
              </button>
            ))}
          </div>
        </div>
        {health === "si" && (
          <label className="field pv__detail">
            <span>{k.healthD}</span>
            <textarea value={detail} onChange={(e) => setDetail(e.target.value)} rows={3} placeholder={k.healthPh} />
          </label>
        )}
        {!minor && (
          <label className={`bk2-mkt ${promo ? "is-on" : ""}`}>
            <input type="checkbox" checked={promo} onChange={(e) => setPromo(e.target.checked)} />
            <span>
              {mkt}
              <small>{mktNote}</small>
            </span>
          </label>
        )}
      </div>
      {nudge && !health && <p className="pv__err">{k.need}</p>}
      {state === "error" && <p className="pv__err">{k.error}</p>}
      <button type="button" className="btn btn--dark pv__send" onClick={send} disabled={state === "sending"}>
        {k.send}
      </button>
    </div>
  );
}
