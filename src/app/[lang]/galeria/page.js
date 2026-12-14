import { MessageCircle } from "lucide-react";
import CtaBanner from "@/components/CtaBanner";
import Galeria from "@/components/Galeria";
import PageHeader from "@/components/PageHeader";
import { getContent, whatsappLink } from "@/data/content";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const p = getContent(lang).galeriaPagina;
  return { title: p.titulo, description: p.subtitulo };
}

export default async function GaleriaPage({ params }) {
  const { lang } = await params;
  const c = getContent(lang);
  const p = c.galeriaPagina;

  return (
    <>
      <PageHeader lang={lang} ui={c.ui} title={p.titulo} subtitle={p.subtitulo} crumbs={[{ label: c.ui.galeria }]} />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <Galeria fotos={c.galeria} ui={c.ui}>
          {/* Cierra la cuadrícula: invitación a pedir una pieza parecida */}
          <a
            href={whatsappLink(p.ctaMensaje)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex aspect-square w-full flex-col justify-between rounded-3xl bg-petroleo p-5 text-white ring-1 ring-white/10 transition-transform duration-200 ease-out hover:-translate-y-1 sm:p-6"
          >
            <span className="font-display text-lg font-semibold leading-snug sm:text-xl">{c.home.noVesTitulo}</span>
            <span className="inline-flex items-center gap-2 font-semibold text-naranja">
              <MessageCircle size={18} aria-hidden="true" /> {c.ui.escribenos}
            </span>
          </a>
        </Galeria>
      </section>
      <CtaBanner c={c} mensaje={p.ctaMensaje} />
    </>
  );
}
