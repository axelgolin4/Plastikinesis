import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import CapacidadCard from "@/components/CapacidadCard";
import ContactActions from "@/components/ContactActions";
import IndustriasMosaico from "@/components/IndustriasMosaico";
import PageHeader from "@/components/PageHeader";
import PiezasMosaico from "@/components/PiezasMosaico";
import { getContent, locales } from "@/data/content";

export function generateStaticParams() {
  return locales.flatMap((lang) => getContent(lang).capacidades.map((cap) => ({ lang, slug: cap.slug })));
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const cap = getContent(lang).capacidades.find((x) => x.slug === slug);
  return { title: cap?.titulo, description: cap?.resumen };
}

export default async function CapacidadPage({ params }) {
  const { lang, slug } = await params;
  const c = getContent(lang);
  const cap = c.capacidades.find((x) => x.slug === slug);
  if (!cap) notFound();

  const d = c.capacidadDetalle;
  const otras = c.capacidades.filter((x) => x.slug !== slug);

  return (
    <>
      <PageHeader
        lang={lang}
        ui={c.ui}
        title={cap.titulo}
        subtitle={cap.resumen}
        crumbs={[{ label: c.ui.capacidades, href: "/capacidades" }, { label: cap.titulo }]}
      />

      {/* Presentación y lo que ofrecemos */}
      <section className="mx-auto grid max-w-7xl items-start gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="max-w-[65ch] text-lg leading-relaxed text-texto">{cap.intro}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {cap.materiales.map((m) => (
              <li key={m} className="rounded-full bg-superficie px-3.5 py-1.5 text-sm font-medium text-texto ring-1 ring-borde">
                {m}
              </li>
            ))}
          </ul>

          <h2 className="mt-14 font-display text-2xl font-bold text-texto sm:text-3xl">{d.ofrecemos}</h2>
          <ul className="mt-6 grid gap-x-10 sm:grid-cols-2">
            {cap.ofrecemos.map((o) => (
              <li key={o.titulo} className="flex gap-3 border-t border-borde py-5">
                <CheckCircle2 size={22} className="mt-0.5 shrink-0 text-rojo" aria-hidden="true" />
                <div>
                  <h3 className="font-display font-semibold text-texto">{o.titulo}</h3>
                  <p className="mt-1 leading-relaxed text-texto-2">{o.texto}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <aside className="lg:sticky lg:top-28 lg:col-span-5">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image src={cap.foto} alt="" fill loading="eager" sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <div className="mt-5 rounded-3xl bg-petroleo p-7 text-white ring-1 ring-white/10">
            <h2 className="font-display text-xl font-bold">{d.ctaTitulo}</h2>
            <p className="mt-2 leading-relaxed text-grisaceo">{d.ctaTexto}</p>
            <ContactActions ui={c.ui} mensaje={d.mensaje(cap.titulo)} dark compact className="mt-5 !grid w-full" />
          </div>
        </aside>
      </section>

      {/* Piezas y componentes */}
      <section className="bg-banda py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-balance font-display text-3xl font-bold tracking-[-0.01em] text-texto sm:text-4xl">{d.piezas}</h2>
            <p className="mt-3 text-lg leading-relaxed text-texto-2">{d.piezasIntro}</p>
          </div>
          <div className="mt-10">
            <PiezasMosaico piezas={cap.piezas} />
          </div>
        </div>
      </section>

      {/* Industrias */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-3xl">
          <h2 className="text-balance font-display text-3xl font-bold tracking-[-0.01em] text-texto sm:text-4xl">{d.industrias}</h2>
          <p className="mt-2 font-display text-lg font-semibold text-enlace">{d.industriasSub}</p>
          <p className="mt-4 text-lg leading-relaxed text-texto-2">{d.industriasIntro}</p>
        </div>
        <div className="mt-10">
          <IndustriasMosaico lang={lang} items={cap.industrias} />
        </div>
      </section>

      {/* Otras capacidades */}
      <section className="bg-banda py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="font-display text-2xl font-bold text-texto">{d.otras}</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {otras.map((x) => (
              <CapacidadCard key={x.slug} lang={lang} ui={c.ui} capacidad={x} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
