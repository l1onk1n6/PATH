import type { Resume } from '../../types/resume';

/** Erfundene Beispielperson fuer die Startseite (keine echten Daten). */
export const DEMO_RESUME = {
  id: 'demo', personId: 'demo', name: 'Beispiel', status: 'draft', jobUrl: '', deadline: '',
  templateId: 'modern', accentColor: '#0A84FF',
  personalInfo: {
    firstName: 'Laura', lastName: 'Meier', title: 'UX Designerin',
    email: 'laura@beispiel.ch', phone: '+41 79 000 00 00', street: '', location: 'Zürich',
    website: 'laura-meier.ch', linkedin: '', github: '',
    summary: 'Gestalte digitale Produkte, die einfach zu bedienen sind. 6 Jahre Erfahrung in Agentur und Produktteam, Schwerpunkt Nutzerforschung und Designsysteme.',
  },
  coverLetter: { recipient: '', company: '', subject: '', body: '', closing: '' },
  workExperience: [
    { id: 'w1', company: 'Helvetia Digital AG', position: 'Senior UX Designerin', location: 'Zürich', startDate: '2022-03', endDate: '', current: true,
      description: 'Verantwortlich für die Kundenplattform (120 000 Nutzer).', highlights: ['Designsystem mit 80 Komponenten aufgebaut', 'Abbruchrate im Antrag um 23 % gesenkt'] },
    { id: 'w2', company: 'Studio Nord GmbH', position: 'UX/UI Designerin', location: 'St. Gallen', startDate: '2019-01', endDate: '2022-02', current: false,
      description: 'Web- und App-Projekte für KMU und Verwaltung.', highlights: ['Nutzertests mit über 200 Teilnehmenden'] },
  ],
  education: [
    { id: 'e1', institution: 'Zürcher Hochschule der Künste', degree: 'Bachelor of Arts', field: 'Interaction Design', location: 'Zürich', startDate: '2015-09', endDate: '2018-07', grade: '', description: '' },
  ],
  skills: [
    { id: 's1', name: 'Figma', level: 5, category: 'Werkzeuge' },
    { id: 's2', name: 'Nutzerforschung', level: 5, category: 'Methoden' },
    { id: 's3', name: 'Prototyping', level: 4, category: 'Methoden' },
    { id: 's4', name: 'HTML & CSS', level: 3, category: 'Werkzeuge' },
  ],
  languages: [
    { id: 'l1', name: 'Deutsch', level: 'Muttersprache' },
    { id: 'l2', name: 'Englisch', level: 'Fließend' },
    { id: 'l3', name: 'Französisch', level: 'Fortgeschritten' },
  ],
  projects: [], certificates: [], documents: [], customSections: [],
  createdAt: '2027-01-01T00:00:00Z', updatedAt: '2027-01-01T00:00:00Z',
} as unknown as Resume;

export function demoWith(templateId: string, accentColor: string): Resume {
  return { ...DEMO_RESUME, templateId, accentColor } as unknown as Resume;
}
