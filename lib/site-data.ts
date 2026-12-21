export const WHATSAPP_NUMBER = "56942073252"

export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const nav = [
  { label: "Inicio", href: "/" },
  { label: "Quiénes Somos", href: "/quienes-somos" },
  { label: "Industrias", href: "/#industrias" },
  { label: "Productos", href: "/productos" },
  { label: "Biblioteca Técnica", href: "/biblioteca-tecnica" },
  { label: "Blog", href: "https://blog.htochile.cl" },
  { label: "Contacto", href: "/contacto" },
]

export const heroSlides = [
  {
    title: "Mangueras Hidráulicas",
    image: "/images/hero-hto-1.jpg",
  },
  { title: "Mangueras Industriales PVC", image: "/images/hero-hto-2.jpg" },
  { title: "Soluciones para Minería", image: "/images/hero-hto-3.jpg" },
  { title: "Maquinaria PRENSSO", image: "/images/hero-hto-4.jpg" },
]

export const stats = [
  { value: "+20", label: "Años de experiencia" },
  { value: "100%", label: "Cobertura nacional" },
  { value: "2 hrs", label: "Cotización" },
  { value: "24 hrs", label: "Despacho" },
]

export const benefits = [
  {
    icon: "Clock",
    title: "Cotización en 2 horas",
    description:
      "Respuesta técnica y comercial ágil para que su proyecto no se detenga.",
  },
  {
    icon: "Truck",
    title: "Despacho en 24 horas",
    description:
      "Logística nacional optimizada con stock permanente de productos clave.",
  },
  {
    icon: "Headset",
    title: "Soporte Técnico",
    description:
      "Ingenieros especialistas disponibles para asesorar cada aplicación.",
  },
  {
    icon: "MapPin",
    title: "Cobertura Nacional",
    description:
      "Presencia en todo Chile, desde la minería del norte al sur productivo.",
  },
  {
    icon: "BadgeCheck",
    title: "Productos Certificados",
    description:
      "Marcas líderes mundiales con certificaciones internacionales vigentes.",
  },
  {
    icon: "Lightbulb",
    title: "Asesoría Especializada",
    description:
      "Diseñamos la solución correcta para cada proceso y condición operativa.",
  },
]

export type Industry = {
  slug: string
  name: string
  image: string
  short: string
  description: string
  challenges: string[]
  solutions: string[]
}

export const industries: Industry[] = [
  {
    slug: "mineria",
    name: "Minería",
    image: "/images/industries/mineria.jpg",
    short: "Alta y extrema presión para faenas mineras.",
    description:
      "Mangueras hidráulicas y conexiones diseñadas para resistir las condiciones más severas de la operación minera chilena.",
    challenges: [
      "Ambientes corrosivos y abrasivos",
      "Continuidad operacional crítica 24/7",
      "Alta presión en equipos de perforación y carga",
    ],
    solutions: [
      "Mangueras SAE 100 R12/R13/R15 de extrema presión",
      "Conexiones y acoples originales certificados",
      "Servicio en terreno y recambio inmediato",
    ],
  },
  {
    slug: "construccion",
    name: "Construcción",
    image: "/images/industries/construccion.jpg",
    short: "Maquinaria pesada e hidráulica para obras civiles.",
    description:
      "Soluciones hidráulicas para equipos de movimiento de tierra, grúas y maquinaria de construcción.",
    challenges: [
      "Equipos sometidos a vibración y esfuerzo continuo",
      "Condiciones de obra con polvo y humedad",
      "Tiempos de parada costosos",
    ],
    solutions: [
      "Mangueras de media y alta presión para maquinaria",
      "Acoples rápidos y fittings JIC/BSP",
      "Despacho en 24 horas a obra",
    ],
  },
  {
    slug: "forestal",
    name: "Forestal",
    image: "/images/industries/forestal.jpg",
    short: "Flexibilidad y resistencia mecánica en terreno.",
    description:
      "Mangueras y conexiones para equipos forestales: harvester, forwarder y procesadores.",
    challenges: [
      "Terrenos irregulares y clima adverso",
      "Equipos con múltiples líneas hidráulicas",
      "Lejanía de centros de abastecimiento",
    ],
    solutions: [
      "Mangueras compactas de alta presión",
      "Stock en zonas forestales del sur",
      "Asesoría técnica para selección de presión y radio",
    ],
  },
  {
    slug: "agroindustria",
    name: "Agroindustria",
    image: "/images/industries/agricola.jpg",
    short: "Riego, pulverización y maquinaria agrícola.",
    description:
      "Mangueras PVC y caucho para riego, aspersión, conducción de fluidos y equipos agrícolas.",
    challenges: [
      "Exposición UV y cambios de temperatura",
      "Conducción de agua y químicos agrícolas",
      "Necesidad de flexibilidad y ligereza",
    ],
    solutions: [
      "Mangueras PVC para riego y succión",
      "Mangueras de caucho para pulverización",
      "Conexiones camlock y racores agrícolas",
    ],
  },
  {
    slug: "alimentos",
    name: "Alimentos y Bebidas",
    image: "/images/industries/sector-alimentos.jpg",
    short: "Mangueras sanitarias para procesos alimentarios.",
    description:
      "Soluciones con certificación alimentaria para conducción de líquidos, vapor y limpieza CIP.",
    challenges: [
      "Requerimientos de higiene y limpieza CIP",
      "Trazabilidad y normas sanitarias",
      "Resistencia a temperaturas de esterilización",
    ],
    solutions: [
      "Mangueras de caucho con certificación alimentaria",
      "Mangueras de silicona y PTFE",
      "Conexiones sanitarias clamp y DIN",
    ],
  },
  {
    slug: "quimica",
    name: "Química",
    image: "/images/industries/quimica.jpg",
    short: "Resistencia a fluidos agresivos y abrasivos.",
    description:
      "Mangueras industriales para conducción de químicos, ácidos, solventes y fluidos corrosivos.",
    challenges: [
      "Fluidos altamente corrosivos",
      "Áreas clasificadas y seguridad",
      "Resistencia a presión y temperatura simultánea",
    ],
    solutions: [
      "Mangueras de caucho con liner químico resistente",
      "Mangueras PTFE y composite",
      "Conexiones en acero inoxidable",
    ],
  },
  {
    slug: "oil-gas",
    name: "Oil & Gas",
    image: "/images/industries/combustible.jpg",
    short: "Conexiones certificadas para hidrocarburos.",
    description:
      "Mangueras y acoples para transferencia de combustibles, aceites y gases industriales.",
    challenges: [
      "Transferencia de combustibles y aceites",
      "Cumplimiento de normas API y EN",
      "Ambientes con riesgo de explosión",
    ],
    solutions: [
      "Mangueras para combustibles con certificación",
      "Acoples secos (dry disconnect)",
      "Mangueras antiestáticas y resistentes al fuego",
    ],
  },
  {
    slug: "manufactura",
    name: "Manufactura",
    image: "/images/industries/manufactura.jpg",
    short: "Soluciones hidráulicas y neumáticas para producción.",
    description:
      "Mangueras, prensas y maquinaria para líneas de producción industrial, ensamblaje y automatización.",
    challenges: [
      "Alta exigencia de producción continua",
      "Múltiples líneas hidráulicas y neumáticas",
      "Precisión en prensado y corte",
    ],
    solutions: [
      "Prensas y cortadoras PRENSSO",
      "Mangueras hidráulicas de media y alta presión",
      "Conexiones rápidas para cambio ágil",
    ],
  },
  {
    slug: "acuicultura",
    name: "Acuicultura",
    image: "/images/industries/acuicola.jpg",
    short: "Soluciones para ambientes marinos y de cultivo.",
    description:
      "Mangueras industriales para centros de cultivo, alimentación, sistemas de aire y conducción en ambientes marinos.",
    challenges: [
      "Ambiente salino altamente corrosivo",
      "Conducción de aire, agua y alimento",
      "Operaciones offshore y remotas",
    ],
    solutions: [
      "Mangueras PVC y caucho resistentes a agua de mar",
      "Mangueras de aire para oxigenación",
      "Conexiones anticorrosivas y acoples rápidos",
    ],
  },
  {
    slug: "automotriz",
    name: "Automotriz",
    image: "/images/industries/automotriz.jpg",
    short: "Hidráulica y neumática para talleres y flotas.",
    description:
      "Mangueras y conexiones para sistemas hidráulicos de vehículos, equipos de diagnóstico y talleres mecánicos.",
    challenges: [
      "Diversidad de medidas y conexiones",
      "Compatibilidad con fluidos de freno y dirección",
      "Resistencia a aceites y temperaturas",
    ],
    solutions: [
      "Mangueras SAE para sistemas automotrices",
      "Conexiones métricas y JIC para talleres",
      "Prensas portátiles para servicio móvil",
    ],
  },
  {
    slug: "naval",
    name: "Naval",
    image: "/images/industries/naval.jpg",
    short: "Resistencia marina para flotas y astilleros.",
    description:
      "Mangueras y conexiones para sistemas hidráulicos navales, grúas portuarias y equipos de cubierta.",
    challenges: [
      "Corrosión por agua salada permanente",
      "Vibraciones y movimiento constante",
      "Normativas marítimas estrictas",
    ],
    solutions: [
      "Mangueras con recubrimiento marino",
      "Conexiones en acero inoxidable 316",
      "Certificaciones Lloyd's y DNV",
    ],
  },
  {
    slug: "transporte",
    name: "Transporte",
    image: "/images/industries/transporte.jpg",
    short: "Mangueras para flotas de carga y pasajeros.",
    description:
      "Soluciones hidráulicas y neumáticas para camiones, buses, grúas móviles y equipos de transporte pesado.",
    challenges: [
      "Uso intensivo y vibración en ruta",
      "Sistemas de freno y dirección hidráulica",
      "Mantenimiento en terreno",
    ],
    solutions: [
      "Mangueras de freno DOT certificadas",
      "Mangueras para dirección hidráulica",
      "Servicio móvil con prensas portátiles PRENSSO",
    ],
  },
]

export type Product = {
  slug: string
  name: string
  category: string
  group: "fittings" | "mangueras" | "prensas"
  brand: string
  industry: string
  image: string
  short: string
  fichaUrl?: string
  documentKey?: string
  specs: { label: string; value: string }[]
}

export const productCategories = [
  "Mangueras Hidráulicas",
  "Mangueras Industriales",
  "Mangueras PVC",
  "Prensas Hidráulicas",
  "Cortadoras",
  "Peladoras",
  "Insertadoras",
  "Maquinaria Auxiliar",
  "Conexiones y Acoples",
]

export const productBrands = ["Parker", "Gates", "Manuli", "Semperit", "Eaton", "Continental", "Alfagomma", "PRENSSO"]

export const products: Product[] = [
  // === MANGUERAS ===
  {
    slug: "manguera-hidraulica-4sh",
    name: "Manguera Hidráulica 4SH",
    category: "Mangueras Hidráulicas",
    group: "mangueras",
    brand: "Letone",
    industry: "Minería",
    image: "/images/products/manguera-hidraulica-4sh.png",
    documentKey: "MANGUERAS HIDRÁULICAS/MODELO MANGUERA HIDRÁULICA 4SH/FICHA TÉCNICA MANGUERA HIDRÁULICA 4SH.pdf",
    short:
      "Manguera hidráulica de cuatro espirales de acero para aplicaciones de muy alta presión y servicio severo.",
    specs: [
      { label: "Construcción", value: "Cuatro espirales de acero de alta resistencia" },
      { label: "Norma", value: "EN 856 4SH / SAE 100 R12" },
      { label: "Aplicación", value: "Sistemas hidráulicos de alta y extrema presión" },
    ],
  },
  {
    slug: "manguera-hidraulica-4sp",
    name: "Manguera Hidráulica 4SP",
    category: "Mangueras Hidráulicas",
    group: "mangueras",
    brand: "Letone",
    industry: "Minería",
    image: "/images/products/manguera-hidraulica-4sp.png",
    documentKey: "MANGUERAS HIDRÁULICAS/MODELO MANGUERA HIDRÁULICA 4SP/FICHA TÉCNICA MANGUERA HIDRÁULICA 4SP.pdf",
    short:
      "Manguera hidráulica de cuatro espirales de acero diseñada para soportar alta presión en maquinaria y equipos industriales.",
    specs: [
      { label: "Construcción", value: "Cuatro espirales de acero de alta resistencia" },
      { label: "Norma", value: "EN 856 4SP" },
      { label: "Aplicación", value: "Maquinaria pesada y sistemas hidráulicos" },
    ],
  },
  {
    slug: "manguera-hidraulica-r2",
    name: "Manguera Hidráulica SAE 100 R2 Letone",
    category: "Mangueras Hidráulicas",
    group: "mangueras",
    brand: "Letone",
    industry: "Minería",
    image: "/images/products/manguera-hidraulica-r2-nueva.png",
    documentKey: "MANGUERAS HIDRÁULICAS/MODELO MANGUERA HIDRÁULICA R2/FICHA TÉCNICA MANGUERA HIDRÁULICA R2.pdf",
    short:
      "Manguera hidráulica de doble trenzado de acero para líneas de alta presión en equipos móviles e industriales.",
    specs: [
      { label: "Construcción", value: "Doble trenzado de alambre de acero" },
      { label: "Norma", value: "SAE 100 R2AT / EN 853 2SN" },
      { label: "Aplicación", value: "Sistemas hidráulicos de alta presión" },
    ],
  },
  {
    slug: "manguera-hidraulica-r1",
    name: "Manguera Hidráulica SAE 100 R1 Letone",
    category: "Mangueras Hidráulicas",
    group: "mangueras",
    brand: "Letone",
    industry: "Minería" /* heredado de manguera-hidraulica-r2, no viene de la ficha */,
    image: "/images/products/manguera-hidraulica-r1.png",
    documentKey: "MANGUERAS HIDRÁULICAS/MODELO MANGUERA HIDRÁULICA R1/FICHA TECNICA MANGUERA HIDRAULICA R1.pdf",
    short:
      "Manguera hidráulica con doble capa de alambre de acero trenzado de alta resistencia para aceites hidráulicos derivados del petróleo.",
    specs: [
      { label: "Tubo interior", value: "Caucho sintético resistente a derivados del petróleo" },
      { label: "Refuerzo", value: "Doble capa de alambre de acero trenzado de alta resistencia" },
      { label: "Cubierta exterior", value: "Caucho sintético resistente a derivados del petróleo, a la abrasión, ozono y a la intemperie" },
      { label: "Temperatura", value: "-40 °C a +100 °C" },
      { label: "Tipo de cubierta", value: "Vendada / lisa" },
      { label: "Ciclos de impulso", value: "Mínimo 300.000 ciclos (1SN) y 500.000 ciclos (2SN), a 100 °C" },
      { label: "Presentación", value: "Rollos de 40, 50 y 100 metros" },
      { label: "Certificación", value: "MSHA" },
    ],
  },
  {
    slug: "manguera-hidraulica-r4",
    name: "Manguera Hidráulica SAE 100 R4 Letone",
    category: "Mangueras Hidráulicas",
    group: "mangueras",
    brand: "Letone",
    industry: "Minería" /* heredado de manguera-hidraulica-r2, no viene de la ficha */,
    image: "/images/products/manguera-hidraulica-r4.png",
    documentKey: "MANGUERAS HIDRÁULICAS/MODELO MANGUERA HIDRÁULICA R4/FICHA TECNICA MANGUERA HIDRAULICA R4.pdf",
    short:
      "Manguera hidráulica de succión con refuerzo textil y espiral de acero anticolapso para succión, resistente al aceite y la abrasión.",
    specs: [
      { label: "Norma", value: "SAE 100R4" },
      { label: "Tubo interior", value: "Caucho sintético negro resistente al aceite" },
      { label: "Refuerzo", value: "Una o dos capas de fibra trenzada/textil y una espiral de alambre de acero (anticolapso para succión)" },
      { label: "Cubierta exterior", value: "Caucho sintético negro resistente al aceite, a la intemperie y a la abrasión" },
      { label: "Temperatura", value: "-40 °C a +100 °C" },
      { label: "Diámetros", value: '3/8", 1/2", 5/8", 3/4" y 1"' },
      { label: "Ciclos de impulso", value: "Mínimo 1.000.000 de ciclos a 100 °C" },
      { label: "Presentación", value: "Rollos de 40 metros" },
      { label: "Certificación", value: "MSHA" },
    ],
  },
  {
    slug: "manguera-hidraulica-r6",
    name: "Manguera Hidráulica SAE 100 R6 Letone",
    category: "Mangueras Hidráulicas",
    group: "mangueras",
    brand: "Letone",
    industry: "Minería" /* heredado de manguera-hidraulica-r2, no viene de la ficha */,
    image: "/images/products/manguera-hidraulica-r6.png",
    documentKey: "MANGUERAS HIDRÁULICAS/MODELO MANGUERA HIDRÁULICA R6/FICHA TECNICA MANGUERA HIDRAULICA R6.pdf",
    short:
      "Manguera hidráulica con refuerzo de fibra tejida para aceite hidráulico, aceite lubricante, gasolina, aceite combustible, agua y aire.",
    specs: [
      { label: "Aplicación", value: "Adecuado para transportar aceite hidráulico a base de petróleo, aceite lubricante, gasolina, aceite combustible, agua y aire, etc." },
      { label: "Tubo interior", value: "Caucho sintético negro resistente al aceite" },
      { label: "Refuerzo", value: "Una capa de fibra tejida" },
      { label: "Cubierta exterior", value: "Caucho sintético negro resistente al aceite, a la intemperie y al desgaste" },
      { label: "Temperatura", value: "-40 °C a +100 °C" },
      { label: "Diámetros", value: '3/8", 1/2", 5/8", 3/4" y 1"' },
      { label: "Ciclos de impulso", value: "Mínimo 1.000.000 de ciclos a 100 °C" },
      { label: "Presentación", value: "Rollos de 40 metros" },
      { label: "Certificación", value: "MSHA" },
    ],
  },
  {
    slug: "manguera-hidraulica-r12",
    name: "Manguera Hidráulica SAE 100 R12 Letone",
    category: "Mangueras Hidráulicas",
    group: "mangueras",
    brand: "Letone",
    industry: "Minería" /* heredado de manguera-hidraulica-r2, no viene de la ficha */,
    image: "/images/products/manguera-hidraulica-r12.png",
    documentKey: "MANGUERAS HIDRÁULICAS/MODELO MANGUERA HIDRÁULICA R12/FICHA TECNICA MANGUERA HIDRAULICA R12.pdf",
    short:
      "Manguera hidráulica de cuatro capas de alambre de acero para las duras condiciones de manguera de alta temperatura y media presión.",
    specs: [
      { label: "Aplicación", value: "Adecuado para usar aceite hidráulico a base de aceite, es adecuado para las duras condiciones de manguera de alta temperatura y media presión" },
      { label: "Tubo interior", value: "Capa interior de caucho sintético resistente al calor" },
      { label: "Refuerzo", value: "Capa de bobinado de alambre de acero de cuatro capas" },
      { label: "Cubierta exterior", value: "Caucho sintético resistente a la intemperie y al aceite" },
      { label: "Temperatura", value: "-40 °C a +100 °C" },
      { label: "Diámetros", value: '3/8", 1/2", 5/8", 3/4" y 1"' },
      { label: "Ciclos de impulso", value: "Mínimo 1.000.000 de ciclos a 100 °C" },
      { label: "Presentación", value: "Rollos de 40 metros" },
      { label: "Certificación", value: "MSHA" },
    ],
  },
  {
    slug: "manguera-hidraulica-alta-presion",
    name: "Manguera Hidráulica Alta Presión SAE 100 R2",
    category: "Mangueras Hidráulicas",
    group: "mangueras",
    brand: "Parker",
    industry: "Minería",
    image: "/images/products/manguera-hidraulica-r2.jpg",
    short:
      "Manguera de caucho con doble trenzado de acero para aplicaciones de alta presión en maquinaria pesada.",
    specs: [
      { label: "Presión", value: "Hasta 5.800 PSI" },
      { label: "Temperatura", value: "-40°C a +100°C" },
      { label: "Norma", value: "SAE 100 R2AT / EN 853 2SN" },
      { label: "Diámetros", value: '1/4" a 2"' },
    ],
  },
  {
    slug: "manguera-extrema-presion-r15",
    name: "Manguera Extrema Presión SAE 100 R15",
    category: "Mangueras Hidráulicas",
    group: "mangueras",
    brand: "Gates",
    industry: "Minería",
    image: "/images/products/manguera-hidraulica-r15.png",
    documentKey: "MANGUERAS HIDRÁULICAS/MODELO MANGUERA HIDRÁULICA R15/FICHA TECNICA MANGUERA HIDRAULICA R15.pdf",
    short:
      "Manguera de 4 y 6 espirales de acero para equipos de minería y perforación con presiones extremas.",
    specs: [
      { label: "Presión", value: "Hasta 6.000 PSI" },
      { label: "Temperatura", value: "-40°C a +121°C" },
      { label: "Norma", value: "SAE 100 R15" },
      { label: "Aplicación", value: "Minería y perforación" },
    ],
  },
  {
    slug: "manguera-pvc-succion",
    name: "Manguera PVC Succión y Descarga",
    category: "Mangueras PVC",
    group: "mangueras",
    brand: "Continental",
    industry: "Agroindustria",
    image: "/images/products/manguera-pvc-real.png",
    short:
      "Manguera PVC reforzada con espiral rígido para succión y descarga de agua, aire y líquidos.",
    specs: [
      { label: "Presión", value: "Hasta 150 PSI" },
      { label: "Temperatura", value: "-10°C a +60°C" },
      { label: "Material", value: "PVC material virgen" },
      { label: "Diámetros", value: '3/4" a 8"' },
    ],
  },
  {
    slug: "conexiones-jic-acero",
    name: "Conexiones JIC 37° Acero Carbono",
    category: "Conexiones y Acoples",
    group: "fittings",
    brand: "Parker",
    industry: "Construcción",
    image: "/images/products/conexion-jic-real.jpg",
    short:
      "Fittings JIC 37° en acero carbono con acabado zinc para líneas hidráulicas de media y alta presión.",
    specs: [
      { label: "Norma", value: "SAE J514 / JIC 37°" },
      { label: "Material", value: "Acero carbono zincado" },
      { label: "Presión", value: "Hasta 5.000 PSI" },
      { label: "Medidas", value: '1/4" a 1-1/2"' },
    ],
  },
  {
    slug: "ferrula-sae-r1-at",
    name: "Férula SAE R1AT",
    category: "Conexiones y Acoples",
    group: "fittings",
    brand: "Parker",
    industry: "Minería",
    image: "/images/products/ferrula-sae-r1-at.png",
    short: "Férula SAE para armado de mangueras hidráulicas de alta presión.",
    specs: [
      { label: "Norma", value: "SAE 100 R1AT" },
      { label: "Aplicación", value: "Mangueras hidráulicas" },
      { label: "Material", value: "Acero carbono" },
    ],
  },
  {
    slug: "ferrula-sae-r2-at",
    name: "Férula SAE R2AT",
    category: "Conexiones y Acoples",
    group: "fittings",
    brand: "Parker",
    industry: "Minería",
    image: "/images/products/ferrula-sae-r2-at.png",
    short: "Férula SAE para armado de mangueras hidráulicas de doble trenzado.",
    specs: [
      { label: "Norma", value: "SAE 100 R2AT" },
      { label: "Aplicación", value: "Mangueras hidráulicas" },
      { label: "Material", value: "Acero carbono" },
    ],
  },
  {
    slug: "ferrula-din-r1-r2-at",
    name: "Férula DIN R1/R2AT",
    category: "Conexiones y Acoples",
    group: "fittings",
    brand: "Parker",
    industry: "Construcción",
    image: "/images/products/ferrula-din-r1-r2-at.png",
    short: "Férula DIN para ensamblaje de mangueras hidráulicas R1 y R2.",
    specs: [
      { label: "Norma", value: "DIN / EN 853" },
      { label: "Aplicación", value: "Mangueras R1 y R2" },
      { label: "Material", value: "Acero carbono" },
    ],
  },
  {
    slug: "ferrula-r7-r6-r14",
    name: "Férula R7, R6 y R14",
    category: "Conexiones y Acoples",
    group: "fittings",
    brand: "Parker",
    industry: "Construcción",
    image: "/images/products/ferrula-r7-r6-r14.png",
    short: "Férula para mangueras termoplásticas y aplicaciones hidráulicas compactas.",
    specs: [
      { label: "Aplicación", value: "Mangueras R7, R6 y R14" },
      { label: "Material", value: "Acero carbono" },
      { label: "Uso", value: "Armado hidráulico" },
    ],
  },
  {
    slug: "ferrula-r12-4sh-no-pelar",
    name: "Férula R12 4SH No Pelar",
    category: "Conexiones y Acoples",
    group: "fittings",
    brand: "Parker",
    industry: "Minería",
    image: "/images/products/ferrula-r12-4sh-no-pelar.png",
    short: "Férula no pelar para mangueras hidráulicas SAE 100 R12 y 4SH.",
    specs: [
      { label: "Aplicación", value: "R12 / 4SH" },
      { label: "Tipo", value: "No pelar" },
      { label: "Material", value: "Acero carbono" },
    ],
  },
  {
    slug: "ferrula-r12-4sh-pelar",
    name: "Férula R12 4SH Pelar",
    category: "Conexiones y Acoples",
    group: "fittings",
    brand: "Parker",
    industry: "Minería",
    image: "/images/products/ferrula-r12-4sh-pelar.png",
    short: "Férula pelar para mangueras hidráulicas SAE 100 R12 y 4SH.",
    specs: [
      { label: "Aplicación", value: "R12 / 4SH" },
      { label: "Tipo", value: "Pelar" },
      { label: "Material", value: "Acero carbono" },
    ],
  },
  {
    slug: "ferrula-r12-4sp-no-pelar",
    name: "Férula R12 4SP No Pelar",
    category: "Conexiones y Acoples",
    group: "fittings",
    brand: "Parker",
    industry: "Minería",
    image: "/images/products/ferrula-r12-4sp-no-pelar.png",
    short: "Férula no pelar para mangueras hidráulicas SAE 100 R12 y 4SP.",
    specs: [
      { label: "Aplicación", value: "R12 / 4SP" },
      { label: "Tipo", value: "No pelar" },
      { label: "Material", value: "Acero carbono" },
    ],
  },
  {
    slug: "ferrula-r12-4sp-pelar",
    name: "Férula R12 4SP Pelar",
    category: "Conexiones y Acoples",
    group: "fittings",
    brand: "Parker",
    industry: "Minería",
    image: "/images/products/ferrula-r12-4sp-pelar.png",
    short: "Férula pelar para mangueras hidráulicas SAE 100 R12 y 4SP.",
    specs: [
      { label: "Aplicación", value: "R12 / 4SP" },
      { label: "Tipo", value: "Pelar" },
      { label: "Material", value: "Acero carbono" },
    ],
  },
  {
    slug: "terminal-fjx-hembra",
    name: "Terminal FJX Hembra",
    category: "Conexiones y Acoples",
    group: "fittings",
    brand: "Parker",
    industry: "Construcción",
    image: "/images/products/female-fjx-hembra.png",
    short: "Terminal hembra FJX para conexiones hidráulicas de alta presión.",
    specs: [
      { label: "Tipo", value: "FJX hembra" },
      { label: "Material", value: "Acero carbono" },
      { label: "Aplicación", value: "Líneas hidráulicas" },
    ],
  },
  {
    slug: "terminal-fjx-90-hembra",
    name: "Terminal FJX Hembra 90°",
    category: "Conexiones y Acoples",
    group: "fittings",
    brand: "Parker",
    industry: "Construcción",
    image: "/images/products/female-fjx-90-hembra.png",
    short: "Terminal hembra FJX a 90° para facilitar el tendido de líneas hidráulicas.",
    specs: [
      { label: "Tipo", value: "FJX hembra 90°" },
      { label: "Material", value: "Acero carbono" },
      { label: "Aplicación", value: "Líneas hidráulicas" },
    ],
  },
  {
    slug: "terminal-fjx-one-piece",
    name: "Terminal FJX One Piece",
    category: "Conexiones y Acoples",
    group: "fittings",
    brand: "Parker",
    industry: "Minería",
    image: "/images/products/female-fjx-one-piece.png",
    short: "Terminal FJX de una pieza para ensamblajes hidráulicos confiables.",
    specs: [
      { label: "Tipo", value: "FJX one piece" },
      { label: "Material", value: "Acero carbono" },
      { label: "Aplicación", value: "Mangueras hidráulicas" },
    ],
  },
  // === MANGUERAS PVC NUEVAS (Letone) ===
  {
    slug: "pvc-agua-aire-negra-300psi",
    name: "Manguera PVC Agua/Aire Negra 300 PSI",
    category: "Mangueras PVC",
    group: "mangueras",
    brand: "Letone",
    industry: "Construcción",
    image: "/images/products/pvc-agua-aire-negra.jpg",
    short: "Manguera PVC negra para conducción de agua y aire comprimido hasta 300 PSI.",
    specs: [
      { label: "Presión", value: "300 PSI" },
      { label: "Aplicación", value: "Agua y aire" },
      { label: "Color", value: "Negra" },
      { label: "Material", value: "PVC reforzado" },
    ],
  },
  {
    slug: "pvc-aire-agua-amarilla-300psi",
    name: "Manguera PVC Aire/Agua Amarilla Rock Mining",
    category: "Mangueras PVC",
    group: "mangueras",
    brand: "Letone",
    industry: "Construcción",
    image: "/images/products/pvc-aire-agua-amarilla.jpg",
    fichaUrl: "https://softinnovacom-my.sharepoint.com/:b:/g/personal/carolina_arce_htochile_cl/IQBYcnk9yVzbQrkOA6nSfEUpAaoi2JEnLy5gnoL4eg2UFz8?e=HpMzgN",
    short: "Manguera PVC amarilla para aire y agua, presión de trabajo 300 PSI.",
    specs: [
      { label: "Presión", value: "300 PSI" },
      { label: "Aplicación", value: "Aire y agua" },
      { label: "Color", value: "Amarilla" },
      { label: "Material", value: "PVC reforzado" },
    ],
  },
  {
    slug: "pvc-cristal-reforzada-atoxica",
    name: "Manguera Cristal Reforzada Atóxica",
    category: "Mangueras PVC",
    group: "mangueras",
    brand: "Letone",
    industry: "Alimentos y Bebidas",
    image: "/images/products/pvc-cristal-atoxica.jpg",
    short: "Manguera cristal reforzada atóxica apta para uso alimentario y farmacéutico.",
    specs: [
      { label: "Certificación", value: "Atóxica / Alimentaria" },
      { label: "Material", value: "PVC cristal transparente" },
      { label: "Aplicación", value: "Alimentos, bebidas, farmacéutico" },
      { label: "Refuerzo", value: "Malla textil" },
    ],
  },
  {
    slug: "pvc-cristal-reforzada",
    name: "Manguera Cristal Reforzada",
    category: "Mangueras PVC",
    group: "mangueras",
    brand: "Letone",
    industry: "Agroindustria",
    image: "/images/products/pvc-cristal-reforzada.jpg",
    short: "Manguera PVC cristal reforzada con malla textil para uso general e industrial.",
    specs: [
      { label: "Material", value: "PVC cristal transparente" },
      { label: "Refuerzo", value: "Malla textil" },
      { label: "Aplicación", value: "Industrial general, riego" },
      { label: "Temperatura", value: "-5°C a +60°C" },
    ],
  },
  {
    slug: "pvc-amarilla-succion-descarga-leve",
    name: "Manguera PVC Amarilla Succión y Descarga Liviana",
    category: "Mangueras PVC",
    group: "mangueras",
    brand: "Letone",
    industry: "Agroindustria",
    image: "/images/products/pvc-amarilla-succion-leve.jpg",
    short: "Manguera PVC amarilla liviana con espiral rígido para succión y descarga de agua.",
    specs: [
      { label: "Tipo", value: "Succión y descarga liviana" },
      { label: "Color", value: "Amarilla" },
      { label: "Espiral", value: "PVC rígido" },
      { label: "Aplicación", value: "Agua, riego, descarga" },
    ],
  },
  {
    slug: "pvc-verde-succion-descarga-reforzada",
    name: "Manguera PVC Verde Succión y Descarga Reforzada",
    category: "Mangueras PVC",
    group: "mangueras",
    brand: "Letone",
    industry: "Agroindustria",
    image: "/images/products/pvc-verde-succion-reforzada.jpg",
    short: "Manguera PVC verde reforzada con espiral rígido para succión y descarga pesada.",
    specs: [
      { label: "Tipo", value: "Succión y descarga reforzada" },
      { label: "Color", value: "Verde" },
      { label: "Espiral", value: "PVC rígido reforzado" },
      { label: "Aplicación", value: "Agua, riego, minería" },
    ],
  },
  {
    slug: "pvc-naranja-succion-descarga-pesada",
    name: "Manguera PVC Naranja Succión y Descarga Pesada",
    category: "Mangueras PVC",
    group: "mangueras",
    brand: "Letone",
    industry: "Minería",
    image: "/images/products/pvc-naranja-succion-pesada.jpg",
    short: "Manguera PVC naranja para succión y descarga pesada en aplicaciones exigentes.",
    specs: [
      { label: "Tipo", value: "Succión y descarga pesada" },
      { label: "Color", value: "Naranja" },
      { label: "Espiral", value: "PVC rígido extra" },
      { label: "Aplicación", value: "Minería, construcción" },
    ],
  },
  {
    slug: "manguera-vapor-frigorifico",
    name: "Manguera Vapor Frigorífico",
    category: "Mangueras Industriales",
    group: "mangueras",
    brand: "Letone",
    industry: "Alimentos y Bebidas",
    image: "/images/products/manguera-vapor-frigorifico.jpg",
    short: "Manguera para vapor y aplicaciones frigoríficas con resistencia a altas y bajas temperaturas.",
    specs: [
      { label: "Aplicación", value: "Vapor y frigorífico" },
      { label: "Temperatura", value: "-40°C a +165°C" },
      { label: "Material", value: "Caucho EPDM" },
      { label: "Refuerzo", value: "Textil trenzado" },
    ],
  },
  // === PRENSAS HIDRÁULICAS PRENSSO ===
  {
    slug: "prensa-hidraulica-phv65tfp",
    name: "Prensa Hidráulica PHV65 TFP",
    category: "Prensas Hidráulicas",
    group: "prensas",
    brand: "PRENSSO",
    industry: "Manufactura",
    image: "/images/products/prensa-phv65-real.jpg",
    short:
      "Prensa hidráulica de alto rendimiento para prensado de mangueras de hasta 2\". Operación trifásica con panel digital.",
    specs: [
      { label: "Capacidad", value: 'Hasta 2"' },
      { label: "Fuerza", value: "65 toneladas" },
      { label: "Alimentación", value: "Trifásica 380V" },
      { label: "Panel", value: "Digital programable" },
    ],
  },
  {
    slug: "prensa-manual-pm30",
    name: "Prensa Manual PM30",
    category: "Prensas Hidráulicas",
    group: "prensas",
    brand: "PRENSSO",
    industry: "Manufactura",
    image: "/images/products/prensa-pm30.jpg",
    short:
      "Prensa manual compacta ideal para talleres con bajo volumen. Operación sin electricidad.",
    specs: [
      { label: "Capacidad", value: 'Hasta 1-1/4"' },
      { label: "Fuerza", value: "30 toneladas" },
      { label: "Operación", value: "Manual hidráulica" },
      { label: "Portabilidad", value: "Compacta y liviana" },
    ],
  },
  {
    slug: "prensa-hidraulica-mm40",
    name: "Prensa Hidráulica Manual MM40",
    category: "Prensas Hidráulicas",
    group: "prensas",
    brand: "PRENSSO",
    industry: "Manufactura",
    image: "/images/products/prensa-mm40.jpg",
    short:
      "Prensa hidráulica de accionamiento manual con 40 toneladas de fuerza. Ideal para servicio móvil.",
    specs: [
      { label: "Capacidad", value: 'Hasta 1-1/2"' },
      { label: "Fuerza", value: "40 toneladas" },
      { label: "Operación", value: "Manual hidráulica" },
      { label: "Uso", value: "Taller y terreno" },
    ],
  },
  {
    slug: "prensa-hidraulica-mp10t",
    name: "Prensa Hidráulica MP10T",
    category: "Prensas Hidráulicas",
    group: "prensas",
    brand: "PRENSSO",
    industry: "Manufactura",
    image: "/images/products/prensa-mp10t.jpg",
    short:
      "Prensa eléctrica de producción intensiva con panel táctil y dados intercambiables. Alta precisión de prensado.",
    specs: [
      { label: "Capacidad", value: 'Hasta 2"' },
      { label: "Fuerza", value: "100 toneladas" },
      { label: "Alimentación", value: "Trifásica 380V" },
      { label: "Control", value: "Panel táctil digital" },
    ],
  },
  {
    slug: "prensa-hidraulica-mp6ts",
    name: "Prensa Hidráulica MP6TS",
    category: "Prensas Hidráulicas",
    group: "prensas",
    brand: "PRENSSO",
    industry: "Manufactura",
    image: "/images/products/prensa-mp6ts.jpg",
    short:
      "Prensa hidráulica compacta de 60 toneladas con sistema automático de abertura. Producción media-alta.",
    specs: [
      { label: "Capacidad", value: 'Hasta 1-1/2"' },
      { label: "Fuerza", value: "60 toneladas" },
      { label: "Alimentación", value: "Trifásica 380V" },
      { label: "Sistema", value: "Abertura automática" },
    ],
  },
  {
    slug: "prensa-hidraulica-phv110tfp",
    name: "Prensa Hidráulica PHV110 TFP",
    category: "Prensas Hidráulicas",
    group: "prensas",
    brand: "PRENSSO",
    industry: "Manufactura",
    image: "/images/products/prensa-phv110tfp.jpg",
    short:
      "Prensa industrial de máxima capacidad para mangueras de hasta 4\". Uso intensivo en plantas de producción.",
    specs: [
      { label: "Capacidad", value: 'Hasta 4"' },
      { label: "Fuerza", value: "110 toneladas" },
      { label: "Alimentación", value: "Trifásica 380V" },
      { label: "Panel", value: "Digital programable TFP" },
    ],
  },
  // === CORTADORAS PRENSSO ===
  {
    slug: "cortadora-mc300",
    name: "Cortadora de Mangueras MC300",
    category: "Cortadoras",
    group: "prensas",
    brand: "PRENSSO",
    industry: "Manufactura",
    image: "/images/products/cortadora-mc300.jpg",
    short:
      "Cortadora eléctrica trifásica para mangueras hidráulicas. Corte limpio y preciso con disco diamantado.",
    specs: [
      { label: "Capacidad", value: 'Hasta 2"' },
      { label: "Motor", value: "Trifásico 380V 60Hz" },
      { label: "Disco", value: "Diamantado intercambiable" },
      { label: "Uso", value: "Taller industrial" },
    ],
  },
  {
    slug: "cortadora-mc3002-neumatica",
    name: "Cortadora Neumática MC3002",
    category: "Cortadoras",
    group: "prensas",
    brand: "PRENSSO",
    industry: "Manufactura",
    image: "/images/products/cortadora-mc3002.jpg",
    short:
      "Cortadora neumática de alta velocidad para líneas de producción. Operación con aire comprimido.",
    specs: [
      { label: "Capacidad", value: 'Hasta 2"' },
      { label: "Accionamiento", value: "Neumático" },
      { label: "Presión aire", value: "6-8 bar" },
      { label: "Velocidad", value: "Alta producción" },
    ],
  },
  {
    slug: "cortadora-mc4000",
    name: "Cortadora Industrial MC4000",
    category: "Cortadoras",
    group: "prensas",
    brand: "PRENSSO",
    industry: "Manufactura",
    image: "/images/products/cortadora-mc4000.jpg",
    short:
      "Cortadora de alta capacidad para mangueras de gran diámetro. Diseñada para producción intensiva.",
    specs: [
      { label: "Capacidad", value: 'Hasta 4"' },
      { label: "Motor", value: "Trifásico de alta potencia" },
      { label: "Disco", value: "Industrial reforzado" },
      { label: "Estructura", value: "Robusta con protección" },
    ],
  },
  // === PELADORAS PRENSSO ===
  {
    slug: "peladora-md3003",
    name: "Peladora de Mangueras MD3003",
    category: "Peladoras",
    group: "prensas",
    brand: "PRENSSO",
    industry: "Manufactura",
    image: "/images/products/peladora-md3003.jpg",
    short:
      "Peladora eléctrica trifásica para remoción de cubierta externa de mangueras antes del prensado.",
    specs: [
      { label: "Capacidad", value: 'Hasta 3"' },
      { label: "Motor", value: "Trifásico 380V 60Hz" },
      { label: "Tipo pelado", value: "Externo e interno" },
      { label: "Ajuste", value: "Profundidad regulable" },
    ],
  },
  {
    slug: "peladora-manual-mmd1000",
    name: "Peladora Manual MMD1000",
    category: "Peladoras",
    group: "prensas",
    brand: "PRENSSO",
    industry: "Manufactura",
    image: "/images/products/peladora-mmd1000.jpg",
    short:
      "Peladora manual compacta para talleres. Ideal para pelado rápido sin necesidad de energía eléctrica.",
    specs: [
      { label: "Capacidad", value: 'Hasta 1-1/4"' },
      { label: "Operación", value: "Manual" },
      { label: "Tipo pelado", value: "Externo" },
      { label: "Portabilidad", value: "Compacta para terreno" },
    ],
  },
  // === INSERTADORA ===
  {
    slug: "insertadora-mmt200",
    name: "Insertadora de Terminales MMT200",
    category: "Insertadoras",
    group: "prensas",
    brand: "PRENSSO",
    industry: "Manufactura",
    image: "/images/products/insertadora-mmt200.jpg",
    short:
      "Insertadora hidráulica para colocación de terminales en mangueras. Agiliza el proceso de ensamblaje.",
    specs: [
      { label: "Capacidad", value: 'Hasta 2"' },
      { label: "Fuerza", value: "Hidráulica" },
      { label: "Operación", value: "Semi-automática" },
      { label: "Uso", value: "Línea de ensamblaje" },
    ],
  },
  // === MAQUINARIA AUXILIAR PRENSSO ===
  {
    slug: "termo-sellado-psc60",
    name: "Máquina Termo Sellado PSC60",
    category: "Maquinaria Auxiliar",
    group: "prensas",
    brand: "PRENSSO",
    industry: "Manufactura",
    image: "/images/products/termo-sellado-psc60.jpg",
    short:
      "Máquina de termo sellado para protección de extremos de mangueras. Sello térmico limpio y profesional.",
    specs: [
      { label: "Tipo", value: "Termo sellado" },
      { label: "Temperatura", value: "Regulable" },
      { label: "Alimentación", value: "Monofásica 220V" },
      { label: "Aplicación", value: "Sellado de extremos" },
    ],
  },
  {
    slug: "difusor-calor-pdc80",
    name: "Difusor de Calor Térmico PDC80",
    category: "Maquinaria Auxiliar",
    group: "prensas",
    brand: "PRENSSO",
    industry: "Manufactura",
    image: "/images/products/difusor-pdc80.jpg",
    short:
      "Difusor térmico para facilitar la inserción de conexiones en mangueras de caucho. Calentamiento uniforme.",
    specs: [
      { label: "Tipo", value: "Difusor de calor" },
      { label: "Temperatura", value: "Hasta 200°C" },
      { label: "Alimentación", value: "Monofásica 220V" },
      { label: "Uso", value: "Pre-inserción de terminales" },
    ],
  },
  {
    slug: "aplicador-espiral-mce60",
    name: "Aplicador de Espiral MCE60",
    category: "Maquinaria Auxiliar",
    group: "prensas",
    brand: "PRENSSO",
    industry: "Manufactura",
    image: "/images/products/aplicador-mce60.jpg",
    short:
      "Máquina para aplicación de protección espiral en mangueras hidráulicas. Protege contra abrasión externa.",
    specs: [
      { label: "Tipo", value: "Aplicador de espiral" },
      { label: "Capacidad", value: "Múltiples diámetros" },
      { label: "Operación", value: "Semi-automática" },
      { label: "Protección", value: "Anti-abrasión" },
    ],
  },
  {
    slug: "organizador-pdv1000d",
    name: "Organizador de Mangueras PDV1000-D",
    category: "Maquinaria Auxiliar",
    group: "prensas",
    brand: "PRENSSO",
    industry: "Manufactura",
    image: "/images/products/organizador-pdv1000d.jpg",
    short:
      "Organizador desmontable para almacenamiento y despacho de mangueras. Optimiza espacio en taller.",
    specs: [
      { label: "Tipo", value: "Organizador desmontable" },
      { label: "Capacidad", value: "Hasta 1000 kg" },
      { label: "Material", value: "Acero reforzado" },
      { label: "Montaje", value: "Modular desmontable" },
    ],
  },
  {
    slug: "banco-prueba-mllts300",
    name: "Banco de Prueba y Limpieza MLLTS300",
    category: "Maquinaria Auxiliar",
    group: "prensas",
    brand: "PRENSSO",
    industry: "Manufactura",
    image: "/images/products/banco-mllts300.jpg",
    short:
      "Banco de prueba hidrostática y limpieza de mangueras. Verificación de estanqueidad post-prensado.",
    specs: [
      { label: "Presión prueba", value: "Hasta 300 bar" },
      { label: "Función", value: "Prueba + limpieza" },
      { label: "Alimentación", value: "Trifásica 380V" },
      { label: "Certificación", value: "Norma SAE" },
    ],
  },
  {
    slug: "banco-prueba-btm700",
    name: "Banco de Prueba BTM700",
    category: "Maquinaria Auxiliar",
    group: "prensas",
    brand: "PRENSSO",
    industry: "Manufactura",
    image: "/images/products/banco-btm700.jpg",
    short:
      "Banco de prueba de alta presión para ensayos de mangueras hidráulicas. Capacidad industrial.",
    specs: [
      { label: "Presión prueba", value: "Hasta 700 bar" },
      { label: "Función", value: "Prueba hidrostática" },
      { label: "Alimentación", value: "Mono/Trifásica" },
      { label: "Registro", value: "Digital con certificado" },
    ],
  },
]

export type TechDoc = {
  title: string
  brand: string
  category: string
  type: "Ficha Técnica" | "Catálogo" | "Manual" | "Certificación"
  model: string
}

export const docTypes = ["Ficha Técnica", "Catálogo", "Manual", "Certificación"]

export const techDocs: TechDoc[] = [
  { title: "Ficha Técnica Manguera SAE 100 R2", brand: "Parker", category: "Mangueras Hidráulicas", type: "Ficha Técnica", model: "SAE 100 R2AT" },
  { title: "Catálogo Mangueras Hidráulicas Alta Presión", brand: "Gates", category: "Mangueras Hidráulicas", type: "Catálogo", model: "MegaSys" },
  { title: "Manual Prensa Hidráulica PHV65 TFP", brand: "PRENSSO", category: "Prensas Hidráulicas", type: "Manual", model: "PHV65 TFP" },
  { title: "Manual Prensa Hidráulica PHV110 TFP", brand: "PRENSSO", category: "Prensas Hidráulicas", type: "Manual", model: "PHV110 TFP" },
  { title: "Ficha Técnica Prensa MP10T", brand: "PRENSSO", category: "Prensas Hidráulicas", type: "Ficha Técnica", model: "MP10T" },
  { title: "Ficha Técnica Prensa MP6TS", brand: "PRENSSO", category: "Prensas Hidráulicas", type: "Ficha Técnica", model: "MP6TS" },
  { title: "Ficha Técnica Cortadora MC300", brand: "PRENSSO", category: "Cortadoras", type: "Ficha Técnica", model: "MC300" },
  { title: "Ficha Técnica Cortadora MC4000", brand: "PRENSSO", category: "Cortadoras", type: "Ficha Técnica", model: "MC4000" },
  { title: "Ficha Técnica Cortadora Neumática MC3002", brand: "PRENSSO", category: "Cortadoras", type: "Ficha Técnica", model: "MC3002" },
  { title: "Ficha Técnica Peladora MD3003", brand: "PRENSSO", category: "Peladoras", type: "Ficha Técnica", model: "MD3003" },
  { title: "Ficha Técnica Peladora Manual MMD1000", brand: "PRENSSO", category: "Peladoras", type: "Ficha Técnica", model: "MMD1000" },
  { title: "Manual Insertadora MMT200", brand: "PRENSSO", category: "Insertadoras", type: "Manual", model: "MMT200" },
  { title: "Ficha Técnica Termo Sellado PSC60", brand: "PRENSSO", category: "Maquinaria Auxiliar", type: "Ficha Técnica", model: "PSC60" },
  { title: "Ficha Técnica Aplicador Espiral MCE60", brand: "PRENSSO", category: "Maquinaria Auxiliar", type: "Ficha Técnica", model: "MCE60" },
  { title: "Ficha Técnica Banco Prueba BTM700", brand: "PRENSSO", category: "Maquinaria Auxiliar", type: "Ficha Técnica", model: "BTM700" },
  { title: "Ficha Técnica Banco MLLTS300", brand: "PRENSSO", category: "Maquinaria Auxiliar", type: "Ficha Técnica", model: "MLLTS300" },
  { title: "Certificación ISO 9001 Manuli", brand: "Manuli", category: "Mangueras Hidráulicas", type: "Certificación", model: "Manuli Hydraulics" },
  { title: "Ficha Técnica Manguera PVC Succión", brand: "Continental", category: "Mangueras PVC", type: "Ficha Técnica", model: "PVC Spiral" },
  { title: "Catálogo Conexiones JIC/BSP/ORFS", brand: "Parker", category: "Conexiones y Acoples", type: "Catálogo", model: "Triple-Lok / EO" },
  { title: "Certificación SAE Mangueras Extrema Presión", brand: "Gates", category: "Mangueras Hidráulicas", type: "Certificación", model: "MXT R15" },
  { title: "Ficha Técnica Manguera Industrial Caucho", brand: "Alfagomma", category: "Mangueras Industriales", type: "Ficha Técnica", model: "Serie Industrial" },
]

export type BlogPost = {
  slug: string
  title: string
  category: string
  excerpt: string
  image: string
  date: string
  readTime: string
}

export const blogCategories = ["Hidráulica", "Industrial", "Casos de Éxito", "Maquinaria", "Normativas"]

export const blogPosts: BlogPost[] = [
  {
    slug: "hto-chile-recorre-el-pais",
    title: "HTO Chile recorre el país junto a Prensso Maquinarias para fortalecer soluciones industriales en terreno",
    category: "Maquinaria",
    excerpt:
      "Recorrido nacional junto a Prensso Maquinarias para fortalecer soluciones industriales directamente en terreno.",
    image: "https://blog.htochile.cl/images/blog/hto-chile-recorre-el-pais-featured.jpg",
    date: "27 Mar 2026",
    readTime: "3 min",
  },
  {
    slug: "almacenamiento-mangueras",
    title: "Cómo almacenar mangueras industriales correctamente y evitar fallas en operación",
    category: "Industrial",
    excerpt:
      "Prácticas correctas de almacenamiento para evitar degradación prematura y fallas operacionales en mangueras.",
    image: "https://blog.htochile.cl/images/blog/almacenamiento-mangueras-featured.png",
    date: "24 Mar 2026",
    readTime: "4 min",
  },
  {
    slug: "visita-forceline-brasil",
    title: "HTO Chile visita Forceline en Brasil para fortalecer nuevas alianzas industriales",
    category: "Alianzas",
    excerpt:
      "Visita a Forceline en Brasil para conocer su operación y fortalecer nuevas alianzas industriales.",
    image: "https://blog.htochile.cl/images/blog/visita-forceline-brasil-02.jpeg",
    date: "13 Mar 2026",
    readTime: "4 min",
  },
]
