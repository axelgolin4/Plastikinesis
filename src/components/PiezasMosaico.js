import Image from "next/image";

// Mosaico de piezas: una foto grande a la izquierda y cuatro chicas a la derecha, cada una con su nombre.
export default function PiezasMosaico({ piezas }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:grid-rows-2">
      {piezas.map((p, i) => {
        const grande = i === 0;
        return (
          <li
            key={p.titulo}
            className={`group relative overflow-hidden rounded-3xl bg-superficie ${
              grande ? "col-span-2 aspect-[4/3] lg:row-span-2 lg:aspect-auto" : "aspect-square"
            }`}
          >
            <Image
              src={p.foto}
              alt={p.titulo}
              fill
              sizes={grande ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-petroleo/90 via-petroleo/55 to-transparent p-4 pt-12 text-white sm:p-5 sm:pt-14">
              <h3 className={`font-display font-semibold leading-tight ${grande ? "text-2xl" : "text-base sm:text-lg"}`}>{p.titulo}</h3>
              <p className={`mt-1 text-grisaceo ${grande ? "max-w-md leading-relaxed" : "hidden text-sm leading-snug sm:block"}`}>{p.texto}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
