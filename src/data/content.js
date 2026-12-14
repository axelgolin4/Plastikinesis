// Contenido del sitio en español e inglés. Las páginas piden el idioma con getContent(lang).

export const locales = ["es", "en"];
export const hasLocale = (lang) => locales.includes(lang);

export const contacto = {
  nombre: "Plastikinesis",
  telefono: "5544-7261",
  whatsapp: "50255447261",
  correo: "Plastikinesis@gmail.com",
};

export const telLink = () => `tel:+502${contacto.telefono.replace(/\D/g, "")}`;
export const whatsappLink = (mensaje) =>
  `https://wa.me/${contacto.whatsapp}?text=${encodeURIComponent(mensaje)}`;

// Ruta con el prefijo de idioma: ruta("en", "/servicios") → "/en/servicios".
export const ruta = (lang, path = "/") => `/${lang}${path === "/" ? "" : path}`;

// Fotos de Unsplash (licencia libre, uso comercial permitido), servidas desde su CDN.
const unsplash = (id) => `https://images.unsplash.com/photo-${id}`;

// Fotos de piezas fabricadas por Plastikinesis (convertidas de las originales en /fotos/Piezas).
const pieza = (n) => `/fotos/galeria/pieza-${String(n).padStart(2, "0")}.jpg`;
const fotoGaleria = (nombre) => `/fotos/galeria/${nombre}.jpg`;

// Orden de la galería; los textos de cada foto están en galeriaPagina.fotos, en el mismo orden.
const fotosGaleria = [
  fotoGaleria("plastic-shell"),
  fotoGaleria("rubber-seals"),
  fotoGaleria("urethane-roller"),
  ...Array.from({ length: 11 }, (_, i) => pieza(i + 1)),
];

// Fotos e íconos compartidos por servicio e industria (no dependen del idioma).
const fotosServicio = {
  "ingenieria-inversa": "/fotos/piezas-polimero.jpg",
  "repuestos-y-piezas-especiales": "/fotos/componentes-mecanicos.jpg",
  "fixtures-poka-yoke": "/fotos/planta-supervision.jpg",
  "componentes-rigidos-y-flexibles": "/fotos/piezas-blancas.jpg",
  "poliuretano-colado": "/fotos/piezas-polimero.jpg",
  "materiales-compuestos": unsplash("1758563920442-280b4e7afe7a"),
  "diseno-de-moldes": "/fotos/robotica.jpg",
};

const fotosIndustria = {
  alimentos: "/fotos/piezas-blancas.jpg",
  empaque: "/fotos/robotica.jpg",
  medica: unsplash("1516549655169-df83a0774514"),
  mineria: "/fotos/planta-supervision.jpg",
  automotriz: "/fotos/componentes-mecanicos.jpg",
  oem: "/fotos/piezas-polimero.jpg",
};

// Fotos de cada capacidad: portada, mosaico de piezas (la primera es la grande) e industrias.
const fotosCapacidad = {
  "flexibles-y-cauchos": {
    portada: fotoGaleria("rubber-seals"),
    piezas: [
      fotoGaleria("rubber-seals"),
      pieza(5),
      unsplash("1766651897083-62a5379b3d7d"),
      fotoGaleria("urethane-roller"),
      unsplash("1759790475932-ac8c04b17727"),
    ],
    industrias: {
      automotriz: unsplash("1654616111851-5394318e3279"),
      agro: unsplash("1790858987537-3b36381a989d"),
      alimentos: unsplash("1551884170-09fb70a3a2ed"),
      construccion: unsplash("1580901369227-308f6f40bdeb"),
      manufactura: unsplash("1684695747561-9372850cf165"),
      bombeo: unsplash("1700318092011-6e4666e94ab5"),
    },
  },
  "plasticos-rigidos": {
    portada: pieza(3),
    piezas: [pieza(3), pieza(9), pieza(2), pieza(6), fotoGaleria("plastic-shell")],
    industrias: {
      alimentos: unsplash("1779517935494-2fa87fd7178c"),
      empaque: unsplash("1795625090854-461f24a66710"),
      agro: unsplash("1511537190424-bbbab87ac5eb"),
      oem: "/fotos/robotica.jpg",
      automotriz: unsplash("1752774581629-464238ee6996"),
      medica: unsplash("1516549655169-df83a0774514"),
    },
  },
  "materiales-compuestos": {
    portada: unsplash("1758563920442-280b4e7afe7a"),
    piezas: [
      unsplash("1758563920442-280b4e7afe7a"),
      unsplash("1776963638301-513cbd37eadd"),
      unsplash("1767385894915-c19eed45cbed"),
      unsplash("1473968512647-3e447244af8f"),
      unsplash("1532298229144-0ec0c57515c7"),
    ],
    industrias: {
      marina: unsplash("1552160757-52790c6f4faf"),
      competicion: unsplash("1542550546-88afdd84b64f"),
      drones: unsplash("1473968512647-3e447244af8f"),
      deportes: unsplash("1480480565647-1c4385c7c0bf"),
      energia: unsplash("1619697101606-7c092a8e6281"),
      planta: "/fotos/planta-supervision.jpg",
    },
  },
};

const es = {
  lang: "es",
  meta: {
    titulo: "Plastikinesis | Ingeniería y fabricación de componentes técnicos a medida",
    plantilla: "%s | Plastikinesis",
    descripcion:
      "Ingeniería inversa, repuestos, fixtures Poka-Yoke, piezas de poliuretano colado, plásticos rígidos y materiales compuestos en Guatemala. De una pieza a miles de unidades.",
  },
  ui: {
    nav: [
      { href: "/", label: "Inicio" },
      { href: "/nosotros", label: "Nosotros" },
      { href: "/capacidades", label: "Capacidades" },
      { href: "/galeria", label: "Galería" },
      { href: "/contacto", label: "Contacto" },
    ],
    capacidades: "Capacidades",
    verCapacidad: "Ver capacidad",
    galeria: "Galería",
    verGaleria: "Ver galería de piezas",
    cerrar: "Cerrar",
    anterior: "Foto anterior",
    siguiente: "Foto siguiente",
    ampliar: "Ampliar foto",
    llamar: "Llamar",
    whatsapp: "WhatsApp",
    abrirMenu: "Abrir menú",
    cerrarMenu: "Cerrar menú",
    cambiarIdioma: "View in English",
    modoOscuro: "Activar modo oscuro",
    modoClaro: "Activar modo claro",
    inicio: "Inicio",
    ruta: "Ruta",
    verServicio: "Ver servicio",
    verTodos: "Ver todos los servicios",
    escribenos: "Escríbenos",
    mensajeBase: "Hola, tengo un proyecto y quiero una propuesta de Plastikinesis.",
    pais: "Guatemala",
    contacto: "Contacto",
    navegacion: "Navegación",
    servicios: "Servicios",
    lema: "Industria sin límite",
    resumenMarca: "Ingeniería y fabricación de componentes técnicos a medida. De una pieza a miles de unidades.",
    derechos: "© 2026 Plastikinesis. Ingeniería y fabricación de componentes técnicos a medida.",
    diseno: "Diseño web:",
    llamarA: "Llamar a Plastikinesis",
    escribirA: "Escribir a Plastikinesis por WhatsApp",
  },
  picker: {
    pregunta: "¿Qué tienes de tu pieza?",
    opciones: [
      { id: "foto", label: "Una fotografía", frase: "una fotografía de la pieza" },
      { id: "muestra", label: "La pieza o una muestra", frase: "la pieza física o una muestra" },
      { id: "plano", label: "Un plano técnico", frase: "un plano técnico" },
      { id: "cad", label: "Un modelo CAD", frase: "un modelo CAD" },
    ],
    mensaje: (frase) => `Hola, tengo ${frase} y quiero una propuesta de Plastikinesis para fabricarla.`,
    vistaPrevia: (m) => `Tu mensaje dirá: «${m}»`,
    ayuda: "Marca una opción y el mensaje sale escrito.",
  },
  home: {
    titulo: "Ingeniería y fabricación de componentes técnicos",
    tituloAcento: "a medida",
    intro:
      "De una pieza a miles de unidades. Reproducimos, mejoramos y fabricamos las piezas de tu maquinaria en polímeros técnicos, cauchos y poliuretano.",
    fotoAlt: "Piezas técnicas de polímero blancas, negras y azules",
    pastillas: ["Materiales · Prototipos", "Lotes · Producción en serie"],
    serviciosTitulo: "Nuestros servicios",
    serviciosIntro:
      "Fabricamos componentes mecánicos mediante diseño, ingeniería inversa y producción especializada para mantener, reparar y optimizar maquinaria industrial.",
    noVesTitulo: "¿No ves tu pieza aquí?",
    noVesTexto: "Cuéntanos qué necesitas y te decimos si la podemos fabricar.",
    noVesMensaje: "Hola, necesito una pieza que no veo en sus servicios. ¿Me pueden ayudar?",
    escalaTitulo: "De una pieza a miles de unidades",
    escalaIntro:
      "Desde prototipos y repuestos individuales hasta lotes cortos y producción en serie, adaptamos cada proyecto a lo que tu planta necesita.",
    comoTitulo: "Cómo trabajamos",
    comoIntro: "Empiezas con lo que tengas de tu pieza. Nosotros hacemos el resto.",
    comoFotoAlt: "Técnico trabajando en una máquina fresadora",
    durezaTitulo: "¿Qué tan dura debe ser tu pieza?",
    durezaIntro:
      "Cada aplicación pide una dureza distinta. Como referencia general, así se compara la escala Shore con objetos de todos los días; al evaluar tu proyecto te recomendamos el material y la dureza adecuados.",
  },
  escala: [
    { titulo: "Prototipo", texto: "Una primera pieza para probar forma, medida y material antes de producir." },
    { titulo: "Repuesto único", texto: "La pieza que necesitas para que tu máquina vuelva a trabajar, aunque sea solo una." },
    { titulo: "Lotes cortos", texto: "Decenas o cientos de piezas iguales para mantenimiento o reposición." },
    { titulo: "Producción en serie", texto: "Miles de unidades con molde propio y la misma calidad en cada pieza." },
  ],
  pasos: [
    { titulo: "Nos compartes tu proyecto", texto: "Una fotografía, una muestra física, un plano técnico o un modelo CAD." },
    { titulo: "Evaluamos la pieza", texto: "Revisamos la geometría, la función y el material que mejor la resuelve." },
    { titulo: "Te enviamos una propuesta", texto: "Una propuesta a medida según la cantidad que necesitas." },
    { titulo: "Fabricamos y entregamos", texto: "Producimos tu pieza o tu lote y lo ajustamos si hace falta." },
  ],
  durezas: [
    { escala: "Shore 00", valor: "Muy suave", ejemplo: "Gomita o plantilla de gel" },
    { escala: "Shore A 40", valor: "Suave", ejemplo: "Liga de hule" },
    { escala: "Shore A 60", valor: "Media", ejemplo: "Borrador de lápiz" },
    { escala: "Shore A 80", valor: "Firme", ejemplo: "Banda de rodadura de una llanta" },
    { escala: "Shore A 95", valor: "Dura", ejemplo: "Rueda de carrito de supermercado" },
    { escala: "Shore D", valor: "Muy dura", ejemplo: "Casco de seguridad" },
  ],
  industriasBloque: {
    titulo: "Industrias y piezas que puedes pedir",
    intro: "Pasa el cursor o toca una industria para ver ejemplos de piezas que fabricamos a medida.",
    tocar: "Ver piezas",
  },
  industrias: [
    { id: "alimentos", titulo: "Alimentos y bebidas", piezas: ["Raspadores", "Guías de banda", "Rodillos", "Empaques y sellos", "Estrellas de transferencia", "Bujes"] },
    { id: "empaque", titulo: "Empaque y automatización", piezas: ["Rodillos de arrastre", "Topes y amortiguadores", "Guías y carriles", "Poleas", "Fixtures de ensamble"] },
    { id: "medica", titulo: "Industria médica", piezas: ["Carcasas de equipo", "Soportes", "Tapas y cubiertas", "Perillas y botones", "Empaques y sellos"] },
    { id: "mineria", titulo: "Minería y agroindustria", piezas: ["Liners de desgaste", "Raspadores", "Rodillos", "Sellos", "Bujes y soportes"] },
    { id: "automotriz", titulo: "Automotriz y transporte", piezas: ["Bujes de suspensión", "Topes y amortiguadores", "Soportes", "Empaques", "Acoples"] },
    { id: "oem", titulo: "Piezas con especificaciones de fabricante (OEM)", piezas: ["Ruedas y rodillos", "Acoples flexibles", "Engranes de polímero", "Carcasas", "Componentes a medida"] },
  ],
  catalogo: {
    titulo: "Piezas que puedes mandar a hacer",
    intro: "Algunos ejemplos de lo que fabricamos. Si tu pieza no está en la lista, igual podemos evaluarla.",
    piezas: [
      "Rodillos", "Ruedas", "Bujes", "Empaques y sellos", "Raspadores", "Amortiguadores", "Acoples",
      "Liners de desgaste", "Engranes de polímero", "Poleas", "Guías", "Topes", "Mordazas suaves",
      "Almohadillas para troquel", "Fixtures", "Dispositivos Poka-Yoke", "Carcasas", "Repuestos descontinuados",
    ],
  },
  servicios: [
    {
      slug: "ingenieria-inversa",
      titulo: "Ingeniería inversa y rediseño",
      resumen: "Reproducimos y mejoramos componentes a partir de muestras, planos o especificaciones.",
      descripcion:
        "Cuando una pieza ya no se fabrica o no tiene planos, partimos de lo que tienes: la pieza original, aunque esté dañada, una fotografía con medidas o una especificación. La medimos, levantamos su geometría y la reproducimos. Si la pieza fallaba por desgaste o por el material, la rediseñamos para que dure más en tu aplicación.",
      incluye: ["Medición y levantamiento de la pieza", "Modelo CAD de la pieza", "Mejora del material o la geometría", "Reproducción en polímero"],
    },
    {
      slug: "repuestos-y-piezas-especiales",
      titulo: "Repuestos y piezas especiales",
      resumen: "Piezas personalizadas, repuestos descontinuados o difíciles de conseguir.",
      descripcion:
        "Una máquina parada por una pieza que no se consigue cuesta más que la pieza. Fabricamos repuestos descontinuados, importados o difíciles de encontrar, y piezas especiales que no existen en catálogo, para que tu equipo vuelva a trabajar.",
      incluye: ["Repuestos descontinuados", "Piezas importadas difíciles de conseguir", "Piezas fuera de catálogo", "Desde una sola unidad"],
    },
    {
      slug: "fixtures-poka-yoke",
      titulo: "Fixtures y dispositivos Poka-Yoke",
      resumen: "Dispositivos para facilitar el ensamble, mejorar la precisión y prevenir errores operativos.",
      descripcion:
        "Diseñamos y fabricamos fixtures, plantillas y dispositivos Poka-Yoke a la medida de tu línea: sujetan, posicionan y guían cada pieza para que el ensamble sea más rápido, más preciso y a prueba de errores.",
      incluye: ["Fixtures de ensamble y sujeción", "Plantillas de posicionamiento", "Dispositivos a prueba de errores", "Ajustes según tu proceso"],
    },
    {
      slug: "componentes-rigidos-y-flexibles",
      titulo: "Componentes rígidos y flexibles",
      resumen: "Piezas técnicas a medida con polímeros rígidos, cauchos y materiales compuestos.",
      descripcion:
        "Elegimos el material según lo que la pieza debe resistir: impacto, desgaste, químicos, temperatura o contacto con alimentos. Fabricamos componentes rígidos en polímeros técnicos y componentes flexibles en cauchos y elastómeros, en la dureza que tu aplicación necesita.",
      incluye: ["Polímeros técnicos rígidos", "Cauchos y elastómeros", "Materiales compuestos", "Dureza según la aplicación"],
    },
    {
      slug: "poliuretano-colado",
      titulo: "Piezas de poliuretano colado",
      resumen: "Rodillos, ruedas, bujes, empaques, raspadores y más, colados a medida.",
      descripcion:
        "El poliuretano colado resiste mejor la abrasión, el corte y el impacto que muchos cauchos y plásticos, y se puede formular en distintas durezas. Lo colamos en moldes a la medida de tu pieza.",
      incluye: ["Rodillos y ruedas", "Bujes, empaques y sellos", "Raspadores y amortiguadores", "Acoples y liners"],
    },
    {
      slug: "materiales-compuestos",
      titulo: "Componentes de materiales compuestos",
      resumen: "Piezas ligeras y resistentes en fibra de carbono, kevlar, fibra de vidrio e Innegra.",
      descripcion:
        "Fabricamos componentes con materiales compuestos: una fibra que da la resistencia y una resina que le da forma. Elegimos la fibra según lo que la pieza debe soportar: fibra de carbono para rigidez con poco peso, kevlar para impacto y abrasión, fibra de vidrio para piezas versátiles y económicas, e Innegra para absorber golpes sin quebrarse. También las combinamos en una misma pieza.",
      incluye: ["Fibra de carbono", "Kevlar (aramida)", "Fibra de vidrio", "Innegra y laminados híbridos"],
    },
    {
      slug: "diseno-de-moldes",
      titulo: "Diseño y fabricación de moldes",
      resumen: "Moldes propios para tus piezas, incluidos moldes impresos en 3D para prototipos.",
      descripcion:
        "Diseñamos y fabricamos el molde de tu pieza para que cada unidad salga igual. Para prototipos y lotes pequeños usamos moldes impresos en 3D, más rápidos y económicos; para producción, moldes maquinados más duraderos.",
      incluye: ["Diseño del molde", "Moldes impresos en 3D para prototipos", "Moldes maquinados para producción", "Ajustes después de la primera pieza"],
    },
  ],
  serviciosPagina: {
    titulo: "Nuestros servicios",
    subtitulo: "Diseño, ingeniería inversa y fabricación especializada para mantener, reparar y optimizar tu maquinaria.",
    ctaMensaje: "Hola, tengo una pieza y no sé qué servicio necesito. ¿Me pueden orientar?",
  },
  capacidadesPagina: {
    titulo: "Capacidades",
    subtitulo:
      "Trabajamos tres familias de materiales. Elegimos la que mejor resuelve tu pieza según lo que debe resistir, cuánto debe pesar y cuántas unidades necesitas.",
    serviciosTexto: "¿Buscas un servicio en particular, como ingeniería inversa o moldes?",
    serviciosEnlace: "Ver todos los servicios",
    materiales: "Materiales",
  },
  capacidadDetalle: {
    ofrecemos: "Lo que ofrecemos",
    piezas: "Piezas y componentes",
    piezasIntro: "Algunos ejemplos de lo que fabricamos con estos materiales.",
    industrias: "Industrias",
    industriasSub: "Piezas para quien mantiene una planta funcionando",
    industriasIntro:
      "Lo que aprendemos con cada pieza lo aplicamos en todas las industrias que atendemos. Toca o pasa el cursor sobre una industria para ver piezas que podemos fabricar para ella.",
    otras: "Otras capacidades",
    mensaje: (t) => `Hola, necesito una pieza de ${t.toLowerCase()}. ¿Me pueden dar una propuesta?`,
    ctaTitulo: "¿Tienes una pieza de este tipo?",
    ctaTexto: "Compártenos una fotografía, muestra física, plano técnico o modelo CAD y te recomendamos el material.",
  },
  capacidades: [
    {
      slug: "flexibles-y-cauchos",
      titulo: "Flexibles y cauchos",
      resumen: "Piezas de poliuretano, silicona y otros elastómeros que sellan, amortiguan y resisten el desgaste.",
      intro:
        "Fabricamos piezas flexibles a la medida de tu aplicación. Colamos poliuretano y otros elastómeros en moldes propios, en la dureza que la pieza necesita, de muy suave a casi rígida. Son las piezas que sellan, amortiguan, arrastran y protegen dentro de tu maquinaria.",
      materiales: ["Poliuretano colado", "Silicona", "Otros cauchos y elastómeros"],
      ofrecemos: [
        { titulo: "Varios elastómeros", texto: "Poliuretano, silicona y otros cauchos, elegidos según la temperatura, los químicos, la abrasión o el contacto con alimentos." },
        { titulo: "La dureza que necesitas", texto: "De Shore 00 a Shore D: suave para sellar y amortiguar, firme para soportar carga y desgaste." },
        { titulo: "De una pieza a lotes", texto: "Prototipos, repuestos únicos, lotes cortos y producción en serie con el mismo molde." },
        { titulo: "Tamaños variados", texto: "Desde piezas que caben en la punta de un dedo hasta rodillos que se cargan con las dos manos." },
        { titulo: "Colado sobre insertos", texto: "Poliuretano colado sobre núcleos metálicos o plásticos, como rodillos con eje y ruedas con cubo." },
        { titulo: "Acabado y maquinado", texto: "Rebabeo, rectificado, perforado y ranurado después del colado." },
      ],
      piezas: [
        { titulo: "Sellos y empaques", texto: "Empaques, o-rings y sellos de caucho a medida para bombas, válvulas y tapas." },
        { titulo: "Bujes y topes", texto: "Bujes y amortiguadores que absorben vibración e impacto." },
        { titulo: "Fuelles y guardapolvos", texto: "Protecciones flexibles que cubren ejes y articulaciones del polvo y la humedad." },
        { titulo: "Rodillos de poliuretano", texto: "Rodillos y ruedas con banda de poliuretano colada sobre su núcleo y rodamiento." },
        { titulo: "Juntas con forma", texto: "Juntas y empaques planos con la forma exacta de tu pieza." },
      ],
      industrias: [
        { id: "automotriz", icono: "car", titulo: "Automotriz y transporte", piezas: ["Bujes de suspensión", "Topes", "Empaques", "Fuelles", "Soportes de motor", "Guardapolvos"] },
        { id: "agro", icono: "wheat", titulo: "Agroindustria", piezas: ["Raspadores", "Rodillos", "Sellos de bomba", "Bujes", "Liners de desgaste", "Acoples"] },
        { id: "alimentos", icono: "food", titulo: "Alimentos y bebidas", piezas: ["Raspadores", "Empaques sanitarios", "Rodillos", "Guías de banda", "Ventosas", "Sellos"] },
        { id: "construccion", icono: "hardhat", titulo: "Construcción y minería", piezas: ["Liners de desgaste", "Raspadores de banda", "Amortiguadores", "Sellos", "Topes", "Fuelles"] },
        { id: "manufactura", icono: "factory", titulo: "Manufactura y empaque", piezas: ["Rodillos de arrastre", "Topes", "Almohadillas", "Ventosas", "Mordazas suaves", "Bandas"] },
        { id: "bombeo", icono: "droplets", titulo: "Bombeo y motores pequeños", piezas: ["Impulsores", "Empaques", "Soportes antivibración", "Sellos", "Diafragmas", "Acoples"] },
      ],
    },
    {
      slug: "plasticos-rigidos",
      titulo: "Plásticos rígidos",
      resumen: "Engranes, catarinas, guías, bujes y soportes en polímeros técnicos que reemplazan al metal donde conviene.",
      intro:
        "Trabajamos polímeros técnicos rígidos para piezas que deben guiar, transmitir movimiento o soportar carga. Pesan menos que el metal, no se oxidan, corren con menos fricción y hacen menos ruido. Todas las piezas de esta página las fabricamos nosotros.",
      materiales: ["Nylon", "Acetal", "UHMW", "Polipropileno", "ABS y policarbonato", "Resinas de colado"],
      ofrecemos: [
        { titulo: "Polímeros técnicos", texto: "Nylon, acetal, UHMW, polipropileno, ABS, policarbonato y resinas, según la carga, la fricción, la temperatura y los químicos." },
        { titulo: "El proceso adecuado", texto: "Maquinado, impresión 3D o colado en moldes propios: elegimos el más conveniente según la cantidad y la tolerancia." },
        { titulo: "Ingeniería inversa", texto: "Reproducimos la pieza a partir de la original, aunque esté rota, de una foto con medidas o de un plano." },
        { titulo: "Mejora del diseño", texto: "Si la pieza fallaba, ajustamos la geometría o el material para que dure más." },
        { titulo: "De una pieza a lotes", texto: "Desde un repuesto único hasta lotes para mantenimiento o producción." },
        { titulo: "Lista para montar", texto: "Perforado, roscado, insertos y ajustes finales para que la pieza llegue lista a tu máquina." },
      ],
      piezas: [
        { titulo: "Engranes", texto: "Engranes de polímero que trabajan en silencio y con poca lubricación." },
        { titulo: "Catarinas y estrellas", texto: "Catarinas para bandas modulares y estrellas de transferencia." },
        { titulo: "Guías y carriles", texto: "Guías curvas y rectas que conducen producto y cadenas con poca fricción." },
        { titulo: "Soportes y alojamientos", texto: "Soportes con alojamiento hexagonal, topes y piezas de ensamble." },
        { titulo: "Carcasas plásticas", texto: "Carcasas y cubiertas con perforaciones y alojamientos a la medida del equipo." },
      ],
      industrias: [
        { id: "alimentos", icono: "food", titulo: "Alimentos y bebidas", piezas: ["Estrellas de transferencia", "Guías de banda", "Catarinas", "Raspadores", "Bujes", "Tornillos sinfín"] },
        { id: "empaque", icono: "package", titulo: "Empaque y embotellado", piezas: ["Engranes", "Guías y carriles", "Catarinas", "Topes", "Piezas de cambio de formato", "Bujes"] },
        { id: "agro", icono: "wheat", titulo: "Agroindustria", piezas: ["Bujes", "Catarinas", "Guías", "Paletas", "Soportes", "Engranes"] },
        { id: "oem", icono: "cog", titulo: "Piezas con especificaciones de fabricante (OEM)", piezas: ["Engranes", "Carcasas", "Poleas", "Soportes", "Bujes", "Piezas a medida"] },
        { id: "automotriz", icono: "car", titulo: "Automotriz y transporte", piezas: ["Clips", "Bujes", "Soportes", "Tapones", "Guías", "Repuestos descontinuados"] },
        { id: "medica", icono: "medica", titulo: "Industria médica", piezas: ["Carcasas de equipo", "Soportes", "Tapas y cubiertas", "Guías", "Bujes", "Piezas a medida"] },
      ],
    },
    {
      slug: "materiales-compuestos",
      titulo: "Materiales compuestos",
      resumen: "Piezas ligeras y muy resistentes en fibra de carbono, kevlar, fibra de vidrio e Innegra.",
      intro:
        "Un material compuesto une una fibra, que da la resistencia, con una resina, que le da forma. El resultado son piezas mucho más livianas que el metal, rígidas o resistentes al impacto según la fibra, y que no se oxidan. Diseñamos el laminado, fabricamos el molde y laminamos la pieza a la medida.",
      materiales: ["Fibra de carbono", "Kevlar", "Fibra de vidrio", "Innegra"],
      ofrecemos: [
        { titulo: "Fibra de carbono", texto: "La mayor rigidez con el menor peso: estructuras, brazos, placas y cubiertas." },
        { titulo: "Kevlar (aramida)", texto: "Resistencia al impacto y a la abrasión para protecciones y piezas que reciben golpes." },
        { titulo: "Fibra de vidrio", texto: "La opción más versátil y económica: cascos, cubiertas, tanques y carcasas." },
        { titulo: "Innegra", texto: "Una fibra muy liviana que absorbe impacto; la combinamos con carbono o vidrio para que la pieza no se quiebre." },
        { titulo: "Laminados híbridos", texto: "Combinamos fibras en una misma pieza para equilibrar peso, rigidez, impacto y costo." },
        { titulo: "Molde y acabado", texto: "Moldes propios, laminado, recorte, perforado y acabado final." },
      ],
      piezas: [
        { titulo: "Placas y láminas", texto: "Placas de fibra de carbono para soportes, bases y refuerzos." },
        { titulo: "Laminados a medida", texto: "Laminados de carbono, kevlar o fibras combinadas según la pieza." },
        { titulo: "Cascos y cubiertas", texto: "Cascos, cubiertas y carcasas de fibra de vidrio." },
        { titulo: "Drones y robótica", texto: "Brazos, chasis y carcasas livianas para drones y robots." },
        { titulo: "Tubos y perfiles", texto: "Tubos y perfiles de alta rigidez para estructuras ligeras." },
      ],
      industrias: [
        { id: "marina", icono: "ship", titulo: "Marina y pesca", piezas: ["Cascos", "Cubiertas", "Consolas", "Tapas", "Refuerzos", "Reparaciones"] },
        { id: "competicion", icono: "car", titulo: "Automotriz y competición", piezas: ["Carenados", "Spoilers", "Paneles", "Protectores", "Ductos de aire", "Piezas de motocross"] },
        { id: "drones", icono: "drone", titulo: "Drones y robótica", piezas: ["Brazos", "Chasis", "Placas", "Carcasas", "Soportes de cámara", "Protectores"] },
        { id: "deportes", icono: "bike", titulo: "Deportes y recreación", piezas: ["Kayaks", "Tablas", "Cascos", "Protecciones", "Paletas", "Accesorios"] },
        { id: "energia", icono: "wind", titulo: "Energía", piezas: ["Cubiertas", "Carcasas", "Tanques", "Bandejas", "Rejillas", "Protecciones"] },
        { id: "planta", icono: "factory", titulo: "Industria y planta", piezas: ["Guardas de máquina", "Tanques", "Ductos", "Bandejas", "Cubiertas", "Plataformas"] },
      ],
    },
  ],
  galeriaPagina: {
    titulo: "Galería de piezas",
    subtitulo: "Piezas reales que fabricamos en Plastikinesis. Toca una foto para verla en grande.",
    ctaMensaje: "Hola, vi su galería y necesito una pieza parecida. ¿Me pueden dar una propuesta?",
    fotos: [
      "Carcasa plástica",
      "Sellos y empaques de caucho",
      "Rodillo de poliuretano",
      "Clips de sujeción",
      "Guía curva",
      "Engrane",
      "Engrane, vista lateral",
      "Bujes",
      "Soporte con alojamiento hexagonal",
      "Soporte con alojamiento hexagonal, vista lateral",
      "Soporte, vista posterior",
      "Catarina",
      "Catarina, vista lateral",
      "Insertos de colores",
    ],
  },
  servicioDetalle: {
    incluye: "Qué incluye",
    ctaTitulo: "Cuéntanos tu proyecto",
    ctaTexto: "Compártenos una fotografía, muestra física, plano técnico o modelo CAD y te enviamos una propuesta a medida.",
    mensaje: (t) => `Hola, me interesa el servicio de ${t}.`,
    otros: "Otros servicios",
  },
  nosotros: {
    titulo: "Industria sin límite",
    subtitulo: "Diseño mecánico, ingeniería de polímeros y fabricación personalizada de componentes.",
    enfoqueTitulo: "Un enfoque integral",
    enfoque: [
      "Nuestros clientes eligen Plastikinesis porque ayudamos a que sus proyectos avancen sin fricción. Desde Guatemala combinamos diseño mecánico, ingeniería de polímeros y fabricación propia, con un trato cercano en cada proyecto. El resultado son piezas confiables, versátiles y consistentes, como las necesita tu planta.",
      "Participamos en el diseño y desarrollo de cada pieza: elegimos el material, sea un polímero rígido, un caucho o un poliuretano, según la aplicación y el entorno donde va a trabajar. Así logramos mejores piezas, desarrollos más ágiles y una comunicación clara durante todo el proceso.",
      "Más allá de cada pieza, buscamos relaciones de largo plazo. Trabajar con nosotros es contar con un aliado técnico para mantener, reparar y mejorar tu maquinaria.",
    ],
    fotoAlt: "Piezas de polímero blancas fabricadas a medida",
    pilaresTitulo: "Nuestro enfoque",
    pilares: [
      { titulo: "Diseño mecánico", texto: "Levantamos, modelamos y rediseñamos cada pieza para su función real." },
      { titulo: "Ingeniería de polímeros", texto: "Elegimos el material y la dureza según lo que la pieza debe resistir." },
      { titulo: "Fabricación propia", texto: "Moldes, colado y maquinado para controlar cada paso del proceso." },
      { titulo: "A la medida", texto: "Cada proyecto se adapta a la cantidad que necesita tu planta." },
    ],
  },
  cta: {
    titulo: "¿Tienes un proyecto?",
    texto:
      "Compártenos una fotografía, muestra física, plano técnico o modelo CAD. Evaluamos tu proyecto y te enviamos una propuesta a medida.",
  },
  contactoPagina: {
    titulo: "¿Tienes un proyecto?",
    subtitulo:
      "Compártenos una fotografía, muestra física, plano técnico o modelo CAD para evaluar tu proyecto y desarrollar una propuesta a medida.",
    datos: { contacto: "Contacto", whatsapp: "WhatsApp", telefono: "Teléfono", correo: "Correo", ubicacion: "Ubicación" },
  },
  form: {
    titulo: "Envíanos tu proyecto",
    intro: "Llena estos datos y el mensaje sale listo en WhatsApp. Ahí mismo puedes adjuntar fotos, planos o archivos CAD.",
    nombre: "Nombre",
    empresa: "Empresa (opcional)",
    telefono: "Teléfono",
    cantidad: "Cantidad",
    cantidades: ["Una pieza", "Prototipo", "Lote corto", "Producción en serie"],
    servicio: "Qué necesitas",
    noSeguro: "No estoy seguro",
    tengo: "Qué tienes de tu pieza",
    describe: "Describe la pieza o el problema",
    enviar: "Enviar por WhatsApp",
    armar: ({ nombre, empresa, servicio, cantidad, tengo, mensaje, telefono }) =>
      [
        `Hola, soy ${nombre}${empresa ? ` de ${empresa}` : ""}.`,
        `Necesito: ${servicio}. Cantidad aproximada: ${cantidad}.`,
        `Tengo: ${tengo}.`,
        mensaje,
        `Mi teléfono: ${telefono}`,
      ]
        .filter(Boolean)
        .join("\n"),
  },
};

const en = {
  lang: "en",
  meta: {
    titulo: "Plastikinesis | Engineering and manufacturing of custom technical components",
    plantilla: "%s | Plastikinesis",
    descripcion:
      "Reverse engineering, spare parts, Poka-Yoke fixtures, cast polyurethane parts, rigid plastics and composite materials in Guatemala. From one part to thousands of units.",
  },
  ui: {
    nav: [
      { href: "/", label: "Home" },
      { href: "/nosotros", label: "About" },
      { href: "/capacidades", label: "Capabilities" },
      { href: "/galeria", label: "Gallery" },
      { href: "/contacto", label: "Contact" },
    ],
    capacidades: "Capabilities",
    verCapacidad: "View capability",
    galeria: "Gallery",
    verGaleria: "View parts gallery",
    cerrar: "Close",
    anterior: "Previous photo",
    siguiente: "Next photo",
    ampliar: "Enlarge photo",
    llamar: "Call",
    whatsapp: "WhatsApp",
    abrirMenu: "Open menu",
    cerrarMenu: "Close menu",
    cambiarIdioma: "Ver en español",
    modoOscuro: "Switch to dark mode",
    modoClaro: "Switch to light mode",
    inicio: "Home",
    ruta: "Breadcrumb",
    verServicio: "View service",
    verTodos: "View all services",
    escribenos: "Message us",
    mensajeBase: "Hi, I have a project and would like a quote from Plastikinesis.",
    pais: "Guatemala",
    contacto: "Contact",
    navegacion: "Navigation",
    servicios: "Services",
    lema: "Industry without limits",
    resumenMarca: "Engineering and manufacturing of custom technical components. From one part to thousands of units.",
    derechos: "© 2026 Plastikinesis. Engineering and manufacturing of custom technical components.",
    diseno: "Web design:",
    llamarA: "Call Plastikinesis",
    escribirA: "Message Plastikinesis on WhatsApp",
  },
  picker: {
    pregunta: "What do you have of your part?",
    opciones: [
      { id: "foto", label: "A photo", frase: "a photo of the part" },
      { id: "muestra", label: "The part or a sample", frase: "the physical part or a sample" },
      { id: "plano", label: "A technical drawing", frase: "a technical drawing" },
      { id: "cad", label: "A CAD model", frase: "a CAD model" },
    ],
    mensaje: (frase) => `Hi, I have ${frase} and would like a quote from Plastikinesis to manufacture it.`,
    vistaPrevia: (m) => `Your message will read: “${m}”`,
    ayuda: "Pick an option and the message is written for you.",
  },
  home: {
    titulo: "Engineering and manufacturing of",
    tituloAcento: "custom technical components",
    intro:
      "From one part to thousands of units. We reproduce, improve and manufacture the parts of your machinery in technical polymers, rubbers and polyurethane.",
    fotoAlt: "White, black and blue technical polymer parts",
    pastillas: ["Materials · Prototypes", "Batches · Series production"],
    serviciosTitulo: "Our services",
    serviciosIntro:
      "We manufacture mechanical components through design, reverse engineering and specialized production to maintain, repair and optimize industrial machinery.",
    noVesTitulo: "Don't see your part here?",
    noVesTexto: "Tell us what you need and we'll let you know if we can make it.",
    noVesMensaje: "Hi, I need a part I don't see in your services. Can you help me?",
    escalaTitulo: "From one part to thousands of units",
    escalaIntro:
      "From prototypes and single spare parts to short batches and series production, we adapt every project to what your plant needs.",
    comoTitulo: "How we work",
    comoIntro: "Start with whatever you have of your part. We take care of the rest.",
    comoFotoAlt: "Technician working on a milling machine",
    durezaTitulo: "How hard should your part be?",
    durezaIntro:
      "Every application calls for a different hardness. As a general reference, this is how the Shore scale compares to everyday objects; when we evaluate your project we recommend the right material and hardness.",
  },
  escala: [
    { titulo: "Prototype", texto: "A first part to test shape, size and material before production." },
    { titulo: "Single spare part", texto: "The part you need to get your machine running again, even if it's just one." },
    { titulo: "Short batches", texto: "Tens or hundreds of identical parts for maintenance or replacement." },
    { titulo: "Series production", texto: "Thousands of units with a dedicated mold and the same quality in every part." },
  ],
  pasos: [
    { titulo: "Share your project", texto: "A photo, a physical sample, a technical drawing or a CAD model." },
    { titulo: "We evaluate the part", texto: "We review its geometry, its function and the material that best solves it." },
    { titulo: "We send you a quote", texto: "A tailored proposal based on the quantity you need." },
    { titulo: "We manufacture and deliver", texto: "We produce your part or batch and adjust it if needed." },
  ],
  durezas: [
    { escala: "Shore 00", valor: "Very soft", ejemplo: "Gummy candy or gel insole" },
    { escala: "Shore A 40", valor: "Soft", ejemplo: "Rubber band" },
    { escala: "Shore A 60", valor: "Medium", ejemplo: "Pencil eraser" },
    { escala: "Shore A 80", valor: "Firm", ejemplo: "Tire tread" },
    { escala: "Shore A 95", valor: "Hard", ejemplo: "Shopping cart wheel" },
    { escala: "Shore D", valor: "Very hard", ejemplo: "Hard hat" },
  ],
  industriasBloque: {
    titulo: "Industries and parts you can order",
    intro: "Hover or tap an industry to see examples of the custom parts we manufacture.",
    tocar: "See parts",
  },
  industrias: [
    { id: "alimentos", titulo: "Food and beverage", piezas: ["Scrapers", "Belt guides", "Rollers", "Gaskets and seals", "Transfer star wheels", "Bushings"] },
    { id: "empaque", titulo: "Packaging and automation", piezas: ["Drive rollers", "Bumpers and stops", "Guides and rails", "Pulleys", "Assembly fixtures"] },
    { id: "medica", titulo: "Medical industry", piezas: ["Equipment housings", "Mounts", "Covers and lids", "Knobs and buttons", "Gaskets and seals"] },
    { id: "mineria", titulo: "Mining and agribusiness", piezas: ["Wear liners", "Scrapers", "Rollers", "Seals", "Bushings and mounts"] },
    { id: "automotriz", titulo: "Automotive and transport", piezas: ["Suspension bushings", "Bumpers and shock absorbers", "Mounts", "Gaskets", "Couplings"] },
    { id: "oem", titulo: "Parts to manufacturer specifications (OEM)", piezas: ["Wheels and rollers", "Flexible couplings", "Polymer gears", "Housings", "Custom components"] },
  ],
  catalogo: {
    titulo: "Parts you can have made",
    intro: "A few examples of what we manufacture. If your part isn't on the list, we can still evaluate it.",
    piezas: [
      "Rollers", "Wheels", "Bushings", "Gaskets and seals", "Scrapers", "Shock absorbers", "Couplings",
      "Wear liners", "Polymer gears", "Pulleys", "Guides", "Bumpers", "Soft jaws", "Die pads", "Fixtures",
      "Poka-Yoke devices", "Housings", "Discontinued spare parts",
    ],
  },
  servicios: [
    {
      slug: "ingenieria-inversa",
      titulo: "Reverse engineering and redesign",
      resumen: "We reproduce and improve components from samples, drawings or specifications.",
      descripcion:
        "When a part is no longer made or has no drawings, we start from what you have: the original part, even if it's damaged, a photo with measurements or a specification. We measure it, capture its geometry and reproduce it. If the part failed because of wear or material, we redesign it to last longer in your application.",
      incluye: ["Measuring and surveying the part", "CAD model of the part", "Improved material or geometry", "Reproduction in polymer"],
    },
    {
      slug: "repuestos-y-piezas-especiales",
      titulo: "Spare parts and special parts",
      resumen: "Custom parts and discontinued or hard-to-find spare parts.",
      descripcion:
        "A machine stopped by a part you can't find costs more than the part. We manufacture discontinued, imported or hard-to-find spare parts, and special parts that don't exist in any catalog, so your equipment gets back to work.",
      incluye: ["Discontinued spare parts", "Hard-to-find imported parts", "Off-catalog parts", "From a single unit"],
    },
    {
      slug: "fixtures-poka-yoke",
      titulo: "Fixtures and Poka-Yoke devices",
      resumen: "Devices that make assembly easier, improve precision and prevent operating errors.",
      descripcion:
        "We design and build fixtures, jigs and Poka-Yoke devices tailored to your line: they hold, position and guide every part so assembly is faster, more precise and error-proof.",
      incluye: ["Assembly and holding fixtures", "Positioning jigs", "Error-proofing devices", "Adjustments for your process"],
    },
    {
      slug: "componentes-rigidos-y-flexibles",
      titulo: "Rigid and flexible components",
      resumen: "Custom technical parts in rigid polymers, rubbers and composite materials.",
      descripcion:
        "We choose the material for what the part has to withstand: impact, wear, chemicals, temperature or contact with food. We make rigid components in technical polymers and flexible components in rubbers and elastomers, in the hardness your application needs.",
      incluye: ["Rigid technical polymers", "Rubbers and elastomers", "Composite materials", "Hardness for the application"],
    },
    {
      slug: "poliuretano-colado",
      titulo: "Cast polyurethane parts",
      resumen: "Rollers, wheels, bushings, gaskets, scrapers and more, cast to order.",
      descripcion:
        "Cast polyurethane resists abrasion, cutting and impact better than many rubbers and plastics, and it can be formulated in different hardnesses. We cast it in molds made to fit your part.",
      incluye: ["Rollers and wheels", "Bushings, gaskets and seals", "Scrapers and shock absorbers", "Couplings and liners"],
    },
    {
      slug: "materiales-compuestos",
      titulo: "Composite material components",
      resumen: "Light, strong parts in carbon fiber, Kevlar, fiberglass and Innegra.",
      descripcion:
        "We manufacture components in composite materials: a fiber that provides the strength and a resin that gives it shape. We choose the fiber for what the part must withstand: carbon fiber for stiffness at low weight, Kevlar for impact and abrasion, fiberglass for versatile, affordable parts, and Innegra to absorb impacts without shattering. We can also combine them in a single part.",
      incluye: ["Carbon fiber", "Kevlar (aramid)", "Fiberglass", "Innegra and hybrid laminates"],
    },
    {
      slug: "diseno-de-moldes",
      titulo: "Mold design and manufacturing",
      resumen: "Dedicated molds for your parts, including 3D-printed molds for prototypes.",
      descripcion:
        "We design and build the mold for your part so every unit comes out the same. For prototypes and small batches we use 3D-printed molds, which are faster and more affordable; for production, longer-lasting machined molds.",
      incluye: ["Mold design", "3D-printed molds for prototypes", "Machined molds for production", "Adjustments after the first part"],
    },
  ],
  serviciosPagina: {
    titulo: "Our services",
    subtitulo: "Design, reverse engineering and specialized manufacturing to maintain, repair and optimize your machinery.",
    ctaMensaje: "Hi, I have a part and I'm not sure which service I need. Can you help me?",
  },
  capacidadesPagina: {
    titulo: "Capabilities",
    subtitulo:
      "We work with three families of materials. We choose the one that best solves your part based on what it must withstand, how much it can weigh and how many units you need.",
    serviciosTexto: "Looking for a specific service, like reverse engineering or molds?",
    serviciosEnlace: "View all services",
    materiales: "Materials",
  },
  capacidadDetalle: {
    ofrecemos: "What we offer",
    piezas: "Parts and components",
    piezasIntro: "A few examples of what we make with these materials.",
    industrias: "Industries",
    industriasSub: "Parts for the people who keep a plant running",
    industriasIntro:
      "What we learn with every part benefits every industry we serve. Tap or hover over an industry to see parts we can make for it.",
    otras: "Other capabilities",
    mensaje: (t) => `Hi, I need a ${t.toLowerCase()} part. Can you send me a quote?`,
    ctaTitulo: "Do you have a part like this?",
    ctaTexto: "Share a photo, physical sample, technical drawing or CAD model and we'll recommend the material.",
  },
  capacidades: [
    {
      slug: "flexibles-y-cauchos",
      titulo: "Flexible and rubber parts",
      resumen: "Parts in polyurethane, silicone and other elastomers that seal, cushion and resist wear.",
      intro:
        "We make flexible parts to fit your application. We cast polyurethane and other elastomers in our own molds, in the hardness the part needs, from very soft to nearly rigid. These are the parts that seal, cushion, drive and protect inside your machinery.",
      materiales: ["Cast polyurethane", "Silicone", "Other rubbers and elastomers"],
      ofrecemos: [
        { titulo: "Several elastomers", texto: "Polyurethane, silicone and other rubbers, chosen for temperature, chemicals, abrasion or food contact." },
        { titulo: "The hardness you need", texto: "From Shore 00 to Shore D: soft to seal and cushion, firm to carry load and resist wear." },
        { titulo: "From one part to batches", texto: "Prototypes, single spare parts, short batches and series production from the same mold." },
        { titulo: "A range of sizes", texto: "From fingertip-sized parts to rollers you carry with both hands." },
        { titulo: "Cast over inserts", texto: "Polyurethane cast over metal or plastic cores, such as rollers with shafts and wheels with hubs." },
        { titulo: "Finishing and machining", texto: "Deflashing, grinding, drilling and slotting after casting." },
      ],
      piezas: [
        { titulo: "Seals and gaskets", texto: "Custom rubber gaskets, O-rings and seals for pumps, valves and covers." },
        { titulo: "Bushings and bumpers", texto: "Bushings and dampers that absorb vibration and impact." },
        { titulo: "Bellows and dust boots", texto: "Flexible covers that protect shafts and joints from dust and moisture." },
        { titulo: "Urethane rollers", texto: "Rollers and wheels with a polyurethane tread cast over their core and bearing." },
        { titulo: "Shaped gaskets", texto: "Flat gaskets and seals cut to the exact shape of your part." },
      ],
      industrias: [
        { id: "automotriz", icono: "car", titulo: "Automotive and transport", piezas: ["Suspension bushings", "Bumpers", "Gaskets", "Bellows", "Engine mounts", "Dust boots"] },
        { id: "agro", icono: "wheat", titulo: "Agribusiness", piezas: ["Scrapers", "Rollers", "Pump seals", "Bushings", "Wear liners", "Couplings"] },
        { id: "alimentos", icono: "food", titulo: "Food and beverage", piezas: ["Scrapers", "Sanitary gaskets", "Rollers", "Belt guides", "Suction cups", "Seals"] },
        { id: "construccion", icono: "hardhat", titulo: "Construction and mining", piezas: ["Wear liners", "Belt scrapers", "Shock absorbers", "Seals", "Bumpers", "Bellows"] },
        { id: "manufactura", icono: "factory", titulo: "Manufacturing and packaging", piezas: ["Drive rollers", "Bumpers", "Pads", "Suction cups", "Soft jaws", "Belts"] },
        { id: "bombeo", icono: "droplets", titulo: "Pumps and small engines", piezas: ["Impellers", "Gaskets", "Anti-vibration mounts", "Seals", "Diaphragms", "Couplings"] },
      ],
    },
    {
      slug: "plasticos-rigidos",
      titulo: "Rigid plastics",
      resumen: "Gears, sprockets, guides, bushings and holders in technical polymers that replace metal where it makes sense.",
      intro:
        "We work with rigid technical polymers for parts that guide, transmit motion or carry load. They weigh less than metal, don't rust, run with less friction and make less noise. We made every part on this page.",
      materiales: ["Nylon", "Acetal", "UHMW", "Polypropylene", "ABS and polycarbonate", "Casting resins"],
      ofrecemos: [
        { titulo: "Technical polymers", texto: "Nylon, acetal, UHMW, polypropylene, ABS, polycarbonate and resins, chosen for load, friction, temperature and chemicals." },
        { titulo: "The right process", texto: "Machining, 3D printing or casting in our own molds: we pick the best fit for the quantity and tolerance." },
        { titulo: "Reverse engineering", texto: "We reproduce the part from the original, even if it's broken, from a photo with measurements or from a drawing." },
        { titulo: "Better design", texto: "If the part kept failing, we adjust its geometry or material so it lasts longer." },
        { titulo: "From one part to batches", texto: "From a single spare part to batches for maintenance or production." },
        { titulo: "Ready to install", texto: "Drilling, tapping, inserts and final fitting so the part arrives ready for your machine." },
      ],
      piezas: [
        { titulo: "Gears", texto: "Polymer gears that run quietly with little lubrication." },
        { titulo: "Sprockets and star wheels", texto: "Sprockets for modular belts and transfer star wheels." },
        { titulo: "Guides and rails", texto: "Curved and straight guides that carry product and chains with low friction." },
        { titulo: "Holders and housings", texto: "Holders with hex sockets, stops and assembly parts." },
        { titulo: "Plastic shells", texto: "Shells and covers with holes and pockets made to fit the equipment." },
      ],
      industrias: [
        { id: "alimentos", icono: "food", titulo: "Food and beverage", piezas: ["Transfer star wheels", "Belt guides", "Sprockets", "Scrapers", "Bushings", "Screw conveyors"] },
        { id: "empaque", icono: "package", titulo: "Packaging and bottling", piezas: ["Gears", "Guides and rails", "Sprockets", "Stops", "Changeover parts", "Bushings"] },
        { id: "agro", icono: "wheat", titulo: "Agribusiness", piezas: ["Bushings", "Sprockets", "Guides", "Paddles", "Mounts", "Gears"] },
        { id: "oem", icono: "cog", titulo: "Parts to manufacturer specifications (OEM)", piezas: ["Gears", "Housings", "Pulleys", "Mounts", "Bushings", "Custom parts"] },
        { id: "automotriz", icono: "car", titulo: "Automotive and transport", piezas: ["Clips", "Bushings", "Mounts", "Plugs", "Guides", "Discontinued spare parts"] },
        { id: "medica", icono: "medica", titulo: "Medical industry", piezas: ["Equipment housings", "Mounts", "Covers and lids", "Guides", "Bushings", "Custom parts"] },
      ],
    },
    {
      slug: "materiales-compuestos",
      titulo: "Composite materials",
      resumen: "Very light, very strong parts in carbon fiber, Kevlar, fiberglass and Innegra.",
      intro:
        "A composite joins a fiber, which provides the strength, with a resin, which gives it shape. The result is parts much lighter than metal, stiff or impact-resistant depending on the fiber, that don't rust. We design the laminate, build the mold and lay up the part to fit.",
      materiales: ["Carbon fiber", "Kevlar", "Fiberglass", "Innegra"],
      ofrecemos: [
        { titulo: "Carbon fiber", texto: "The highest stiffness at the lowest weight: frames, arms, plates and covers." },
        { titulo: "Kevlar (aramid)", texto: "Impact and abrasion resistance for guards and parts that take hits." },
        { titulo: "Fiberglass", texto: "The most versatile, affordable option: hulls, covers, tanks and housings." },
        { titulo: "Innegra", texto: "A very light fiber that absorbs impact; we combine it with carbon or glass so the part doesn't shatter." },
        { titulo: "Hybrid laminates", texto: "We combine fibers in one part to balance weight, stiffness, impact and cost." },
        { titulo: "Mold and finishing", texto: "Our own molds, lay-up, trimming, drilling and final finishing." },
      ],
      piezas: [
        { titulo: "Plates and sheets", texto: "Carbon fiber plates for mounts, bases and reinforcements." },
        { titulo: "Custom laminates", texto: "Carbon, Kevlar or hybrid laminates designed for the part." },
        { titulo: "Hulls and covers", texto: "Fiberglass hulls, covers and housings." },
        { titulo: "Drones and robotics", texto: "Lightweight arms, frames and housings for drones and robots." },
        { titulo: "Tubes and profiles", texto: "High-stiffness tubes and profiles for lightweight structures." },
      ],
      industrias: [
        { id: "marina", icono: "ship", titulo: "Marine and fishing", piezas: ["Hulls", "Decks", "Consoles", "Hatches", "Reinforcements", "Repairs"] },
        { id: "competicion", icono: "car", titulo: "Automotive and racing", piezas: ["Fairings", "Spoilers", "Panels", "Guards", "Air ducts", "Motocross parts"] },
        { id: "drones", icono: "drone", titulo: "Drones and robotics", piezas: ["Arms", "Frames", "Plates", "Housings", "Camera mounts", "Guards"] },
        { id: "deportes", icono: "bike", titulo: "Sports and recreation", piezas: ["Kayaks", "Boards", "Helmets", "Protective gear", "Paddles", "Accessories"] },
        { id: "energia", icono: "wind", titulo: "Energy", piezas: ["Covers", "Housings", "Tanks", "Trays", "Grates", "Guards"] },
        { id: "planta", icono: "factory", titulo: "Industry and plant", piezas: ["Machine guards", "Tanks", "Ducts", "Trays", "Covers", "Platforms"] },
      ],
    },
  ],
  galeriaPagina: {
    titulo: "Parts gallery",
    subtitulo: "Real parts we make at Plastikinesis. Tap a photo to see it larger.",
    ctaMensaje: "Hi, I saw your gallery and I need a similar part. Can you send me a quote?",
    fotos: [
      "Plastic shell",
      "Rubber seals and gaskets",
      "Urethane roller",
      "Holding clips",
      "Curved guide",
      "Gear",
      "Gear, side view",
      "Bushings",
      "Holder with hex socket",
      "Holder with hex socket, side view",
      "Holder, back view",
      "Sprocket",
      "Sprocket, side view",
      "Color-coded inserts",
    ],
  },
  servicioDetalle: {
    incluye: "What's included",
    ctaTitulo: "Tell us about your project",
    ctaTexto: "Share a photo, physical sample, technical drawing or CAD model and we'll send you a tailored proposal.",
    mensaje: (t) => `Hi, I'm interested in your ${t} service.`,
    otros: "Other services",
  },
  nosotros: {
    titulo: "Industry without limits",
    subtitulo: "Mechanical design, polymer engineering and custom component manufacturing.",
    enfoqueTitulo: "A holistic approach",
    enfoque: [
      "Our customers choose Plastikinesis because we help their projects move forward without friction. From Guatemala we combine mechanical design, polymer engineering and in-house manufacturing, with a close, personal approach to every project. The result is parts that are reliable, versatile and consistent, the way your plant needs them.",
      "We take part in the design and development of every part: we choose the material, whether a rigid polymer, a rubber or a polyurethane, based on the application and the environment it will work in. That means better parts, faster development and clear communication throughout the process.",
      "Beyond each part, we look for long-term relationships. Working with us means having a technical partner to maintain, repair and improve your machinery.",
    ],
    fotoAlt: "Custom-made white polymer parts",
    pilaresTitulo: "What drives us",
    pilares: [
      { titulo: "Mechanical design", texto: "We survey, model and redesign every part for its real function." },
      { titulo: "Polymer engineering", texto: "We choose the material and hardness for what the part must withstand." },
      { titulo: "In-house manufacturing", texto: "Molds, casting and machining to control every step of the process." },
      { titulo: "Made to fit", texto: "Every project adapts to the quantity your plant needs." },
    ],
  },
  cta: {
    titulo: "Have a project?",
    texto:
      "Share a photo, physical sample, technical drawing or CAD model. We evaluate your project and send you a tailored proposal.",
  },
  contactoPagina: {
    titulo: "Have a project?",
    subtitulo:
      "Share a photo, physical sample, technical drawing or CAD model so we can evaluate your project and prepare a tailored proposal.",
    datos: { contacto: "Contact", whatsapp: "WhatsApp", telefono: "Phone", correo: "Email", ubicacion: "Location" },
  },
  form: {
    titulo: "Send us your project",
    intro: "Fill in these details and the message is ready in WhatsApp. You can attach photos, drawings or CAD files right there.",
    nombre: "Name",
    empresa: "Company (optional)",
    telefono: "Phone",
    cantidad: "Quantity",
    cantidades: ["One part", "Prototype", "Short batch", "Series production"],
    servicio: "What you need",
    noSeguro: "I'm not sure",
    tengo: "What you have of your part",
    describe: "Describe the part or the problem",
    enviar: "Send via WhatsApp",
    armar: ({ nombre, empresa, servicio, cantidad, tengo, mensaje, telefono }) =>
      [
        `Hi, I'm ${nombre}${empresa ? ` from ${empresa}` : ""}.`,
        `I need: ${servicio}. Approximate quantity: ${cantidad}.`,
        `I have: ${tengo}.`,
        mensaje,
        `My phone: ${telefono}`,
      ]
        .filter(Boolean)
        .join("\n"),
  },
};

const contenidos = { es, en };

export function getContent(lang) {
  const c = contenidos[lang] ?? es;
  return {
    ...c,
    servicios: c.servicios.map((s) => ({ ...s, foto: fotosServicio[s.slug] })),
    industrias: c.industrias.map((i) => ({ ...i, foto: fotosIndustria[i.id] })),
    capacidades: c.capacidades.map((cap) => {
      const f = fotosCapacidad[cap.slug];
      return {
        ...cap,
        foto: f.portada,
        piezas: cap.piezas.map((p, i) => ({ ...p, foto: f.piezas[i] })),
        industrias: cap.industrias.map((ind) => ({ ...ind, foto: f.industrias[ind.id] })),
      };
    }),
    galeria: c.galeriaPagina.fotos.map((alt, i) => ({ src: fotosGaleria[i], alt })),
  };
}
