// ============================================================
// CONFIGURACIÓN: experiencias ocultas
// Agrega aquí el id de cada experiencia que NO quieras mostrar.
// Ids disponibles (atributo data-experience en index.html):
//   cardinal, live, psm, acl, boitas, camin, profesor,
//   smartWork, avior, satelca, soporte
// Ejemplo: const HIDDEN_EXPERIENCES = ["cardinal", "soporte"];
// ============================================================
const HIDDEN_EXPERIENCES = ["cardinal"];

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
          "Desarrollador de Software con 7+ años de experiencia, especializado en arquitecturas backend con C#/.NET y Node.js/NestJS. Experto en diseñar soluciones escalables (monolitos, escritorio, APIs) y en implementar frontends robustos con React y TypeScript para la entrega de productos completos.",

        "intro.stacks":
          "Apasionado por la excelencia técnica, la mentoría y la colaboración en equipos de alto rendimiento.",

        // Sección Experiencia

        "experience.title": "Experiencia",

        // Cardinal

        "experience.cardinal.title": "Cardinal Systems / Humanage",

        "experience.cardinal.role":
          "Desarrollador .NET - Tiempo completo (Remoto)",

        "experience.cardinal.date": "Mayo 2026 – Actualidad",

        "experience.cardinal.from": "Buenos Aires, Argentina",

        "experience.cardinal.work1.desc":
          "Contribuyo al desarrollo y mantenimiento de una plataforma empresarial de recursos humanos y gestión documental, impactando directamente en la optimización de procesos internos y en la experiencia de los usuarios finales.",

        "experience.cardinal.work2.desc":
          "Participé en la evolución de soluciones de formularios dinámicos, incorporando nuevas capacidades que agilizaron la captura, validación y trazabilidad de información a lo largo de distintos procesos de negocio.",

        "experience.cardinal.work3.desc":
          "Reforcé los mecanismos de protección y acceso a documentos sensibles, elevando los estándares de control y garantizando la integridad y confidencialidad de la información corporativa.",

        "experience.cardinal.work4.desc":
          "Colaboré en el diseño e implementación de servicios orientados a ciberseguridad, integrando capacidades que fortalecieron la protección de aplicaciones y activos digitales de la organización.",

        "experience.cardinal.work5.desc":
          "Participé activamente en la construcción de nuevos productos, trabajando junto a equipos multidisciplinarios para transformar requerimientos de negocio en soluciones de alto valor para los clientes.",

        // LiveLify

        "experience.live.title": "LiveLify / Método Libre",

        "experience.live.role": "Desarrollador Full Stack - Freelance (Remoto)",

        "experience.live.date": "Junio 2025 – Enero 2026",

        "experience.live.from": "Santiago, Chile",

        "experience.live.work1.desc":
          "Diseñé y desarrollé desde cero el núcleo del producto: una API que sustenta toda la lógica de negocio de la plataforma. Apliqué principios de diseño avanzados para garantizar que el sistema fuera mantenible, desacoplado y preparado para escalar con el crecimiento del negocio.",

        "experience.live.work2.desc":
          "Lideré las decisiones de arquitectura del frontend, asegurando una experiencia de usuario fluida y coherente. La separación clara de responsabilidades entre capas dejó el camino abierto para el desarrollo futuro de una aplicación móvil.",

        "experience.live.work3.desc":
          "Desarrollé el landing page orientado a ventas, priorizando la conversión, el rendimiento y la visibilidad en buscadores. El resultado fue una página rápida, accesible y optimizada para campañas de adquisición.",

        "experience.live.work4.desc":
          "Definí y ejecuté la estrategia completa de infraestructura y despliegue en la nube, automatizando entornos, gestionando dominios y estableciendo flujos de entrega que garantizan consistencia y confiabilidad en cada release.",

        // ACL - ACHS

        "experience.acl.title": "ACL - ACHS",

        "experience.acl.role":
          "Desarrollador Full Stack - Tiempo completo (Remoto)",

        "experience.acl.date": "Octubre 2021 – Marzo 2025",

        "experience.acl.from": "Santiago, Chile",

        "experience.acl.work1.desc":
          "Lideré la evolución de una plataforma crítica de agendamiento médico utilizada por más de 1.000 empresas y 5.000 usuarios. Mi principal logro fue dirigir la migración completa a la versión más reciente del framework, lo que mejoró significativamente el rendimiento, redujo la deuda técnica y permitió adoptar una infraestructura de entrega continua robusta.",

        "experience.acl.work2.desc":
          "Optimicé la integración con el proveedor externo de datos de pacientes, mejorando la gestión de respuestas y el control de errores. El resultado fue una reducción notable de fallos no controlados y una mayor confiabilidad del sistema ante escenarios adversos.",

        "experience.acl.work3.desc":
          "Desarrollé componentes de interfaz para la gestión de citas médicas y reservas, y lideré iniciativas de mejora de calidad en el código base, elevando su mantenibilidad y reduciendo la deuda técnica acumulada.",

        "experience.acl.work4.desc":
          "Identifiqué y resolví problemas críticos de rendimiento en los pipelines de integración continua, logrando reducir los tiempos de ejecución y mejorar la estabilidad de los procesos de entrega.",

        "experience.acl.work5.desc":
          "Contribuí al diseño e implementación del sistema unificado de identidad corporativa (ACHS Virtual), basado en una arquitectura de microservicios. Fui responsable de los servicios que centralizaron la autenticación y autorización para toda la organización, garantizando seguridad y escalabilidad.",

        "experience.acl.work6.desc":
          "Como parte del equipo de mantención, diagnostiqué y resolví problemas complejos en aplicaciones corporativas críticas. Ejecuté optimizaciones profundas en consultas de base de datos y refactoricé módulos legacy, mejorando la estabilidad y los tiempos de respuesta.",

        "experience.acl.work7.desc":
          "Establecí y verifiqué el cumplimiento de estándares de calidad de software. Diseñé estrategias de pruebas, implementé análisis de código estático y conduje revisiones de código enfocadas en seguridad y rendimiento, elevando la robustez general del software entregado.",

        // Politécnico Santiago Mariño

        "experience.psm.title":
          "Instituto Universitario Politécnico Santiago Mariño",

        "experience.psm.role":
          "Técnico IT & Desarrollador Full Stack - Freelance (Híbrido)",

        "experience.psm.date": "Noviembre 2022 – Abril 2025",

        "experience.psm.from": "Barcelona, Venezuela",

        "experience.psm.work1.desc":
          "Diseñé y lideré el desarrollo del nuevo portal unificado de la universidad, implementando un sistema de gestión de contenido interno que permite a cada extensión administrar su información de forma autónoma, con coherencia visual en toda la plataforma.",

        "experience.psm.work2.desc":
          "Concebí y construí una suite administrativa para la gestión financiera y académica, automatizando procesos críticos como inscripciones, control de caja y asignación de cuotas que antes requerían intervención manual.",

        "experience.psm.work3.desc":
          "Actúo como administrador de bases de datos y sistemas, optimizando procesos de datos y gestionando la infraestructura institucional. Garantizo la alta disponibilidad de los servicios y brindo soporte técnico especializado.",

        "experience.psm.work4.desc":
          "Desarrollé una aplicación de consulta académica para la red local, que permite a los estudiantes acceder a notas, horarios e historial académico de forma rápida y confiable sin depender de conectividad externa.",

        "experience.psm.work5.desc":
          "Ejecuté funciones de soporte técnico avanzado y administración de bases de datos, optimizando procesos críticos y brindando asistencia en la gestión de la infraestructura de servidores locales.",

        // Boitas.com

        "experience.boitas.title": "Boitas.com",

        "experience.boitas.role":
          "Desarrollador Full Stack - Tiempo completo (Remoto)",

        "experience.boitas.date": "Mayo 2021 – Octubre 2021",

        "experience.boitas.from": "Ciudad de México, México",

        "experience.boitas.work1.desc":
          "Desarrollé funcionalidades clave para la plataforma de e-commerce y reservas, incorporando capacidades de búsqueda de alto rendimiento sobre grandes volúmenes de datos que mejoraron sustancialmente la experiencia de los usuarios.",

        "experience.boitas.work2.desc":
          "Construí el panel de administración interno de la plataforma, creando una interfaz intuitiva con operaciones eficientes para la gestión masiva de órdenes, reservas y configuraciones del sistema.",

        "experience.boitas.work3.desc":
          "Identifiqué y resolví un cuello de botella crítico en el servicio de notificaciones por email, rediseñando la arquitectura del flujo de envíos para garantizar confiabilidad y escalabilidad ante volúmenes elevados.",

        // Camin Global

        "experience.camin.title": "Camin Global",

        "experience.camin.role": "Desarrollador Frontend – Freelance (Híbrido)",

        "experience.camin.date": "Enero 2021 – Marzo 2022",

        "experience.camin.from": "Lechería, Venezuela",

        "experience.camin.work1.desc":
          "Lideré el desarrollo frontend del sitio web oficial de MRW desde el diseño hasta la implementación, priorizando una experiencia de usuario clara y fluida para el rastreo de envíos y la presentación de servicios.",

        "experience.camin.work2.desc":
          "Ejecuté una optimización integral del rendimiento web, aplicando técnicas avanzadas de reducción de recursos y reestructurando las integraciones con APIs de rastreo para mejorar la eficiencia y velocidad de respuesta.",

        "experience.camin.work3.desc":
          "Gestioné el despliegue completo de la solución en producción, desde la configuración del servidor y la base de datos hasta la puesta en línea del frontend, asegurando un lanzamiento estable y funcional.",

        // Avior Airlines

        "experience.avior.title": "Avior Airlines",

        "experience.avior.role":
          "Desarrollador Full Stack - Tiempo completo (Presencial)",

        "experience.avior.date": "Noviembre 2017 – Julio 2022",

        "experience.avior.from": "Barcelona, Venezuela",

        "experience.avior.work1.desc":
          "Fui responsable clave del sistema de reservas y compra de boletos en el sitio oficial. Diseñé las integraciones con el proveedor global de distribución aérea y desarrollé de forma integral el módulo de reembolsos, un componente crítico y sensible del negocio.",

        "experience.avior.work2.desc":
          "Configuré y aseguré la infraestructura inicial de desarrollo en la nube, estableciendo los servidores y protocolos de acceso y seguridad que respaldaron el trabajo del equipo técnico.",

        "experience.avior.work3.desc":
          "Desarrollé de forma integral la aplicación móvil de calificación del servicio, permitiendo a los pasajeros evaluar su experiencia y proporcionando a la aerolínea retroalimentación valiosa en tiempo real.",

        "experience.avior.work4.desc":
          "Concebí y desarrollé un dashboard ejecutivo de Business Intelligence para la presidencia de la aerolínea, consolidando reportes de todos los departamentos para facilitar la visualización de KPIs y la toma de decisiones estratégicas.",

        "experience.avior.work5.desc":
          "Participé en la capacitación técnica para la integración con el proveedor global de distribución aérea, adquiriendo el conocimiento necesario para garantizar la comunicación en tiempo real de disponibilidad de vuelos y check-in web.",

        // SmartWork

        "experience.smartWork.title": "SmartWork",

        "experience.smartWork.role":
          "Desarrollador Full Stack - Tiempo completo (Remoto)",

        "experience.smartWork.date": "Abril 2020 – Enero 2021",

        "experience.smartWork.from": "Quito, Ecuador",

        "experience.smartWork.work1.desc":
          "Diseñé y desarrollé la API central para la gestión de adquisiciones, locales y herramientas de clientes, con foco en contratos claros, operaciones eficientes y facilidad de integración.",

        "experience.smartWork.work2.desc":
          "Construí una plataforma web de back-office para la administración centralizada de usuarios, locales y catálogos, separando claramente las responsabilidades entre la capa de negocio y la interfaz.",

        "experience.smartWork.work3.desc":
          "Desarrollé una aplicación móvil para operaciones logísticas y de ventas en campo, centralizando el acceso a datos, herramientas y recursos críticos para mejorar la productividad del personal.",

        // Satelca

        "experience.satelca.title": "Satélites y Telecomunicaciones (Satelca)",

        "experience.satelca.role":
          "Desarrollador Backend - Tiempo completo (Presencial)",

        "experience.satelca.date": "Mayo 2017 – Noviembre 2017",

        "experience.satelca.from": "Lechería, Venezuela",

        "experience.satelca.work1.desc":
          "Investigué, desarrollé y homologué una solución de comunicación con dispositivos de localización GPS vehicular, permitiendo a la empresa ofrecer un servicio de rastreo confiable y escalable.",

        "experience.satelca.work2.desc":
          "Realicé el diseño inicial y la planificación técnica de un sistema administrativo de facturación y cobranza, sentando las bases para automatizar procesos financieros clave de la organización.",

        // Profesor

        "experience.profesor.title": "Profesor de Programación",

        "experience.profesor.role":
          "Instructor de PHP, JavaScript, CSS y React - Freelance (Presencial)",

        "experience.profesor.date": "Febrero 2020 – Diciembre 2022",

        "experience.profesor.from": "Puerto La Cruz, Venezuela",

        "experience.profesor.work1.desc":
          "Diseñé e impartí cursos de nivel básico e intermedio en desarrollo web, adaptando el contenido a distintos perfiles de estudiantes y ritmos de aprendizaje.",

        "experience.profesor.work2.desc":
          "Enfoqué la formación en brindar una comprensión sólida del desarrollo backend y la capacidad de construir aplicaciones web completas y funcionales, preparando a los estudiantes para el mercado laboral.",

        // Soporte IT

        "experience.soporte.title":
          "Instituto Universitario de Tecnología Antonio José de Sucre",

        "experience.soporte.role":
          "Jefe de Soporte IT / Arquitecto de Sistemas - Tiempo completo (Presencial)",

        "experience.soporte.date": "Marzo 2008 – Mayo 2017",

        "experience.soporte.from": "Puerto La Cruz, Venezuela",

        "experience.soporte.work1.desc":
          "Gestioné el soporte técnico integral en múltiples sedes, implementando estrategias de mantenimiento preventivo y correctivo que redujeron los tiempos de inactividad y mejoraron la disponibilidad de los servicios institucionales.",

        "experience.soporte.work2.desc":
          "Ascendí a liderar el área de soporte, brindando asistencia de nivel avanzado para aplicaciones administrativas y académicas, y capacitando al personal interno en la administración de servidores, fortaleciendo las capacidades del departamento.",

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

        "experience.psm.from": "Barcelona, Venezuela",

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

        "experience.camin.from": "Lechería, Venezuela",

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

        "experience.avior.from": "Barcelona, Venezuela",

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

        "skills.title": "Habilidades",

        "skills.cat1.title": "Lenguajes & Backend",

        "skills.cat1.row1.label": "Backend Principal (.NET)",

        "skills.cat1.row1.badges": [
          "C#",

          ".NET Framework",

          ".NET Core",

          ".NET",
        ],

        "skills.cat1.row2.label": "Backend Secundario (JS/TS)",

        "skills.cat1.row2.badges": [
          "JavaScript",

          "TypeScript",

          "Node.js",

          "NestJS",
        ],

        "skills.cat1.row3.label": "Backend Adicional (Python)",

        "skills.cat1.row3.badges": ["Python", "Flask", "FastAPI"],

        "skills.cat2.title": "Frontend",

        "skills.cat2.row1.label": "Frameworks & Librerías",

        "skills.cat2.row1.badges": ["React", "Vue.js"],

        "skills.cat2.row2.label": "UI & Estilos",

        "skills.cat2.row2.badges": [
          "TailwindCSS",

          "Bootstrap",

          "Chakra UI",

          "MUI (Material UI)",
        ],

        "skills.cat3.title": "Bases de Datos & ORM",

        "skills.cat3.row1.label": "SQL",

        "skills.cat3.row1.badges": [
          "SQL Server",

          "MySQL",

          "PostgreSQL",

          "SQLite",
        ],

        "skills.cat3.row2.label": "NoSQL & Caché",

        "skills.cat3.row2.badges": ["MongoDB", "Redis"],

        "skills.cat3.row3.label": "ORM & Herramientas",

        "skills.cat3.row3.badges": [
          "Entity Framework",

          "Dapper",

          "Prisma",

          "TypeORM",

          "SQLAlchemy",

          "GraphQL",
        ],

        "skills.cat4.title": "Cloud & Infraestructura",

        "skills.cat4.row1.label": "Cloud Platforms",

        "skills.cat4.row1.badges": [
          "Google Cloud Platform (GCP)",

          "Azure",

          "AWS EC2",

          "Render",

          "Netlify",
        ],

        "skills.cat4.row2.label": "Observabilidad & Trazabilidad",

        "skills.cat4.row2.badges": [
          "OpenTelemetry",

          "Grafana",

          "Azure Application Insights",

          "Dynatrace",
        ],

        "skills.cat5.title": "DevOps & Despliegue",

        "skills.cat5.row1.label": "CI/CD",

        "skills.cat5.row1.badges": ["Azure Pipelines", "Azure DevOps"],

        "skills.cat5.row2.label": "Contenerización",

        "skills.cat5.row2.badges": ["Docker"],

        "skills.cat5.row3.label": "Calidad de Código",

        "skills.cat5.row3.badges": ["SonarQube"],

        "skills.cat5.row4.label": "Sistemas Operativos",

        "skills.cat5.row4.badges": ["Linux"],

        "skills.cat6.title": "Metodologías & Buenas Prácticas",

        "skills.cat6.row1.label": "Arquitecturas",

        "skills.cat6.row1.badges": ["Hexagonal", "DDD"],

        "skills.cat6.row2.label": "Pruebas",

        "skills.cat6.row2.badges": ["Unitarias", "Integración", "E2E"],

        "skills.cat6.row3.label": "Prácticas de Desarrollo",

        "skills.cat6.row3.badges": [
          "Revisión de Código",

          "Optimización de Rendimiento",

          "Análisis de Ciberseguridad",
        ],

        // Footer

        "footer.rights": "Luis Eduardo Rondón. Todos los derechos reservados.",

        "tech.label": "Tecnologías:",

        "experience.cardinal.badges": [
          "C#",

          ".NET Framework",

          ".NET Core",

          "MongoDB",

          "SQL Server",

          "NHibernate",

          "Internet Information Services (IIS)",
        ],

        "experience.live.badges": [
          "Node.js",

          "NestJS",

          "React",

          "TailwindCSS",

          "PostgreSQL",

          "Prisma",

          "Docker",

          "Arquitectura Hexagonal",

          "Google Cloud Platform (GCP)",

          "Firebase",
        ],

        "experience.acl.badges": [
          "C#",

          ".NET Core",

          "Dapper",

          "TypeScript",

          "Node.js",

          "NestJS",

          "Testing (Xunit, Jest)",

          "React",

          "Chakra UI",

          "SQL Server",

          "PostgreSQL",

          "Azure DevOps (CI/CD)",

          "Docker",

          "SonarQube",

          "SendGrid",

          "SalesForce",
        ],

        "experience.psm.badges": [
          "C#",

          ".NET Framework",

          "ADO NET",

          "React",

          "SQL Server",

          "MVC",

          "TailwindCSS",

          "Active Directory",

          "IpFire",

          "Windows Server",
        ],

        "experience.boitas.badges": [
          "Node.js",

          "Vue.js",

          "GraphQL",

          "MongoDB",

          "Elasticsearch",

          "SendGrid",
        ],

        "experience.camin.badges": ["Vue.js", "Nuxt.js", "MySQL", "GoDaddy"],

        "experience.avior.badges": [
          "C#",

          ".NET Framework",

          "React",

          "SQL Server",

          "AWS EC2",

          "Ubuntu Server",

          "Ionic",

          "Sabre API",
        ],

        "experience.smartWork.badges": [
          "C#",

          ".NET Framework",

          "Entity Framework",

          "SQL Server",

          "React",

          "React Native",
        ],

        "experience.satelca.badges": [
          "C#",

          ".NET Framework",

          "SQL Server",

          "Telefonía GSM (Digitel)",

          "Dispositivos GPS.",
        ],

        "experience.profesor.badges": ["PHP", "JavaScript", "CSS", "React"],

        "experience.soporte.badges": [
          "Windows Server",

          "Active Directory",

          "SQL Server",

          "Redes",
        ],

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
          "Software Developer with 7+ years of experience, specializing in backend architectures with C#/.NET and Node.js/NestJS. Expert in designing scalable solutions (monoliths, desktop, APIs) and implementing robust frontends with React and TypeScript for delivering complete products.",

        "intro.stacks":
          "Passionate about technical excellence, mentoring, and collaborating in high-performing teams.",

        // Experience Section

        "experience.title": "Experience",

        // Cardinal

        "experience.cardinal.title": "Cardinal Systems / Humanage",

        "experience.cardinal.role":
          "Software Developer .NET - Full-time (Remote)",

        "experience.cardinal.date": "May 2026 – Present",

        "experience.cardinal.from": "Buenos Aires, Argentina",

        "experience.cardinal.work1.desc":
          "Contribute to the development and maintenance of an enterprise HR and document management platform, directly impacting the optimization of internal processes and the end-user experience.",

        "experience.cardinal.work2.desc":
          "Participated in the evolution of dynamic form solutions, incorporating new capabilities that streamlined the capture, validation, and traceability of information across different business processes.",

        "experience.cardinal.work3.desc":
          "Strengthened document protection and access control mechanisms, raising security standards and ensuring the integrity and confidentiality of corporate information.",

        "experience.cardinal.work4.desc":
          "Collaborated in the design and implementation of cybersecurity-oriented services, integrating capabilities that reinforced the protection of the organization's applications and digital assets.",

        "experience.cardinal.work5.desc":
          "Actively participated in building new products, working alongside multidisciplinary teams to translate business requirements into high-value solutions for clients.",

        // LiveLify

        "experience.live.title": "LiveLify / Free Method",

        "experience.live.role": "Full Stack Developer - Freelance (Remote)",

        "experience.live.date": "June 2025 – January 2026",

        "experience.live.from": "Santiago, Chile",

        "experience.live.work1.desc":
          "Designed and developed the product's core from scratch: an API that underpins the platform's entire business logic. Applied advanced design principles to ensure the system was maintainable, decoupled, and ready to scale with business growth.",

        "experience.live.work2.desc":
          "Led the frontend architecture decisions, ensuring a fluid and coherent user experience. The clear separation of concerns between layers left the door open for future mobile app development.",

        "experience.live.work3.desc":
          "Developed a sales-oriented landing page, prioritizing conversion, performance, and search engine visibility. The result was a fast, accessible page optimized for acquisition campaigns.",

        "experience.live.work4.desc":
          "Defined and executed the complete cloud infrastructure and deployment strategy, automating environments, managing domains, and establishing delivery pipelines that guarantee consistency and reliability on every release.",

        // ACL - ACHS

        "experience.acl.title": "ACL - ACHS",

        "experience.acl.role": "Full Stack Developer - Full-time (Remote)",

        "experience.acl.date": "October 2021 – March 2025",

        "experience.acl.from": "Santiago, Chile",

        "experience.acl.work1.desc":
          "Led the evolution of a critical medical scheduling platform used by over 1,000 companies and 5,000 users. My main achievement was directing the complete migration to the latest framework version, significantly improving performance, reducing technical debt, and enabling a robust continuous delivery pipeline.",

        "experience.acl.work2.desc":
          "Optimized the integration with the external patient data provider, improving response handling and error management. The result was a notable reduction in unhandled failures and greater system reliability under adverse scenarios.",

        "experience.acl.work3.desc":
          "Developed UI components for medical appointment and booking management, and led code quality improvement initiatives across the codebase, increasing maintainability and reducing accumulated technical debt.",

        "experience.acl.work4.desc":
          "Identified and resolved critical performance issues in the continuous integration pipelines, reducing execution times and improving the stability of the delivery process.",

        "experience.acl.work5.desc":
          "Contributed to the design and implementation of the corporate unified identity system (ACHS Virtual), based on a microservices architecture. Responsible for the services that centralized authentication and authorization for the entire organization, ensuring security and scalability.",

        "experience.acl.work6.desc":
          "As part of the maintenance team, diagnosed and resolved complex issues in critical corporate applications. Performed deep optimizations on database queries and refactored legacy modules, improving system stability and response times.",

        "experience.acl.work7.desc":
          "Established and enforced software quality standards. Designed testing strategies, implemented static code analysis, and led code reviews focused on security and performance, elevating the overall robustness of delivered software.",

        // Politécnico Santiago Mariño

        "experience.psm.title":
          "Santiago Mariño Polytechnic University Institute",

        "experience.psm.role":
          "IT Technician & Full Stack Developer - Freelance (Hybrid)",

        "experience.psm.date": "November 2022 – April 2025",

        "experience.psm.from": "Barcelona, Venezuela",

        "experience.psm.work1.desc":
          "Designed and led the development of the university's new unified portal, implementing an internal content management system that allows each campus to manage its information autonomously while maintaining a consistent visual identity.",

        "experience.psm.work2.desc":
          "Conceived and built an administrative suite for financial and academic management, automating critical processes such as enrollments, cash control, and fee assignment that previously required manual intervention.",

        "experience.psm.work3.desc":
          "Act as database and systems administrator, optimizing data processes and managing institutional infrastructure. Ensure high service availability and provide specialized technical support.",

        "experience.psm.work4.desc":
          "Developed a local network academic query application, allowing students to access grades, schedules, and academic history quickly and reliably without depending on external connectivity.",

        "experience.psm.work5.desc":
          "Performed advanced technical support and database administration functions, optimizing critical processes and assisting in the management of local server infrastructure.",

        // Boitas.com

        "experience.boitas.title": "Boitas.com",

        "experience.boitas.role": "Full Stack Developer - Full-time (Remote)",

        "experience.boitas.date": "May 2021 – October 2021",

        "experience.boitas.from": "Mexico City, Mexico",

        "experience.boitas.work1.desc":
          "Developed key features for the e-commerce and booking platform, incorporating high-performance search capabilities over large data volumes that substantially improved the user experience.",

        "experience.boitas.work2.desc":
          "Built the platform's internal administration panel, creating an intuitive interface with efficient operations for bulk management of orders, reservations, and system configurations.",

        "experience.boitas.work3.desc":
          "Identified and resolved a critical bottleneck in the email notification service, redesigning the sending flow architecture to ensure reliability and scalability under high volumes.",

        // Camin Global

        "experience.camin.title": "Camin Global",

        "experience.camin.role": "Frontend Developer - Freelance (Hybrid)",

        "experience.camin.date": "January 2021 – March 2022",

        "experience.camin.from": "Lecheria, Venezuela",

        "experience.camin.work1.desc":
          "Led the frontend development of the official MRW website from design to implementation, prioritizing a clear and fluid user experience for shipment tracking and service presentation.",

        "experience.camin.work2.desc":
          "Executed a comprehensive web performance optimization, applying advanced resource reduction techniques and restructuring tracking API integrations to improve efficiency and response speed.",

        "experience.camin.work3.desc":
          "Managed the complete production deployment of the solution, from server and database configuration to the frontend go-live, ensuring a stable and functional launch.",

        // Avior Airlines

        "experience.avior.title": "Avior Airlines",

        "experience.avior.role": "Full Stack Developer - Full-time (In-person)",

        "experience.avior.date": "November 2017 – July 2022",

        "experience.avior.from": "Barcelona, Venezuela",

        "experience.avior.work1.desc":
          "Was a key developer on the booking and ticket purchase system for the official website. Designed integrations with the global air distribution provider and fully developed the refunds module, a critical and business-sensitive component.",

        "experience.avior.work2.desc":
          "Configured and secured the initial cloud development infrastructure, establishing the servers and access and security protocols that supported the technical team's work.",

        "experience.avior.work3.desc":
          "Fully developed the service rating mobile application, enabling passengers to evaluate their experience and providing the airline with valuable real-time feedback.",

        "experience.avior.work4.desc":
          "Conceived and developed a Business Intelligence executive dashboard for the airline's presidency, consolidating reports from all departments to facilitate KPI visualization and strategic decision-making.",

        "experience.avior.work5.desc":
          "Participated in technical training for integration with the global air distribution provider, acquiring the expertise needed to ensure real-time communication of flight availability and web check-in.",

        // SmartWork

        "experience.smartWork.title": "SmartWork",

        "experience.smartWork.role":
          "Full Stack Developer - Full-time (Remote)",

        "experience.smartWork.date": "April 2020 – January 2021",

        "experience.smartWork.from": "Quito, Ecuador",

        "experience.smartWork.work1.desc":
          "Designed and developed the central API for managing client acquisitions, locations, and tools, with a focus on clear contracts, efficient operations, and ease of integration.",

        "experience.smartWork.work2.desc":
          "Built a back-office web platform for centralized user, location, and catalog management, with a clear separation of concerns between the business layer and the interface.",

        "experience.smartWork.work3.desc":
          "Developed a mobile application for field logistics and sales operations, centralizing access to critical data, tools, and resources to improve staff productivity.",

        // Satelca

        "experience.satelca.title":
          "Satellites and Telecommunications (Satelca)",

        "experience.satelca.role": "Backend Developer - Full-time (In-person)",

        "experience.satelca.date": "May 2017 – November 2017",

        "experience.satelca.from": "Lecheria, Venezuela",

        "experience.satelca.work1.desc":
          "Researched, developed, and validated a communication solution for GPS vehicle tracking devices, enabling the company to offer a reliable and scalable location service.",

        "experience.satelca.work2.desc":
          "Performed the initial design and technical planning for a billing and collections administrative system, laying the foundation to automate key financial processes within the organization.",

        // Profesor

        "experience.profesor.title": "Programming Teacher",

        "experience.profesor.role":
          "PHP, JavaScript, CSS and React Instructor - Freelance (In-person)",

        "experience.profesor.date": "February 2020 – December 2022",

        "experience.profesor.from": "Puerto La Cruz, Venezuela",

        "experience.profesor.work1.desc":
          "Designed and taught basic and intermediate web development courses, adapting content to different student profiles and learning paces.",

        "experience.profesor.work2.desc":
          "Focused training on providing students with a solid understanding of backend development and the ability to build complete, functional web applications, preparing them for the job market.",

        // Soporte IT

        "experience.soporte.title":
          "Antonio José de Sucre University Institute of Technology",

        "experience.soporte.role":
          "IT Support Lead / Systems Architect - Full-time (In-person)",

        "experience.soporte.date": "March 2008 – May 2017",

        "experience.soporte.from": "Puerto La Cruz, Venezuela",

        "experience.soporte.work1.desc":
          "Managed comprehensive technical support across multiple campuses, implementing preventive and corrective maintenance strategies that reduced downtime and improved institutional service availability.",

        "experience.soporte.work2.desc":
          "Promoted to lead the support area, providing advanced-level assistance for administrative and academic applications, and training internal staff in server administration, strengthening the department's capabilities.",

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

        "experience.psm.from": "Barcelona, Venezuela",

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

        "experience.camin.from": "Lecheria, Venezuela",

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

        "experience.avior.from": "Barcelona, Venezuela",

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

        "skills.title": "Skills",

        "skills.cat1.title": "Languages & Backend",

        "skills.cat1.row1.label": "Primary Backend (.NET)",

        "skills.cat1.row1.badges": [
          "C#",

          ".NET Framework",

          ".NET Core",

          ".NET",
        ],

        "skills.cat1.row2.label": "Secondary Backend (JS/TS)",

        "skills.cat1.row2.badges": [
          "JavaScript",

          "TypeScript",

          "Node.js",

          "NestJS",
        ],

        "skills.cat1.row3.label": "Additional Backend (Python)",

        "skills.cat1.row3.badges": ["Python", "Flask", "FastAPI"],

        "skills.cat2.title": "Frontend",

        "skills.cat2.row1.label": "Frameworks & Libraries",

        "skills.cat2.row1.badges": ["React", "Vue.js"],

        "skills.cat2.row2.label": "UI & Styling",

        "skills.cat2.row2.badges": [
          "TailwindCSS",

          "Bootstrap",

          "Chakra UI",

          "MUI (Material UI)",
        ],

        "skills.cat3.title": "Databases & ORM",

        "skills.cat3.row1.label": "SQL",

        "skills.cat3.row1.badges": [
          "SQL Server",

          "MySQL",

          "PostgreSQL",

          "SQLite",
        ],

        "skills.cat3.row2.label": "NoSQL & Cache",

        "skills.cat3.row2.badges": ["MongoDB", "Redis"],

        "skills.cat3.row3.label": "ORM & Tools",

        "skills.cat3.row3.badges": [
          "Entity Framework",

          "Dapper",

          "Prisma",

          "TypeORM",

          "SQLAlchemy",

          "GraphQL",
        ],

        "skills.cat4.title": "Cloud & Infrastructure",

        "skills.cat4.row1.label": "Cloud Platforms",

        "skills.cat4.row1.badges": [
          "Google Cloud Platform (GCP)",

          "Azure",

          "AWS EC2",

          "Render",

          "Netlify",
        ],

        "skills.cat4.row2.label": "Observability & Tracing",

        "skills.cat4.row2.badges": [
          "OpenTelemetry",

          "Grafana",

          "Azure Application Insights",

          "Dynatrace",
        ],

        "skills.cat5.title": "DevOps & Deployment",

        "skills.cat5.row1.label": "CI/CD",

        "skills.cat5.row1.badges": ["Azure Pipelines", "Azure DevOps"],

        "skills.cat5.row2.label": "Containerization",

        "skills.cat5.row2.badges": ["Docker"],

        "skills.cat5.row3.label": "Code Quality",

        "skills.cat5.row3.badges": ["SonarQube"],

        "skills.cat5.row4.label": "Operating Systems",

        "skills.cat5.row4.badges": ["Linux"],

        "skills.cat6.title": "Methodologies & Best Practices",

        "skills.cat6.row1.label": "Architectures",

        "skills.cat6.row1.badges": ["Hexagonal", "DDD"],

        "skills.cat6.row2.label": "Testing",

        "skills.cat6.row2.badges": ["Unit", "Integration", "E2E"],

        "skills.cat6.row3.label": "Development Practices",

        "skills.cat6.row3.badges": [
          "Code Review",

          "Performance Optimization",

          "Cybersecurity Analysis",
        ],

        // Footer

        "footer.rights": "Luis Eduardo Rondón. All rights reserved.",

        "tech.label": "Technologies:",

        "experience.cardinal.badges": [
          "C#",

          ".NET Framework",

          ".NET Core",

          "MongoDB",

          "SQL Server",

          "NHibernate",

          "Internet Information Services (IIS)",
        ],

        "experience.live.badges": [
          "Node.js",

          "NestJS",

          "React",

          "TailwindCSS",

          "PostgreSQL",

          "Prisma",

          "Docker",

          "Arquitectura Hexagonal",

          "Google Cloud Platform (GCP)",

          "Firebase",
        ],

        "experience.acl.badges": [
          "C#",

          ".NET Core",

          "Dapper",

          "TypeScript",

          "Node.js",

          "NestJS",

          "Testing (Xunit, Jest)",

          "React",

          "Chakra UI",

          "SQL Server",

          "PostgreSQL",

          "Azure DevOps (CI/CD)",

          "Docker",

          "SonarQube",

          "SendGrid",

          "SalesForce",
        ],

        "experience.psm.badges": [
          "C#",

          ".NET Framework",

          "ADO NET",

          "React",

          "SQL Server",

          "MVC",

          "TailwindCSS",

          "Active Directory",

          "IpFire",

          "Windows Server",
        ],

        "experience.boitas.badges": [
          "Node.js",

          "Vue.js",

          "GraphQL",

          "MongoDB",

          "Elasticsearch",

          "SendGrid",
        ],

        "experience.camin.badges": ["Vue.js", "Nuxt.js", "MySQL", "GoDaddy"],

        "experience.avior.badges": [
          "C#",

          ".NET Framework",

          "React",

          "SQL Server",

          "AWS EC2",

          "Ubuntu Server",

          "Ionic",

          "Sabre API",
        ],

        "experience.smartWork.badges": [
          "C#",

          ".NET Framework",

          "Entity Framework",

          "SQL Server",

          "React",

          "React Native",
        ],

        "experience.satelca.badges": [
          "C#",

          ".NET Framework",

          "SQL Server",

          "GSM Telephony (Digitel)",

          "GPS devices",
        ],

        "experience.profesor.badges": ["PHP", "JavaScript", "CSS", "React"],

        "experience.soporte.badges": [
          "Windows Server",

          "Active Directory",

          "SQL Server",

          "Networks",
        ],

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
