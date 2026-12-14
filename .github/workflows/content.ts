import siteJson from '@/content/site.json';
import projectsJson from '@/content/projects.json';
export type Skill = { name: string; level?: number };
export type Project = {
  slug: string; title: string; category: 'Dashboards' | 'SQL' | 'Python' | 'Machine Learning'; summary: string;
  problem: string; data: string; method: string; tools: string[]; insights: string[]; recommendations: string[];
  links?: { label: string; url: string }[]; images?: string[]; chart?: { title: string; data: { label: string; value: number }[] };
};
export type Review = { name: string; role: string; quote: string; project?: string; rating: number };
export type Job = { title: string; org: string; dates: string; points: string[] };
export const site = siteJson as unknown as Omit<typeof siteJson, 'skills' | 'reviews' | 'experience' | 'education' | 'stats' | 'learning'> & {
  skills: Record<string, Skill[]>; reviews: Review[]; experience: Job[]; education: { title: string; org: string; dates: string }[];
  stats: [string, string][]; learning: { topic: string; status: string }[];
};
export const projects = projectsJson as Project[];
export const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000') + base;
