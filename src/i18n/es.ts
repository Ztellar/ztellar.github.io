import type { Dict } from './types';

export const es: Dict = {
  lang: 'es',
  meta: {
    title: 'Benjamín Salamanca — Full-Stack Developer',
    description:
      'Benjamín Salamanca, desarrollador full-stack de Temuco, Chile. Fundador de Spot Ticket, entradas que no se pueden falsificar, y autor de una prueba de edad que no revela tus datos.',
  },
  nav: { story: 'Historia', work: 'Trabajo', offline: 'Fuera del código', contact: 'Contacto', cv: 'CV' },
  langSwitch: { otherPath: '/en/', otherLabel: 'EN', ariaLabel: 'Switch to English' },
  skymap: {
    ariaLabel: 'Mapa de constelaciones: cada una lleva a una sección',
    hint: 'Cada constelación alrededor del agujero negro abre una sección.',
  },
  hero: {
    kicker: 'Temuco · Chile',
    name: 'Benjamín Salamanca',
    role: 'Desarrollador full-stack · Fundador de Spot Ticket',
    ctaStory: 'Leer la historia',
    ctaWork: 'Ver mi trabajo',
  },
  story: {
    heading: 'Órbita de transferencia',
    paragraphs: [
      'Siempre me gustó la astronomía. Quería estudiarla, pero eso significaba irme de Temuco y no fue posible, así que entré a Ingeniería Civil Informática en la Universidad de La Frontera.',
      'No era el plan original, pero ahí encontré otra cosa que me gusta igual: construir sistemas completos, desde los datos hasta la pantalla que alguien usa todos los días.',
      'Lo que más me mueve es construir cosas que arreglan problemas que vi de cerca. Como músico y como público vi fraudes con entradas, y de ahí nació Spot Ticket. Cuando se filtraron miles de fotos de carnets usadas para verificar edades en Discord, quise demostrar que eso se puede hacer sin entregar los datos, y de ahí nació mi prueba de edad de conocimiento cero.',
      'En el camino enseñé robótica a escolares, trabajé en una app en producción en República Dominicana e hice mi práctica en ESO, en el Observatorio Paranal, con la infraestructura que registra lo que pasa en sus telescopios. Ahí se juntaron las dos cosas que me gustan. Fue un hito del camino, no el destino: lo que sigue es seguir construyendo.',
    ],
    orbit: {
      ariaLabel: 'Diagrama de una órbita de transferencia desde Temuco hasta hoy, con los hitos del camino.',
      inner: 'Temuco',
      outer: 'Hoy',
      waypoints: [
        { year: '2021', label: 'Ingeniería Civil Informática, UFRO' },
        { year: '2022', label: 'Mentor en Fundación Mustakis' },
        { year: '2025', label: 'Prácticas y primer trabajo full-stack' },
        { year: '2025', label: 'Fundo Spot Ticket' },
        { year: '2026', label: 'Práctica en ESO · Observatorio Paranal' },
        { year: '2026', label: 'Prueba de edad de conocimiento cero' },
      ],
      caption:
        'Una órbita de transferencia de Hohmann lleva una nave de una órbita a otra dando medio rodeo. No es el camino más directo; es el que alcanza con lo que hay.',
    },
  },
  work: {
    heading: 'Trabajo',
    intro: 'Lo que construí por mi cuenta, contado con calma. El detalle de cargos y fechas está en el CV.',
    projects: [
      {
        name: 'Spot Ticket',
        tagline: 'Entradas que no se pueden falsificar, con reventa justa.',
        context: 'Fundador · Spot Ticket SpA · En producción, antes del lanzamiento · TICSUR 2026, Temuco',
        originHeading: 'Por qué existe',
        origin: [
          'Spot Ticket nace de tres lados de la misma experiencia. Como público, vi una y otra vez fraudes con entradas en grupos de Facebook. Como músico, organicé eventos con mis bandas anteriores y conocí desde adentro lo difícil que es vender entradas de forma ordenada. Y como fan, he ido a ver en vivo a varios de mis grupos favoritos.',
          'La idea es que comprar una entrada sea seguro para quien asiste y más justo para quien toca.',
        ],
        whatHeading: 'Qué hace',
        what: [
          'Cada entrada es un cNFT en Solana: no se puede duplicar ni falsificar.',
          'Reventa regulada, con reglas definidas por el organizador.',
          'Acceso por NFC con validación offline en la puerta.',
          'Fan-clubs y mayores ingresos para los artistas.',
        ],
        stack: ['Next.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'Redis', 'Solana cNFTs', 'Expo / React Native', 'NFC'],
        url: 'https://spoticket.cl',
        visit: 'spoticket.cl ↗',
      },
      {
        name: 'Prueba de edad sin datos',
        tagline: 'Demuestra que eres mayor de edad sin mostrar tu carnet.',
        context: 'Proyecto propio · Código abierto · Android · 2026',
        originHeading: 'Por qué existe',
        origin: [
          'Hoy, para probar que tienes 18 años, entregas tu carnet, y quien lo mira ve tu nombre, tu RUN, tu fecha de nacimiento y tu foto. En 2025 se filtraron miles de fotos de carnets que un proveedor guardaba para verificar la edad de usuarios de Discord.',
          'Quise demostrar que la verificación de edad puede existir sin que los datos salgan del teléfono de cada persona.',
        ],
        whatHeading: 'Qué hace',
        what: [
          'Lee el chip NFC de la cédula chilena y compara tu cara con la foto del chip, con detección de vida.',
          'El teléfono genera una prueba de conocimiento cero (RISC Zero): quien la recibe solo sabe que eres mayor de 18.',
          'Nada del carnet sale del teléfono: ni los datos, ni la foto, ni las imágenes de la cámara.',
          'Firma post-cuántica (ML-DSA-65); probada de punta a punta con una cédula real.',
        ],
        stack: ['Kotlin', 'Rust', 'RISC Zero', 'NFC · ICAO 9303', 'ML-DSA', 'Android'],
        url: 'https://github.com/Ztellar/zero-knowledge-age-proof',
        visit: 'Ver en GitHub ↗',
      },
    ],
    othersHeading: 'Otros trabajos',
    others: [
      {
        name: 'Logs de telescopios a Kafka',
        org: 'ESO · Observatorio Paranal',
        period: '2026',
        text: 'Práctica: migré la recolección de logs de telescopios e instrumentos a Kafka y actualicé dashboards antiguos de Grafana.',
      },
      {
        name: '3tiz',
        org: 'SM Factory',
        period: '2025 — 2026',
        text: 'Desarrollo y corrección de errores de una app Flask + Angular/Ionic en producción en República Dominicana, próxima a lanzarse en EE.UU.',
      },
      {
        name: 'Plataforma interna de métricas',
        org: 'CTR',
        period: '2025',
        text: 'Registro de métricas, horas extra y boletas para dos procesos de negocio. Angular, Spring Boot, CI/CD y VPS.',
      },
      {
        name: 'Pipeline de datos de flota',
        org: 'Transportes Llico',
        period: '2025',
        text: 'Data Warehouse y ETL con AWS y Spark para un sistema unificado de alertas, más una plataforma para visualizarlo.',
      },
    ],
    stackHeading: 'Con qué trabajo',
    stack: ['TypeScript', 'Node.js / NestJS', 'React / Next.js', 'React Native', 'Angular', 'Python', 'Rust', 'Kotlin', 'PostgreSQL', 'Redis', 'Kafka', 'Google Cloud', 'AWS', 'Solana'],
    cvNote: 'Ver CV completo',
  },
  offline: {
    heading: 'Fuera del código',
    intro: 'Lo que hago cuando no estoy programando.',
    music: {
      heading: 'Música',
      text: 'Escucho mucha música, casi siempre rock, metal o jazz fusión.',
      favoriteLabel: 'Banda favorita',
      favorite: 'Avenged Sevenfold',
      groups: [
        { label: 'Metal', items: ['Mastodon', 'Gojira', 'Megadeth', 'Ghost', 'Symphony X', 'Nightwish'] },
        { label: 'Fusión y city pop japonés', items: ['Casiopea', 'Masayoshi Takanaka', 'ryusenkei'] },
      ],
    },
    bass: {
      heading: 'Bajo',
      text: 'Toco bajo. Con mis bandas anteriores también organizábamos nuestros propios eventos, y de ahí nació parte de la idea de Spot Ticket.',
    },
    ygo: {
      heading: 'Yu-Gi-Oh!',
      deck: 'Kozmo',
      text: 'Mi deck favorito. Me gusta porque combina Star Wars con El Mago de Oz.',
    },
    travel: {
      heading: 'Viajar',
      text: 'Me gusta viajar y conocer lugares nuevos.',
    },
  },
  contact: {
    heading: 'Contacto',
    blurb: '¿Un proyecto, una oportunidad o conversar de software, astronomía o música? Escríbeme.',
    email: 'b.salamanca01@ufromail.cl',
    github: 'https://github.com/Ztellar',
    linkedin: 'https://www.linkedin.com/in/benjaminsalamanca/',
    cv: 'Descargar CV',
    builtWith: 'Hecho con Astro · estrellas del Yale Bright Star Catalog',
  },
  cv: {
    title: 'Desarrollador Full Stack · Fundador de Spot Ticket · Ingeniería Civil Informática',
    summary:
      'Desarrollador full stack enfocado en backend (TypeScript, Node.js, NestJS). Fundé Spot Ticket, una plataforma de ticketing en producción con microservicios en Google Cloud Run, y creé una prueba de edad de conocimiento cero en Rust. Experiencia con Apache Kafka en el Observatorio Paranal de ESO y pipelines de datos con AWS y Spark.',
    location: 'Temuco, Chile',
    experienceHeading: 'Experiencia',
    experience: [
      {
        role: 'Fundador y desarrollador',
        company: 'Spot Ticket SpA',
        period: 'Dic 2025 — Actualidad',
        bullets: [
          'Plataforma de ticketing en producción (spoticket.cl): 5 microservicios en NestJS sobre Google Cloud Run, web en Next.js y apps en Expo para el público y para validar en la puerta.',
          'Pagos con MercadoPago, reventa con precio máximo y regalías, Fan Clubs, y entradas emitidas como cNFT en Solana que se validan con QR rotativo o NFC, también sin conexión.',
          'Constituí la SpA en octubre de 2026; cumplimiento de la Ley 21.719 y más de 1.900 pruebas automatizadas en cada despliegue.',
        ],
      },
      {
        role: 'Práctica en Ingeniería de Software',
        company: 'ESO · Observatorio Paranal',
        period: 'Jul 2026 — Nov 2026',
        bullets: [
          'Migré la recolección de logs de telescopios e instrumentos a Apache Kafka, un componente crítico de la infraestructura de monitoreo.',
          'Actualicé dashboards construidos en versiones antiguas de Grafana.',
        ],
      },
      {
        role: 'Full-Stack Developer',
        company: 'SM Factory',
        period: 'Sept 2025 — Oct 2026',
        bullets: [
          'Desarrollo y corrección de errores de "3tiz", app en producción en República Dominicana y próxima a lanzarse en Estados Unidos.',
          'Mantenciones correctivas y evolutivas sobre una app Flask + Angular/Ionic/Capacitor en producción.',
        ],
      },
      {
        role: 'Práctica Full-Stack Developer',
        company: 'CTR',
        period: 'May 2025 — Jun 2025',
        bullets: [
          'Plataforma web interna para registro de métricas, horas extra y boletas de dos procesos de negocio.',
          'Frontend en Angular, backend en Spring Boot, CI/CD en Bitbucket y despliegue en VPS.',
        ],
      },
      {
        role: 'Práctica Full-Stack Developer',
        company: 'Transportes Llico',
        period: 'Ene 2025 — Feb 2025',
        bullets: [
          'Scripts de descarga automática de datos en tiempo real.',
          'Data Warehouse y procesos ETL con AWS y Spark para un sistema unificado de alertas.',
          'Plataforma web full-stack con CI/CD en GitLab para visualizar datos con alta granularidad.',
        ],
      },
      {
        role: 'Mentor',
        company: 'Fundación Mustakis',
        period: '2022 — 2026',
        bullets: [
          'Docente de talleres de robótica educativa y creación de videojuegos (Scratch y Roblox Studio) para estudiantes de 7° básico a 3° medio.',
        ],
      },
    ],
    skillsHeading: 'Tecnologías',
    skills: [
      { label: 'Lenguajes', items: ['TypeScript', 'JavaScript', 'Python', 'Java', 'Rust', 'Kotlin', 'SQL'] },
      { label: 'Frontend', items: ['React', 'Angular', 'Next.js', 'Ionic', 'Expo / React Native'] },
      { label: 'Backend', items: ['FastAPI', 'NestJS', 'Node.js', 'Spring Boot', 'Flask'] },
      { label: 'Bases de datos', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Supabase', 'Firebase'] },
      { label: 'Datos y observabilidad', items: ['Kafka', 'Spark', 'ETL', 'Data Warehouse', 'Grafana'] },
      { label: 'Cloud', items: ['AWS (EC2, S3, Lambda, Glue)', 'Google Cloud'] },
      { label: 'DevOps', items: ['GitHub Actions', 'GitLab CI/CD', 'Bitbucket CI/CD', 'VPS'] },
      { label: 'Blockchain y criptografía', items: ['Solana (cNFT)', 'Pruebas de conocimiento cero (RISC Zero)', 'ML-DSA'] },
      { label: 'Herramientas IA', items: ['Claude Code', 'GitHub Copilot', 'OpenCode'] },
    ],
    educationHeading: 'Educación',
    education: { degree: 'Ingeniería Civil Informática', school: 'Universidad de La Frontera', period: '2021 — Actualidad' },
  },
};
