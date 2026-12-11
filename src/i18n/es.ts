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
    titleStart: "Construyo ",
    titleHighlight: "aplicaciones web y pipelines de datos",
    subtitle:
      "He llevado a producción un sistema de gestión empresarial con .NET, y hoy sigo creciendo en desarrollo full stack e ingeniería de datos.",
    ctaProjects: "Ver proyectos",
    ctaCv: "Descargar CV",
    cvHref: "/cv/Johnny-CV-es.pdf",
  },
  about: {
    eyebrow: "01 · Sobre mí",
    title: "Desarrollador apasionado por los datos",
    p1: "Soy Ingeniero en Sistemas, de Cartago, Costa Rica. En Remodelaciones Segura desarrollé, junto a otros tres programadores, un sistema de gestión que reemplazó procesos en papel. Estuve a cargo de los módulos de proyectos, empleados y acceso de usuarios, además de la integración con Firebase y el despliegue en Azure.",
    p2: "Hoy estoy ampliando mi perfil hacia la ingeniería de datos con Python, PySpark, Snowflake, dbt y Airflow.",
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
        role: "Remodelaciones Segura · Full-stack · Equipo de 4 desarrolladores",
        problem:
          "Una empresa de remodelaciones llevaba sus registros en papel y compartía las fotos de sus proyectos por WhatsApp.",
        solution:
          "Sistema web full-stack de 8 módulos (clientes, cotizaciones, contabilidad, inventario, proyectos, empleados, administración y dashboard) sobre una base de datos de 21 tablas, construido en un equipo Scrum de 4 desarrolladores. Yo estuve a cargo de los módulos de proyectos (con 4 ciclos de vida) y empleados, del login, el registro y la recuperación de contraseña, de la integración con Firebase/Google Cloud Storage para las fotos de los proyectos y del despliegue en Azure App Service.",
        result:
          "La empresa dejó el papel: 4 personas pasaron a dar seguimiento a sus proyectos en un solo sistema, con acceso por rol y las fotos de evidencia guardadas en la nube en lugar de WhatsApp. En el camino corregí una falla de permisos en la que usuarios sin rol de administrador veían el historial de cambios de un módulo.",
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
    title: "¿Trabajamos juntos?",
    text: "Estoy listo para sumarme a un equipo donde pueda aportar en backend, full stack o datos, y seguir aprendiendo. ¿Conversamos?",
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
