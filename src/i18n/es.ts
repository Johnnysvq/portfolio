import type en from "./en";

const es: typeof en = {
  meta: {
    title: "Johnny | Ingeniero en Sistemas · Backend y Datos",
    description:
      "Portafolio de Johnny, Ingeniero en Sistemas que construye backends confiables en .NET y pipelines de datos.",
  },
  nav: {
    about: "Sobre mí",
    projects: "Proyectos",
    skills: "Habilidades",
    contact: "Contacto",
    menu: "Menú",
    skip: "Saltar al contenido",
  },
  hero: {
    eyebrow: "Hola, soy Johnny",
    titleStart: "Ingeniero en Sistemas que construye ",
    titleHighlight: "aplicaciones full stack y pipelines de datos.",
    subtitle:
      "Diseño sistemas confiables en .NET y Spring Boot, y convierto datos en información útil, desde aplicaciones empresariales en producción hasta pipelines analíticos en la nube.",
    ctaProjects: "Ver proyectos",
    ctaCv: "Descargar CV",
    cvHref: "/cv/Johnny-CV-es.pdf",
  },
  about: {
    eyebrow: "01 · Sobre mí",
    title: "Construyo sistemas que mueven y le dan forma a los datos",
    p1: "Soy Ingeniero en Sistemas de Cartago, Costa Rica, y me gradué en octubre de 2026 de la Universidad Fidélitas. Mi base es el desarrollo backend con C# y .NET: durante el último año construí un sistema de gestión empresarial full-stack para Remodelaciones Segura, trabajando junto a otros tres desarrolladores en un equipo Scrum.",
    p2: "Hoy estoy ampliando mi perfil hacia la ingeniería de datos (Python, Snowflake, dbt, Airflow y PySpark) porque disfruto diseñar los sistemas que hay detrás de los datos, desde pipelines ETL hasta analítica en la nube.",
    stats: [
      { value: "~1", label: "año de experiencia profesional" },
      { value: "5", label: "certificaciones" },
      {
        value: "2026",
        label: "Bachillerato en Ingeniería en Sistemas de Computación",
      },
    ],
    certsTitle: "Certificaciones",
    certs: [
      {
        name: "Google Cloud Computing Foundations Certificate",
        issuer: "Google",
      },
      {
        name: "CCNA: Switching, Routing, and Wireless Essentials",
        issuer: "Cisco Networking Academy",
      },
      { name: "Microsoft Certified: Azure Fundamentals", issuer: "Microsoft" },
      { name: "Scrum Fundamentals Certified", issuer: "SCRUMstudy" },
      {
        name: "CCNA: Introduction to Networks",
        issuer: "Cisco Networking Academy",
      },
    ],
  },
  projects: {
    eyebrow: "02 · Proyectos",
    title: "Lo que he construido",
    labels: {
      problem: "Problema",
      solution: "Solución",
      result: "Resultado",
      repo: "Código",
      demo: "Demo",
    },
    status: {
      private: "Privado · proyecto de empresa",
      soon: "Repositorio público próximamente",
    },
    items: [
      {
        slug: "management-system",
        title: "Sistema de gestión empresarial",
        role: "Remodelaciones Segura · Full-stack · Equipo de 4",
        problem:
          "Una empresa de remodelaciones llevaba toda su operación en papel.",
        solution:
          "Un sistema web full-stack con 8 módulos (clientes, cotizaciones, contabilidad, inventario, proyectos, empleados y más) sobre una base de datos de 21 tablas. Yo construí los módulos de proyectos y empleados, el login y registro de usuarios, la recuperación de contraseña, la integración con Firebase/Google Cloud Storage para las fotos de proyectos y el despliegue en Azure App Service.",
        result:
          "El equipo de 4 personas de la empresa dejó el papel y pasó a trabajar con control de acceso por rol y reportes descargables.",
      },
      {
        slug: "crime-dashboard",
        title: "Dashboard de criminalidad en Costa Rica",
        role: "Power BI · Datos públicos del OIJ e INEC",
        problem:
          "Los registros públicos del OIJ son un conjunto de datos enorme y difícil de leer a simple vista, y los conteos absolutos llevan a comparar mal los territorios.",
        solution:
          "Un reporte interactivo de 6 páginas en Power BI sobre más de 220 mil registros, con modelo de datos propio, tasas por 100 mil habitantes, medidas DAX y drill-through por delito.",
        result:
          "Los delitos registrados bajaron de unos 51 mil en 2022 a unos 41 mil en 2025. San José concentra casi el 40 % de los casos, pero Puntarenas tiene la mayor tasa por habitante.",
      },
      {
        slug: "ecommerce-analytics",
        title: "E-Commerce Analytics Platform",
        role: "Proyecto personal · Ingeniería de datos",
        problem:
          "Quería aprender ingeniería de datos como se practica en la industria: construyendo un pipeline completo, desde la ingesta hasta un modelo analítico en la nube, en lugar de ejercicios aislados.",
        solution:
          "Un pipeline end-to-end orquestado con Airflow (DAG de 5 tareas): extrae datos de 3 endpoints de una API, los limpia con Pandas y los carga en PostgreSQL y Snowflake. dbt los transforma en un modelo dimensional (fct_orders, dim_products) y PySpark se usa para procesamiento a mayor escala.",
        result:
          "Pipeline automatizado con 5 modelos dbt y 11 tests de calidad que pasan en cada ejecución. En el camino resolví problemas reales de entorno: encoding y locale en Windows (migré de psycopg2 a pg8000/psycopg3), compatibilidad entre Airflow y la versión de Python, y serialización en Spark.",
      },
    ],
  },
  skills: {
    eyebrow: "03 · Habilidades",
    title: "Herramientas con las que trabajo",
    groups: {
      backend: "Backend",
      frontend: "Frontend",
      data: "Datos y analítica",
      databases: "Bases de datos",
      cloud: "Nube y prácticas",
    },
  },
  contact: {
    eyebrow: "04 · Contacto",
    title: "Construyamos algo juntos",
    text: "Estoy abierto a oportunidades junior en backend, full-stack y datos. Si tienes una vacante, o simplemente quieres hablar de un proyecto, mi bandeja está abierta.",
    availability: "Disponible para nuevas oportunidades",
    based: "Desde Cartago, Costa Rica",
    copy: "Copiar correo",
    copied: "¡Copiado!",
    cv: "Descargar CV",
  },
  footer: {
    built: "Diseñado y construido por Johnny con Astro y Tailwind CSS.",
  },
};

export default es;
