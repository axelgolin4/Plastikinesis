/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Fotos de apoyo de Unsplash (licencia libre) para capacidades e industrias.
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com", pathname: "/photo-**" }],
  },
  // El sitio vive en /es y /en; las rutas sin idioma van a español.
  async redirects() {
    return [
      { source: "/", destination: "/es", permanent: false },
      { source: "/industrias", destination: "/es/servicios", permanent: true },
      { source: "/:pagina(nosotros|servicios|capacidades|galeria|contacto)", destination: "/es/:pagina", permanent: true },
      { source: "/servicios/:slug", destination: "/es/servicios/:slug", permanent: true },
      { source: "/capacidades/:slug", destination: "/es/capacidades/:slug", permanent: true },
      // El servicio de maquinado CNC se reemplazó por materiales compuestos.
      { source: "/:lang(es|en)/servicios/maquinado-cnc", destination: "/:lang/servicios/materiales-compuestos", permanent: true },
    ];
  },
};

export default nextConfig;
