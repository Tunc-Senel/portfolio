import { Translations } from '../models/translations';

/**
 * \u00AD is a soft hyphen. It is only visible where a long word has to break
 * on a small screen.
 */
export const DE: Translations = {
  contact: {
    title: 'Kontakt',
    paragraphs: [
      '[PLATZHALTER: Welche Rolle suchst du und welchen Mehrwert bringst du in Projekte ein?]',
      '[PLATZHALTER: Einladung zur Kontaktaufnahme, z. B. bei Jobangeboten]',
    ],
    emailLabel: 'E-Mail',
    scrollUp: 'Zum Seitenanfang',
    form: {
      title: 'Lass uns zusammenarbeiten!',
      name: 'Dein Name',
      email: 'Deine E-Mail',
      message: 'Deine Nachricht',
      privacy: {
        before: 'Ich habe die',
        link: 'Datenschutzerklärung',
        after: 'gelesen und stimme der Verarbeitung meiner Daten zu.',
      },
      errors: {
        name: 'Dein Name fehlt',
        email: 'Deine E-Mail fehlt',
        emailInvalid: 'Deine E-Mail ist ungültig',
        message: 'Deine Nachricht fehlt',
        privacy: 'Bitte bestätige den Datenschutz.',
      },
      send: 'Senden',
      sent: 'Danke! Deine Nachricht wurde gesendet.',
      failed: 'Das hat nicht geklappt. Bitte versuche es später noch einmal.',
    },
  },
  footer: {
    label: 'Rechtliches',
    legalNotice: 'Impressum',
    privacyPolicy: 'Datenschutzerklärung',
  },
  hero: {
    scrollDown: 'Zum nächsten Abschnitt',
  },
  languageSwitch: {
    label: 'Sprache wählen',
  },
  legalNotice: {
    title: 'Impressum',
    sections: [
      {
        heading: 'Angaben zum Anbieter',
        items: [
          '[PLATZHALTER: Name]',
          '[PLATZHALTER: Straße und Hausnummer]',
          '[PLATZHALTER: Postleitzahl und Ort]',
        ],
      },
      {
        heading: 'Kontakt',
        emailLabel: 'E-Mail',
      },
      {
        heading: 'Annahme der Bedingungen',
        paragraphs: ['[PLATZHALTER: Text Annahme der Bedingungen]'],
      },
      {
        heading: 'Umfang und Eigentum am Produkt',
        paragraphs: ['[PLATZHALTER: Text Umfang und Eigentum am Produkt]'],
      },
      {
        heading: 'Eigentumsrechte',
        paragraphs: ['[PLATZHALTER: Text Eigentumsrechte]'],
      },
      {
        heading: 'Nutzung des Produkts',
        paragraphs: ['[PLATZHALTER: Text Nutzung des Produkts]'],
      },
      {
        heading: 'Haftungsausschluss und Haftungsbeschränkung',
        paragraphs: ['[PLATZHALTER: Text Haftungsausschluss und Haftungsbeschränkung]'],
      },
      {
        heading: 'Freistellung',
        paragraphs: ['[PLATZHALTER: Text Freistellung]'],
      },
    ],
  },
  legalPage: {
    back: 'Zurück zur Startseite',
  },
  mobileMenu: {
    open: 'Menü öffnen',
    close: 'Menü schließen',
  },
  navigation: {
    label: 'Hauptnavigation',
    whyMe: 'Warum ich',
    skills: 'Skills',
    projects: 'Projekte',
    contact: 'Kontakt',
  },
  privacyPolicy: {
    title: 'Datenschutz\u00ADerklärung',
    sections: [
      {
        heading: 'Verantwortlicher',
        items: [
          '[PLATZHALTER: Name]',
          '[PLATZHALTER: Straße und Hausnummer]',
          '[PLATZHALTER: Postleitzahl und Ort]',
        ],
        emailLabel: 'E-Mail',
      },
      {
        heading: 'Hosting',
        paragraphs: ['[PLATZHALTER: Text Hosting]'],
      },
      {
        heading: 'Kontaktformular',
        paragraphs: ['[PLATZHALTER: Text Kontaktformular]'],
      },
      {
        heading: 'Lokale Speicherung',
        paragraphs: ['[PLATZHALTER: Text Lokale Speicherung]'],
      },
      {
        heading: 'Externe Links',
        paragraphs: ['[PLATZHALTER: Text Externe Links]'],
      },
      {
        heading: 'Ihre Rechte',
        paragraphs: ['[PLATZHALTER: Text Ihre Rechte]'],
      },
    ],
  },
  projects: {
    title: 'Meine Projekte',
    tabLabel: 'Projekt',
    technologies: 'Technologien',
    duration: 'Dauer',
    headings: {
      about: 'Über das Projekt',
      workProcess: 'Wie ich meine Arbeit organisiert habe',
      learnings: 'Was ich gelernt habe',
      groupWork: 'Meine Erfahrung mit der Gruppenarbeit',
    },
    details: {
      elPolloLoco: {
        duration: '[PLATZHALTER: Dauer El Pollo Loco]',
        imageAlt: 'Spielszene aus El Pollo Loco: Pepe läuft in der Wüste auf mehrere Hühner zu',
        about: '[PLATZHALTER: Text Über das Projekt El Pollo Loco]',
        workProcess: '[PLATZHALTER: Text Arbeitsweise El Pollo Loco]',
        experience: '[PLATZHALTER: Text Was ich gelernt habe El Pollo Loco]',
      },
      join: {
        duration: '[PLATZHALTER: Dauer Join]',
        imageAlt: 'Board von Join mit den Spalten To Do, In Progress, Await Feedback und Done',
        about: '[PLATZHALTER: Text Über das Projekt Join]',
        workProcess: '[PLATZHALTER: Text Arbeitsweise Join]',
        experience: '[PLATZHALTER: Text Gruppenarbeit Join]',
      },
      pollApp: {
        duration: '[PLATZHALTER: Dauer Poll-App]',
        imageAlt: 'Startseite der Poll-App mit bald endenden Umfragen',
        about: '[PLATZHALTER: Text Über das Projekt Poll-App]',
        workProcess: '[PLATZHALTER: Text Arbeitsweise Poll-App]',
        experience: '[PLATZHALTER: Text Was ich gelernt habe Poll-App]',
      },
      codeACuisine: {
        about: '[PLATZHALTER: Text Über das Projekt Code a Cuisine]',
      },
    },
    liveTest: 'Live-Test',
    github: 'GitHub',
    comingSoon: 'Demnächst verfügbar',
  },
  references: {
    question: 'Teamplayer gesucht?',
    subtitle: 'Das sagen meine Kolleg:innen über mich',
    project: 'Projekt',
    profileLink: 'LinkedIn-Profil',
    quotes: {
      first: '[PLATZHALTER: Zitat Referenz 1]',
      second: '[PLATZHALTER: Zitat Referenz 2]',
      third: '[PLATZHALTER: Zitat Referenz 3]',
    },
  },
  skills: {
    title: 'Meine Skills',
    learningTitle: 'Das lerne ich gerade',
    learningText:
      '[PLATZHALTER: Wie bildest du dich weiter und bleibst bei neuen Technologien auf dem Laufenden?]',
  },
  social: {
    email: 'E-Mail schreiben',
    github: 'GitHub-Profil',
    linkedin: 'LinkedIn-Profil',
  },
  whyMe: {
    title: 'Warum ich',
    typing: {
      prefix: 'Ich bin',
      location: 'in Frankfurt am Main zu Hause',
      remote: 'offen für Remote-Arbeit',
      relocate: 'bereit für einen Umzug',
    },
    paragraphs: [
      '[PLATZHALTER: Warum begeistert dich das Programmieren?]',
      '[PLATZHALTER: Eigenschaften wie analytisches Denken, Kreativität, Ausdauer, Teamarbeit und lösungsorientiertes Arbeiten]',
    ],
    contactLink: 'Lass uns reden',
  },
};
