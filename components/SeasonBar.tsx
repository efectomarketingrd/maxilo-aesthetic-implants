"use client";
import { useEffect, useState } from "react";

// Franja de temporada (Navidad 2026). Solo en la portada, encima de la cabecera.
// Se muestra del 1 de diciembre al 15 de enero (hora de Santo Domingo) y luego desaparece sola:
// la comprobación es en el navegador, así no hace falta volver a publicar la web para quitarla.
const START = Date.parse("2026-12-01T00:00:00-04:00");
const END = Date.parse("2027-01-16T00:00:00-04:00");

function Spark({ className }: { className: string }) {
  return (
    <svg className={`season-bar__spark ${className}`} viewBox="0 0 20 20" aria-hidden="true">
      <path d="M10 0 L12 8 L20 10 L12 12 L10 20 L8 12 L0 10 L8 8 Z" fill="currentColor" />
    </svg>
  );
}

export default function SeasonBar({ label, short, text }: { label: string; short: string; text: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const now = Date.now();
    setShow(now >= START && now < END);
  }, []);
  if (!show) return null;
  return (
    <div className="season-bar" role="note">
      <div className="container season-bar__in">
        <Spark className="s1" />
        <p>
          <strong>{label}</strong>
          <span className="season-bar__dot" aria-hidden="true">·</span>
          <span className="season-bar__text">{text}</span>
          <span className="season-bar__short">{short}</span>
        </p>
        <Spark className="s2" />
      </div>
    </div>
  );
}
