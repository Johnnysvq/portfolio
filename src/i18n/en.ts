export default {
  meta: {
    title: "Johnny | Systems Engineer · Backend & Data",
    description:
      "Portfolio of Johnny, a Systems Engineer building reliable .NET backends and data pipelines.",
  },
  nav: {
    about: "About",
    projects: "Projects",
    skills: "Skills",
    contact: "Contact",
    menu: "Menu",
    skip: "Skip to content",
  },
  hero: {
    eyebrow: "Hi, I'm Johnny",
    titleStart: "I build ",
    titleHighlight: "web applications and data pipelines",
    subtitle:
      "I've shipped a .NET business management system to production, and I'm continuing to grow in full-stack development and data engineering.",
    ctaProjects: "View projects",
    ctaCv: "Download CV",
    cvHref: "/cv/Johnny-CV-en.pdf",
  },
  about: {
    eyebrow: "01 · About",
    title: "Developer with a passion for data",
    p1: "I'm a Systems Engineer from Cartago, Costa Rica. At Remodelaciones Segura, I worked alongside three other developers to build a management system that replaced paper-based processes. I was responsible for the projects, employees, and user access modules, as well as the Firebase integration and the Azure deployment.",
    p2: "I'm now expanding my skill set into data engineering with Python, PySpark, Snowflake, dbt, and Airflow.",
    stats: [
      { value: "~1", label: "year of professional experience" },
      { value: "5", label: "certifications" },
      { value: "2026", label: "B.Sc. in Computer Systems Engineering" },
    ],
    certsTitle: "Certifications",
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
    eyebrow: "02 · Projects",
    title: "Things I've built",
    labels: {
      problem: "Problem",
      solution: "Solution",
      result: "Result",
      repo: "Code",
      demo: "Live demo",
    },
    status: {
      private: "Private · company project",
      soon: "Public repository coming soon",
    },
    items: [
      {
        slug: "management-system",
        title: "Business Management System",
        role: "Remodelaciones Segura · Full-stack · Team of 4 developers",
        problem: "A remodeling company kept its records on paper and shared project photos over WhatsApp.",
        solution:
          "A full-stack web system with 8 modules (clients, quotes, accounting, inventory, projects, employees, administration and dashboard) on a 21-table database, built by a 4-developer Scrum team. I owned the projects module (with 4 lifecycle states) and the employees module, login, registration and password recovery, the Firebase/Google Cloud Storage integration for project photos, and the deployment on Azure App Service.",
        result:
          "The company moved off paper: 4 people now track their projects in a single system, with role-based access and evidence photos stored in the cloud instead of WhatsApp. Along the way I fixed a permissions flaw that let non-admin users see a module's change history.",
      },
      {
        slug: "crime-dashboard",
        title: "Crime in Costa Rica Dashboard",
        role: "Power BI · Public data from OIJ and INEC",
        problem:
          "Public crime records from Costa Rica's Judicial Investigation Agency (OIJ) are a huge dataset that's hard to read at a glance, and raw counts make comparing regions misleading.",
        solution:
          "A 6-page interactive Power BI report built on 220K+ records, with a custom data model, rates per 100,000 inhabitants, DAX measures and drill-through by crime type.",
        result:
          "Registered crimes fell from about 51K in 2022 to about 41K in 2025. San José accounts for nearly 40% of cases, but Puntarenas has the highest rate per capita.",
      },
      {
        slug: "ecommerce-analytics",
        title: "E-Commerce Analytics Platform",
        role: "Personal project · Data engineering",
        problem:
          "I wanted to learn data engineering the way it's practiced in industry: by building a complete pipeline, from ingestion to a cloud analytics model, instead of isolated exercises.",
        solution:
          "An end-to-end pipeline orchestrated with Airflow (5-task DAG): it extracts data from 3 API endpoints, cleans it with Pandas and loads it into PostgreSQL and Snowflake. dbt turns it into a dimensional model (fct_orders, dim_products), and PySpark handles processing at larger scale.",
        result:
          "Automated pipeline with 5 dbt models and 11 data quality tests passing on every run. Along the way I solved real environment issues: Windows encoding and locale (migrated from psycopg2 to pg8000/psycopg3), Airflow-Python version compatibility, and Spark serialization.",
      },
    ],
  },
  skills: {
    eyebrow: "03 · Skills",
    title: "Tools I work with",
    groups: {
      backend: "Backend",
      frontend: "Frontend",
      data: "Data & Analytics",
      databases: "Databases",
      cloud: "Cloud & Practices",
    },
  },
  contact: {
    eyebrow: "04 · Contact",
    title: "¿Shall we work together?",
    text: "I'm ready to join a team where I can contribute in backend, full-stack, or data, and keep learning. Let's talk?",
    availability: "Open to opportunities",
    based: "Based in Cartago, Costa Rica",
    copy: "Copy email",
    copied: "Copied!",
    cv: "Download CV",
  },
  footer: {
    built: "Designed and built by Johnny with Astro and Tailwind CSS.",
  },
};
