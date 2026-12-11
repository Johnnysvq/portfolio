export type ProjectStatus = 'private' | 'soon' | 'public';

export interface ProjectMeta {
  slug: string;
  status: ProjectStatus;
  stack: string[];
  repo?: string;
  demo?: string;
}

export const projectsMeta: ProjectMeta[] = [
    {
      slug: 'management-system',
      status: 'private',
      stack: ['C#', 'ASP.NET Core', 'Entity Framework Core 9', 'SQL Server', 'Azure App Service', 'Firebase / GCS'],
    },
    {
      slug: 'crime-dashboard',
      status: 'public',
      stack: ['Power BI', 'DAX', 'Power Query'],
      repo: 'https://github.com/Johnnysvq/analisis-delitos-costa-rica-oij',
    },
    {
      slug: 'ecommerce-analytics',
      status: 'public',
      stack: ['Python', 'PySpark', 'Snowflake', 'dbt', 'Apache Airflow', 'PostgreSQL', 'Docker'],
      repo: 'https://github.com/Johnnysvq/Ecommerce-platform',
    },
  ];