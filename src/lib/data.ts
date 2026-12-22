export type ProjectCategory = "enterprise" | "ai-iot"

export const projectCategories: { id: ProjectCategory; label: string }[] = [
  { id: "enterprise", label: "ERP & SaaS" },
  { id: "ai-iot", label: "IA, IoT & Tiempo real" },
]

export interface Project {
  id: string
  title: string
  year: string
  category: ProjectCategory
  /** Contexto corto: empresa, curso o tipo de proyecto. */
  context: string
  /** Qué es, en una línea corta. */
  subtitle: string
  bgImage: string
  /** Captura principal del sistema. */
  posterImage: string
  /** Vistas adicionales opcionales dentro del visor del proyecto. */
  gallery?: { src: string; caption: string }[]
  description: string
  tags?: string[]
  githubUrl?: string
  liveUrl?: string
  /** Etiqueta de estado (p. ej. "En desarrollo") cuando no hay demo desplegada. */
  badge?: string
  demoCredentials?: {
    email?: string
    username?: string
    password: string
  }
}

export interface Capability {
  number: string
  title: string
  description: string
  image: string
}

export interface Testimonial {
  quote: string
  name: string
  role: string
}

export interface NavItem {
  name: string
  href: string
}

export const projects: Project[] = [
  {
    id: "tourism-hub",
    category: "enterprise",
    context: "ACIDE PERU",
    title: "Tourism Hub",
    year: "2026",
    subtitle: "ERP y operación integral para agencias de turismo",
    bgImage: "/images/project_5.png",
    posterImage: "/images/projects/tourism-hub.webp",
    gallery: [
      { src: "/images/projects/tourism-hub.webp", caption: "App Launcher" },
      { src: "/images/projects/tourism-hub-dashboard.webp", caption: "Dashboard Comercial" },
      { src: "/images/projects/tourism-hub-module.webp", caption: "Catálogo de Tours" },
    ],
    description:
      "Una agencia cotiza, reserva proveedores, sale con el grupo y al final tiene que cuadrar cuánto costó todo. Tourism Hub cubre ese ciclo: itinerarios editables, tarifarios, salidas con manifiesto, cobros multimoneda, liquidación por reserva y asistente conversacional IA con Gemini. Backend en .NET bajo Clean Architecture, DDD, patrón Outbox, un esquema PostgreSQL por módulo y notificaciones con SignalR.",
    tags: [".NET", "C#", "Entity Framework", "PostgreSQL", "SignalR", "Next.js", "Gemini AI"],
    liveUrl: "https://tourismhub-staging-frontend.acide.win/login",
    demoCredentials: {
      email: "admin@tourism-hub.dev",
      password: "Admin123!",
    },
  },
  {
    id: "suyu",
    category: "enterprise",
    context: "Proyecto propio",
    title: "Suyu",
    year: "2026",
    subtitle: "Plataforma SaaS comercial y POS con soporte offline",
    bgImage: "/images/project_7.webp",
    posterImage: "/images/projects/suyu.webp",
    gallery: [
      { src: "/images/projects/suyu.webp", caption: "App Launcher" },
      { src: "/images/projects/suyu-pos.webp", caption: "Punto de Venta (POS)" },
      { src: "/images/projects/suyu-inventory.webp", caption: "Inventario & Almacenes" },
    ],
    description:
      "ERP comercial multiempresa diseñado para puntos de venta, control de caja y turnos, kárdex de inventario por almacén, catálogo con IGV y sincronización offline idempotente sobre IndexedDB. Construido como Monolito Modular en Java 21 con Spring Boot y Spring Modulith, migraciones Flyway y PWA reactiva en Angular 19 con Signals.",
    tags: ["Java 21", "Spring Boot", "Spring Modulith", "Angular 19", "PostgreSQL", "Flyway", "Docker"],
  },
  {
    id: "warpweft",
    category: "enterprise",
    context: "Proyecto propio",
    title: "WarpWeft",
    year: "2026",
    subtitle: "ERP multiempresa para talleres de confección textil",
    bgImage: "/images/project_4.png",
    posterImage: "/images/projects/warpweft.webp",
    gallery: [
      { src: "/images/projects/warpweft.webp", caption: "Panel ERP Textil" },
      { src: "/images/projects/warpweft-login.webp", caption: "Acceso Corporativo" },
    ],
    description:
      "Pensado para talleres que hoy llevan cotizaciones, medidas y planillas en Excel. Cubre el flujo completo: cotización con PDF/Excel, orden de pedido, asignación a talleres, avance por trabajador, pago semanal y balance mensual. Backend en NestJS con Clean Architecture, DDD/CQRS, permisos RBAC y auditoría, con panel en Next.js.",
    tags: ["NestJS", "TypeScript", "Next.js", "PostgreSQL", "Prisma", "DDD / CQRS", "Docker"],
  },
  {
    id: "kipurest",
    category: "ai-iot",
    context: "Feria de Emprendimiento 2026",
    title: "KipuRest",
    year: "2026",
    subtitle: "Monitor gastronómico en vivo con visión artificial YOLO",
    bgImage: "/images/project_8.webp",
    posterImage: "/images/projects/kipurest.webp",
    gallery: [
      { src: "/images/projects/kipurest.webp", caption: "Live Vision IA" },
      { src: "/images/projects/kipurest-calibrar.webp", caption: "Calibración de mesas" },
    ],
    description:
      "Mide en tiempo real los tiempos de atención y rotación de mesas en restaurantes sin marcación manual y sin almacenar rostros. Analiza el salón en vivo con Python, FastAPI, Ultralytics YOLO y OpenCV sobre zonas calibrables, transmitiendo cronómetros, alertas de demora y sugerencias operativas por WebSockets a un panel en React.",
    tags: ["Python", "FastAPI", "Ultralytics YOLO", "OpenCV", "WebSockets", "React", "Tailwind CSS"],
    githubUrl: "https://github.com/rogerinfas/kipu-rest",
  },
  {
    id: "agrorover",
    category: "ai-iot",
    context: "IoT y Robótica · U. La Salle",
    title: "AgroRover",
    year: "2026",
    subtitle: "Rover agrícola con gemelo digital en tiempo real en el Edge",
    bgImage: "/images/project_9.webp",
    posterImage: "/images/projects/agrorover.webp",
    gallery: [
      { src: "/images/projects/agrorover.webp", caption: "Gemelo Digital 2D" },
      { src: "/images/projects/agrorover-hardware.webp", caption: "Prototipo físico ESP32" },
    ],
    description:
      "Sistema IoT Edge-Cloud para monitoreo y mapeo edáfico en campo. El firmware en C++ sobre ESP32 captura telemetría y odometría y la sincroniza en vivo con un gemelo digital serverless desplegado en Cloudflare Workers, Durable Objects (WebSockets) y base de datos Cloudflare D1.",
    tags: ["C++ (ESP32)", "Cloudflare Workers", "Durable Objects", "WebSockets", "Cloudflare D1", "TypeScript"],
    liveUrl: "https://agrorover.webcoresys.com",
    githubUrl: "https://github.com/rogerinfas/agrorover-digital-twin",
  },
  {
    id: "saas-core",
    category: "enterprise",
    context: "Proyecto propio",
    title: "SaaS Core",
    year: "2026",
    subtitle: "Base multi-tenant para productos SaaS B2B",
    bgImage: "/images/project_1.png",
    posterImage: "/images/projects/saas-core.webp",
    gallery: [
      { src: "/images/projects/saas-core.webp", caption: "Panel Multi-tenant" },
      { src: "/images/projects/saas-core-landing.webp", caption: "Planes & Facturación" },
    ],
    description:
      "Lo que todo SaaS necesita y nadie quiere rehacer: organizaciones, usuarios, roles y permisos (RBAC), invitaciones, auditoría, planes con límites y pasarela de cobro con Culqi. Diseñado bajo Clean Architecture y CQRS para acelerar el lanzamiento de nuevos productos.",
    tags: ["NestJS", "Node.js", "Next.js", "PostgreSQL", "Prisma", "Multi-tenant"],
  },
  {
    id: "transigo-gps",
    category: "ai-iot",
    context: "Tesis de investigación",
    title: "TransiGo",
    year: "2026",
    subtitle: "Monitoreo y optimización GPS de transporte público",
    bgImage: "/images/project_2.png",
    posterImage: "/images/projects/transigo.webp",
    gallery: [
      { src: "/images/projects/transigo.webp", caption: "Mapa GPS en vivo" },
      { src: "/images/projects/transigo-landing.webp", caption: "Portal SIT Arequipa" },
      { src: "/images/projects/transigo-login.webp", caption: "Acceso Operadores" },
    ],
    description:
      "Mapa en vivo de unidades de transporte en Arequipa desarrollado como proyecto de investigación. Cada unidad publica su telemetría por WebSockets para estimar tiempos de arribo por paradero, integrando editor de rutas sobre OpenStreetMap con trazado vial OSRM.",
    tags: ["NestJS", "Node.js", "WebSockets", "Next.js", "OpenStreetMap", "OSRM"],
    githubUrl: "https://github.com/rogerinfas/api-gps-based-transit-optimization",
  },
  {
    id: "misti",
    category: "enterprise",
    context: "CoreStack Solutions",
    title: "Misti",
    year: "2026",
    subtitle: "Plataforma SaaS de reservas para complejos deportivos",
    bgImage: "/images/project_3.png",
    posterImage: "/images/projects/misti.webp",
    gallery: [
      { src: "/images/projects/misti.webp", caption: "Agenda de Canchas" },
      { src: "/images/projects/misti-login.webp", caption: "Acceso Complejo" },
      { src: "/images/projects/misti-register.webp", caption: "Registro de Clientes" },
    ],
    description:
      "Sedes, canchas, horarios, tarifas, bloqueos, reservas y pagos en un solo panel, con una agenda diaria por cancha para visualizar disponibilidad al instante. Contenerizado con Docker y proxy inverso Traefik.",
    tags: ["NestJS", "Next.js", "PostgreSQL", "Prisma", "Docker", "Traefik"],
    githubUrl: "https://github.com/CoreStack-Solutions/court-booking-admin",
  },
  {
    id: "school-admin",
    category: "enterprise",
    context: "Cliente real · colegio",
    title: "School Admin",
    year: "2026",
    subtitle: "Gestión académica y administrativa para colegio en Arequipa",
    bgImage: "/images/project_6.png",
    posterImage: "/images/projects/school-admin.webp",
    gallery: [
      { src: "/images/projects/school-admin.webp", caption: "Panel Académico" },
      { src: "/images/projects/school-admin-admission.webp", caption: "Admisión Kanban" },
      { src: "/images/projects/school-admin-treasury.webp", caption: "Tesorería & Cobranzas" },
    ],
    description:
      "Desarrollado para un colegio real como cliente. Incluye admisión con tablero kanban de postulantes, matrícula con expediente familiar, horarios y carga docente, asistencia del personal por reconocimiento facial y módulo de cobranzas.",
    tags: ["NestJS", "Next.js", "PostgreSQL", "Prisma", "Docker"],
    githubUrl: "https://github.com/rogerinfas/software-project-management-course-project",
  },
]

export const capabilities: Capability[] = [
  {
    number: "(01)",
    title: "Arquitectura Backend Empresarial",
    description:
      "APIs modulares (DDD, Clean Architecture, CQRS) en .NET, NestJS, Spring Boot y FastAPI.",
    image: "/images/capabilities/backend.svg",
  },
  {
    number: "(02)",
    title: "Desarrollo Web Full-Stack & PWA",
    description:
      "Interfaces reactivas en Angular, React y Next.js conectadas a backends de misión crítica.",
    image: "/images/capabilities/fullstack.svg",
  },
  {
    number: "(03)",
    title: "ERPs, Odoo e Integraciones SUNAT",
    description:
      "Módulos Odoo (Python/XML-RPC), facturación electrónica SUNAT, webhooks y sincronización API.",
    image: "/images/capabilities/performance.svg",
  },
  {
    number: "(04)",
    title: "Datos, Cloud & Edge DevOps",
    description:
      "PostgreSQL multiesquema, EF Core, Prisma, Docker, CI/CD y Cloudflare Workers.",
    image: "/images/capabilities/cloud.svg",
  },
  {
    number: "(05)",
    title: "IA Aplicada, Visión & Tiempo Real",
    description:
      "Asistentes con Gemini AI, detección en vivo con YOLO/OpenCV, WebSockets y SignalR.",
    image: "/images/capabilities/ui-motion.svg",
  },
]

export const testimonials: Testimonial[] = [
  {
    quote:
      "Trabajar con Roger nos ayudó a ordenar un sistema que ya se había vuelto difícil de mantener. Diseñó la base de datos y las APIs pensando en la operación diaria de nuestra empresa de transporte en Arequipa, incluso cuando aumentaban las consultas y el seguimiento de unidades.",
    name: "Gabriel Torres",
    role: "Responsable de Tecnología · Empresa de transporte, Arequipa",
  },
  {
    quote:
      "Roger entendió rápido las necesidades de nuestro negocio local y convirtió varios procesos manuales en una plataforma sencilla de usar. Hoy podemos atender reservas y consultas de clientes de Yanahuara, Cayma y Cerro Colorado sin depender de hojas de cálculo.",
    name: "Valentina Ríos",
    role: "Fundadora · Servicios y reservas, Arequipa",
  },
  {
    quote:
      "Lo que más valoro de Roger es que no se queda solo en la interfaz. Puede conversar sobre la experiencia del usuario y, al mismo tiempo, resolver el modelo de datos, la API y el despliegue para que el producto funcione de verdad.",
    name: "Andrés Molina",
    role: "Ingeniero de Software · Consultora tecnológica, Arequipa",
  },
  {
    quote:
      "Roger nos ayudó a convertir un proceso de atención que llevábamos por WhatsApp y archivos separados en una herramienta mucho más ordenada. Su trabajo fue claro, práctico y pensado para el ritmo real de un negocio local.",
    name: "Patricia Salazar",
    role: "Administradora · Negocio gastronómico, Arequipa",
  },
  {
    quote:
      "Necesitábamos una plataforma que pudiera crecer sin complicar al equipo. Roger propuso una solución sencilla para comenzar, pero con una arquitectura preparada para sumar usuarios, reportes e integraciones más adelante.",
    name: "Luis Cáceres",
    role: "Coordinador de Operaciones · Empresa de servicios, Arequipa",
  },
]

export const navItems: NavItem[] = [
  { name: "Inicio", href: "#home" },
  { name: "Proyectos", href: "#work" },
  { name: "Sobre mí", href: "#studio" },
  { name: "Valor", href: "#valor" },
  { name: "Contacto", href: "#contact" },
]
