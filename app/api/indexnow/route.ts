import sitemap from "@/app/sitemap";
import { site } from "@/lib/site";

// IndexNow (Bing, Yandex, Seznam, Naver…): avisa de golpe de todas las direcciones del sitemap.
// Llamar con POST a /api/indexnow después de publicar cambios importantes.
// La clave es pública por diseño (archivo /<clave>.txt en public/).
const INDEXNOW_KEY = "6819606d99416283b5788a27f932c47b";

export async function POST() {
  const host = new URL(site.url).host;
  const urlList = sitemap().map((e) => e.url);
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key: INDEXNOW_KEY, keyLocation: `${site.url}/${INDEXNOW_KEY}.txt`, urlList }),
  });
  return Response.json({ status: res.status, sent: urlList.length });
}
