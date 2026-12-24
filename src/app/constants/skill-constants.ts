import { Skill } from '../models/skill';

/**
 * Skills in display order, three per row.
 */
export const SKILLS: readonly Skill[] = [
  { icon: 'angular', name: 'Angular' },
  { icon: 'typescript', name: 'TypeScript' },
  { icon: 'javascript', name: 'JavaScript' },
  { icon: 'html', name: 'HTML' },
  { icon: 'css', name: 'CSS' },
  { icon: 'rest-api', name: 'REST-API' },
  { icon: 'supabase', name: 'Supabase' },
  { icon: 'git', name: 'Git' },
  { icon: 'scrum', name: 'Scrum' },
];

/**
 * Skills of the "currently learning" part in display order.
 */
export const LEARNING_SKILLS: readonly Skill[] = [
  { icon: 'python', name: 'Python' },
  { icon: 'postgresql', name: 'PostgreSQL' },
  { icon: 'django', name: 'Django' },
];
