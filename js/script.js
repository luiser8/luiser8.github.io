// ============================================================
// CONFIGURACIÓN: experiencias ocultas
// Agrega aquí el id de cada experiencia que NO quieras mostrar.
// Ids disponibles (atributo data-experience en index.html):
//   cardinal, live, psm, acl, boitas, camin, profesor,
//   smartWork, avior, satelca, soporte
// Ejemplo: const HIDDEN_EXPERIENCES = ["cardinal", "soporte"];
// ============================================================
const HIDDEN_EXPERIENCES = [];

HIDDEN_EXPERIENCES.forEach((id) => {
  document
    .querySelectorAll(`[data-experience="${id}"]`)
    .forEach((el) => el.remove());
});

document.addEventListener("DOMContentLoaded", function () {
  // Elementos del DOM

  const elements = {
    menuToggle: document.getElementById("menu-toggle"),

    nav: document.querySelector(".nav"),

    themeToggle: document.getElementById("theme-toggle"),

    themeIcon: document.querySelector(".theme-icon"),

    languageToggle: document.getElementById("language-toggle"),

    languageText: document.querySelector(".language-text"),

    year: document.getElementById("year"),
  };

  // Manejo del menú móvil

  if (elements.menuToggle && elements.nav) {
    elements.menuToggle.addEventListener("click", () => {
      elements.nav.classList.toggle("is-open");
    });

    // Cerrar menú al hacer clic en enlaces

    elements.nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        elements.nav.classList.remove("is-open");
      });
    });

    // Cerrar menú al hacer clic fuera

    document.addEventListener("click", (event) => {
      if (
        elements.nav.classList.contains("is-open") &&
        !elements.nav.contains(event.target) &&
        !elements.menuToggle.contains(event.target)
      ) {
        elements.nav.classList.remove("is-open");
      }
    });
  }

  // Actualizar año en el footer

  elements.year.textContent = new Date().getFullYear();

  // Manejo del tema

  const themeManager = {
    applyTheme(theme) {
      document.body.classList.remove("light", "dark");

      document.body.classList.add(theme);

      elements.themeIcon.textContent = theme === "dark" ? "☾" : "☼";

      localStorage.setItem("theme", theme);
    },

    toggleTheme() {
      const isDark = document.body.classList.contains("dark");

      this.applyTheme(isDark ? "light" : "dark");
    },

    loadTheme() {
      const savedTheme = localStorage.getItem("theme");

      const systemPrefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)",
      ).matches;

      if (savedTheme) {
        this.applyTheme(savedTheme);
      } else if (systemPrefersDark) {
        this.applyTheme("dark");
      } else {
        this.applyTheme("light");
      }
    },
  };

  elements.themeToggle.addEventListener("click", () =>
    themeManager.toggleTheme(),
  );

  themeManager.loadTheme();

  // Escuchar cambios en la preferencia del sistema

  window

    .matchMedia("(prefers-color-scheme: dark)")

    .addEventListener("change", (e) => {
      if (!localStorage.getItem("theme")) {
        themeManager.applyTheme(e.matches ? "dark" : "light");
      }
    });

  // Manejo de idiomas

  const languageManager = {
    currentLang: "es",

    translations: {
      es: {
        // Navegación

        experience: "Experiencia",

        projects: "Proyectos",

        education: "Educación",

        skills: "Habilidades",

        cv: "Currículum",

        "email.copied": "¡Copiado!",

        "email.arialabel": "Copiar email",

        // Titulo

        "title.name": "Luis Eduardo Rondón | Desarrollador",

        // Sección Intro

        "intro.name": "Luis Eduardo Rondón",

        "intro.title": "Hola, soy Luis Eduardo Rondón",

        "intro.subtitle":
          "Desarrollador de Software con 7+ años de experiencia, especializado en C#/.NET (aplicaciones escritorio, monolíticos, APIs) y en Node.js/NestJS (APIs), y en implementar frontends robustos con React y TypeScript para soluciones completas.",

        "intro.stacks":
          "Apasionado por la excelencia técnica, la mentoría y la colaboración en equipos de alto rendimiento.",

        // Sección Experiencia (según CV)
        "experience.title": "Experiencia",
        "experience.cardinal.title": "Cardinal Systems",
        "experience.cardinal.role": "Desarrollador Full Stack (Remoto)",
        "experience.cardinal.date": "Febrero 2026 – Diciembre 2026",
        "experience.cardinal.from": "Buenos Aires, Argentina",
        "experience.cardinal.work1.desc": "Desarrollé funcionalidades del módulo de Onboarding de Ingresantes de una plataforma de RR.HH. (Humanage), construido como microfrontend en Angular (componentes standalone) que se integra con el shell de la plataforma mediante web components compartidos, como la tabla de datos unificada.",
        "experience.cardinal.work2.desc": "Implementé la búsqueda avanzada de ingresantes con un drawer lateral de filtros (estado del ingresante y de la documentación) y chips de filtros aplicados. La integré con la API REST de candidatos y adapté las acciones masivas para que se apliquen solo a ingresantes activos.",
        "experience.cardinal.work3.desc": "Desarrollé la exportación de ingresantes a Excel (lista completa, con documentación y seleccionados), habilitada según reglas de elegibilidad que define el backend, con estados de carga y mensajes accesibles.",
        "experience.cardinal.work4.desc": "Construí la gestión documental de ingresantes: asignación y envío masivo de documentos, notificación de documentación pendiente, grilla de control documental y manejo de ingresantes confidenciales según roles y permisos.",
        "experience.cardinal.work5.desc": "Migré flujos de la aplicación legada al nuevo frontend sin cambiar la lógica de negocio ni la experiencia de usuario, con interfaz multilenguaje (español, inglés y portugués).",
        "experience.cardinal.work6.desc": "Mantuve la calidad del código con pruebas unitarias (Vitest) y participé del ciclo de entrega: desarrollo por historias de Jira, revisión de código por Pull Requests en GitHub y pase de funcionalidades de desarrollo a QA en ramas de release, incluida la resolución de conflictos de integración.",
        "experience.cardinal.badges": [".NET Framework", ".NET Core", "Angular", "TailwindCSS", "MongoDB", "Redis", "SQL Server", "NHibernate", "Docker", "Arquitectura Hexagonal", "Azure Functions", "Microsoft Azure", "Claude"],
        "experience.live.title": "LiveLify / Método Libre",
        "experience.live.role": "Desarrollador Full Stack – Freelance (Remoto)",
        "experience.live.date": "Junio 2025 – Enero 2026",
        "experience.live.from": "Santiago, Chile",
        "experience.live.work1.desc": "Diseñé e implementé una API REST para un sistema de gestión de metas personales, estructurado en 6 áreas clave de vida (Desarrollo personal, Profesional, Salud, Finanzas, Familia, Pareja). Utilicé Node.js con NestJS, PostgreSQL, Prisma ORM y Arquitectura Hexagonal para garantizar código limpio, mantenible y escalable.",
        "experience.live.work2.desc": "Desarrollé desde cero una aplicación web Frontend intuitiva en React y TailwindCSS, permitiendo a los usuarios crear proyectos, definir metas y visualizar su progreso de forma gráfica, con una lógica de negocio centralizada en la API para futura extensión a móvil.",
        "experience.live.work3.desc": "Creé el landing page de ventas del servicio, incluyendo presentación del producto, planes de precios e instrucciones de uso, utilizando React y TailwindCSS.",
        "experience.live.work4.desc": "Lideré el despliegue y la infraestructura, configurando la implementación en múltiples entornos mediante Google Cloud Services (GCP) y gestionando la configuración de dominios.",
        "experience.live.work5.desc": "Administré los recursos de GCP: permisos y cuentas de servicio (IAM), base de datos en Cloud SQL con backups automáticos, secretos, monitoreo y logs, y control de costos con presupuestos y alertas de facturación.",
        "experience.live.badges": ["Node.js", "NestJS", "React", "TailwindCSS", "PostgreSQL", "Prisma", "Docker", "Arquitectura Hexagonal", "Google Cloud Platform (GCP)"],
        "experience.psm.title": "Instituto Universitario Politécnico Santiago Mariño",
        "experience.psm.role": "Técnico IT y Desarrollador Full Stack – Freelance (Híbrido)",
        "experience.psm.date": "Noviembre 2022 – Abril 2025",
        "experience.psm.from": "Barcelona, Venezuela",
        "experience.psm.work1.desc": "Desarrollé y unifiqué la web oficial de la Universidad, centralizando el contenido de todas sus extensiones nacionales e implementando un panel de gestión interna para facilitar la administración del contenido. Tecnologías: React, TailwindCSS.",
        "experience.psm.work2.desc": "Creé una aplicación de gestión administrativa local para control de caja, reportes, inscripción de estudiantes y asignación de cuotas, optimizando procesos internos. Tecnologías: C# (.NET Framework), React, SQL Server.",
        "experience.psm.work3.desc": "Desarrollé una aplicación monolítica local para la consulta académica estudiantil (notas, historial, horarios), mejorando el acceso a la información. Tecnologías: C#, MVC (.NET Framework), SQL Server.",
        "experience.psm.work4.desc": "Implementé el Sistema Integrado de Gestión Bibliotecaria (SIGB) de la Universidad, con catálogo en línea, registro de usuarios, control de préstamos, devoluciones y reservas, inventario del material y reportes de uso, lo que modernizó la administración de la biblioteca. Tecnologías: C# (.NET), React, SQL Server.",
        "experience.psm.work5.desc": "Desarrollé la plataforma de pagos en línea para estudiantes (cuotas, inscripciones y aranceles), integrada con una pasarela de pago y con el sistema administrativo para conciliar los pagos y actualizar el estado de cuenta de forma automática. Tecnologías: C# (.NET), React, SQL Server.",
        "experience.psm.work6.desc": "Ejecuté funciones de Soporte Técnico IT y DBA, optimizando procesos en SQL Server y brindando asistencia en la administración de servidores locales (Active Directory, Proxy, File Server).",
        "experience.psm.badges": ["C#", ".NET Framework", "React", "SQL Server", "MVC", "TailwindCSS", "Active Directory"],
        "experience.acl.title": "ACL - ACHS",
        "experience.acl.role": "Desarrollador Full Stack (Remoto)",
        "experience.acl.date": "Octubre 2021 – Marzo 2025",
        "experience.acl.from": "Santiago, Chile",
        "experience.acl.work1.desc": "Colaboré en el desarrollo y mantenimiento de tres plataformas web críticas para la gestión de servicios de salud, impactando a más de 1,000 empresas y 5,000 usuarios.",
        "experience.acl.work2.desc": "Migré con éxito una aplicación principal de .NET Core 3.1 a .NET 8, implementando nuevos requerimientos y mejorando la eficiencia general del sistema.",
        "experience.acl.work3.desc": "Participé en el diseño e implementación de un sistema unificado de sesiones y roles (ACHS Virtual) utilizando una arquitectura de microservicios con patrón BFF.",
        "experience.acl.work4.desc": "Brindé soporte y mantenimiento continuo a un portafolio de aplicaciones corporativas dentro del equipo ACHS Mantención.",
        "experience.acl.work5.desc": "Establecí prácticas en Azure DevOps en 2 proyectos (SEL), utilizando Azure DevOps CI/CD y Docker para despliegues automatizados y consistentes.",
        "experience.acl.work6.desc": "Aseguré la calidad, seguridad y rendimiento del software mediante optimización de consultas SQL, análisis de ciberseguridad, revisiones de código con SonarQube, y la implementación de pruebas unitarias y de integración.",
        "experience.acl.badges": [".NET (Core/8)", "TypeScript", "NestJS", "React", "SQL Server", "Azure DevOps (CI/CD)", "Docker", "SonarQube"],
        "experience.boitas.title": "Boitas.com",
        "experience.boitas.role": "Desarrollador Full Stack (Remoto)",
        "experience.boitas.date": "Mayo 2021 – Octubre 2021",
        "experience.boitas.from": "Ciudad de México, México",
        "experience.boitas.work1.desc": "Colaboré en el desarrollo y mejora de una plataforma de e-commerce integrada (Web Boitas.com), abarcando el frontend de compras/reservas/pagos y su correspondiente sistema de back-office para administración, configuración y gestión de sesiones.",
        "experience.boitas.work2.desc": "Optimicé el rendimiento de búsquedas implementando Elasticsearch para manejar grandes volúmenes de datos de manera eficiente.",
        "experience.boitas.work3.desc": "Mejoré significativamente el sistema de notificaciones al rediseñar el servicio de envío de emails, implementando una cola de mensajería e integrando SendGrid para aumentar la eficiencia y confiabilidad de las comunicaciones automatizadas.",
        "experience.boitas.badges": ["Node.js", "Vue.js", "GraphQL", "MongoDB", "Elasticsearch", "SendGrid"],
        "experience.camin.title": "Camin Global",
        "experience.camin.role": "Desarrollador FrontEnd – Freelance (Híbrido)",
        "experience.camin.date": "Enero 2021 – Marzo 2022",
        "experience.camin.from": "Lechería, Venezuela",
        "experience.camin.work1.desc": "Lideré el desarrollo integral del sitio web oficial de MRW, desde el diseño hasta la implementación, incluyendo la funcionalidad central de seguimiento de envíos nacionales y la presentación gráfica de información corporativa y servicios.",
        "experience.camin.work2.desc": "Utilicé Vue.js y Nuxt.js para construir una aplicación web moderna, optimizada para rendimiento y experiencia de usuario.",
        "experience.camin.work3.desc": "Realicé optimizaciones clave de rendimiento, como la compresión de imágenes y reducción del tamaño de archivos, logrando una mejora significativa en la velocidad de carga del sitio web.",
        "experience.camin.work4.desc": "Integré y configuré la API del sistema de rastreo de envíos para la funcionalidad central del sitio.",
        "experience.camin.work5.desc": "Gestioné el despliegue completo en producción mediante el proveedor GoDaddy, configurando el servidor e instalando tanto el frontend (de mi desarrollo) como el backend y la base de datos MySQL.",
        "experience.camin.badges": ["Vue.js", "Nuxt.js", "MySQL", "GoDaddy"],
        "experience.avior.title": "Avior Airlines",
        "experience.avior.role": "Desarrollador Full Stack (Presencial)",
        "experience.avior.date": "Noviembre 2017 – Julio 2022",
        "experience.avior.from": "Barcelona, Venezuela",
        "experience.avior.work1.desc": "Contribuí al desarrollo de la web oficial de Avior Airlines, enfocado en la funcionalidad de reserva/compra de boletos y la integración de APIs con el proveedor SABRE. Desarrollé completamente el servicio de reembolso de boletos.",
        "experience.avior.work2.desc": "Configuré un servidor HTTPS y FTP para el desarrollo del proyecto web oficial, usando Ubuntu Server en AWS EC2.",
        "experience.avior.work3.desc": "Desarrollé de forma independiente la aplicación móvil \"Avior Calificaciones\", permitiendo a los usuarios evaluar su satisfacción con el servicio de la aerolínea.",
        "experience.avior.work4.desc": "Colaboré en el desarrollo de una aplicación gráfica de gestión ejecutiva para la presidencia, diseñada para consolidar y visualizar reportes de todos los departamentos en tiempo real, facilitando la toma de decisiones informadas.",
        "experience.avior.work5.desc": "Integré capacidades en tiempo real al sitio web mediante la implementación de APIs del proveedor SABRE, luego de una capacitación especializada, para gestionar datos de vuelos, estaciones de servicio y web check-in.",
        "experience.avior.badges": ["C#", ".NET Framework", "SQL Server", "React", "Ionic", "MVC", "SABRE API"],
        "experience.smartWork.title": "SmartWork",
        "experience.smartWork.role": "Desarrollador Full Stack (Remoto)",
        "experience.smartWork.date": "Abril 2020 – Enero 2021",
        "experience.smartWork.from": "Quito, Ecuador",
        "experience.smartWork.work1.desc": "Desarrollé una API REST para gestionar las adquisiciones de clientes y negocios, asignando locales y herramientas. Tecnologías: C#, .NET Framework, SQL Server.",
        "experience.smartWork.work2.desc": "Creé una plataforma web de back-office para la administración centralizada de usuarios, locales y catálogos de productos, optimizando la gestión operativa. Tecnologías: C# (.NET Framework), SQL Server, React.",
        "experience.smartWork.work3.desc": "Desarrollé una aplicación móvil integral para soportar las operaciones logísticas y de ventas, centralizando el acceso a datos y herramientas críticas para el personal en campo y gerentes. Tecnologías: React Native.",
        "experience.smartWork.badges": ["C#", ".NET Framework", "SQL Server", "React", "React Native"],
        "experience.satelca.title": "Satélites y Telecomunicaciones (Satelca)",
        "experience.satelca.role": "Desarrollador BackEnd (Presencial)",
        "experience.satelca.date": "Mayo 2017 – Noviembre 2017",
        "experience.satelca.from": "Lechería, Venezuela",
        "experience.satelca.work1.desc": "Diseñé y desarrollé librerías especializadas para la comunicación GPS con dispositivos importados, creando un sistema de rastreo vehicular homogéneo que optimizó el rendimiento de la flota y permitió su distribución como un servicio comercial. Tecnologías: Telefonía GSM (Digitel), C#, SQL Server.",
        "experience.satelca.work2.desc": "Lideré el desarrollo e implementación completa de un sistema administrativo interno para gestión de cobranza y facturación, planificando su arquitectura y ejecutando la implementación desde cero. Tecnologías: C#, .NET Framework, SQL Server.",
        "experience.satelca.badges": ["C#", ".NET Framework", "SQL Server", "Telefonía GSM (Digitel)"],
        "experience.profesor.title": "Profesor de programación en Programate",
        "experience.profesor.role": "Profesor de PHP, JavaScript, CSS y React (Presencial)",
        "experience.profesor.date": "Febrero 2020 – Diciembre 2022",
        "experience.profesor.from": "Puerto La Cruz, Venezuela",
        "experience.profesor.work1.desc": "Diseñé e impartí cursos de nivel básico e intermedio en PHP, JavaScript, CSS y React.",
        "experience.profesor.work2.desc": "Enfoqué la formación en proporcionar a los estudiantes una comprensión sólida de la programación backend con PHP y la capacidad de construir aplicaciones web completas utilizando este stack tecnológico.",
        "experience.profesor.badges": ["PHP", "JavaScript", "CSS", "React"],
        "experience.soporte.title": "Instituto Universitario de Tecnología Antonio José de Sucre",
        "experience.soporte.role": "Jefe de Soporte IT / Técnico de Sistemas (Presencial)",
        "experience.soporte.date": "Marzo 2008 – Mayo 2017",
        "experience.soporte.from": "Puerto La Cruz, Venezuela",
        "experience.soporte.work1.desc": "Gestioné y ejecuté soporte técnico integral a nivel local y remoto para usuarios, equipos (laboratorios), redes y servidores, realizando mantenimiento preventivo y correctivo de toda la infraestructura tecnológica.",
        "experience.soporte.work2.desc": "Evolucioné al rol de Jefe de Soporte IT, ampliando mis responsabilidades al soporte de aplicaciones administrativas y académicas críticas para todas las sedes y extensiones regionales de la institución.",
        "experience.soporte.work3.desc": "Diseñé y dicté capacitaciones especializadas a nivel de servidores, centradas en la implementación y administración de Active Directory en Windows Server 2012 R2.",
        "experience.soporte.badges": ["Windows Server 2012 R2", "Active Directory", "Redes"],

        // Habilidades (según CV)
        "skills.title": "Habilidades Técnicas",
        "skills.cat1.title": "Tecnologías Principales",
        "skills.cat1.row1.label": "Lenguajes & Backend Principal",
        "skills.cat1.row1.badges": ["C#", ".NET Framework", ".NET Core / .NET"],
        "skills.cat1.row2.label": "Stack Secundario (JavaScript/TypeScript)",
        "skills.cat1.row2.badges": ["JavaScript", "TypeScript", "Node.js", "NestJS"],
        "skills.cat2.title": "Frontend & Fullstack",
        "skills.cat2.row1.label": "Frameworks/Librerías",
        "skills.cat2.row1.badges": ["Angular", "React", "Vue.js"],
        "skills.cat2.row2.label": "Arquitectura Frontend",
        "skills.cat2.row2.badges": ["Microfrontends", "Web Components"],
        "skills.cat2.row3.label": "UI & Estilos",
        "skills.cat2.row3.badges": ["TailwindCSS", "Bootstrap", "Chakra UI", "MUI (Material UI)", "Angular Material"],
        "skills.cat3.title": "Inteligencia Artificial & LLMs",
        "skills.cat3.row1.label": "Integraciones con IA",
        "skills.cat3.row1.badges": ["APIs de LLMs (OpenAI, Anthropic Claude, Google Gemini)", "Function Calling / Tool Use", "Prompt Engineering"],
        "skills.cat3.row2.label": "RAG (Retrieval-Augmented Generation)",
        "skills.cat3.row2.badges": ["Embeddings", "Búsqueda semántica", "Chunking de documentos"],
        "skills.cat3.row3.label": "Bases de Datos Vectoriales",
        "skills.cat3.row3.badges": ["pgvector (PostgreSQL)"],
        "skills.cat3.row4.label": "Frameworks",
        "skills.cat3.row4.badges": ["LangChain", "Semantic Kernel (.NET)"],
        "skills.cat3.row5.label": "Chatbots & Agentes",
        "skills.cat3.row5.badges": ["Asistentes conversacionales con memoria de contexto", "Agentes con herramientas", "MCP (Model Context Protocol)"],
        "skills.cat3.row6.label": "Desarrollo asistido por IA",
        "skills.cat3.row6.badges": ["Claude Code", "GitHub Copilot"],
        "skills.cat4.title": "Bases de Datos & ORM",
        "skills.cat4.row1.label": "SQL",
        "skills.cat4.row1.badges": ["SQL Server", "MySQL", "PostgreSQL", "SQLite"],
        "skills.cat4.row2.label": "NoSQL & Cache",
        "skills.cat4.row2.badges": ["MongoDB", "Redis"],
        "skills.cat4.row3.label": "Vectoriales",
        "skills.cat4.row3.badges": ["pgvector", "Pinecone", "ChromaDB"],
        "skills.cat4.row4.label": "ORM/Herramientas",
        "skills.cat4.row4.badges": ["Entity Framework", "NHibernate", "Dapper", "Prisma", "GraphQL", "TypeORM", "SQLAlchemy"],
        "skills.cat5.title": "Ecosistemas Adicionales",
        "skills.cat5.row1.label": "Python",
        "skills.cat5.row1.badges": ["Flask", "FastAPI"],
        "skills.cat6.title": "Cloud, DevOps & Infraestructura",
        "skills.cat6.row1.label": "Cloud Platforms",
        "skills.cat6.row1.badges": ["Google Cloud Platform (GCP)", "Azure DevOps", "AWS EC2", "Render", "Netlify"],
        "skills.cat6.row2.label": "Servicios de IA en la nube",
        "skills.cat6.row2.badges": ["Azure OpenAI", "Google Vertex AI"],
        "skills.cat6.row3.label": "CI/CD & Despliegue",
        "skills.cat6.row3.badges": ["Azure Pipelines", "GitHub Actions", "Docker"],
        "skills.cat6.row4.label": "OS",
        "skills.cat6.row4.badges": ["Linux"],
        "skills.cat6.row5.label": "Calidad",
        "skills.cat6.row5.badges": ["SonarQube / SonarCloud"],
        "skills.cat6.row6.label": "Observabilidad & Trazabilidad",
        "skills.cat6.row6.badges": ["OpenTelemetry", "Grafana", "Azure Application Insights", "Dynatrace"],
        "skills.cat7.title": "Metodologías & Prácticas",
        "skills.cat7.row1.label": "Arquitecturas",
        "skills.cat7.row1.badges": ["Hexagonal", "DDD", "Microfrontends"],
        "skills.cat7.row2.label": "Pruebas",
        "skills.cat7.row2.badges": ["Unitarias (Vitest, Jest, xUnit)", "Integración", "E2E"],
        "skills.cat7.row3.label": "Buenas Prácticas",
        "skills.cat7.row3.badges": ["Revisión de Código", "Optimización de Rendimiento", "Análisis de Ciberseguridad", "Feature Flags"],

        // Sección Experiencia

        // Cardinal

        // LiveLify

        // ACL - ACHS

        // Politécnico Santiago Mariño

        // Boitas.com

        // Camin Global

        // Avior Airlines

        // SmartWork

        // Satelca

        // Profesor

        // Soporte IT

        // --- ESPAÑOL (es) ---

        "projects.title": "Proyectos",

        "projects.glucose.title": "Aplicación de Seguimiento de Glucosa",

        "projects.glucose.role": "Proyecto Personal",

        "projects.glucose.date": "Diciembre 2024 - Actualidad",

        "experience.glucose.from": "Barcelona, Venezuela",

        "projects.glucose.desc1":
          "Diseñé y desarrollé un sistema completo para el manejo de diabetes, con un núcleo que procesa y almacena mediciones, generando gráficos interactivos para el análisis de tendencias a lo largo del tiempo.",

        "projects.glucose.desc2":
          "Desarrollando un módulo para registrar eventos contextuales como comidas, ejercicio y medicación, permitiendo correlacionarlos con los niveles de glucosa para un seguimiento más informado y preciso.",

        "projects.glucose.desc3":
          "Implementando un sistema de alertas personalizables basado en umbrales definidos por el usuario, con notificaciones automáticas a familiares o cuidadores ante niveles críticos, añadiendo una capa proactiva de seguridad.",

        "projects.glucose.desc4":
          "Diseñando un generador de informes periódicos que resume métricas clave como promedios y tiempo en rango, facilitando tanto el seguimiento personal como la comunicación con profesionales de la salud.",

        "projects.biblioteca.title": "Aplicación de Biblioteca Virtual",

        "projects.biblioteca.role": "Proyecto Cliente",

        "projects.biblioteca.date": "Octubre 2024 - Septiembre 2025",

        "experience.biblioteca.from": "Barcelona, Venezuela",

        "projects.biblioteca.desc1":
          "Diseñando un sistema de permisos granulares con roles diferenciados para controlar el acceso a materiales, funcionalidades del backoffice y acciones específicas según el perfil del usuario.",

        "projects.biblioteca.desc2":
          "Implementando un sistema completo de préstamo y reserva para materiales digitales y físicos, con gestión de fechas de vencimiento y la posibilidad de reservar ítems no disponibles.",

        "projects.biblioteca.desc3":
          "Desarrollando un visor web integrado que permite la lectura directa de documentos en el navegador sin necesidad de descarga, mejorando tanto la seguridad como la experiencia de usuario.",

        "projects.biblioteca.desc4":
          "Construyendo un módulo de backoffice robusto para que el personal bibliotecario pueda gestionar materiales, editar metadatos completos y administrar versiones y formatos de forma centralizada.",

        "projects.psm.title":
          "Sitio Web Instituto Universitario Politécnico Santiago Mariño",

        "projects.psm.role": "Proyecto Cliente",

        "projects.psm.link": "Visitar proyecto",

        "projects.psm.date": "Marzo 2024 - Octubre 2025",

        "projects.psm.desc1":
          "Lideré el desarrollo de la web oficial unificada de la universidad, consolidando la presencia de todas sus extensiones en un solo portal con un sistema de gestión que permite a cada sección administrar su contenido de forma autónoma.",

        "projects.psm.desc2":
          "El sitio funciona como herramienta central de marketing digital y atracción de nuevos estudiantes, con un diseño moderno optimizado para campañas publicitarias y la promoción de logros institucionales.",

        "projects.psm.desc3":
          "Prioricé una experiencia de usuario móvil-first, diseñando funcionalidades clave como mapas del campus y sistemas de notificaciones para un acceso rápido desde cualquier dispositivo.",

        "projects.camin.title": "Sitio Web MRW",

        "projects.camin.role": "Proyecto Cliente",

        "projects.camin.link": "Visitar proyecto",

        "projects.camin.date": "Enero 2021 – Marzo 2022",

        "projects.camin.desc1":
          "Responsable del desarrollo completo del sitio web oficial de MRW, desde el diseño inicial hasta la implementación final, modernizando la presencia digital de la marca con una plataforma funcional y atractiva.",

        "projects.camin.desc2":
          "Implementé una herramienta robusta de rastreo de envíos nacionales que permite a los usuarios hacer seguimiento de sus paquetes en tiempo real, aportando transparencia y control.",

        "projects.camin.desc3":
          "Desarrollé una sección dedicada a presentar de manera gráfica e intuitiva todos los servicios disponibles, facilitando que los clientes comprendan las opciones de envío y logística.",

        "projects.camin.desc4":
          "Ejecuté una optimización integral del rendimiento que resultó en una mejora sustancial de la velocidad de carga del sitio, impactando positivamente la experiencia del usuario y el posicionamiento web.",

        "projects.avior.title": "Sitio Web Avior Airlines",

        "projects.avior.role": "Proyecto Cliente",

        "projects.avior.link": "Visitar proyecto",

        "projects.avior.date": "Noviembre 2017 – Julio 2022",

        "projects.avior.desc1":
          "Parte fundamental del equipo de desarrollo del sitio oficial de reserva y compra de boletos, asegurando una experiencia de usuario fluida y segura en cada etapa del proceso.",

        "projects.avior.desc2":
          "Diseñé y construí las integraciones con el proveedor global de distribución aérea, garantizando el procesamiento preciso y en tiempo real de disponibilidad de vuelos y precios.",

        "projects.avior.desc3":
          "Fui el desarrollador principal del servicio completo de reembolso de boletos, implementando la lógica de negocio e integrando con los sistemas financieros de la aerolínea.",

        // Sección Educación

        "education.title": "Educación",

        "education.subtitle1":
          "Instituto Universitario de Tecnología Antonio José de Sucre",

        "education.desc1": "Técnico Superior Universitario en Informática",

        "education.site1": "Puerto La Cruz, Venezuela",

        "education.date1": "Marzo 2010 - Agosto 2015",

        "education.subtitle2": "ACL Academy",

        "education.desc2": "Azure DevOps - Certificado Nro 11097",

        "education.site2": "Santiago, Chile",

        "education.date2": "9 horas - Agosto 2022",

        "education.subtitle3": "Achievement",

        "education.desc3":
          "Desarrollador Microsoft SharePoint - Certificado Nro X19-56829",

        "education.site3": "Barcelona, Venezuela",

        "education.date3": "40 horas - Junio 2018",

        "education.subtitle4": "CeaSoft",

        "education.desc4": "Fundamentos de Scrum",

        "education.site4": "Caracas, Venezuela",

        "education.date4": "8 horas - Mayo 2018",

        "education.subtitle5": "Avior Airlines",

        "education.desc5":
          "Sistema de Gestión de Seguridad Operacional (S.M.S) - Certificado Nro 19687",

        "education.site5": "Barcelona, Venezuela",

        "education.date5": "8 horas - Julio 2018",

        "education.subtitle6": "Sabre Travel Network",

        "education.desc6":
          "Workshop Sabre Travel Network - Certificado Nro 15989",

        "education.site6": "Bogotá, Colombia",

        "education.date6": "48 horas - Septiembre 2019",

        // Skills

        // Footer

        "footer.rights": "Luis Eduardo Rondón. Todos los derechos reservados.",

        "tech.label": "Tecnologías:",

        "projects.glucose.badges": ["Python", "Flask", "PostgreSQL"],

        "projects.biblioteca.badges": [
          "C#",

          ".NET Core",

          "SQL Server",

          "ADO NET",

          "MVC",

          "Razor Pages",
        ],

        "projects.psm.badges": [
          "JavaScript",

          "Vite",

          "React",

          "React Router",

          "TailwindCSS",
        ],

        "projects.camin.badges": ["JavaScript", "Vue.js", "Nuxt.js"],

        "projects.avior.badges": [
          "JavaScript",

          "React",

          "React Router",

          "AWS EC2",

          "Ubuntu Server",
        ],
      },

      en: {
        // Navigation

        experience: "Experience",

        projects: "Projects",

        education: "Education",

        skills: "Skills",

        cv: "Resume",

        "email.copied": "Copied!",

        "email.arialabel": "Copy email",

        // Title

        "title.name": "Luis Eduardo Rondón | Developer",

        // Intro Section

        "intro.name": "Luis Eduardo Rondón",

        "intro.title": "Hello, I'm Luis Eduardo Rondón",

        "intro.subtitle":
          "Software Developer with 7+ years of experience, specialized in C#/.NET (desktop applications, monoliths, APIs) and Node.js/NestJS (APIs), and in building robust frontends with React and TypeScript for end-to-end solutions.",

        "intro.stacks":
          "Passionate about technical excellence, mentoring, and collaborating in high-performing teams.",

        // Sección Experiencia (según CV)
        "experience.title": "Experience",
        "experience.cardinal.title": "Cardinal Systems",
        "experience.cardinal.role": "Full Stack Developer (Remote)",
        "experience.cardinal.date": "February 2026 – December 2026",
        "experience.cardinal.from": "Buenos Aires, Argentina",
        "experience.cardinal.work1.desc": "Developed features for the New Hire Onboarding module of an HR platform (Humanage), built as an Angular microfrontend (standalone components) that integrates with the platform shell through shared web components, such as the unified data table.",
        "experience.cardinal.work2.desc": "Implemented advanced new-hire search with a side filter drawer (new-hire status and documentation status) and applied-filter chips. Integrated it with the candidates REST API and adapted bulk actions so they apply only to active new hires.",
        "experience.cardinal.work3.desc": "Developed the export of new hires to Excel (full list, with documentation, and selected), enabled according to eligibility rules defined by the backend, with loading states and accessible messages.",
        "experience.cardinal.work4.desc": "Built new-hire document management: bulk document assignment and sending, pending-documentation notifications, a document control grid, and handling of confidential new hires based on roles and permissions.",
        "experience.cardinal.work5.desc": "Migrated flows from the legacy application to the new frontend without changing business logic or user experience, with a multilingual interface (Spanish, English and Portuguese).",
        "experience.cardinal.work6.desc": "Maintained code quality with unit tests (Vitest) and took part in the delivery cycle: development from Jira stories, code review through GitHub Pull Requests, and promotion of features from development to QA on release branches, including resolving integration conflicts.",
        "experience.cardinal.badges": [".NET Framework", ".NET Core", "Angular", "TailwindCSS", "MongoDB", "Redis", "SQL Server", "NHibernate", "Docker", "Hexagonal Architecture", "Azure Functions", "Microsoft Azure", "Claude"],
        "experience.live.title": "LiveLify / Método Libre",
        "experience.live.role": "Full Stack Developer – Freelance (Remote)",
        "experience.live.date": "June 2025 – January 2026",
        "experience.live.from": "Santiago, Chile",
        "experience.live.work1.desc": "Designed and implemented a REST API for a personal goal management system, structured around 6 key life areas (Personal growth, Professional, Health, Finances, Family, Relationship). Used Node.js with NestJS, PostgreSQL, Prisma ORM and Hexagonal Architecture to ensure clean, maintainable and scalable code.",
        "experience.live.work2.desc": "Built from scratch an intuitive frontend web application with React and TailwindCSS, allowing users to create projects, define goals and visualize their progress graphically, with business logic centralized in the API for a future mobile extension.",
        "experience.live.work3.desc": "Created the service's sales landing page, including product presentation, pricing plans and usage instructions, using React and TailwindCSS.",
        "experience.live.work4.desc": "Led deployment and infrastructure, setting up multi-environment deployments on Google Cloud (GCP) and managing domain configuration.",
        "experience.live.work5.desc": "Managed GCP resources: permissions and service accounts (IAM), a Cloud SQL database with automatic backups, secrets, monitoring and logs, and cost control with budgets and billing alerts.",
        "experience.live.badges": ["Node.js", "NestJS", "React", "TailwindCSS", "PostgreSQL", "Prisma", "Docker", "Hexagonal Architecture", "Google Cloud Platform (GCP)"],
        "experience.psm.title": "Santiago Mariño Polytechnic University Institute",
        "experience.psm.role": "IT Technician & Full Stack Developer – Freelance (Hybrid)",
        "experience.psm.date": "November 2022 – April 2025",
        "experience.psm.from": "Barcelona, Venezuela",
        "experience.psm.work1.desc": "Developed and unified the University's official website, centralizing the content of all its national campuses and implementing an internal management panel to simplify content administration. Technologies: React, TailwindCSS.",
        "experience.psm.work2.desc": "Created a local administrative management application for cash control, reports, student enrollment and fee assignment, optimizing internal processes. Technologies: C# (.NET Framework), React, SQL Server.",
        "experience.psm.work3.desc": "Developed a local monolithic application for student academic queries (grades, history, schedules), improving access to information. Technologies: C#, MVC (.NET Framework), SQL Server.",
        "experience.psm.work4.desc": "Implemented the University's Integrated Library Management System (ILS), with an online catalog, user registration, loan, return and reservation control, material inventory and usage reports, modernizing library administration. Technologies: C# (.NET), React, SQL Server.",
        "experience.psm.work5.desc": "Developed the online payment platform for students (fees, enrollments and tuition), integrated with a payment gateway and with the administrative system to reconcile payments and update account statements automatically. Technologies: C# (.NET), React, SQL Server.",
        "experience.psm.work6.desc": "Performed IT Technical Support and DBA duties, optimizing SQL Server processes and assisting in the administration of on-premise servers (Active Directory, Proxy, File Server).",
        "experience.psm.badges": ["C#", ".NET Framework", "React", "SQL Server", "MVC", "TailwindCSS", "Active Directory"],
        "experience.acl.title": "ACL - ACHS",
        "experience.acl.role": "Full Stack Developer (Remote)",
        "experience.acl.date": "October 2021 – March 2025",
        "experience.acl.from": "Santiago, Chile",
        "experience.acl.work1.desc": "Collaborated on the development and maintenance of three critical web platforms for healthcare services management, impacting over 1,000 companies and 5,000 users.",
        "experience.acl.work2.desc": "Successfully migrated a core application from .NET Core 3.1 to .NET 8, implementing new requirements and improving overall system efficiency.",
        "experience.acl.work3.desc": "Took part in the design and implementation of a unified sessions and roles system (ACHS Virtual) using a microservices architecture with the BFF pattern.",
        "experience.acl.work4.desc": "Provided ongoing support and maintenance for a portfolio of corporate applications as part of the ACHS Maintenance team.",
        "experience.acl.work5.desc": "Established Azure DevOps practices on 2 projects (SEL), using Azure DevOps CI/CD and Docker for automated and consistent deployments.",
        "experience.acl.work6.desc": "Ensured software quality, security and performance through SQL query optimization, cybersecurity analysis, code reviews with SonarQube, and unit and integration testing.",
        "experience.acl.badges": [".NET (Core/8)", "TypeScript", "NestJS", "React", "SQL Server", "Azure DevOps (CI/CD)", "Docker", "SonarQube"],
        "experience.boitas.title": "Boitas.com",
        "experience.boitas.role": "Full Stack Developer (Remote)",
        "experience.boitas.date": "May 2021 – October 2021",
        "experience.boitas.from": "Mexico City, Mexico",
        "experience.boitas.work1.desc": "Collaborated on the development and improvement of an integrated e-commerce platform (Boitas.com), covering the shopping/booking/payment frontend and its back-office system for administration, configuration and session management.",
        "experience.boitas.work2.desc": "Optimized search performance by implementing Elasticsearch to efficiently handle large volumes of data.",
        "experience.boitas.work3.desc": "Significantly improved the notification system by redesigning the email sending service, implementing a message queue and integrating SendGrid to increase the efficiency and reliability of automated communications.",
        "experience.boitas.badges": ["Node.js", "Vue.js", "GraphQL", "MongoDB", "Elasticsearch", "SendGrid"],
        "experience.camin.title": "Camin Global",
        "experience.camin.role": "Frontend Developer – Freelance (Hybrid)",
        "experience.camin.date": "January 2021 – March 2022",
        "experience.camin.from": "Lecheria, Venezuela",
        "experience.camin.work1.desc": "Led the end-to-end development of MRW's official website, from design to implementation, including the core domestic shipment tracking feature and the graphic presentation of corporate information and services.",
        "experience.camin.work2.desc": "Used Vue.js and Nuxt.js to build a modern web application optimized for performance and user experience.",
        "experience.camin.work3.desc": "Carried out key performance optimizations, such as image compression and file size reduction, achieving a significant improvement in website load speed.",
        "experience.camin.work4.desc": "Integrated and configured the shipment tracking system API for the site's core functionality.",
        "experience.camin.work5.desc": "Managed the full production deployment on GoDaddy, configuring the server and installing the frontend (which I developed) as well as the backend and the MySQL database.",
        "experience.camin.badges": ["Vue.js", "Nuxt.js", "MySQL", "GoDaddy"],
        "experience.avior.title": "Avior Airlines",
        "experience.avior.role": "Full Stack Developer (On-site)",
        "experience.avior.date": "November 2017 – July 2022",
        "experience.avior.from": "Barcelona, Venezuela",
        "experience.avior.work1.desc": "Contributed to the development of Avior Airlines' official website, focused on ticket booking/purchase and API integration with the SABRE provider. Fully developed the ticket refund service.",
        "experience.avior.work2.desc": "Set up an HTTPS and FTP server for the official web project's development, using Ubuntu Server on AWS EC2.",
        "experience.avior.work3.desc": "Independently developed the \"Avior Calificaciones\" mobile app, allowing users to rate their satisfaction with the airline's service.",
        "experience.avior.work4.desc": "Collaborated on an executive management dashboard application for the presidency, designed to consolidate and visualize reports from all departments in real time, enabling informed decision-making.",
        "experience.avior.work5.desc": "Added real-time capabilities to the website by implementing SABRE provider APIs, after specialized training, to manage flight data, service stations and web check-in.",
        "experience.avior.badges": ["C#", ".NET Framework", "SQL Server", "React", "Ionic", "MVC", "SABRE API"],
        "experience.smartWork.title": "SmartWork",
        "experience.smartWork.role": "Full Stack Developer (Remote)",
        "experience.smartWork.date": "April 2020 – January 2021",
        "experience.smartWork.from": "Quito, Ecuador",
        "experience.smartWork.work1.desc": "Developed a REST API to manage client and business acquisitions, assigning locations and tools. Technologies: C#, .NET Framework, SQL Server.",
        "experience.smartWork.work2.desc": "Created a back-office web platform for centralized management of users, locations and product catalogs, optimizing operations. Technologies: C# (.NET Framework), SQL Server, React.",
        "experience.smartWork.work3.desc": "Developed a comprehensive mobile app to support logistics and sales operations, centralizing access to critical data and tools for field staff and managers. Technologies: React Native.",
        "experience.smartWork.badges": ["C#", ".NET Framework", "SQL Server", "React", "React Native"],
        "experience.satelca.title": "Satélites y Telecomunicaciones (Satelca)",
        "experience.satelca.role": "Backend Developer (On-site)",
        "experience.satelca.date": "May 2017 – November 2017",
        "experience.satelca.from": "Lecheria, Venezuela",
        "experience.satelca.work1.desc": "Designed and developed specialized libraries for GPS communication with imported devices, creating a unified vehicle tracking system that optimized fleet performance and enabled its distribution as a commercial service. Technologies: GSM Telephony (Digitel), C#, SQL Server.",
        "experience.satelca.work2.desc": "Led the full development and implementation of an internal administrative system for collections and billing, planning its architecture and building it from scratch. Technologies: C#, .NET Framework, SQL Server.",
        "experience.satelca.badges": ["C#", ".NET Framework", "SQL Server", "GSM Telephony (Digitel)"],
        "experience.profesor.title": "Programming Teacher at Programate",
        "experience.profesor.role": "PHP, JavaScript, CSS and React Teacher (On-site)",
        "experience.profesor.date": "February 2020 – December 2022",
        "experience.profesor.from": "Puerto La Cruz, Venezuela",
        "experience.profesor.work1.desc": "Designed and taught beginner and intermediate courses in PHP, JavaScript, CSS and React.",
        "experience.profesor.work2.desc": "Focused the training on giving students a solid understanding of backend programming with PHP and the ability to build complete web applications using this technology stack.",
        "experience.profesor.badges": ["PHP", "JavaScript", "CSS", "React"],
        "experience.soporte.title": "Antonio José de Sucre University Institute of Technology",
        "experience.soporte.role": "IT Support Lead / Systems Technician (On-site)",
        "experience.soporte.date": "March 2008 – May 2017",
        "experience.soporte.from": "Puerto La Cruz, Venezuela",
        "experience.soporte.work1.desc": "Managed and delivered comprehensive on-site and remote technical support for users, equipment (labs), networks and servers, performing preventive and corrective maintenance of the entire IT infrastructure.",
        "experience.soporte.work2.desc": "Grew into the IT Support Lead role, expanding my responsibilities to supporting critical administrative and academic applications for all of the institution's campuses and regional branches.",
        "experience.soporte.work3.desc": "Designed and delivered specialized server-level training focused on implementing and administering Active Directory on Windows Server 2012 R2.",
        "experience.soporte.badges": ["Windows Server 2012 R2", "Active Directory", "Networking"],

        // Habilidades (según CV)
        "skills.title": "Technical Skills",
        "skills.cat1.title": "Core Technologies",
        "skills.cat1.row1.label": "Languages & Primary Backend",
        "skills.cat1.row1.badges": ["C#", ".NET Framework", ".NET Core / .NET"],
        "skills.cat1.row2.label": "Secondary Stack (JavaScript/TypeScript)",
        "skills.cat1.row2.badges": ["JavaScript", "TypeScript", "Node.js", "NestJS"],
        "skills.cat2.title": "Frontend & Fullstack",
        "skills.cat2.row1.label": "Frameworks/Libraries",
        "skills.cat2.row1.badges": ["Angular", "React", "Vue.js"],
        "skills.cat2.row2.label": "Frontend Architecture",
        "skills.cat2.row2.badges": ["Microfrontends", "Web Components"],
        "skills.cat2.row3.label": "UI & Styling",
        "skills.cat2.row3.badges": ["TailwindCSS", "Bootstrap", "Chakra UI", "MUI (Material UI)", "Angular Material"],
        "skills.cat3.title": "Artificial Intelligence & LLMs",
        "skills.cat3.row1.label": "AI Integrations",
        "skills.cat3.row1.badges": ["LLM APIs (OpenAI, Anthropic Claude, Google Gemini)", "Function Calling / Tool Use", "Prompt Engineering"],
        "skills.cat3.row2.label": "RAG (Retrieval-Augmented Generation)",
        "skills.cat3.row2.badges": ["Embeddings", "Semantic search", "Document chunking"],
        "skills.cat3.row3.label": "Vector Databases",
        "skills.cat3.row3.badges": ["pgvector (PostgreSQL)"],
        "skills.cat3.row4.label": "Frameworks",
        "skills.cat3.row4.badges": ["LangChain", "Semantic Kernel (.NET)"],
        "skills.cat3.row5.label": "Chatbots & Agents",
        "skills.cat3.row5.badges": ["Conversational assistants with context memory", "Tool-using agents", "MCP (Model Context Protocol)"],
        "skills.cat3.row6.label": "AI-assisted Development",
        "skills.cat3.row6.badges": ["Claude Code", "GitHub Copilot"],
        "skills.cat4.title": "Databases & ORM",
        "skills.cat4.row1.label": "SQL",
        "skills.cat4.row1.badges": ["SQL Server", "MySQL", "PostgreSQL", "SQLite"],
        "skills.cat4.row2.label": "NoSQL & Cache",
        "skills.cat4.row2.badges": ["MongoDB", "Redis"],
        "skills.cat4.row3.label": "Vector",
        "skills.cat4.row3.badges": ["pgvector", "Pinecone", "ChromaDB"],
        "skills.cat4.row4.label": "ORM/Tools",
        "skills.cat4.row4.badges": ["Entity Framework", "NHibernate", "Dapper", "Prisma", "GraphQL", "TypeORM", "SQLAlchemy"],
        "skills.cat5.title": "Additional Ecosystems",
        "skills.cat5.row1.label": "Python",
        "skills.cat5.row1.badges": ["Flask", "FastAPI"],
        "skills.cat6.title": "Cloud, DevOps & Infrastructure",
        "skills.cat6.row1.label": "Cloud Platforms",
        "skills.cat6.row1.badges": ["Google Cloud Platform (GCP)", "Azure DevOps", "AWS EC2", "Render", "Netlify"],
        "skills.cat6.row2.label": "Cloud AI Services",
        "skills.cat6.row2.badges": ["Azure OpenAI", "Google Vertex AI"],
        "skills.cat6.row3.label": "CI/CD & Deployment",
        "skills.cat6.row3.badges": ["Azure Pipelines", "GitHub Actions", "Docker"],
        "skills.cat6.row4.label": "OS",
        "skills.cat6.row4.badges": ["Linux"],
        "skills.cat6.row5.label": "Quality",
        "skills.cat6.row5.badges": ["SonarQube / SonarCloud"],
        "skills.cat6.row6.label": "Observability & Tracing",
        "skills.cat6.row6.badges": ["OpenTelemetry", "Grafana", "Azure Application Insights", "Dynatrace"],
        "skills.cat7.title": "Methodologies & Practices",
        "skills.cat7.row1.label": "Architectures",
        "skills.cat7.row1.badges": ["Hexagonal", "DDD", "Microfrontends"],
        "skills.cat7.row2.label": "Testing",
        "skills.cat7.row2.badges": ["Unit (Vitest, Jest, xUnit)", "Integration", "E2E"],
        "skills.cat7.row3.label": "Best Practices",
        "skills.cat7.row3.badges": ["Code Review", "Performance Optimization", "Cybersecurity Analysis", "Feature Flags"],

        // Experience Section

        // Cardinal

        // LiveLify

        // ACL - ACHS

        // Politécnico Santiago Mariño

        // Boitas.com

        // Camin Global

        // Avior Airlines

        // SmartWork

        // Satelca

        // Profesor

        // Soporte IT

        // --- INGLÉS (en) ---

        "projects.title": "Projects",

        "projects.glucose.title": "Glucose Tracking Application",

        "projects.glucose.role": "Personal Project",

        "projects.glucose.date": "December 2024 - Present",

        "experience.glucose.from": "Barcelona, Venezuela",

        "projects.glucose.desc1":
          "Designed and developed a complete diabetes management system with a core that processes and stores measurements, generating interactive charts for trend analysis over time.",

        "projects.glucose.desc2":
          "Developing a module to log contextual events such as meals, exercise, and medication, allowing correlation with glucose levels for more informed and precise tracking.",

        "projects.glucose.desc3":
          "Implementing a customizable alert system based on user-defined thresholds, with automatic notifications to designated family members or caregivers in case of critical levels, adding a proactive safety layer.",

        "projects.glucose.desc4":
          "Designing a periodic report generator that summarizes key metrics like averages and time in range, facilitating both personal tracking and communication with healthcare professionals.",

        "projects.biblioteca.title": "Virtual Library Application",

        "projects.biblioteca.role": "Client Project",

        "projects.biblioteca.date": "October 2024 - September 2025",

        "experience.biblioteca.from": "Barcelona, Venezuela",

        "projects.biblioteca.desc1":
          "Designing a granular permissions system with differentiated roles to control access to materials, backoffice functionalities, and specific actions based on the user's profile.",

        "projects.biblioteca.desc2":
          "Implementing a complete loan and reservation system for digital and physical materials, with due date management and the ability to reserve unavailable items.",

        "projects.biblioteca.desc3":
          "Developing an integrated web viewer that allows direct document reading in the browser without download, improving both security and user experience.",

        "projects.biblioteca.desc4":
          "Building a robust backoffice module for library staff to manage materials, edit complete metadata, and administer versions and formats from a centralized interface.",

        "projects.psm.title":
          "Website of the Santiago Mariño Polytechnic University Institute",

        "projects.psm.role": "Client Project",

        "projects.psm.link": "Visit project",

        "projects.psm.date": "March 2024 - October 2025",

        "projects.psm.desc1":
          "Led the development of the university's unified official website, consolidating all campuses into a single portal with a management system that allows each section to administer its content autonomously.",

        "projects.psm.desc2":
          "The site functions as a central digital marketing tool for attracting new students, with a modern design optimized for advertising campaigns and the promotion of institutional achievements.",

        "projects.psm.desc3":
          "Prioritized a mobile-first user experience, designing key features like campus maps and notification systems for quick and easy access from any device.",

        "projects.camin.title": "MRW Website",

        "projects.camin.role": "Client Project",

        "projects.camin.link": "Visit project",

        "projects.camin.date": "January 2021 – March 2022",

        "projects.camin.desc1":
          "Responsible for the complete development of MRW's official website, from initial design to final implementation, modernizing the brand's digital presence with a functional and attractive platform.",

        "projects.camin.desc2":
          "Implemented a robust domestic shipment tracking tool that allows users to follow their packages in real time, delivering transparency and control.",

        "projects.camin.desc3":
          "Developed a dedicated section to graphically and intuitively present all available services, making it easier for customers to understand the shipping and logistics options.",

        "projects.camin.desc4":
          "Executed a comprehensive performance optimization that resulted in a substantial improvement in website loading speed, positively impacting user experience and search engine ranking.",

        "projects.avior.title": "Avior Airlines Website",

        "projects.avior.role": "Client Project",

        "projects.avior.link": "Visit project",

        "projects.avior.date": "November 2017 – July 2022",

        "projects.avior.desc1":
          "Core member of the development team for the official booking and ticket purchase website, ensuring a fluid and secure user experience at every stage of the process.",

        "projects.avior.desc2":
          "Designed and built the integrations with the global air distribution provider, guaranteeing accurate and real-time data processing for flight availability and pricing.",

        "projects.avior.desc3":
          "Lead developer of the complete ticket refund service, implementing the business logic to process requests and integrating with the airline's financial systems.",

        // Education Section

        "education.title": "Education",

        "education.subtitle1":
          "Antonio José de Sucre University Institute of Technology",

        "education.desc1": "University Technician in Information Technology",

        "education.site1": "Puerto La Cruz, Venezuela",

        "education.date1": "March 2010 - August 2015",

        "education.subtitle2": "ACL Academy",

        "education.desc2": "Azure DevOps - Certificate No. 11097",

        "education.site2": "Santiago, Chile",

        "education.date2": "9 hours - August 2022",

        "education.subtitle3": "Achievement",

        "education.desc3":
          "Microsoft SharePoint Developer - Certificate No. X19-56829",

        "education.site3": "Barcelona, Venezuela",

        "education.date3": "40 hours - June 2018",

        "education.subtitle4": "CeaSoft",

        "education.desc4": "Scrum Fundamentals",

        "education.site4": "Caracas, Venezuela",

        "education.date4": "8 hours - May 2018",

        "education.subtitle5": "Avior Airlines",

        "education.desc5":
          "Safety Management System (SMS) - Certificate No. 19687",

        "education.site5": "Barcelona, Venezuela",

        "education.date5": "8 hours - July 2018",

        "education.subtitle6": "Sabre Travel Network",

        "education.desc6":
          "Sabre Travel Network Workshop - Certificate No. 15989",

        "education.site6": "Bogotá, Colombia",

        "education.date6": "48 hours - September 2019",

        // Skills

        // Footer

        "footer.rights": "Luis Eduardo Rondón. All rights reserved.",

        "tech.label": "Technologies:",

        "projects.glucose.badges": ["Python", "Flask", "PostgreSQL"],

        "projects.biblioteca.badges": [
          "C#",

          ".NET Core",

          "SQL Server",

          "ADO NET",

          "MVC",

          "Razor Pages",
        ],

        "projects.psm.badges": [
          "JavaScript",

          "Vite",

          "React",

          "React Router",

          "TailwindCSS",
        ],

        "projects.camin.badges": [
          "C#",

          ".NET Core",

          "SQL Server",

          "ADO NET",

          "MVC",

          "Razor Pages",
        ],

        "projects.avior.badges": [
          "JavaScript",

          "React",

          "React Router",

          "AWS EC2",

          "Ubuntu Server",
        ],
      },
    },

    updateTexts() {
      document.querySelectorAll("[data-i18n]").forEach((element) => {
        const key = element.getAttribute("data-i18n");

        const translation = this.translations[this.currentLang][key];

        if (translation !== undefined) {
          if (element.tagName === "INPUT" || element.tagName === "TEXTAREA") {
            element.placeholder = translation;
          } else if (element.hasAttribute("data-i18n-html")) {
            element.innerHTML = translation;
          } else {
            element.textContent = translation;
          }
        }
      });

      // Renderizar badges

      document.querySelectorAll("[data-badges]").forEach((container) => {
        const key = container.getAttribute("data-badges");

        const badges = this.translations[this.currentLang][key];

        if (Array.isArray(badges)) {
          container.innerHTML = badges

            .map((b) => `<span class="badge">${b}</span>`)

            .join("");
        }
      });
    },

    toggleLanguage() {
      this.currentLang = this.currentLang === "es" ? "en" : "es";

      elements.languageText.textContent =
        this.currentLang === "es" ? "EN" : "ES";

      localStorage.setItem("language", this.currentLang);

      this.updateTexts();
    },

    loadLanguage() {
      const savedLang =
        localStorage.getItem("language") || navigator.language.slice(0, 2);

      this.currentLang = ["es", "en"].includes(savedLang) ? savedLang : "es";

      elements.languageText.textContent =
        this.currentLang === "es" ? "EN" : "ES";

      this.updateTexts();
    },
  };

  elements.languageToggle.addEventListener("click", () =>
    languageManager.toggleLanguage(),
  );

  languageManager.loadLanguage();

  // Manejo de secciones activas

  const sectionManager = {
    highlightActiveSection() {
      const sections = document.querySelectorAll("section[id]");

      const navLinks = document.querySelectorAll(".nav a");

      if (window.scrollY < 100) {
        navLinks.forEach((link) => link.classList.remove("active"));

        return;
      }

      const scrollPosition = window.scrollY + 100;

      sections.forEach((section) => {
        const sectionTop = section.offsetTop;

        const sectionHeight = section.offsetHeight;

        const sectionId = section.getAttribute("id");

        if (
          scrollPosition >= sectionTop &&
          scrollPosition < sectionTop + sectionHeight
        ) {
          navLinks.forEach((link) => link.classList.remove("active"));

          const activeLink = document.querySelector(
            `.nav a[href="#${sectionId}"]`,
          );

          if (activeLink) activeLink.classList.add("active");
        }
      });
    },

    setupLogoClick() {
      const logo = document.querySelector(".logo");

      if (logo) {
        logo.addEventListener("click", (e) => {
          e.preventDefault();

          document

            .querySelectorAll(".nav a")

            .forEach((link) => link.classList.remove("active"));

          window.scrollTo({ top: 0, behavior: "smooth" });

          history.replaceState(null, "", window.location.pathname);
        });
      }
    },
  };

  window.addEventListener("scroll", () =>
    sectionManager.highlightActiveSection(),
  );

  sectionManager.highlightActiveSection();

  sectionManager.setupLogoClick();
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");

        revealObserver.unobserve(entry.target);
      }
    });
  },

  {
    threshold: 0.05,

    rootMargin: "0px 0px -20px 0px",
  },
);

const revealItems = document.querySelectorAll(
  ".experience-item, .project-item",
);

revealItems.forEach((el, index) => {
  // Si ya está en viewport al cargar, revelar con delay escalonado

  const rect = el.getBoundingClientRect();

  const isVisible = rect.top < window.innerHeight && rect.bottom > 0;

  if (isVisible) {
    setTimeout(() => el.classList.add("revealed"), index * 60);
  } else {
    revealObserver.observe(el);
  }
});

document

  .querySelector(".copy-email-btn")

  ?.addEventListener("click", function () {
    navigator.clipboard.writeText(this.dataset.email);

    this.classList.add("copied");

    setTimeout(() => this.classList.remove("copied"), 2000);
  });
