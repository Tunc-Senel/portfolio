/**
 * Without an icon, the technology is only named in the text line.
 */
export interface ProjectTechnology {
  icon?: string;
  name: string;
}

export type FinishedProjectKey = 'elPolloLoco' | 'join' | 'pollApp';

export type OngoingProjectKey = 'codeACuisine';

/**
 * The kind decides whether the last part is about learnings or group work.
 * The text key leads to the translated texts, the name is the same in every
 * language.
 */
export interface FinishedProject {
  githubUrl: string;
  image: string;
  kind: 'solo' | 'group';
  liveUrl: string;
  name: string;
  technologies: readonly ProjectTechnology[];
  textKey: FinishedProjectKey;
}

/**
 * Has no links and no preview yet, so the page shows "Coming soon" instead.
 */
export interface OngoingProject {
  kind: 'ongoing';
  name: string;
  technologies: readonly ProjectTechnology[];
  textKey: OngoingProjectKey;
}

/**
 * One text block of the details, already in the current language.
 */
export interface ProjectSection {
  heading: string;
  text: string;
}

export type Project = FinishedProject | OngoingProject;
