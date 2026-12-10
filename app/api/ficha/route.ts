// Ficha «Antes de su consulta» (página «Mi cita»): se reenvía al Apps Script del centro, que completa la fila
// de la solicitud en la hoja «Pacientes de la web» (por el código de la solicitud). Los datos de salud solo
// van a esa hoja privada: nunca al calendario, al correo ni a la lista de marketing.
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const hits = new Map<string, number[]>();
const LIMIT = 5;
const WINDOW = 10 * 60 * 1000;

const str = (v: unknown, max = 300) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  const url = process.env.BOOKING_HOOK_URL;
  const token = process.env.BOOKING_HOOK_TOKEN;
  if (!url || !token) return NextResponse.json({ ok: false, error: "config" }, { status: 503 });

  let d: Record<string, unknown>;
  try {
    d = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  if (str(d.website)) return NextResponse.json({ ok: true });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "?";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  if (recent.length >= LIMIT) return NextResponse.json({ ok: false, error: "rate" }, { status: 429 });
  hits.set(ip, [...recent, now]);

  const health = str(d.health, 3);
  const payload = {
    token,
    action: "ficha",
    id: str(d.id, 12).replace(/[^a-z0-9]/g, ""),
    name: str(d.name, 120),
    birth: /^\d{4}-\d{2}-\d{2}$/.test(str(d.birth, 10)) ? str(d.birth, 10) : "",
    address: str(d.address, 200),
    health: health === "si" || health === "no" ? health : "",
    healthDetail: str(d.healthDetail, 1000),
    marketing: d.marketing === true,
    lang: ["es", "en", "fr", "it", "de"].includes(str(d.lang, 2)) ? str(d.lang, 2) : "es",
  };
  if (!payload.id || !payload.health) return NextResponse.json({ ok: false }, { status: 400 });

  try {
    const r = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      redirect: "follow",
    });
    const text = await r.text();
    const ok = r.ok && /"ok"\s*:\s*true/.test(text);
    return NextResponse.json({ ok }, { status: ok ? 200 : 502 });
  } catch {
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
