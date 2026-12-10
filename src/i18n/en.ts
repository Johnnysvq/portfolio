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
    titleStart: "Systems Engineer building ",
    titleHighlight: "full-stack applications and data pipelines.",
    subtitle:
      "I design reliable .NET and Spring Boot systems, and turn raw data into insights, from business apps in production to analytics pipelines in the cloud.",
    ctaProjects: "View projects",
    ctaCv: "Download CV",
    cvHref: "/cv/Johnny-CV-en.pdf",
  },
  about: {
    eyebrow: "01 · About",
    title: "Building systems that move and shape data",
    p1: "I'm a Systems Engineer from Cartago, Costa Rica, and I graduated in October 2026 from Universidad Fidélitas. My foundation is backend development with C# and .NET: I spent the past year building a full-stack business management system for Remodelaciones Segura, working alongside three other developers in a Scrum team.",
    p2: "Today I'm expanding into data engineering (Python, Snowflake, dbt, Airflow and PySpark) because I enjoy designing the systems behind the data, from ETL pipelines to analytics in the cloud.",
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
        role: "Remodelaciones Segura · Full-stack · Team of 4",
        problem: "A remodeling company ran its entire operation on paper.",
        solution:
          "A full-stack web system with 8 modules (clients, quotes, accounting, inventory, projects, employees and more) on top of a 21-table database. I built the projects and employees modules, user login and registration, password recovery, the Firebase/Google Cloud Storage integration for project photos, and the deployment to Azure App Service.",
        result:
          "The company's team of 4 moved off paper to a system with role-based access control and downloadable reports.",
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
    title: "Let's build something together",
    text: "I'm open to junior backend, full-stack and data roles. If you have an opportunity, or just want to talk about a project, my inbox is open.",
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
