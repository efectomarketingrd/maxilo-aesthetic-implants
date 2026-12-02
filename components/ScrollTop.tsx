"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Posición del scroll (2 dic 2026, Omar): TODAS las páginas se presentan arriba,
// al cargar, recargar, pulsar un enlace (también a la misma página) y al volver con "atrás/adelante".
// Solo los enlaces a una sección con # van a esa sección.
// El navegador NO restaura el scroll por su cuenta (scrollRestoration = "manual", script en el layout).
export default function ScrollTop() {
  const pathname = usePathname();

  useEffect(() => {
    try {
      history.scrollRestoration = "manual";
    } catch {}
    const top = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    // Enlace a la misma página en la que ya está (p. ej. "Inicio" estando en el inicio).
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || a.target === "_blank") return;
      const href = a.getAttribute("href");
      if (!href || href.includes("#")) return;
      try {
        const u = new URL(href, location.href);
        if (u.origin === location.origin && u.pathname === location.pathname) {
          // Next.js mueve el scroll después del clic: repetir hasta que termine.
          top();
          [60, 200, 450].forEach((ms) => setTimeout(top, ms));
        }
      } catch {}
    };
    // Atrás/adelante entre páginas, y páginas que el navegador devuelve desde su caché (bfcache).
    const onPop = () => {
      if (!location.hash) setTimeout(top, 0);
    };
    const onShow = (e: PageTransitionEvent) => {
      if (e.persisted && !location.hash) top();
    };
    document.addEventListener("click", onClick);
    window.addEventListener("popstate", onPop);
    window.addEventListener("pageshow", onShow);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("pageshow", onShow);
    };
  }, []);

  useEffect(() => {
    if (window.location.hash) return;
    const go = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    go();
    // Repetir tras el pintado: el menú móvil libera el bloqueo del body y Next.js ajusta el scroll después.
    const raf = requestAnimationFrame(go);
    const t1 = setTimeout(go, 120);
    const t2 = setTimeout(go, 400);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [pathname]);

  return null;
}
