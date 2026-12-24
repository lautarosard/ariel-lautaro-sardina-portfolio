/** Spanish copy, the source for every other language. */
import type { Copy } from './types';

export const es: Copy = {
  seo: {
    title: 'Lautaro Sardina · Sistemas web a medida en Buenos Aires',
    description:
      'Desarrollador Full-Stack. Reemplazo planillas manuales y software obsoleto por sistemas web modernos, seguros y fáciles de usar.',
    imageAlt:
      'Lautaro Sardina: desarrollo sistemas web a medida y automatizaciones para negocios. Al costado, parte del plano de una sala con un lugar elegido.',
  },
  notFound: {
    title: 'No encontramos esta página.',
    home: 'Ir al inicio',
  },
  profile: {
    role: 'Desarrollador Full-Stack & Consultor Técnico',
    location: 'Florencio Varela, Buenos Aires',
    whatsappMessage: 'Hola Lautaro, vi tu portfolio y quería consultarte por un proyecto.',
  },
  nav: {
    casos: 'Casos',
    servicios: 'Servicios',
    experiencia: 'Experiencia',
    contacto: 'Contacto',
  },
  hero: {
    availability: 'Disponible para proyectos freelance · Buenos Aires, Argentina',
    title: 'Desarrollo sistemas web a medida y automatizaciones para negocios.',
    lead: 'Ayudo a empresas e instituciones a reemplazar planillas manuales y software obsoleto por plataformas modernas, seguras y fáciles de usar. Stack principal: TypeScript, Node.js, React y PostgreSQL.',
    primaryCta: 'Consultar por un proyecto',
    secondaryCta: 'Ver casos de estudio',
    cvCta: 'Descargar CV (PDF)',
    cvCtaSpanishOnly: 'Descargar CV (PDF)',
  },
  seatMap: {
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
      sold: '{name}: ese lugar ya está vendido. Elegí otro.',
    },
    focusStates: {
      free: '{name}. Lugar libre.',
      sold: '{name}. Lugar vendido.',
      selected: '{name}. Lugar elegido.',
    },
  },
  caseLabels: {
    heading: 'Casos de estudio',
    problem: 'El problema',
    solution: 'La solución',
    result: 'El resultado',
    technical: 'Cómo está hecho',
    sideProjects: 'Otros proyectos',
    repoLink: 'Ver código en GitHub',
  },
  caseStudies: {
    abonos: {
      title: 'Venta y gestión de abonos para un teatro',
      client: 'Asociación Civil Juventus Lyrica, Teatro Avenida (CABA)',
      status: 'Desarrollo terminado, puesta en producción en curso',
      problem:
        'La venta anual de abonos depende de un software de escritorio de 1999, atado a una sola PC. No hay pagos online ni registro de qué usuario hace cada cosa, y los pasos manuales se prestan a errores.',
      solution:
        'Una plataforma web para la temporada 2027: tienda pública pensada para el celular y para mayores de 60 años, mapa de la sala, renovación con el DNI, cobro online con Mercado Pago o por transferencia, entradas con QR y un panel de boletería.',
      result:
        'Con la puesta en producción, la venta y la administración van a pasar a un solo sistema, accesible desde cualquier equipo y sin depender de hardware obsoleto.',
      highlights: [
        {
          title: 'Cobros con Mercado Pago',
          detail:
            'Integración con Checkout Pro: el pago se completa en Mercado Pago y los datos de la tarjeta no pasan por el sistema.',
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
      resultLabel: 'Qué va a cambiar',
    },
    expedientes: {
      title: 'Gestión y trazabilidad de expedientes',
      client: 'Oficina administrativa del sector público',
      status: 'En producción, en red local y sin internet',
      problem:
        'El seguimiento diario de expedientes GDE se hacía en planillas. Un error de tipeo creaba un registro duplicado, no quedaba historial de cambios y la información podía perderse.',
      solution:
        'Un sistema web interno, instalado en la red local, que centraliza el registro, la búsqueda y el seguimiento de expedientes y reingresos sin depender de una conexión a internet.',
      result:
        'Cada movimiento queda registrado, los números duplicados se detectan al cargar y toda la base se respalda automáticamente todos los días.',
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
    },
  },
  screenshots: {
    note: 'Pantallas del sistema, con datos ficticios.',
    enlarge: 'Ampliar imagen',
    close: 'Cerrar',
    fullSize: 'Ver en detalle',
    fit: 'Ajustar a la pantalla',
    images: {
      panel: {
        caption:
          'Panel de boletería: elección de butacas, datos del abonado y cobro inmediato o reserva de 72 horas.',
        alt: 'Pantalla de administración con el plano de platea: butacas libres, ocupadas y reservadas en distintos colores, dos elegidas en la fila 7 y, al costado, el total, los datos del abonado y la opción de reservar por 72 horas.',
      },
      phone: {
        caption: 'Compra desde el celular, con el plano ampliado y el total siempre a la vista.',
        alt: 'Vista de celular con las filas 3 a 9 de la platea, dos butacas marcadas en la fila 7, la referencia de estados y, abajo, el total y el botón Continuar.',
      },
      list: {
        caption: 'Listado de expedientes con búsqueda, filtros por fecha y reingresos.',
        alt: 'Tabla filtrada por la palabra «insumos», con ocho registros: fecha, números, motivo, área de destino, reingresos, quién lo cargó y botones para reingresar, editar, eliminar y ver el historial.',
      },
      history: {
        caption: 'Historial de un expediente: quién cambió qué, y cuándo.',
        alt: 'Ventana de historial con cinco movimientos en orden: creación, modificaciones y reingresos, cada uno con fecha, hora, usuario y el valor anterior y el nuevo.',
      },
    },
  },
  ticket: {
    title: 'Abono temporada 2027',
    disclaimer: 'Muestra sin valor',
    caption: 'Entrada ilustrativa. Muestra el lugar que elijas en el {map}.',
    captionLink: 'mapa de la sala',
  },
  duplicateDetector: {
    label: 'Cargar un expediente',
    messages: {
      duplicate: 'Duplicado: ya está cargado como {code}.',
      new: 'Es nuevo. Se guarda con el núcleo {core}.',
      incomplete: 'Falta el año o el número.',
    },
    caption:
      'Recreación de la detección de duplicados, con datos ficticios. Escribí el número como quieras.',
    records: {
      'EX-2026-00481502': {
        title: 'Pedido de insumos',
        date: '09/12',
      },
      'EX-2026-00479318': {
        title: 'Reparación de mobiliario',
        date: '10/12',
      },
      'EX-2025-00913077': {
        title: 'Renovación de contrato',
        date: '11/12',
      },
    },
  },
  sideProjects: {
    album: {
      title: 'Álbum digital interactivo',
      summary:
        'PWA gamificada para recorrer los stands de la Expo 2026 escaneando códigos QR. Guarda el avance en el propio teléfono, sin registro.',
    },
    eventQueue: {
      title: 'EventQueue',
      summary:
        'Sistema de turnos para eventos: cada visitante saca su número y el stand administra la fila en tiempo real. Los turnos se numeran con contadores atómicos en Redis.',
    },
  },
  servicesHeading: '¿Cómo puedo ayudar a tu negocio?',
  services: {
    systems: {
      title: 'Sistemas internos a medida',
      description:
        'Reemplazo planillas de Excel complejas y software viejo por aplicaciones web rápidas, con usuarios, permisos y respaldos automáticos.',
      exampleLink: 'Ver ejemplo: gestión de expedientes',
    },
    sales: {
      title: 'Ventas, pagos y reservas online',
      description:
        'Plataformas adaptadas a celulares, con Mercado Pago integrado, gestión de cupos o stock y paneles de administración claros.',
      exampleLink: 'Ver ejemplo: abonos para un teatro',
    },
    maintenance: {
      title: 'Mantenimiento evolutivo y soporte',
      description:
        'Acompañamiento mensual para que el sistema siga funcionando, sumar mejoras y resolver incidencias.',
    },
  },
  experienceLabels: {
    heading: 'Experiencia y formación',
    education: 'Formación',
  },
  experience: {
    freelance: {
      role: 'Desarrollador Full-Stack & Consultor Técnico',
      company: 'Freelance',
      period: 'Oct 2026 – Presente',
      description:
        'Desarrollo de punta a punta de sistemas web transaccionales y de gestión interna para clientes como Juventus Lyrica (Teatro Avenida).',
    },
    puerta18: {
      role: 'Technical Project Manager',
      company: 'Fundación Puerta 18',
      period: 'Ago 2026 – Presente',
      description:
        'Coordinación técnica y operativa de equipos de diseño, producción y desarrollo para la Expo 2026. Diseño de arquitectura y UX de dos PWAs interactivas.',
    },
    irsa: {
      role: 'QA Automation / Analyst Jr',
      company: 'IRSA Propiedades Comerciales (Programa Primer Empleo)',
      period: 'Mar 2026 – Jul 2026',
      description:
        'Arquitectura de automatización funcional desde cero para plataformas internas en Microsoft Teams, con Python, Selenium y Page Object Model. Pipelines de CI/CD en Azure DevOps y saneamiento de backlog en Jira y Power BI.',
    },
  },
  education: {
    engineering: {
      degree: 'Ingeniería en Informática',
      period: '2022 – Presente',
    },
    backend: {
      degree: 'Especialización Back-End (Node.js / Express)',
      period: 'Oct 2025 – Dic 2025',
    },
  },
  techStackGroups: {
    main: 'Stack principal',
    infrastructure: 'Infraestructura y herramientas',
  },
  contact: {
    heading: '¿Tenés un proyecto o proceso para mejorar?',
    lead: 'Escribime y coordinamos una charla breve para evaluar cómo resolverlo.',
    whatsappCta: 'Escribirme por WhatsApp',
    copyEmailCta: 'Copiar email',
    copiedMessage: 'Email copiado',
    copyFailedMessage: 'No se pudo copiar. El email quedó seleccionado.',
  },
  a11y: {
    skipLink: 'Saltar al contenido',
    mainNav: 'Principal',
    darkMode: 'Modo oscuro',
    language: 'Idioma',
  },
};
