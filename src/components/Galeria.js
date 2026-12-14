"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

// Galería de piezas: cuadrícula de fotos y visor a pantalla completa (flechas, Escape y deslizar en celular).
export default function Galeria({ fotos, ui, children }) {
  const [actual, setActual] = useState(null);
  const dialogo = useRef(null);
  const toque = useRef(null);

  const cerrar = useCallback(() => setActual(null), []);
  const mover = useCallback((paso) => setActual((i) => (i === null ? i : (i + paso + fotos.length) % fotos.length)), [fotos.length]);

  useEffect(() => {
    const d = dialogo.current;
    if (!d) return;
    if (actual !== null && !d.open) d.showModal();
    if (actual === null && d.open) d.close();
  }, [actual]);

  useEffect(() => {
    if (actual === null) return;
    const teclas = (e) => {
      if (e.key === "ArrowRight") mover(1);
      if (e.key === "ArrowLeft") mover(-1);
    };
    window.addEventListener("keydown", teclas);
    return () => window.removeEventListener("keydown", teclas);
  }, [actual, mover]);

  const foto = actual !== null ? fotos[actual] : null;

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {fotos.map((f, i) => (
          <li key={f.src}>
            <button
              type="button"
              onClick={() => setActual(i)}
              className="group relative block aspect-square w-full overflow-hidden rounded-3xl bg-superficie text-left"
              aria-label={`${ui.ampliar}: ${f.alt}`}
            >
              <Image
                src={f.src}
                alt={f.alt}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-petroleo/80 to-transparent p-3 pt-10 text-sm font-medium text-white sm:p-4 sm:pt-12">
                {f.alt}
              </span>
            </button>
          </li>
        ))}
        {children && <li>{children}</li>}
      </ul>

      <dialog
        ref={dialogo}
        onClose={cerrar}
        onClick={(e) => e.target === dialogo.current && cerrar()}
        onTouchStart={(e) => (toque.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (toque.current === null) return;
          const dx = e.changedTouches[0].clientX - toque.current;
          if (Math.abs(dx) > 50) mover(dx < 0 ? 1 : -1);
          toque.current = null;
        }}
        className="galeria-visor m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 backdrop:bg-petroleo/95"
        aria-label={foto?.alt}
      >
        {foto && (
          <div className="flex h-full flex-col items-center justify-center gap-4 p-4 sm:p-8" onClick={(e) => e.target === e.currentTarget && cerrar()}>
            <figure className="relative h-[75dvh] w-full max-w-5xl">
              <Image key={foto.src} src={foto.src} alt={foto.alt} fill sizes="100vw" className="galeria-foto object-contain" />
            </figure>
            <figcaption className="text-center text-white">
              <span className="font-display font-semibold">{foto.alt}</span>
              <span className="ml-3 text-sm tabular-nums text-grisaceo">
                {actual + 1} / {fotos.length}
              </span>
            </figcaption>
          </div>
        )}
        <button
          type="button"
          onClick={cerrar}
          className="absolute right-4 top-4 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white transition-[background-color,transform] duration-150 hover:bg-white/20 active:scale-[0.95]"
          aria-label={ui.cerrar}
        >
          <X size={24} />
        </button>
        <button
          type="button"
          onClick={() => mover(-1)}
          className="absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition-[background-color,transform] duration-150 hover:bg-white/20 active:scale-[0.95] sm:left-6"
          aria-label={ui.anterior}
        >
          <ChevronLeft size={26} />
        </button>
        <button
          type="button"
          onClick={() => mover(1)}
          className="absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition-[background-color,transform] duration-150 hover:bg-white/20 active:scale-[0.95] sm:right-6"
          aria-label={ui.siguiente}
        >
          <ChevronRight size={26} />
        </button>
      </dialog>
    </>
  );
}
