import { Translations } from '../models/translations';

/**
 * \u00AD is a soft hyphen. It is only visible where a long word has to break
 * on a small screen.
 */
export const DE: Translations = {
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
