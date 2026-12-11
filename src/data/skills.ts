export type SkillGroupId = 'backend' | 'frontend' | 'data' | 'databases' | 'cloud';

export interface SkillGroup {
  id: SkillGroupId;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'backend',
    items: ['C#', 'ASP.NET Core (.NET 8)', 'Entity Framework Core', 'Java', 'Spring Boot'],
  },
  {
    id: 'frontend',
    items: ['React', 'Astro', 'TypeScript', 'Tailwind CSS', 'HTML', 'CSS', 'JavaScript', 'FlutterFlow'],
  },
  {
    id: 'data',
    items: ['Python', 'PySpark', 'SQL', 'Snowflake', 'dbt', 'Apache Airflow', 'Power BI', 'DAX', 'Power Query', 'KNIME'],
  },
  {
    id: 'databases',
    items: ['SQL Server', 'Azure SQL', 'PostgreSQL', 'MongoDB', 'Firestore'],
  },
  {
    id: 'cloud',
    items: ['Azure', 'Google Cloud', 'Firebase', 'Git / Git Flow', 'Docker', 'Scrum', 'Networking (CCNA)'],
  },
];