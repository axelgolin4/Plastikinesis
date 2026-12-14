import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CapacidadCard from "@/components/CapacidadCard";
import CtaBanner from "@/components/CtaBanner";
import PageHeader from "@/components/PageHeader";
import { getContent, ruta } from "@/data/content";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const p = getContent(lang).capacidadesPagina;
  return { title: p.titulo, description: p.subtitulo };
}

export default async function CapacidadesPage({ params }) {
  const { lang } = await params;
  const c = getContent(lang);
  const p = c.capacidadesPagina;

  return (
    <>
      <PageHeader lang={lang} ui={c.ui} title={p.titulo} subtitle={p.subtitulo} crumbs={[{ label: c.ui.capacidades }]} />

      <section className="bg-banda py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-5 md:grid-cols-3">
            {c.capacidades.map((cap) => (
              <CapacidadCard key={cap.slug} lang={lang} ui={c.ui} capacidad={cap} materialesLabel={p.materiales} />
            ))}
          </div>
          <p className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-1 text-texto-2">
            {p.serviciosTexto}
            <Link href={ruta(lang, "/servicios")} className="inline-flex items-center gap-1.5 font-semibold text-enlace transition-[gap] hover:gap-2.5">
              {p.serviciosEnlace} <ArrowRight size={17} />
            </Link>
          </p>
        </div>
      </section>

      <CtaBanner c={c} />
    </>
  );
}
