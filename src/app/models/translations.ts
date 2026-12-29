import { FinishedProjectKey, OngoingProjectKey } from './project';
import { ReferenceKey } from './reference';

/**
 * All texts of the page. Both language files implement this interface,
 * so a missing text stops the build instead of showing up as a gap.
 */
export interface Translations {
  contact: ContactTexts;
  footer: FooterTexts;
  hero: HeroTexts;
  languageSwitch: LanguageSwitchTexts;
  legalNotice: LegalTexts;
  legalPage: LegalPageTexts;
  mobileMenu: MobileMenuTexts;
  navigation: NavigationTexts;
  privacyPolicy: LegalTexts;
  projects: ProjectsTexts;
  references: ReferencesTexts;
  skills: SkillsTexts;
  social: SocialTexts;
  whyMe: WhyMeTexts;
}

/**
 * scrollUp is read out by screen readers, because the link only shows an arrow.
 */
export interface ContactTexts {
  title: string;
  paragraphs: readonly string[];
  emailLabel: string;
  scrollUp: string;
  form: ContactFormTexts;
}

export interface ContactFormTexts {
  title: string;
  name: string;
  email: string;
  message: string;
  privacy: PrivacyConsentTexts;
  errors: ContactFormErrors;
  send: string;
  sent: string;
  failed: string;
}

/**
 * One sentence in three parts, because the middle one is a link.
 */
export interface PrivacyConsentTexts {
  before: string;
  link: string;
  after: string;
}

export interface ContactFormErrors {
  name: string;
  email: string;
  emailInvalid: string;
  message: string;
  privacy: string;
}

export interface FooterTexts {
  label: string;
  legalNotice: string;
  privacyPolicy: string;
}

/**
 * Read out by screen readers, because the link only shows an arrow.
 */
export interface HeroTexts {
  scrollDown: string;
}

export interface LanguageSwitchTexts {
  label: string;
}

/**
 * Shared by legal notice and privacy policy, because both use one layout.
 */
export interface LegalTexts {
  title: string;
  sections: readonly LegalSection[];
}

/**
 * With an email label, the section ends with the email address as a link.
 * The address itself is a constant, so it is only maintained in one place.
 */
export interface LegalSection {
  heading: string;
  items?: readonly string[];
  paragraphs?: readonly string[];
  emailLabel?: string;
}

export interface LegalPageTexts {
  back: string;
}

/**
 * Read out by screen readers, because the toggle only shows an icon.
 */
export interface MobileMenuTexts {
  open: string;
  close: string;
}

export interface NavigationTexts {
  label: string;
  whyMe: string;
  skills: string;
  projects: string;
  contact: string;
}

/**
 * The tab label names the tabs on small screens, where only the number and
 * this word fit.
 */
export interface ProjectsTexts {
  title: string;
  tabLabel: string;
  technologies: string;
  duration: string;
  headings: ProjectHeadings;
  details: ProjectDetailsTexts;
  liveTest: string;
  github: string;
  comingSoon: string;
}

export interface ProjectHeadings {
  about: string;
  workProcess: string;
  learnings: string;
  groupWork: string;
}

/**
 * Forces the matching texts for every project, depending on its state.
 */
export type ProjectDetailsTexts = Record<FinishedProjectKey, FinishedProjectTexts> &
  Record<OngoingProjectKey, OngoingProjectTexts>;

/**
 * The experience is about learnings in a solo project and about teamwork in
 * a group project.
 */
export interface FinishedProjectTexts {
  duration: string;
  imageAlt: string;
  about: string;
  workProcess: string;
  experience: string;
}

export interface OngoingProjectTexts {
  about: string;
}

/**
 * The question and the subtitle form one heading, but look different on small
 * screens. The quotes have no quotation marks, the page adds them.
 */
export interface ReferencesTexts {
  question: string;
  subtitle: string;
  project: string;
  profileLink: string;
  quotes: Record<ReferenceKey, string>;
}

export interface SkillsTexts {
  title: string;
  learningTitle: string;
  learningText: string;
}

/**
 * Read out by screen readers, because the links only show an icon.
 */
export interface SocialTexts {
  email: string;
  github: string;
  linkedin: string;
}

export interface WhyMeTexts {
  title: string;
  typing: TypingTexts;
  paragraphs: readonly string[];
  contactLink: string;
}

/**
 * The prefix is the same for all lines, so it can stay while the rest changes.
 */
export interface TypingTexts {
  prefix: string;
  location: string;
  remote: string;
  relocate: string;
}
