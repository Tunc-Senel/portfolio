import { Project, ProjectTechnology } from '../models/project';

const ANGULAR: ProjectTechnology = { icon: 'angular', name: 'Angular' };

const CANVAS: ProjectTechnology = { name: 'Canvas' };

const CSS: ProjectTechnology = { icon: 'css', name: 'CSS' };

const FIREBASE: ProjectTechnology = { icon: 'firebase', name: 'Firebase' };

const HTML: ProjectTechnology = { icon: 'html', name: 'HTML' };

const JAVASCRIPT: ProjectTechnology = { icon: 'javascript', name: 'JavaScript' };

const SCSS: ProjectTechnology = { name: 'SCSS' };

const SUPABASE: ProjectTechnology = { icon: 'supabase', name: 'Supabase' };

const TYPESCRIPT: ProjectTechnology = { icon: 'typescript', name: 'TypeScript' };

/**
 * Projects in the order of the tabs.
 */
export const PROJECTS: readonly Project[] = [
  {
    githubUrl: 'https://github.com/Tunc-Senel/el-pollo-loco',
    image: 'images/project-el-pollo-loco.png',
    kind: 'solo',
    liveUrl: 'https://el-pollo-loco.tunc-senel.de',
    name: 'El Pollo Loco',
    technologies: [HTML, CSS, JAVASCRIPT, CANVAS],
    textKey: 'elPolloLoco',
  },
  {
    githubUrl: 'https://github.com/Tunc-Senel/join',
    image: 'images/project-join.png',
    kind: 'group',
    liveUrl: 'https://join.tunc-senel.de',
    name: 'Join',
    technologies: [HTML, CSS, JAVASCRIPT, FIREBASE],
    textKey: 'join',
  },
  {
    githubUrl: 'https://github.com/Tunc-Senel/poll-app',
    image: 'images/project-poll-app.png',
    kind: 'solo',
    liveUrl: 'https://poll-app.tunc-senel.de',
    name: 'Poll-App',
    technologies: [ANGULAR, TYPESCRIPT, SCSS, SUPABASE],
    textKey: 'pollApp',
  },
  {
    kind: 'ongoing',
    name: 'Code a Cuisine',
    technologies: [ANGULAR, TYPESCRIPT],
    textKey: 'codeACuisine',
  },
];
