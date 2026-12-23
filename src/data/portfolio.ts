/**
 * All visible copy and data for the site. Components read from here
 * and never hardcode text.
 */

export interface Highlight {
  title: string;
  detail: string;
}

export interface CaseStudy {
  id: string;
  demo: 'seat-map' | 'duplicates';
  title: string;
  client: string;
  status: string;
  problem: string;
  solution: string;
  result: string;
  /** Replaces the default "El resultado" label (caseLabels.result) for this case. */
  resultLabel?: string;
  highlights: Highlight[];
  stack: string[];
}

export interface SideProject {
  title: string;
  client: string;
  summary: string;
  stack: string[];
  repo?: string;
}

export interface Service {
  title: string;
  description: string;
  /** The case that proves the service. */
  example?: { label: string; href: string };
}

export interface Job {
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface Education {
  degree: string;
  school: string;
  period: string;
}

export const locale = {
  lang: 'es-AR',
  openGraph: 'es_AR',
};

export const profile = {
  name: 'Lautaro Sardina',
  role: 'Desarrollador Full-Stack & Consultor Técnico',
  location: 'Florencio Varela, Buenos Aires',
  email: 'lautarosardina@gmail.com',
  phone: '+54 11 6133-3817',
  whatsapp:
    'https://wa.me/5491161333817?text=' +
    encodeURIComponent('Hola Lautaro, vi tu portfolio y quería consultarte por un proyecto.'),
  linkedin: 'https://linkedin.com/in/ariel-lautaro-sardina',
  github: 'https://github.com/lautarosard',
  /** The download link renders only when this file exists in /public. */
  cv: '/cv/CV_Lautaro_Sardina.pdf',
};

export const seo = {
  title: 'Lautaro Sardina · Sistemas web a medida en Buenos Aires',
  description:
    'Desarrollador Full-Stack. Reemplazo planillas manuales y software obsoleto por sistemas web modernos, seguros y fáciles de usar.',
  /** Stays false until launch (stage 6), so search engines skip the unfinished site. */
  indexable: false,
};

export const nav = [
  { label: 'Casos', href: '#casos' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Experiencia', href: '#experiencia' },
  { label: 'Contacto', href: '#contacto' },
];

/** Sections already on the page. Nav links and buttons that point to one appear once it is listed. */
export const builtSections: string[] = ['casos', 'servicios', 'experiencia', 'contacto'];

export const hero = {
  availability: 'Disponible para proyectos freelance · Buenos Aires, Argentina',
  title: 'Desarrollo sistemas web a medida y automatizaciones para negocios.',
  lead: 'Ayudo a empresas e instituciones a reemplazar planillas manuales y software obsoleto por plataformas modernas, seguras y fáciles de usar. Stack principal: TypeScript, Node.js, React y PostgreSQL.',
  primaryCta: 'Consultar por un proyecto',
  secondaryCta: 'Ver casos de estudio',
  cvCta: 'Descargar CV (PDF)',
};

export const caseLabels = {
  heading: 'Casos de estudio',
  problem: 'El problema',
  solution: 'La solución',
  result: 'El resultado',
  technical: 'Cómo está hecho',
  sideProjects: 'Otros proyectos',
};

export const caseStudies: CaseStudy[] = [
  {
    id: 'abonos',
    demo: 'seat-map',
    title: 'Venta y gestión de abonos para un teatro',
    client: 'Asociación Civil Juventus Lyrica, Teatro Avenida (CABA)',
    status: 'Desarrollo terminado, puesta en producción en curso',
    problem:
      'La venta anual de abonos depende de un software de escritorio de 1999, atado a una sola PC. No hay pagos online ni registro de qué usuario hace cada cosa, y los pasos manuales se prestan a errores.',
    solution:
      'Una plataforma web para la temporada 2027: tienda pública pensada para el celular y para mayores de 60 años, mapa de la sala, renovación con el DNI, cobro con tarjeta, Mercado Pago o transferencia, entradas con QR y un panel de boletería.',
    result:
      'Con la puesta en producción, la venta y la administración van a pasar a un solo sistema, accesible desde cualquier equipo y sin depender de hardware obsoleto.',
    resultLabel: 'Qué va a cambiar',
    highlights: [
      {
        title: 'Pagos sin salir del sitio',
        detail: 'Mercado Pago integrado con Checkout Bricks, sin redirecciones externas.',
      },
      {
        title: 'Reservas que vencen solas',
        detail:
          'Las reservas en efectivo expiran a las 72 horas y liberan el lugar. Los palcos se bloquean de forma atómica.',
      },
      {
        title: 'Panel con roles (RBAC)',
        detail:
          'Reasignación de butacas, reportes oficiales de ocupación e impresión en cartulina con CSS @media print.',
      },
      {
        title: 'Migración del padrón',
        detail: 'Pipeline ETL en Python y Pandas para limpiar y normalizar los datos históricos.',
      },
    ],
    stack: [
      'React',
      'TypeScript',
      'Node.js',
      'PostgreSQL',
      'Mercado Pago SDK',
      'Python (Pandas)',
      'CSS Print',
    ],
  },
  {
    id: 'expedientes',
    demo: 'duplicates',
    title: 'Gestión y trazabilidad de expedientes',
    client: 'Oficina administrativa del sector público',
    status: 'En producción, en red local y sin internet',
    problem:
      'El seguimiento diario de expedientes GDE se hacía en planillas. Un error de tipeo creaba un registro duplicado, no quedaba historial de cambios y la información podía perderse.',
    solution:
      'Un sistema web interno, instalado en la red local, que centraliza el registro, la búsqueda y el seguimiento de expedientes y reingresos sin depender de una conexión a internet.',
    result:
      'Cada movimiento queda registrado, los duplicados críticos se detectan al cargar y toda la base se respalda automáticamente todos los días.',
    highlights: [
      {
        title: 'Duplicados por núcleo GDE',
        detail: 'Compara año y número, y tolera espacios o guiones omitidos en la carga manual.',
      },
      {
        title: 'Auditoría inmutable',
        detail:
          'AuditLog, permisos por rol (RBAC) y bloqueo de edición y borrado sobre registros ya respaldados.',
      },
      {
        title: 'Respaldos',
        detail: 'pg_dump diario automático y respaldos a pedido desde la interfaz.',
      },
      {
        title: 'Despliegue offline',
        detail:
          'Imágenes Docker empaquetadas en .tar. Concurrencia resuelta en PostgreSQL con SELECT ... FOR UPDATE.',
      },
    ],
    stack: [
      'NestJS',
      'React',
      'TypeScript',
      'PostgreSQL',
      'Prisma',
      'Docker',
      'TanStack Query',
      'Tailwind CSS',
    ],
  },
];

export const sideProjects: SideProject[] = [
  {
    title: 'Álbum digital interactivo',
    client: 'Fundación Puerta 18',
    summary:
      'PWA gamificada para recorrer los stands de la Expo 2026 escaneando códigos QR. Guarda el avance en el propio teléfono, sin registro ni login.',
    stack: ['PWA', 'localStorage'],
  },
  {
    title: 'EventQueue',
    client: 'Fundación Puerta 18',
    summary:
      'Sistema de turnos para eventos: cada visitante saca su número y el stand administra la fila en tiempo real. Los turnos se numeran con contadores atómicos en Redis.',
    stack: ['Node.js', 'Express', 'Redis', 'WebSockets', 'React'],
  },
];

export const servicesHeading = '¿Cómo puedo ayudar a tu negocio?';

export const services: Service[] = [
  {
    title: 'Sistemas internos a medida',
    description:
      'Reemplazo planillas de Excel complejas y software viejo por aplicaciones web rápidas, con usuarios, permisos y respaldos automáticos.',
    example: { label: 'Ver ejemplo: gestión de expedientes', href: '#expedientes' },
  },
  {
    title: 'Ventas, pagos y reservas online',
    description:
      'Plataformas adaptadas a celulares, con Mercado Pago integrado, gestión de cupos o stock y paneles de administración claros.',
    example: { label: 'Ver ejemplo: abonos para un teatro', href: '#abonos' },
  },
  {
    title: 'Mantenimiento evolutivo y soporte',
    description:
      'Acompañamiento mensual para que el sistema siga funcionando, sumar mejoras y resolver incidencias.',
  },
];

export const experienceLabels = {
  heading: 'Experiencia y formación',
  education: 'Formación',
};

export const experience: Job[] = [
  {
    role: 'Desarrollador Full-Stack & Consultor Técnico',
    company: 'Freelance',
    period: 'Oct 2026 – Presente',
    description:
      'Desarrollo de punta a punta de sistemas web transaccionales y de gestión interna para clientes reales, entre ellos Juventus Lyrica (Teatro Avenida).',
  },
  {
    role: 'Technical Project Manager',
    company: 'Fundación Puerta 18',
    period: 'Ago 2026 – Presente',
    description:
      'Coordinación técnica y operativa de equipos de diseño, producción y desarrollo para la Expo 2026. Diseño de arquitectura y UX de dos PWAs interactivas.',
  },
  {
    role: 'QA Automation / Analyst Jr',
    company: 'IRSA Propiedades Comerciales (Programa Primer Empleo)',
    period: 'Mar 2026 – Jul 2026',
    description:
      'Arquitectura de automatización funcional desde cero para plataformas internas en Microsoft Teams, con Python, Selenium y Page Object Model. Pipelines de CI/CD en Azure DevOps y saneamiento de backlog en Jira y Power BI.',
  },
];

export const education: Education[] = [
  {
    degree: 'Ingeniería en Informática',
    school: 'Universidad Nacional Arturo Jauretche (UNAJ)',
    period: '2022 – Presente',
  },
  {
    degree: 'Especialización Back-End (Node.js / Express)',
    school: 'Fundación Puerta 18',
    period: 'Oct 2025 – Dic 2025',
  },
];

export const techStack = [
  {
    group: 'Stack principal',
    items: [
      'TypeScript',
      'JavaScript',
      'React',
      'Node.js',
      'NestJS',
      'Express',
      'PostgreSQL',
      'Prisma',
      'Tailwind CSS',
      'Python',
    ],
  },
  {
    group: 'Infraestructura y herramientas',
    items: [
      'Docker',
      'Redis',
      'WebSockets',
      'Azure DevOps (CI/CD)',
      'Git',
      'GitHub',
      'Linux',
      'Vite',
      'TanStack Query',
      'Zod',
    ],
  },
];

export const contact = {
  heading: '¿Tenés un proyecto o proceso para mejorar?',
  lead: 'Escribime y coordinamos una charla breve para evaluar cómo resolverlo.',
  whatsappCta: 'Escribirme por WhatsApp',
  copyEmailCta: 'Copiar email',
  copiedMessage: 'Email copiado',
  copyFailedMessage: 'No se pudo copiar. El email quedó seleccionado.',
  linkedinLabel: 'LinkedIn',
  githubLabel: 'GitHub',
};

export const a11y = {
  skipLink: 'Saltar al contenido',
};

export const seatMap = {
  label: 'Mapa de la sala. Movete con las flechas y elegí con Enter.',
  stage: 'Escenario',
  caption:
    'Probá elegir otro lugar. Versión esquemática del mapa de sala que desarrollé para un teatro, con ocupación ficticia.',
  names: {
    stalls: 'Platea, fila {row}, butaca {number}',
    box: 'Palco {number}',
    upper: 'Tertulia, fila {row}, butaca {number}',
  },
  messages: {
    boxSelected: '{name}: bloqueado entero, nadie más puede comprarlo.',
    seatSelected: '{name}: reservada para vos.',
    sold: '{name}: ya está vendido. Elegí otro.',
  },
  /** Spoken while moving with the keyboard, so the state never depends on colour. */
  focusStates: {
    free: '{name}. Lugar libre.',
    sold: '{name}. Lugar vendido.',
    selected: '{name}. Lugar elegido.',
  },
};

export const ticket = {
  title: 'Abono temporada 2027',
  disclaimer: 'Muestra sin valor',
  caption: {
    before: 'Entrada ilustrativa. Muestra el lugar que elijas en el ',
    link: 'mapa de la sala',
    after: '.',
  },
};

/** Every record here is fictional. */
export const duplicateDetector = {
  label: 'Cargar un expediente',
  initialValue: 'ex 2026 481502',
  examples: ['ex 2026 481502', 'EX202500913077', 'EX-2026-00500123'],
  records: [
    { code: 'EX-2026-00481502', title: 'Pedido de insumos', date: '09/12' },
    { code: 'EX-2026-00479318', title: 'Reparación de mobiliario', date: '10/12' },
    { code: 'EX-2025-00913077', title: 'Renovación de contrato', date: '11/12' },
  ],
  messages: {
    duplicate: 'Duplicado: ya está cargado como {code}.',
    new: 'Es nuevo. Se guarda con el núcleo {core}.',
    incomplete: 'Falta el año o el número.',
  },
  caption:
    'Recreación de la detección de duplicados, con datos ficticios. Escribí el número como quieras.',
};
