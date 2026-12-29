import { Translations } from '../models/translations';

export const EN: Translations = {
  contact: {
    title: 'Contact me',
    paragraphs: [
      '[PLATZHALTER: What role are you interested in and how do you add value to projects?]',
      '[PLATZHALTER: Invitation to get in touch, e.g. with job offers]',
    ],
    emailLabel: 'Email',
    scrollUp: 'Back to top',
    form: {
      title: 'Let us work together!',
      name: 'Your name',
      email: 'Your email',
      message: 'Your message',
      privacy: {
        before: 'I’ve read the',
        link: 'privacy policy',
        after: 'and agree to the processing of my data as outlined.',
      },
      errors: {
        name: 'Your name is required',
        email: 'Your email is required',
        emailInvalid: 'Your email is invalid',
        message: 'Your message is required',
        privacy: 'Please accept the privacy policy.',
      },
      send: 'Send',
      sent: 'Thank you! Your message has been sent.',
      failed: 'Something went wrong. Please try again later.',
    },
  },
  footer: {
    label: 'Legal',
    legalNotice: 'Legal notice',
    privacyPolicy: 'Privacy policy',
  },
  hero: {
    scrollDown: 'To the next section',
  },
  languageSwitch: {
    label: 'Choose language',
  },
  legalNotice: {
    title: 'Legal Notice',
    sections: [
      {
        heading: 'Imprint',
        items: [
          '[PLATZHALTER: Name]',
          '[PLATZHALTER: Street and house number]',
          '[PLATZHALTER: Postcode and city]',
        ],
      },
      {
        heading: 'Contact',
        emailLabel: 'Email',
      },
      {
        heading: 'Acceptance of terms',
        paragraphs: ['[PLATZHALTER: Text Acceptance of terms]'],
      },
      {
        heading: 'Scope and ownership of the product',
        paragraphs: ['[PLATZHALTER: Text Scope and ownership of the product]'],
      },
      {
        heading: 'Proprietary rights',
        paragraphs: ['[PLATZHALTER: Text Proprietary rights]'],
      },
      {
        heading: 'Use of the product',
        paragraphs: ['[PLATZHALTER: Text Use of the product]'],
      },
      {
        heading: 'Disclaimer of warranties and limitation of liability',
        paragraphs: ['[PLATZHALTER: Text Disclaimer of warranties and limitation of liability]'],
      },
      {
        heading: 'Indemnity',
        paragraphs: ['[PLATZHALTER: Text Indemnity]'],
      },
    ],
  },
  legalPage: {
    back: 'Back to the home page',
  },
  mobileMenu: {
    open: 'Open menu',
    close: 'Close menu',
  },
  navigation: {
    label: 'Main navigation',
    whyMe: 'Why me',
    skills: 'Skills',
    projects: 'Projects',
    contact: 'Contact',
  },
  privacyPolicy: {
    title: 'Privacy Policy',
    sections: [
      {
        heading: 'Controller',
        items: [
          '[PLATZHALTER: Name]',
          '[PLATZHALTER: Street and house number]',
          '[PLATZHALTER: Postcode and city]',
        ],
        emailLabel: 'Email',
      },
      {
        heading: 'Hosting',
        paragraphs: ['[PLATZHALTER: Text Hosting]'],
      },
      {
        heading: 'Contact form',
        paragraphs: ['[PLATZHALTER: Text Contact form]'],
      },
      {
        heading: 'Local storage',
        paragraphs: ['[PLATZHALTER: Text Local storage]'],
      },
      {
        heading: 'External links',
        paragraphs: ['[PLATZHALTER: Text External links]'],
      },
      {
        heading: 'Your rights',
        paragraphs: ['[PLATZHALTER: Text Your rights]'],
      },
    ],
  },
  projects: {
    title: 'My Projects',
    tabLabel: 'Project',
    technologies: 'Technologies',
    duration: 'Duration',
    headings: {
      about: 'About the project',
      workProcess: 'How I have organised my work',
      learnings: 'What I have learnt',
      groupWork: 'My group work experience',
    },
    details: {
      elPolloLoco: {
        duration: '[PLATZHALTER: Duration El Pollo Loco]',
        imageAlt:
          'Game scene from El Pollo Loco: Pepe walks towards several chickens in the desert',
        about: '[PLATZHALTER: Text About the project El Pollo Loco]',
        workProcess: '[PLATZHALTER: Text How I have organised my work El Pollo Loco]',
        experience: '[PLATZHALTER: Text What I have learnt El Pollo Loco]',
      },
      join: {
        duration: '[PLATZHALTER: Duration Join]',
        imageAlt: 'Join board with the columns To Do, In Progress, Await Feedback and Done',
        about: '[PLATZHALTER: Text About the project Join]',
        workProcess: '[PLATZHALTER: Text How I have organised my work Join]',
        experience: '[PLATZHALTER: Text My group work experience Join]',
      },
      pollApp: {
        duration: '[PLATZHALTER: Duration Poll-App]',
        imageAlt: 'Home page of the Poll App with surveys that end soon',
        about: '[PLATZHALTER: Text About the project Poll-App]',
        workProcess: '[PLATZHALTER: Text How I have organised my work Poll-App]',
        experience: '[PLATZHALTER: Text What I have learnt Poll-App]',
      },
      codeACuisine: {
        about: '[PLATZHALTER: Text About the project Code a Cuisine]',
      },
    },
    liveTest: 'Live Test',
    github: 'GitHub',
    comingSoon: 'Coming soon',
  },
  references: {
    question: 'Need a teamplayer?',
    subtitle: 'Here’s what my colleagues say about me',
    project: 'Project',
    profileLink: 'LinkedIn Profile',
    quotes: {
      first: '[PLATZHALTER: Quote reference 1]',
      second: '[PLATZHALTER: Quote reference 2]',
      third: '[PLATZHALTER: Quote reference 3]',
    },
  },
  skills: {
    title: 'My Skills',
    learningTitle: 'I am currently learning',
    learningText:
      '[PLATZHALTER: How do you improve your skills and stay abreast of new technologies?]',
  },
  social: {
    email: 'Write an email',
    github: 'GitHub profile',
    linkedin: 'LinkedIn profile',
  },
  whyMe: {
    title: 'Why me',
    typing: {
      prefix: 'I am',
      location: 'located in Frankfurt am Main',
      remote: 'open to work remote',
      relocate: 'open to relocate',
    },
    paragraphs: [
      '[PLATZHALTER: Why are you passionate about coding?]',
      '[PLATZHALTER: Key traits like analytical thinking, creativity, persistence, collaboration and a problem-solving mindset]',
    ],
    contactLink: 'Let’s talk',
  },
};
