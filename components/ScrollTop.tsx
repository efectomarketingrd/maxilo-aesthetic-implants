"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

// Posición del scroll:
// - Al cargar, al recargar o al pulsar un enlace: siempre arriba (salvo enlaces a una sección con #).
// - Con el botón "atrás/adelante" del navegador: vuelve a donde estaba el visitante en esa página.
// El navegador NO restaura el scroll por su cuenta (scrollRestoration = "manual", ver ScrollReset en el layout),
// porque al recargar dejaba la página a mitad de camino.
const KEY = "mx_scroll";

function saved(): Record<string, number> {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
}

export default function ScrollTop() {
  const pathname = usePathname();
  const fromHistory = useRef(false);

  useEffect(() => {
    try {
      history.scrollRestoration = "manual";
    } catch {}
    const onPop = () => {
      fromHistory.current = true;
    };
    let t: ReturnType<typeof setTimeout> | undefined;
    const onScroll = () => {
      clearTimeout(t);
      t = setTimeout(() => {
        try {
          const s = saved();
          s[location.pathname] = Math.round(window.scrollY);
          sessionStorage.setItem(KEY, JSON.stringify(s));
        } catch {}
      }, 150);
    };
    // Enlace a la misma página en la que ya está (p. ej. "Inicio" estando en el inicio): subir arriba.
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || a.target === "_blank") return;
      const href = a.getAttribute("href");
      if (!href || href.includes("#")) return;
      try {
        const u = new URL(href, location.href);
        if (u.origin === location.origin && u.pathname === location.pathname) {
          window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
        }
      } catch {}
    };
    window.addEventListener("popstate", onPop);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick);
    return () => {
      clearTimeout(t);
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    if (window.location.hash) return;
    const top = fromHistory.current ? saved()[pathname] ?? 0 : 0;
    fromHistory.current = false;
    const go = () => window.scrollTo({ top, left: 0, behavior: "instant" as ScrollBehavior });
    go();
    // Repetir tras el primer pintado: el menú móvil libera el bloqueo del body y Next.js ajusta el scroll después.
    const raf = requestAnimationFrame(go);
    const t = setTimeout(go, 120);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
    };
  }, [pathname]);

  return null;
}
