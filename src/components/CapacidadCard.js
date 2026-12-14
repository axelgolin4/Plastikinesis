import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ruta } from "@/data/content";

// Tarjeta de capacidad: foto, nombre, resumen y los materiales con los que trabajamos.
export default function CapacidadCard({ lang, ui, capacidad, materialesLabel }) {
  return (
    <Link
      href={ruta(lang, `/capacidades/${capacidad.slug}`)}
      className="group flex flex-col overflow-hidden rounded-3xl bg-tarjeta ring-1 ring-borde transition-[box-shadow,transform] duration-200 ease-out hover:-translate-y-1 hover:shadow-[0_24px_40px_-24px_rgba(25,27,39,0.35)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={capacidad.foto}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-7">
        <h3 className="font-display text-2xl font-semibold leading-snug text-texto">{capacidad.titulo}</h3>
        <p className="mt-3 leading-relaxed text-texto-2">{capacidad.resumen}</p>
        {materialesLabel && <p className="mt-5 text-sm font-semibold text-texto">{materialesLabel}</p>}
        <ul className="mt-2 flex flex-wrap gap-2">
          {capacidad.materiales.map((m) => (
            <li key={m} className="rounded-full bg-superficie px-3 py-1 text-sm text-texto-2 ring-1 ring-borde">
              {m}
            </li>
          ))}
        </ul>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-6 font-semibold text-enlace">
          {ui.verCapacidad} <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
