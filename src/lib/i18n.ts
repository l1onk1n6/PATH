/**
 * Minimal-i18n-Setup. Deutsch ist Quelle (= Key). Andere Sprachen
 * mappen die Quell-Strings auf ihre Uebersetzung.
 *
 * Migration-Pattern in Komponenten:
 *   const t = useT();
 *   return <button>{t('Anmelden')}</button>;
 *
 * Strings ohne Mapping fallen auf den Quell-String zurueck — d. h. eine
 * Uebersetzung kann inkrementell ergaenzt werden, ohne dass irgendwas
 * bricht.
 */
import { create } from 'zustand';
import { updateUserPrefs } from './userPrefs';

export type Locale = 'de' | 'en';

const STORAGE_KEY = 'path-locale';

const TRANSLATIONS: Record<Locale, Record<string, string>> = {
  de: {}, // Identitaet — keys sind bereits die deutschen Quell-Strings
  en: {
    // ── Auth ─────────────────────────────────────────────
    'Anmelden': 'Sign in',
    'Registrieren': 'Sign up',
    'Konto erstellen': 'Create account',
    'E-Mail': 'Email',
    'Passwort': 'Password',
    'Passwort vergessen?': 'Forgot password?',
    'Mit Magic Link anmelden': 'Sign in with magic link',
    'Magic Link': 'Magic Link',
    'Magic Link senden': 'Send magic link',
    'Reset-Link senden': 'Send reset link',
    'Neues Passwort': 'New password',
    'Passwort speichern': 'Save password',
    'Passwort bestätigen': 'Confirm password',
    'Zurück zur Anmeldung': 'Back to sign in',
    'Bitte warten…': 'Please wait…',
    'Wird gesendet…': 'Sending…',
    'Wird gespeichert…': 'Saving…',
    'ODER': 'OR',
    'Name': 'Name',
    'E-Mail bestätigen': 'Confirm email',
    'E-Mail erneut senden': 'Resend email',
    'E-Mail erneut gesendet!': 'Email resent!',
    'E-Mail gesendet': 'Email sent',
    'Passwort zurücksetzen': 'Reset password',

    // ── Account / Navigation ─────────────────────────────
    'Konto': 'Account',
    'Sicherheit': 'Security',
    'Freunde einladen': 'Invite friends',
    'Datenschutz': 'Privacy',
    'Plan & Features': 'Plan & Features',
    'Erscheinungsbild': 'Appearance',
    'System': 'System',
    'Dunkel': 'Dark',
    'Hell': 'Light',
    'Sprache': 'Language',
    'Deutsch': 'German',
    'Englisch': 'English',
    'Abmelden': 'Sign out',
    'Tour neu starten': 'Restart tour',

    // ── Dashboard / Editor ───────────────────────────────
    'Dashboard': 'Dashboard',
    'Editor': 'Editor',
    'Vorschau': 'Preview',
    'Tracker': 'Tracker',
    'Auswählen': 'Select',
    'Personen': 'People',
    'Bewerbungsmappen': 'Applications',
    'Persönliche Daten': 'Personal Info',
    'Motivationsschreiben': 'Cover Letter',
    'Berufserfahrung': 'Experience',
    'Ausbildung': 'Education',
    'Fähigkeiten': 'Skills',
    'Projekte & Zertifikate': 'Projects & Certificates',
    'Dokumente': 'Documents',
    'Eigene Sektionen': 'Custom Sections',
    'Design & Template': 'Design & Template',
    'Übersetzen': 'Translate',
    'Versionen': 'Versions',
    'Reihenfolge': 'Order',
    'Fertig': 'Done',

    // ── Dashboard ────────────────────────────────────────
    'Personen oder Mappen suchen…': 'Search people or applications…',
    'Neue Person': 'New Person',
    'Neue ': 'New ',
    'Neue Person anlegen': 'Create new person',
    'Vorname Nachname': 'First Last',
    'Erstellen': 'Create',
    'Abbruch': 'Cancel',
    'Abbrechen': 'Cancel',
    'Lebensläufe': 'Resumes',
    'Aktiv': 'Active',
    'Bewerbungen': 'Applications',
    'Zusagen': 'Offers',
    'Zusagen-Quote': 'Offer rate',
    'Pro-Features': 'Pro features',
    'Bewerbungsmappe': 'Application',
    'Ohne Titel': 'Untitled',
    'Mappe leer': 'Empty application',
    'Tage': 'days',
    'Abgelaufen': 'Expired',
    'Status: ': 'Status: ',
    'Stelle öffnen': 'Open job posting',
    'Bearbeiten': 'Edit',
    'Vorschau ansehen': 'View preview',
    'Als Vorlage duplizieren': 'Duplicate as template',
    'Mappe löschen': 'Delete application',
    'Person auswählen': 'Select person',
    'Bewerbungsmappe {n}': 'Application {n}',
    'Name...': 'Name…',
    'Person löschen': 'Delete person',
    'Person umbenennen': 'Rename person',
    'Umbenennen': 'Rename',
    'Speichern': 'Save',
    'Mappe öffnen': 'Open application',
    'Neue Mappe': 'New application',
    'Mappe hinzufügen': 'Add application',
    'Name der Mappe': 'Application name',
    'Hinzufügen': 'Add',
    'Person': 'Person',
    'Mappen': 'Applications',
    'Letzte Aktivität': 'Last activity',
    'EINGEFROREN': 'FROZEN',
    'gerade eben': 'just now',
    'vor': 'ago',
    'Min.': 'min',
    'Std.': 'h',
    'Tagen': 'days',
    'Monaten': 'months',
    'Jahren': 'years',
    'Limit erreicht': 'Limit reached',
    'Zu viele Anfragen': 'Too many requests',
    'ausgewählt': 'selected',
    'Löschen': 'Delete',
    'Keine Mappen vorhanden': 'No applications yet',
    'Lege deine erste Person an, um zu starten.': 'Create your first person to get started.',
    'Erste Person anlegen': 'Create first person',
    'Heute': 'Today',
    'Duplizieren': 'Duplicate',
    'Link teilen': 'Share link',
    'Link teilen · aktiv': 'Share link · active',
    'Ø Vollst.': 'Ø Compl.',
    'Hinzugefügt': 'Added',
    'Zu Tracker': 'To tracker',
    'Wird generiert…': 'Generating…',
    'Verbessert…': 'Improving…',
    'Verbessern': 'Improve',
    'Jetzt starten — CHF 49 / Jahr': 'Start now — CHF 49 / year',
    'Jetzt PATH Pro holen': 'Get PATH Pro now',
    'Dokument': 'Document',
    'Allgemein': 'General',
    'Upload in Storage fehlgeschlagen': 'Storage upload failed',
    'Supabase nicht konfiguriert': 'Supabase not configured',
    'Sitzung läuft ab': 'Session expiring',
    'Du wirst in {n} Sekunden automatisch abgemeldet.':
      'You will be signed out automatically in {n} seconds.',
    'Angemeldet bleiben': 'Stay signed in',
    'App nicht konfiguriert.': 'App not configured.',
    'Bitte VITE_SUPABASE_URL und VITE_SUPABASE_ANON_KEY als GitHub Secrets setzen.':
      'Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY as GitHub Secrets.',
    'Ungültige Datei.': 'Invalid file.',
    'Link teilen ·  aktiv': 'Share link · active',
    'ATS-Score prüfen': 'Check ATS score',

    // ── Auth (additional) ────────────────────────────────
    'Wir haben dir eine Bestätigungs-E-Mail geschickt.': 'We sent you a confirmation email.',
    'Bitte klicke auf den Link in der E-Mail.': 'Please click the link in the email.',
    'E-Mail oder Passwort ist falsch.': 'Email or password is incorrect.',
    'Diese E-Mail-Adresse ist bereits registriert.': 'This email address is already registered.',
    'Das Passwort ist zu schwach. Bitte wähle ein sichereres Passwort.': 'The password is too weak. Please choose a more secure password.',
    'Sitzung abgelaufen. Bitte melde dich erneut an.': 'Session expired. Please sign in again.',
    'Verbindungsfehler. Bitte prüfe deine Internetverbindung.': 'Connection error. Please check your internet connection.',
    'Zu viele Anfragen. Bitte warte einige Minuten.': 'Too many requests. Please wait a few minutes.',
    'Bitte bestätige zuerst deine E-Mail-Adresse. Prüfe dein Postfach.':
      'Please confirm your email address first. Check your inbox.',
    'Diese E-Mail-Adresse ist ungültig.': 'This email address is invalid.',
    'Die neue E-Mail-Adresse muss sich von der bisherigen unterscheiden.':
      'The new email address must differ from the current one.',
    'Das Passwort muss mindestens 6 Zeichen lang sein.':
      'The password must be at least 6 characters long.',
    'Das Passwort muss mindestens 8 Zeichen lang sein.':
      'The password must be at least 8 characters long.',
    'Das neue Passwort muss sich vom alten unterscheiden.':
      'The new password must differ from the old one.',
    'Der Link ist abgelaufen oder ungültig. Bitte fordere einen neuen an.':
      'The link is expired or invalid. Please request a new one.',
    'Der Link ist abgelaufen. Bitte fordere einen neuen an.':
      'The link has expired. Please request a new one.',
    'Der Link ist ungültig oder abgelaufen. Bitte fordere einen neuen an.':
      'The link is invalid or has expired. Please request a new one.',
    'Der Code ist abgelaufen. Bitte fordere einen neuen an.':
      'The code has expired. Please request a new one.',
    'Dieser Anmeldeweg ist nicht aktiviert.': 'This sign-in method is not enabled.',
    'Zu viele E-Mails angefordert. Bitte warte einige Minuten.':
      'Too many emails requested. Please wait a few minutes.',
    'Zeitüberschreitung. Bitte versuche es erneut.': 'Request timed out. Please try again.',
    'Die Registrierung ist momentan deaktiviert.': 'Sign-up is currently disabled.',
    'Diese E-Mail-Adresse ist nicht zugelassen.': 'This email address is not allowed.',
    'Kein Konto mit dieser E-Mail-Adresse gefunden.': 'No account found for this email address.',
    'Anonyme Anmeldung ist nicht aktiviert.': 'Anonymous sign-in is not enabled.',
    'Ein unbekannter Fehler ist aufgetreten.': 'An unknown error occurred.',

    // ── User-Error-Helpers ───────────────────────────────
    'Bitte versuche es erneut.': 'Please try again.',
    'Falls das Problem bestehen bleibt, melde dich bitte bei uns unter {email}.':
      'If the problem persists, please contact us at {email}.',
    'Die Version konnte nicht gespeichert werden': 'The version could not be saved',
    'Die Änderungen wurden gespeichert, aber die Synchronisation hat nicht funktioniert':
      'The changes were saved, but synchronisation did not work',
    'Die Übersetzung hat nicht funktioniert': 'The translation did not work',
    'Der LinkedIn-Import hat nicht funktioniert': 'The LinkedIn import did not work',
    'Der Kauf konnte nicht abgeschlossen werden': 'The purchase could not be completed',
    'Der Checkout konnte nicht gestartet werden': 'Checkout could not be started',
    'Die Abo-Verwaltung konnte nicht geöffnet werden': 'Subscription management could not be opened',
    'Das Abo-Portal konnte nicht geöffnet werden': 'The subscription portal could not be opened',
    'Der PDF-Export hat nicht funktioniert': 'PDF export did not work',
    'Der Anschreiben-Export hat nicht funktioniert': 'Cover letter export did not work',
    'Der Mappen-Export hat nicht funktioniert': 'Application export did not work',
    'Wir haben dir einen Link zum Zurücksetzen deines Passworts geschickt. Bitte prüfe dein Postfach.': 'We sent you a link to reset your password. Please check your inbox.',
    'Gib deine E-Mail-Adresse ein. Wir senden dir einen Link zum Zurücksetzen.': 'Enter your email address. We will send you a reset link.',
    'Wir haben dir einen Anmeldelink an': 'We sent you a sign-in link to',
    'geschickt. Der Link ist 60 Minuten gültig.': '. The link is valid for 60 minutes.',
    'Link gesendet': 'Link sent',
    'Gib deine E-Mail-Adresse ein. Wir senden dir einen einmaligen Anmeldelink – kein Passwort nötig.': 'Enter your email address. We will send you a one-time sign-in link — no password needed.',
    'Wähle ein neues Passwort für dein Konto.': 'Choose a new password for your account.',
    'Mindestens 8 Zeichen': 'At least 8 characters',
    'Passwort eingeben': 'Enter password',
    'Passwort wiederholen': 'Repeat password',
    'Die Passwörter stimmen nicht überein.': 'The passwords do not match.',
    'Passwortstärke': 'Password strength',
    'Schwach': 'Weak',
    'Mittel': 'Medium',
    'Stark': 'Strong',
    'Zu viele Versuche. Bitte warte': 'Too many attempts. Please wait',
    'Sekunden.': 'seconds.',
    'Zurück': 'Back',

    // ── Common ───────────────────────────────────────────
    'Ja': 'Yes',
    'Nein': 'No',
    'OK': 'OK',
    'Schliessen': 'Close',
    'Rückgängig': 'Undo',
    'Initiativ': 'Speculative',
    'Kurz & prägnant': 'Short & concise',
    'Formal, bewährt für konservative Branchen': 'Formal, proven for conservative industries',
    'Dynamisch und direkt, für innovative Unternehmen': 'Dynamic and direct, for innovative companies',
    'Für Direktbewerbungen ohne offene Stelle': 'For direct applications without an open position',
    'Auf das Wesentliche reduziert, maximal wirkungsvoll': 'Reduced to the essentials, maximally effective',
    'Text mit KI verbessern': 'Improve text with AI',
    'Öffne Google Play…': 'Opening Google Play…',
    'Weiterleitung zu Stripe…': 'Redirecting to Stripe…',
    'Jetzt upgraden — PATH Pro': 'Upgrade now — PATH Pro',
    'Jetzt upgraden — CHF 49 / Jahr': 'Upgrade now — CHF 49 / year',
    'Jetzt upgraden — CHF 5 / Monat': 'Upgrade now — CHF 5 / month',
    'Abrechnung über Google Play · Jederzeit kündbar':
      'Billed via Google Play · cancel anytime',
    'Sichere Zahlung via Stripe · Jährliche Abrechnung · Jederzeit kündbar':
      'Secure payment via Stripe · yearly billing · cancel anytime',
    'Sichere Zahlung via Stripe · Monatlich kündbar':
      'Secure payment via Stripe · cancel monthly',
    'Speicher voll': 'Storage full',
    'Dateien hier ablegen...': 'Drop files here…',
    'Dokumente hochladen': 'Upload documents',
    'Lädt {n} Datei hoch…': 'Uploading {n} file…',
    'Lädt {n} Dateien hoch…': 'Uploading {n} files…',
    'Upload fehlgeschlagen': 'Upload failed',
    'Bewerbung löschen?': 'Delete application?',
    'Mein Profil': 'My profile',
    'Unbekannter Fehler': 'Unknown error',
    'Gerade eben': 'Just now',
    'Vor {n} Min.': '{n} min ago',
    'Vor {n} Std.': '{n} h ago',
    'Vor 1 Tag': '1 day ago',
    'Vor {n} Tagen': '{n} days ago',
    'Projekt anlegen': 'Create project',
    'Zertifikat anlegen': 'Add certificate',
    'Ersten Eintrag anlegen': 'Create first entry',
    'Erste Fähigkeit': 'First skill',
    'Nebenprojekte, Open Source, Praktika — alles was dich auszeichnet.':
      'Side projects, open source, internships — everything that sets you apart.',
    'Abschlüsse, Weiterbildungen, Online-Kurse.':
      'Degrees, further training, online courses.',
    'Erfasse deine bisherigen Stationen — Firma, Rolle, Zeitraum und was du bewirkt hast.':
      'Capture your previous positions — company, role, time period and your impact.',
    'Tools, Frameworks, Methoden — mit Niveau-Bewertung.':
      'Tools, frameworks, methods — with level rating.',
    'Welche Sprachen sprichst du und auf welchem Niveau?':
      'Which languages do you speak and at what level?',
    'Schule, Lehre, Studium — alles was zu deinem Bildungsweg gehört.':
      'School, apprenticeship, university — everything that belongs to your education.',

    // ── LandingPage Features ─────────────────────────────
    '15+ professionelle Vorlagen': '15+ professional templates',
    'Von klassisch bis modern – für jede Branche und jeden Stil. Pixelgenaue PDFs direkt aus dem Browser.':
      'From classic to modern – for every industry and style. Pixel-perfect PDFs directly from the browser.',
    'PDF-Export mit einem Klick': 'PDF export with one click',
    'Druckfertiges PDF in Sekunden – perfekt formatiert für Online-Bewerbungen und den Postversand.':
      'Print-ready PDF in seconds – perfectly formatted for online applications and postal mail.',
    'Alle Bewerbungen im Überblick: Status, Deadline, Notizen und verknüpfte Unterlagen an einem Ort.':
      'All applications at a glance: status, deadline, notes and linked documents in one place.',
    'Verpasse keine Bewerbungsfrist mehr – automatische Erinnerungen für alle offenen Bewerbungen.':
      'Never miss an application deadline – automatic reminders for all open applications.',
    'Online teilen': 'Share online',
    'Erstelle einen öffentlichen Link zu deinem Lebenslauf – ideal für LinkedIn, E-Mail und digitale Bewerbungen.':
      'Create a public link to your resume – ideal for LinkedIn, email and digital applications.',
    'Speichere Versionen deines CVs und stelle frühere Stände jederzeit wieder her.':
      'Save versions of your CV and restore earlier states anytime.',
    'Mehrsprachig': 'Multilingual',
    'KI-gestützte Übersetzung deines Lebenslaufs in jede Sprache – für internationale Bewerbungen.':
      'AI-powered translation of your resume into any language – for international applications.',
    'Füge beliebige Sektionen hinzu – Publikationen, Projekte, Ehrenamt und mehr.':
      'Add any sections – publications, projects, volunteering and more.',
    'Mehrere Personen & Mappen': 'Multiple people & applications',
    'Verwalte CVs für verschiedene Personen oder erstelle mehrere Versionen für verschiedene Stellen.':
      'Manage CVs for different people or create multiple versions for different positions.',
    'Anschreiben-Vorlagen': 'Cover letter templates',
    '4 professionelle Strukturen als Startpunkt – individuell anpassbar, mit KI-Unterstützung.':
      '4 professional structures as a starting point – individually customizable, with AI support.',
    'Strukturierter Editor': 'Structured editor',
    'Alle Sektionen – Person, Erfahrung, Ausbildung, Skills, Projekte – übersichtlich und intuitiv.':
      'All sections – person, experience, education, skills, projects – clear and intuitive.',
    'DSGVO-konform & sicher': 'GDPR-compliant & secure',
    'Deine Lebenslaufdaten bleiben in der Schweiz. Statistik nur mit deiner Zustimmung, ohne persönliche Daten.':
      'Your CV data stays in Switzerland. Statistics only with your consent, without personal data.',
    // ── Cookie-Banner ─────────────────────────────────────
    'Cookie-Einstellungen': 'Cookie settings',
    'Darf PATH anonyme Statistiken erheben?': 'May PATH collect anonymous statistics?',
    'Mit deiner Zustimmung nutzen wir Google Analytics, um zu sehen, welche Seiten genutzt werden. Dein Lebenslauf, dein Name und deine Eingaben werden dabei nie übermittelt. Du kannst die Wahl jederzeit in der Fusszeile oder im Konto ändern.':
      'With your consent we use Google Analytics to see which pages are used. Your CV, your name and your entries are never transmitted. You can change your choice at any time in the footer or in your account.',
    'Ablehnen': 'Decline',
    'Zustimmen': 'Accept',
    'Anschreiben generieren': 'Generate cover letter',
    'Stelle, Unternehmen und Ton eingeben – Claude AI schreibt in Sekunden ein vollständiges, individuelles Anschreiben.':
      'Enter position, company and tone – Claude AI writes a complete, customized cover letter in seconds.',
    'Texte verbessern': 'Improve texts',
    'Bestehende Formulierungen professionell optimieren, umschreiben oder auf Stelle zuschneiden – mit einem Klick.':
      'Optimize existing wording professionally, rewrite or tailor to the role – with one click.',
    'LinkedIn-Import': 'LinkedIn import',
    'LinkedIn-Profiltext einfügen – die KI erkennt automatisch Name, Erfahrungen, Ausbildung und Skills.':
      'Paste LinkedIn profile text – the AI automatically detects name, experience, education and skills.',
    'Automatische Übersetzung': 'Automatic translation',
    'Den gesamten Lebenslauf in jede Sprache übersetzen – Deutsch, Englisch, Französisch, Italienisch und mehr.':
      'Translate the entire resume into any language – German, English, French, Italian and more.',
    'Kostenlos registrieren, keine Kreditkarte nötig.': 'Sign up for free, no credit card required.',
    'Vorlage wählen': 'Choose template',
    'Passende Vorlage für deine Branche und deinen Stil aussuchen.':
      'Pick a fitting template for your industry and style.',
    'Daten eintragen': 'Enter data',
    'Lebenslauf ausfüllen – oder per LinkedIn-Import & KI in Sekunden befüllen.':
      'Fill in the resume – or populate it in seconds via LinkedIn import & AI.',
    'PDF herunterladen': 'Download PDF',
    'Mit einem Klick als druckfertiges PDF exportieren.': 'Export as a print-ready PDF with one click.',
    '1 Person, 3 Mappen': '1 person, 3 applications',
    '6 Templates': '6 templates',
    '5 PDF-Exporte / Monat': '5 PDF exports / month',
    '1 Share-Link': '1 share link',
    'LinkedIn-Import (KI)': 'LinkedIn import (AI)',
    'DSGVO-konform': 'GDPR-compliant',
    '5 Personen, 60 Mappen': '5 people, 60 applications',
    'Alle 15+ Templates': 'All 15+ templates',
    'Unbegrenzte PDF-Exporte': 'Unlimited PDF exports',
    '10 Share-Links': '10 share links',
    'KI-Assistent – Anschreiben & Texte (Claude AI)': 'AI assistant – cover letter & texts (Claude AI)',
    'KI-Übersetzung in alle Sprachen': 'AI translation into all languages',
    'Features': 'Features',
    "So funktioniert's": 'How it works',
    'Preise': 'Pricing',
    'Keine Kreditkarte nötig': 'No credit card required',
    'Professionelle Vorlagen': 'Professional templates',
    'KI-Features (Claude AI)': 'AI features (Claude AI)',
    'PDF-Export': 'PDF export',
    'KI-gestützte Bewerbungsmappe': 'AI-powered application',
    'Dein Lebenslauf.': 'Your resume.',
    'Professionell.': 'Professional.',
    'In Minuten.': 'In minutes.',
    'PATH hilft dir, überzeugende Bewerbungsunterlagen zu erstellen — mit modernen Vorlagen, KI-Unterstützung und PDF-Export mit einem Klick.':
      'PATH helps you create convincing application documents — with modern templates, AI support and one-click PDF export.',
    'Preise ansehen': 'See pricing',
    'Alles was du brauchst': 'Everything you need',
    'Von der ersten Idee bis zum fertigen PDF — PATH begleitet dich durch den gesamten Bewerbungsprozess.':
      'From the first idea to the finished PDF — PATH accompanies you throughout the entire application process.',
    'KI übernimmt die schwere Arbeit': 'AI does the heavy lifting',
    'Claude AI – eines der leistungsfähigsten Sprachmodelle der Welt – ist direkt in PATH integriert.':
      'Claude AI – one of the most powerful language models in the world – is integrated directly into PATH.',
    'In 4 Schritten zur Bewerbung': '4 steps to your application',
    'Einfach und schnell — ohne komplizierte Software.': 'Simple and fast — no complicated software.',
    'PATH kommt auf': 'PATH is coming to',
    'Android & iOS': 'Android & iOS',
    'Alle deine Bewerbungsunterlagen immer dabei — bearbeiten, exportieren und teilen, direkt vom Handy.':
      'All your application documents always with you — edit, export and share, directly from your phone.',
    'Transparent & fair': 'Transparent & fair',
    'Kostenlos starten, bei Bedarf upgraden. Jederzeit kündbar.':
      'Start for free, upgrade when needed. Cancel anytime.',
    'Jetzt sichern': 'Claim now',
    'Offen': 'Open',
    'Beworben': 'Applied',
    'Angebot': 'Offer',
    'Zurückgezogen': 'Withdrawn',
    'Online-Portal': 'Online portal',
    'Postalisch': 'By mail',
    'Persönlich': 'In person',
    'Telefonisch': 'By phone',
    'Datum (neu zuerst)': 'Date (newest first)',
    'Datum (alt zuerst)': 'Date (oldest first)',
    'Firma (A–Z)': 'Company (A–Z)',
    'Alle Status': 'All statuses',
    'PDF-Exporte diesen Monat': 'PDF exports this month',
    'Aktive Share-Links': 'Active share links',
    'Foto-Upload-Grösse': 'Photo upload size',
    'Eigene Sektionen / Mappe': 'Custom sections / application',
    'Dokumente gesamt': 'Total documents',
    'CV-Versionshistorie': 'CV version history',
    'Geschenkt': 'Gift',
    'Verlängert am {date}': 'Renews on {date}',
    'Upgrade': 'Upgrade',
    '5 Personen & 60 Mappen': '5 people & 60 applications',
    'Alle Templates': 'All templates',
    'Unbegrenzte PDF-Exports': 'Unlimited PDF exports',
    '2 MB Foto-Upload': '2 MB photo upload',
    'KI-Assistent': 'AI assistant',
    'Link-Analytics': 'Link analytics',
    'Mehrsprachige CVs': 'Multilingual resumes',
    'PDF-Passwortschutz': 'PDF password protection',
    'Video-Intro': 'Video intro',
    'Pro-Abos': 'Pro subs',
    'Gutschriften': 'Credits',
    'Kopiert!': 'Copied!',
    'Bald': 'Soon',
    '«{name}» überschreitet dein Free-Limit von {n} Mappen. Upgrade auf Pro oder lösche andere Mappen um diese wieder zu bearbeiten.':
      '«{name}» exceeds your free limit of {n} applications. Upgrade to Pro or delete other applications to edit it again.',
    'Alle Features freigeschaltet': 'All features unlocked',
    'Grundfunktionen — kostenlos': 'Basic features — free',
    'Job-Beschreibung ist zu kurz oder leer.': 'Job description is too short or empty.',
    'Sehr gute Übereinstimmung — der Lebenslauf passt thematisch sauber zur Stelle.':
      'Very good match — the resume matches the role thematically.',
    'Solide Basis. Ergaenze die unten gelisteten Keywords dort wo sie inhaltlich passen.':
      'Solid base. Add the listed keywords where they fit contextually.',
    'Mittlere Übereinstimmung. Fokussiere die Berufserfahrung-Beschreibungen auf die fehlenden Begriffe.':
      'Medium match. Focus the work experience descriptions on the missing terms.',
    'Geringe Übereinstimmung. Pruefe ob die Stelle wirklich zu deinem Profil passt — oder ueberarbeite Summary, Skills und Aufgabenbeschreibungen mit den Begriffen aus der JD.':
      'Low match. Check whether the role actually fits your profile — or revise summary, skills and task descriptions with the terms from the JD.',
    'Skills-Sektion ist sehr kurz — viele ATS-Systeme parsen Skills bevorzugt aus dieser Sektion.':
      'Skills section is very short — many ATS systems prefer to parse skills from this section.',
    'Eine 2–3 Zeilen Kurzzusammenfassung oben erhoeht den Match deutlich, weil Keywords prominent platziert sind.':
      'A 2–3 line summary at the top significantly improves the match because keywords are placed prominently.',
    'Weiter': 'Next',
    'Zurück zur Liste': 'Back to list',
    'Keine Daten': 'No data',
    'Lädt…': 'Loading…',
    'Verbinde…': 'Connecting…',
    'Synchronisiert': 'Synced',
    'Synchronisiert…': 'Syncing…',
    'Speichert…': 'Saving…',
    'Gespeichert': 'Saved',
    'Lokal': 'Local',
    'Offline': 'Offline',
    'Heute aktiv': 'Active today',
    'Menü öffnen': 'Open menu',
    'Kein Profil ausgewählt': 'No profile selected',
    'PATH Pro — alle Features aktiv': 'PATH Pro — all features active',
    'Upgrade auf PATH Pro': 'Upgrade to PATH Pro',

    // ── Dashboard (additional) ───────────────────────────
    'Vollständigkeit': 'Completeness',
    'Status setzen': 'Set status',
    'Person anlegen': 'Create person',
    'Mappe gestalten': 'Build application',
    'PDF & Teilen': 'PDF & share',
    'Name + Kontaktdaten erfassen': 'Capture name + contact data',
    'Werdegang, Skills, Template': 'Career, skills, template',
    'Export oder öffentlicher Link': 'Export or public link',
    'wirklich löschen?': 'really delete?',
    '"{name}" wirklich löschen?': 'Really delete "{name}"?',
    'Upgrade auf Pro zum Bearbeiten': 'Upgrade to Pro to edit',
    'Eingefroren': 'Frozen',
    'klicken zum Ändern': 'click to change',
    'Aktionen': 'Actions',
    'Status: {status} – klicken zum Ändern': 'Status: {status} – click to change',
    'Mappe': 'Application',
    'Mappen leer': 'No applications',
    'Suchen': 'Search',
    'Status': 'Status',
    'Entwurf': 'Draft',
    'Gesendet': 'Sent',
    'Interview': 'Interview',
    'Abgelehnt': 'Rejected',
    'Angenommen': 'Accepted',

    // ── AccountPage ──────────────────────────────────────
    'PROFIL': 'PROFILE',
    'E-MAIL-ADRESSE': 'EMAIL ADDRESS',
    'KONTO-DETAILS': 'ACCOUNT DETAILS',
    'APP-TOUR': 'APP TOUR',
    'Zeige die Einführungstour erneut an.': 'Show the intro tour again.',
    'Teile deinen persönlichen Link. Wenn sich jemand über deinen Link registriert und ein Pro-Abo abschliesst, bekommst du automatisch CHF 5.00 auf dein Konto gutgeschrieben.':
      'Share your personal link. When someone signs up through your link and subscribes to Pro, you automatically get CHF 5.00 credited to your account.',
    'SUPPORT': 'SUPPORT',
    'SITZUNG': 'SESSION',
    'PASSWORT': 'PASSWORD',
    'AKTIVE SITZUNG': 'ACTIVE SESSION',
    'DEIN EINLADUNGSLINK': 'YOUR INVITE LINK',
    'DEINE STATISTIK': 'YOUR STATS',
    'RECHTLICHES': 'LEGAL',
    'DATENVERARBEITUNG': 'DATA PROCESSING',
    'DATEN-EXPORT (DSGVO Art. 20)': 'DATA EXPORT (GDPR Art. 20)',
    'GEFAHRENZONE': 'DANGER ZONE',
    'PLAN & FEATURES': 'PLAN & FEATURES',
    'DEIN PLAN': 'YOUR PLAN',
    'AKTIVE FEATURES': 'ACTIVE FEATURES',
    'NUTZUNG': 'USAGE',
    'Telefon': 'Phone',
    'Strasse & Nr.': 'Street & no.',
    'PLZ': 'Postal code',
    'Ort': 'City',
    'Land': 'Country',
    'Konto löschen anfragen': 'Request account deletion',
    'Daten herunterladen': 'Download data',
    'Geteiltes hier herunterladen': 'Download shared here',
    'Wir senden einen Link an': 'We will send a link to',
    'zum Zurücksetzen des Passworts.': 'to reset your password.',
    'E-Mail gesendet — bitte prüfe dein Postfach.': 'Email sent — please check your inbox.',
    'Mitglied seit': 'Member since',
    'Profil bearbeiten': 'Edit profile',
    'Profil-Daten gespeichert': 'Profile data saved',
    'Speichern fehlgeschlagen': 'Save failed',
    'Speichern fehlgeschlagen.': 'Save failed.',
    'Musterstrasse 1': 'Sample Street 1',
    'Zürich': 'Zurich',
    'Schweiz': 'Switzerland',
    'E-Mail ändern': 'Change email',
    'Bestätigung senden': 'Send confirmation',
    'Bestätigungs-E-Mail gesendet': 'Confirmation email sent',
    'Wir haben einen Bestätigungslink an': 'We sent a confirmation link to',
    'geschickt. Klicke auf den Link, um die Änderung abzuschliessen.':
      'The change becomes active once you click the link.',
    'neue@beispiel.de': 'new@example.com',
    'Wir senden einen Bestätigungslink an die neue Adresse — die Änderung wird erst nach dem Klick aktiv.':
      'We will send a confirmation link to the new address — the change is applied after you click it.',
    'Ändern': 'Change',
    'Englische Übersetzungen sind teilweise verfügbar — bestehende Stellen werden schrittweise migriert.':
      'English translations are partially available — existing strings are migrated incrementally.',

    // ── Privacy ──────────────────────────────────────────
    'Lade alle deine Daten als JSON-Datei herunter. Dokumentenanhänge (Base64) werden aus Datenschutzgründen nicht mitexportiert.':
      'Download all your data as a JSON file. Document attachments (Base64) are excluded for privacy reasons.',
    'Zum Löschen deines Kontos kontaktiere uns bitte direkt — wir entfernen alle Daten innerhalb von 30 Tagen.':
      'To delete your account, contact us directly — we will remove all data within 30 days.',
    'Datenschutzerklärung': 'Privacy policy',
    'Impressum': 'Imprint',
    'AGB': 'Terms',
    'Cookies': 'Cookies',

    // ── Plan ─────────────────────────────────────────────
    'Free': 'Free',
    'Pro': 'Pro',
    'Pro-Aktivierung läuft…': 'Activating Pro…',
    'Pro wird aktiviert…': 'Activating Pro…',
    'Angemeldet als': 'Signed in as',
    'Letzte Anmeldung': 'Last sign-in',
    'Deine Daten werden ausschliesslich für die App-Funktionalität verwendet':
      'Your data is used exclusively for app functionality',
    'Keine Weitergabe an Dritte': 'Not shared with third parties',
    'Speicherung auf Supabase-Servern (EU/Schweiz)': 'Stored on Supabase servers (EU/Switzerland)',
    'Passwörter werden gehasht gespeichert (bcrypt)': 'Passwords are stored hashed (bcrypt)',
    'Datenexport jederzeit möglich (DSGVO Art. 20)': 'Data export available at any time (GDPR Art. 20)',
    'Freunde einladen, 1 Monat gratis': 'Invite friends, 1 month free',
    'Einladung zu PATH': 'Invitation to PATH',
    'Zahlung war erfolgreich. Lade die Seite in einer Minute neu oder kontaktiere uns.':
      'Payment was successful. Reload the page in a minute or contact us.',
    'Aktivierung verzögert': 'Activation delayed',
    'Zahlung bestätigt — warte auf Aktivierung (max. 15 Sek.)':
      'Payment confirmed — waiting for activation (max 15 sec)',
    'Willkommen bei PATH Pro!': 'Welcome to PATH Pro!',
    'Dein Upgrade war erfolgreich. Alle Pro-Features sind jetzt aktiv.':
      'Your upgrade was successful. All Pro features are active now.',
    'Auf Pro upgraden': 'Upgrade to Pro',
    'Abo verwalten': 'Manage subscription',
    'Abo kündigen': 'Cancel subscription',
    'Kündigung läuft über das Abo-Portal': 'Cancellation runs through the subscription portal',
    'Upgrade auf Pro': 'Upgrade to Pro',
    'Verfügbar': 'Available',

    // ── Security ─────────────────────────────────────────
    'Sitzung beenden': 'End session',
    'Du wirst nach 5 Minuten Inaktivität automatisch abgemeldet.':
      'You will be signed out automatically after 5 minutes of inactivity.',
    'Aktive Sitzungen': 'Active sessions',

    // ── Referral ─────────────────────────────────────────
    'Lade Freunde ein und erhalte beide einen Pro-Bonus.':
      'Invite friends — both receive a Pro bonus.',
    'Kopiert': 'Copied',
    'Kopieren': 'Copy',
    'Eingeladen': 'Invited',
    'Erfolgreich': 'Successful',
    'Bonus erhalten': 'Bonus received',

    // ── Editor: PersonalInfoEditor ───────────────────────
    'Vorname': 'First name',
    'Nachname': 'Last name',
    'Berufsbezeichnung': 'Job title',
    'Kontaktdaten': 'Contact details',
    'Telefonnummer': 'Phone number',
    'Webseite': 'Website',
    'Website': 'Website',
    'GitHub': 'GitHub',
    'LinkedIn': 'LinkedIn',
    'Adresse': 'Address',
    'Strasse': 'Street',
    'Strasse und Hausnummer': 'Street and number',
    'Ort / PLZ': 'City / postal code',
    'PLZ / Ort': 'Postal code / city',
    'Kurzzusammenfassung / Profil': 'Summary / Profile',
    'Kurze Beschreibung Ihrer Berufserfahrung, Stärken und Ziele...':
      'Short description of your experience, strengths and goals...',
    'z.B. Senior Software Engineer': 'e.g. Senior Software Engineer',
    'Musterstrasse 12': 'Sample Street 12',
    'Max': 'Max',
    'Mustermann': 'Mustermann',
    '+49 123 456789': '+49 123 456789',
    '8000 Zürich': '8000 Zurich',
    'www.beispiel.de': 'www.example.com',
    'linkedin.com/in/max': 'linkedin.com/in/jane',
    'github.com/max': 'github.com/jane',
    'Profilbild': 'Profile picture',
    'Foto entfernen': 'Remove photo',
    'Foto hochladen': 'Upload photo',
    'Bild zu groß. Maximal {max} MB erlaubt.': 'Image too large. Maximum {max} MB allowed.',
    'Aus LinkedIn importieren': 'Import from LinkedIn',

    // ── Editor: Experience / Education ───────────────────
    'z.B. Tech GmbH': 'e.g. Tech Corp',
    'z.B. Senior Developer': 'e.g. Senior Developer',
    'Berlin': 'Berlin',
    'z.B. Universität Zürich': 'e.g. University of Zurich',
    'z.B. Bachelor of Science': 'e.g. Bachelor of Science',
    'Beschreibung': 'Description',
    'Beschreibe Aufgaben, Erfolge und verwendete Technologien…': 'Describe tasks, achievements and technologies used…',
    'Position': 'Position',
    'Firma': 'Company',
    'Standort': 'Location',
    'Von': 'From',
    'Bis': 'To',
    'aktuell': 'current',
    'Aktuell': 'Currently',
    'Studienrichtung / Fachrichtung': 'Field of study',
    'Bildungseinrichtung': 'Institution',
    'Abschluss': 'Degree',
    'Note': 'Grade',
    'Eintrag hinzufügen': 'Add entry',
    'Eintrag entfernen': 'Remove entry',
    'Anschreiben': 'Cover letter',

    // ── Editor: Skills / Languages / Projects ────────────
    'Fähigkeit (z.B. React, Python...)': 'Skill (e.g. React, Python...)',
    'Kategorie': 'Category',
    'Sprache hinzufügen': 'Add language',
    'Skill hinzufügen': 'Add skill',
    'Projekt hinzufügen': 'Add project',
    'Zertifikat hinzufügen': 'Add certificate',
    'Sprachen': 'Languages',
    'Projekte': 'Projects',
    'Zertifikate': 'Certificates',
    'Niveau': 'Level',
    'Grundkenntnisse': 'Basic',
    'Fortgeschritten': 'Intermediate',
    'Fließend': 'Fluent',
    'Muttersprache': 'Native',
    'Grundlagen': 'Foundations',
    'Referenz': 'Reference',
    'Portfolio': 'Portfolio',
    'Zertifikat «{label}» gelöscht': 'Certificate «{label}» deleted',
    'Eintrag': 'Entry',
    'Projekt': 'Project',
    'Erfahrung «{label}» gelöscht': 'Experience «{label}» deleted',
    'Ausbildung «{label}» gelöscht': 'Education «{label}» deleted',
    'Fähigkeit «{label}» gelöscht': 'Skill «{label}» deleted',
    'Sprache «{label}» gelöscht': 'Language «{label}» deleted',
    'Projekt «{label}» gelöscht': 'Project «{label}» deleted',
    'Sektion hinzufügen': 'Add section',
    'Erste Sektion anlegen': 'Create first section',
    'Publikationen, Ehrenamt, Interessen, Auszeichnungen — gestalte deinen CV flexibel.':
      'Publications, volunteering, interests, awards — shape your CV flexibly.',
    'Erstelle eigene Abschnitte wie Projekte, Publikationen oder Zertifikate — mit PATH Pro.':
      'Create your own sections like projects, publications or certificates — with PATH Pro.',
    'Fachkundig': 'Proficient',
    'Experte': 'Expert',
    'Projektname': 'Project name',
    'Rolle': 'Role',
    'Technologien': 'Technologies',
    'URL': 'URL',
    'Aussteller': 'Issuer',
    'Datum': 'Date',
    'Zertifikatsname': 'Certificate name',

    // ── Editor: CoverLetter ──────────────────────────────
    'Empfänger': 'Recipient',
    'Firmenname / Personalabteilung': 'Company / HR department',
    'Adresszeile': 'Address line',
    'Strasse / Ort der Firma': 'Company street / city',
    'Stadt / PLZ': 'City / postal code',
    'Betreff': 'Subject',
    'z.B. Bewerbung als Senior Developer': 'e.g. Application as Senior Developer',
    'Anrede': 'Salutation',
    'Sehr geehrte Damen und Herren,': 'Dear Sir or Madam,',
    'Anschreiben-Text': 'Cover letter text',
    'Schreiben Sie hier Ihren Anschreiben-Text...':
      'Write your cover letter text here...',
    'Grussformel': 'Closing',
    'Mit freundlichen Grüssen': 'Sincerely',
    'Mit KI verbessern': 'Improve with AI',
    'Mit KI generieren': 'Generate with AI',
    'Stellenbeschreibung': 'Job description',
    'Vorlagen': 'Templates',
    'Stellenausschreibung URL': 'Job posting URL',
    'Bewerbungsfrist': 'Application deadline',
    'E-Mail-Reminder vor Frist': 'Email reminder before deadline',
    'Zuerst eine Bewerbungsfrist setzen.': 'First set an application deadline.',
    'KI-Assistent — Anschreiben generieren': 'AI assistant — generate cover letter',
    'Der bestehende Anschreiben-Text wird überschrieben.': 'The existing cover letter text will be overwritten.',
    'Stellenbeschreibung (optional, für bessere Ergebnisse)': 'Job description (optional, for better results)',

    // ── Editor: Documents ────────────────────────────────
    'Datei hochladen': 'Upload file',
    'Datei wählen': 'Choose file',
    'Dateien hier ablegen oder klicken': 'Drop files here or click',
    'Maximale Dateigrösse': 'Maximum file size',
    'Sonstiges': 'Other',
    'Zeugnis': 'Certificate',
    'Empfehlungsschreiben': 'Reference letter',
    'Unterstützte Formate': 'Supported formats',

    // ── Editor: Custom Sections ──────────────────────────
    'Titel': 'Title',
    'Inhalt': 'Content',
    'Eigene Sektion': 'Custom section',
    'Neue Sektion': 'New section',

    // ── Month / Year Picker ──────────────────────────────
    'Monat / Jahr': 'Month / year',
    'Aktueller Monat': 'Current month',
    'Januar': 'January',
    'Februar': 'February',
    'März': 'March',
    'April': 'April',
    'Mai': 'May',
    'Juni': 'June',
    'Juli': 'July',
    'August': 'August',
    'September': 'September',
    'Oktober': 'October',
    'November': 'November',
    'Dezember': 'December',
    'Jan': 'Jan',
    'Feb': 'Feb',
    'Mär': 'Mar',
    'Apr': 'Apr',
    'Jun': 'Jun',
    'Jul': 'Jul',
    'Aug': 'Aug',
    'Sep': 'Sep',
    'Okt': 'Oct',
    'Nov': 'Nov',
    'Dez': 'Dec',

    // ── Editor: Template ─────────────────────────────────
    'Akzentfarbe': 'Accent color',
    'Template auswählen': 'Choose template',
    'Template wählen': 'Choose template',
    'Eigene Farbe': 'Custom color',
    // Template descriptions
    'Klares, reduziertes Design mit viel Weißraum': 'Clean, minimalist design with plenty of whitespace',
    'Professionell und repräsentativ für Führungspositionen': 'Professional and presentable for leadership roles',
    'Auffälliges Design für kreative Berufe': 'Eye-catching design for creative professions',
    'Skandinavisch minimalistisch mit Akzentfarbe': 'Scandinavian minimalist with accent color',
    'Traditionell und konservativ für Konzerne': 'Traditional and conservative for corporations',
    'Dunkel und modern für die IT-Branche': 'Dark and modern for the IT industry',
    'Elegantes zweispaltiges Layout mit Serif-Schrift': 'Elegant two-column layout with serif font',
    'Mutig und modern mit starken Kontrasten': 'Bold and modern with strong contrasts',
    'Strukturiert für akademische Bewerbungen und CVs': 'Structured for academic applications and CVs',
    'Frisch und dynamisch für innovative Unternehmen': 'Fresh and dynamic for innovative companies',
    'Sauberes modernes Layout mit farbigen Icon-Badges': 'Clean modern layout with colored icon badges',
    'Dynamischer diagonaler Farbverlauf im Header': 'Dynamic diagonal gradient in the header',
    'Klassisch-nostalgisch mit Serifen und Ornamenten': 'Classic-nostalgic with serifs and ornaments',
    'Dunkle linke Spalte im Magazinstil': 'Dark left column in magazine style',
    'Vertikale Zeitleiste mit farbigen Punkten': 'Vertical timeline with colored dots',
    'Platzsparend und ATS-freundlich': 'Space-saving and ATS-friendly',
    'Sanfte Pastellfarben mit abgerundeten Karten': 'Soft pastel colors with rounded cards',
    'Geometrische Akzente und moderne Typografie': 'Geometric accents and modern typography',
    'Dunkles Portfolio-Design für Freelancer': 'Dark portfolio design for freelancers',
    'Europass-inspiriertes tabellarisches Layout': 'Europass-inspired tabular layout',
    // Template tags
    'Klassisch': 'Classic',
    'Alle Branchen': 'All industries',
    'Führung': 'Leadership',
    'Senior': 'Senior',
    'Design': 'Design',
    'Marketing': 'Marketing',
    'Modern': 'Modern',
    'Clean': 'Clean',
    'Finanzen': 'Finance',
    'Recht': 'Legal',
    'IT': 'IT',
    'Entwicklung': 'Development',
    'Beratung': 'Consulting',
    'HR': 'HR',
    'Startup': 'Startup',
    'Sales': 'Sales',
    'Forschung': 'Research',
    'Lehre': 'Teaching',
    'Tech': 'Tech',
    'Kreativ': 'Creative',
    'Kultur': 'Culture',
    'Strukturiert': 'Structured',
    'ATS': 'ATS',
    'Kompakt': 'Compact',
    'Freundlich': 'Friendly',
    'Freelancer': 'Freelancer',
    'International': 'International',
    'EU': 'EU',

    // ── Editor: General ──────────────────────────────────
    'Drag & Drop oder Pfeiltasten zum Sortieren': 'Drag & drop or arrow keys to reorder',
    'Eintrag löschen?': 'Delete entry?',
    'Eintrag duplizieren': 'Duplicate entry',

    // ── Modals: Onboarding ───────────────────────────────
    'Willkommen bei PATH': 'Welcome to PATH',
    'Dein persönlicher Bewerbungsassistent.': 'Your personal application assistant.',
    'Lass uns in 2 Minuten alles einrichten.': 'Let\'s set everything up in 2 minutes.',
    'Loslegen': 'Get started',
    'Überspringen': 'Skip',
    'SCHRITT 1 VON 2': 'STEP 1 OF 2',
    'SCHRITT 2 VON 2': 'STEP 2 OF 2',
    'Wie heisst du?': 'What\'s your name?',
    'Wir legen dein erstes Profil an.': 'We\'ll create your first profile.',
    'Profil anlegen': 'Create profile',
    'Erstelle…': 'Creating…',
    'Verstanden': 'Got it',
    'Speicher': 'Storage',
    'Foto': 'Photo',
    'Kontakt': 'Contact',
    'Kurzprofil': 'Profile',
    'Akademischer Werdegang': 'Academic background',
    'Beruflicher Werdegang': 'Professional background',
    'Forschung & Projekte': 'Research & projects',
    'heute': 'present',
    'Ihr Name': 'Your name',
    'Kein Anschreiben-Text vorhanden.': 'No cover letter text available.',
    'Erfahrung': 'Experience',
    'Kernkompetenzen': 'Core competencies',
    'Curriculum Vitae': 'Curriculum Vitae',
    'Kompetenzen': 'Competencies',
    'Executive Summary': 'Executive Summary',
    'Berufliche Laufbahn': 'Career history',
    'Portfolio · Lebenslauf': 'Portfolio · Resume',
    'Über mich': 'About me',
    'Profil': 'Profile',
    'Kenntnisse': 'Skills & knowledge',
    'Mappe eingefroren': 'Application frozen',
    'Android': 'Android',
    'Max Mustermann': 'Jane Doe',
    'Mehrere Mappen auswählen': 'Select multiple applications',
    'Nach oben': 'Move up',
    'Fähigkeiten hinzufügen': 'Add skills',
    'Nach unten': 'Move down',
    'Automatisch nach Datum sortiert (neueste zuerst)': 'Automatically sorted by date (newest first)',
    'Sprachen hinzufügen': 'Add languages',
    'Gutschein-Code kopieren': 'Copy voucher code',
    'Name der Mappe…': 'Application name…',
    'Inserat öffnen': 'Open posting',
    'Seitenleiste einklappen': 'Collapse sidebar',
    'Weitere Download-Optionen': 'More download options',
    'Bewerbungsmappe umbenennen': 'Rename application',
    'Name der Bewerbungsmappe': 'Application name',
    'Vollständiger Name...': 'Full name…',
    'Pro-Feature — klicken für mehr Infos': 'Pro feature — click for more info',
    'Pro-Feature': 'Pro feature',
    'Herunterladen': 'Download',
    'Projekte hinzufügen': 'Add projects',
    'Berufserfahrung hinzufügen': 'Add work experience',
    'Entfernen': 'Remove',
    'Zertifikate hinzufügen': 'Add certificates',
    'Seitenleiste einblenden': 'Show sidebar',
    'Ausbildung hinzufügen': 'Add education',
    'Neue Bewerbungsmappe': 'New application',
    'Ganze Mappe herunterladen': 'Download full application',
    'Verschieben': 'Move',
    'Was PATH kann': 'What PATH can do',
    'Mit Beispieldaten starten': 'Start with sample data',
    'Empfohlen — du kannst alle Daten später bearbeiten':
      'Recommended — you can edit everything later',
    'Mit leerer Mappe starten': 'Start with empty application',
    'Erstelle für jede Stelle eine eigene Mappe mit Lebenslauf und Anschreiben.':
      'Create a separate application with resume and cover letter for each job.',
    'KI-Unterstützung': 'AI Support',
    'Lass dir Anschreiben generieren, Texte verbessern und in andere Sprachen übersetzen.':
      'Generate cover letters, improve texts and translate to other languages.',
    'Link teilen & Export': 'Share link & export',
    'Teile deinen Lebenslauf als Link oder exportiere ihn als professionelles PDF.':
      'Share your resume as a link or export it as a professional PDF.',
    'Deadline-Reminder': 'Deadline reminders',
    'Verpasse keine Bewerbungsfrist — erhalte Erinnerungen per E-Mail.':
      'Never miss a deadline — receive email reminders.',

    // ── Modals: Upgrade / ProGate ────────────────────────
    'Pro freischalten': 'Unlock Pro',
    'Diese Funktion ist Teil von PATH Pro.': 'This feature is part of PATH Pro.',
    'Was du mit Pro bekommst': 'What you get with Pro',
    'Unbegrenzte Bewerbungsmappen': 'Unlimited applications',
    'Unbegrenzte Personen': 'Unlimited people',
    // ── ATS Dialog ───────────────────────────────────────
    'Füge die komplette Stellenanzeige ein. Die Analyse vergleicht relevante Keywords aus dem Inserat mit deinem aktuellen Lebenslauf, gibt einen Score und konkrete Hinweise.':
      'Paste the complete job posting. The analysis compares relevant keywords from the posting with your current resume, gives a score and concrete tips.',
    'Stellenanzeige hier einfügen — Titel, Aufgaben, Anforderungen, Skills…':
      'Paste job posting here — title, tasks, requirements, skills…',
    'Wörter · lokal verarbeitet, kein Upload': 'words · processed locally, no upload',
    'Analysiere…': 'Analysing…',
    'Analyse starten': 'Start analysis',
    'von 100': 'of 100',
    'Match-Score': 'Match score',
    '{n} von {total} relevanten Keywords sind im Lebenslauf vorhanden.':
      '{n} of {total} relevant keywords are present in the resume.',
    'Empfehlungen': 'Recommendations',
    'Im CV vorhanden': 'Present in CV',
    'Fehlt im CV': 'Missing in CV',
    'Noch keine Keywords gematcht.': 'No keywords matched yet.',
    'Keine wichtigen Lücken — passt!': 'No important gaps — looks good!',
    'Andere Stelle prüfen': 'Check another posting',
    '{n}× in der Stellenanzeige': '{n}× in the job posting',
    '+{n} weitere': '+{n} more',

    // ── Editor: Section labels (additional) ──────────────
    'Aufgaben & Erfolge': 'Tasks & achievements',
    'Fähigkeit': 'Skill',
    'Sprache (z.B. Englisch)': 'Language (e.g. English)',
    'Fachrichtung': 'Field of study',
    'Institution': 'Institution',
    'Note / GPA': 'Grade / GPA',
    'Schwerpunkte & Erfolge': 'Focus & achievements',
    'Technologien (Komma-getrennt)': 'Technologies (comma-separated)',
    'Zertifikat': 'Certificate',
    'Zertifikat-Link': 'Certificate link',
    'Änderungen seit dieser Version': 'Changes since this version',
    'Geänderte Felder': 'Changed fields',
    'Titel der Sektion…': 'Section title…',
    'z.B. Informatik': 'e.g. Computer Science',
    'z.B. TU Berlin': 'e.g. TU Berlin',
    'z.B. 1,5 oder 3.8': 'e.g. 1.5 or 3.8',
    'z.B. AWS Certified': 'e.g. AWS Certified',
    'z.B. Amazon Web Services': 'e.g. Amazon Web Services',

    // ── Cover Letter Editor ──────────────────────────────
    'Bestehenden Text überschreiben?': 'Overwrite existing text?',
    'Der KI-Assistent ersetzt deinen aktuellen Anschreiben-Text.':
      'The AI assistant will replace your current cover letter text.',
    'Die Vorlage ersetzt deinen aktuellen Anschreiben-Text.':
      'The template will replace your current cover letter text.',
    'Der verbesserte Text ersetzt deinen aktuellen Anschreiben-Text.':
      'The improved text will replace your current cover letter text.',
    'Dein bestehender Text wird unwiderruflich ersetzt. Möchtest du fortfahren?':
      'Your existing text will be replaced irreversibly. Continue?',
    'Ja, überschreiben': 'Yes, overwrite',
    'Frist abgelaufen': 'Deadline passed',
    'Empfänger / Adresse': 'Recipient / address',
    'Firmenname (z.B. Muster AG)': 'Company name (e.g. Sample Inc.)',
    'Abteilung / Ansprechperson (optional)': 'Department / contact person (optional)',
    'Strasse und Nr.': 'Street and number',
    'Bewerbung als Senior Developer – Ihre Ausschreibung vom 01.04.2026':
      'Application for Senior Developer – your posting from 01/04/2026',
    'Unternehmen': 'Company',
    'Stellenbeschreibung hier einfügen…': 'Paste job description here…',

    // ── LinkedIn Import ──────────────────────────────────
    'LinkedIn importieren': 'Import from LinkedIn',
    'Schritt {n} von 2 · KI-gestützt': 'Step {n} of 2 · AI-powered',
    'Desktop': 'Desktop',
    'Mobile': 'Mobile',
    'Öffne dein LinkedIn-Profil im Browser': 'Open your LinkedIn profile in the browser',
    'Drücke': 'Press',
    'dann': 'then',
    'Füge den Text unten ein': 'Paste the text below',
    'Öffne': 'Open',
    'Safari oder Chrome': 'Safari or Chrome',
    '(nicht die LinkedIn-App)': '(not the LinkedIn app)',
    'Gehe zu': 'Go to',
    'linkedin.com/in/deinname': 'linkedin.com/in/yourname',
    'Wenn die App-Weiterleitung kommt: Tippe auf': 'If the app redirect appears: tap',
    '„Im Browser öffnen"': '"Open in browser"',
    'oder wähle in den Browser-Einstellungen': 'or choose in the browser settings',
    '„Desktop-Website anfordern"': '"Request desktop site"',
    'Tippe lang auf die Seite →': 'Long-press the page →',
    '„Alles auswählen"': '"Select all"',
    '→ Kopieren': '→ Copy',
    'LinkedIn-Profil Text einfügen': 'Paste LinkedIn profile text',
    'Text deines LinkedIn-Profils hier einfügen…': 'Paste the text of your LinkedIn profile here…',
    'Füge den kopierten LinkedIn-Text ein, um fortzufahren.':
      'Paste the copied LinkedIn text to continue.',
    'KI analysiert…': 'AI analysing…',
    'Importieren': 'Import',
    'KI hat extrahiert': 'AI extracted',
    'Berufsbezeichnung:': 'Job title:',
    'Zusammenfassung:': 'Summary:',
    'Erfahrungen:': 'Experience:',
    'Ausbildung:': 'Education:',
    'Kenntnisse:': 'Skills:',
    'Einträge': 'Entries',
    'nach Datum': 'by date',
    'Aktuell tätig': 'Currently active',
    'Eintrag {n}': 'Entry {n}',
    'Tipp: Einfach tippen — pro Zeile ein Punkt. Bullets fügt das System automatisch ein.':
      'Tip: Just type — one point per line. The system adds bullets automatically.',
    'Pro Zeile ein Stichpunkt — System formatiert als Aufzählung:\nEntwicklung und Betreuung von Microsoft-Power-Platform-Lösungen\nKonzeption von M365-Teams-Strukturen\nLeitung IT-Projekte':
      'One bullet per line — the system formats it as a list:\nDevelopment and support of Microsoft Power Platform solutions\nDesign of M365 Teams structures\nLeading IT projects',
    'Pro Zeile ein Stichpunkt:\nSchwerpunkt Software Engineering\nAbschlussarbeit "Skalierbare Microservices"\nAustauschsemester in Kopenhagen':
      'One bullet per line:\nFocus on software engineering\nThesis "Scalable Microservices"\nExchange semester in Copenhagen',
    'Skills': 'Skills',
    'Es konnten keine Daten erkannt werden. Stelle sicher, dass du den vollständigen LinkedIn-Profiltext eingefügt hast.':
      'No data could be detected. Make sure you pasted the full LinkedIn profile text.',
    'Die Daten werden zu deinem aktuellen Lebenslauf hinzugefügt (bestehende Einträge bleiben erhalten).':
      'The data will be added to your current resume (existing entries are kept).',
    'Übernehmen': 'Apply',
    'Übernommen!': 'Applied!',

    'Versionshistorie': 'Version history',
    'Bis zu 20 gespeicherte Versionen pro Mappe': 'Up to 20 saved versions per application',
    'Bezeichnung (optional, z.B. «vor Überarbeitung»)': 'Label (optional, e.g. "before revision")',
    'Aktuelle Version speichern': 'Save current version',
    'Noch keine Versionen gespeichert': 'No versions saved yet',
    'Speichere manuell eine Version um Änderungen festzuhalten.': 'Manually save a version to capture changes.',
    'Bestätigen': 'Confirm',
    'Wiederherstellen': 'Restore',
    'Mit aktuellem Stand vergleichen': 'Compare with current state',
    'Version': 'Version',
    'KI-Anschreiben generieren': 'AI cover letter generation',
    'KI-Übersetzungen': 'AI translations',
    'ATS-Score-Analyse': 'ATS score analysis',
    'Premium-Templates': 'Premium templates',
    'CHF': 'CHF',
    '/ Monat': '/ month',
    '/ Jahr': '/ year',
    'Monatlich': 'Monthly',
    'Jährlich': 'Yearly',
    'sparen': 'save',
    'Jederzeit kündbar.': 'Cancel anytime.',
    'Jetzt Upgraden': 'Upgrade now',
    'Vielleicht später': 'Maybe later',
    'Wird geladen…': 'Loading…',

    // ── Modals: ShareModal ───────────────────────────────
    'Lebenslauf teilen': 'Share resume',
    'Erstelle einen öffentlichen Link — der Lebenslauf ist ohne Login einsehbar.':
      'Create a public link — the resume is viewable without sign-in.',
    'Link generieren': 'Generate link',
    'Link deaktivieren': 'Deactivate link',
    'Aufruf': 'view',
    'Aufrufe': 'views',
    'Noch nicht aufgerufen': 'Not viewed yet',
    'Share-Link-Limit erreicht': 'Share link limit reached',
    'Deaktiviere einen anderen Link oder upgrade auf Pro.': 'Deactivate another link or upgrade to Pro.',

    // ── Modals: Shortcuts Help ───────────────────────────
    'Tastatur-Kürzel': 'Keyboard shortcuts',
    'Diese Hilfe anzeigen': 'Show this help',
    'Sidebar einklappen / ausklappen': 'Collapse / expand sidebar',
    'Tipp: Drücke': 'Tip: press',
    'jederzeit, um diese Liste zu öffnen.': 'anytime to open this list.',

    // ── Modals: ATS Dialog ───────────────────────────────
    'ATS-Score': 'ATS score',
    'Stellenbeschreibung einfügen': 'Paste job description',
    'Füge die Stellenbeschreibung ein, um deinen ATS-Score zu prüfen.':
      'Paste the job description to check your ATS score.',
    'Score berechnen': 'Calculate score',
    'Score wird berechnet…': 'Calculating score…',
    'Sehr gute Übereinstimmung': 'Very good match',
    'Solide Übereinstimmung': 'Solid match',
    'Mittlere Übereinstimmung': 'Average match',
    'Niedrige Übereinstimmung': 'Low match',
    'Gefundene Schlüsselwörter': 'Matched keywords',
    'Fehlende Schlüsselwörter': 'Missing keywords',
    'Tipps': 'Tips',

    // ── Modals: Translate ────────────────────────────────
    'In andere Sprache übersetzen': 'Translate to another language',
    'Zielsprache': 'Target language',
    'Übersetzen…': 'Translating…',
    'Übersetze…': 'Translating…',
    'Lebenslauf übersetzen': 'Translate resume',
    'Anschreiben übersetzen': 'Translate cover letter',
    'Alle Textfelder werden übersetzt': 'All text fields will be translated',
    'Übersetzung abgeschlossen!': 'Translation complete!',
    'Andere…': 'Other…',
    'Sprache eingeben…': 'Enter language…',
    'Jetzt übersetzen': 'Translate now',
    'Kein übersetzbarer Text gefunden.': 'No translatable text found.',
    'Übersetzt: Zusammenfassung, Berufserfahrung, Ausbildung, Projekte, eigene Sektionen, Anschreiben. Namen, Daten und Kontaktdaten bleiben unverändert.':
      'Translated: summary, work experience, education, projects, custom sections, cover letter. Names, dates and contact info stay unchanged.',
    'Französisch': 'French',
    'Italienisch': 'Italian',
    'Spanisch': 'Spanish',
    'Portugiesisch': 'Portuguese',
    'Niederländisch': 'Dutch',
    'Polnisch': 'Polish',
    'Russisch': 'Russian',
    'Chinesisch (Vereinfacht)': 'Chinese (Simplified)',
    'Japanisch': 'Japanese',
    'Arabisch': 'Arabic',

    // ── Setup (Supabase) ─────────────────────────────────
    'Supabase konfigurieren': 'Configure Supabase',
    'Verbinden Sie Ihr eigenes Supabase-Projekt für sichere Cloud-Synchronisation.':
      'Connect your own Supabase project for secure cloud sync.',
    'So richten Sie Supabase ein': 'How to set up Supabase',
    'Kostenloses Konto auf supabase.com erstellen': 'Create a free account on supabase.com',
    'Neues Projekt anlegen': 'Create a new project',
    'SQL Editor → schema.sql ausführen': 'SQL Editor → run schema.sql',
    'Settings → API → URL & anon key kopieren': 'Settings → API → copy URL & anon key',
    'Supabase Dashboard öffnen': 'Open Supabase dashboard',
    'Project URL': 'Project URL',
    'anon / public Key': 'anon / public key',
    'Ungültige URL. Format: https://xxx.supabase.co':
      'Invalid URL. Format: https://xxx.supabase.co',
    'Ungültiger API-Key. Muss mit "eyJ" beginnen.':
      'Invalid API key. Must start with "eyJ".',
    'Verbindung herstellen': 'Connect',
    'Gespeichert – Seite wird neu geladen…': 'Saved – reloading page…',
    'Überspringen (bereits konfiguriert)': 'Skip (already configured)',

    // ── Auth Callback ────────────────────────────────────
    'E-Mail wird bestätigt…': 'Confirming email…',
    'Bitte warte einen Moment.': 'Please wait a moment.',
    'E-Mail bestätigt!': 'Email confirmed!',
    'Dein Konto ist jetzt aktiv. Du wirst weitergeleitet…': 'Your account is now active. Redirecting…',
    'Anmeldung läuft…': 'Signing you in…',
    'Du wirst gleich eingeloggt.': 'You will be logged in shortly.',
    'Erfolgreich angemeldet!': 'Successfully signed in!',
    'Du wirst zur App weitergeleitet…': 'Redirecting to the app…',
    'Passwort-Reset wird vorbereitet…': 'Preparing password reset…',
    'Bereit!': 'Ready!',
    'Du kannst jetzt dein neues Passwort setzen.': 'You can now set a new password.',
    'Einladung wird verarbeitet…': 'Processing invitation…',
    'Gleich kannst du dein Konto einrichten.': 'You can set up your account in a moment.',
    'Einladung angenommen!': 'Invitation accepted!',
    'Du wirst weitergeleitet…': 'Redirecting…',
    'Wird verarbeitet…': 'Processing…',
    'Fertig!': 'Done!',
    'Fehler aufgetreten': 'An error occurred',
    'Der Link ist ungültig oder abgelaufen.': 'The link is invalid or has expired.',
    'Das Formular zum Passwort setzen erscheint gleich…': 'The password form will appear shortly…',

    // ── Shared Resume (public link) ──────────────────────
    'Bewerbungsmappe wird geladen…': 'Loading application…',
    'Bewerbungsmappe nicht gefunden': 'Application not found',
    'Dieser Link ist ungültig oder wurde deaktiviert.': 'This link is invalid or has been disabled.',
    'Die Mappe konnte nicht gerendert werden. Bitte lade die Seite neu.':
      'The application could not be rendered. Please reload the page.',

    // ── Tracker ──────────────────────────────────────────
    'Bewerbungs-Tracker': 'Application tracker',
    'Noch keine Bewerbungen': 'No applications yet',
    'Bewerbung hinzufügen': 'Add application',
    'Stelle': 'Job',
    'Stelleninserat URL': 'Job posting URL',
    'Bewerbungsdatum': 'Application date',
    'Deadline (optional)': 'Deadline (optional)',
    'Bewerbungsart': 'Application type',
    'Notizen': 'Notes',
    'Kontaktperson, Gesprächsthemen, Eindrücke...': 'Contact person, talking points, impressions...',
    'Aus Mappe importieren': 'Import from application',
    'z.B. Google AG': 'e.g. Google Inc.',
    'z.B. Product Manager': 'e.g. Product Manager',
    'Direkt-Bewerbung': 'Direct application',
    'Initiativ-Bewerbung': 'Speculative application',
    'Empfehlung': 'Referral',
    'Beobachten': 'Watch',
    'Schon beworben': 'Already applied',
    'Statistik': 'Stats',
    'Gesamt': 'Total',

    // ── Preview ──────────────────────────────────────────
    'Kein Lebenslauf ausgewählt': 'No resume selected',
    'Zum Dashboard': 'To dashboard',
    'Templates': 'Templates',
    'Ganze Mappe': 'Full application',
    'Nur Lebenslauf': 'Resume only',
    'Nur Motivationsschreiben': 'Cover letter only',
    'Mit Passwort…': 'With password…',
    'Download': 'Download',
    'Teilen': 'Share',
    'Vorschau wird aufgebaut…': 'Building preview…',
    'Vorschau wird geladen…': 'Loading preview…',
    'Die Vorschau konnte nicht aufgebaut werden': 'Preview could not be generated',
    'Die Vorschau konnte nicht geladen werden.': 'Preview could not be loaded.',

    // ── LandingPage ──────────────────────────────────────
    'Noch': 'Only',
    'Zufriedener Nutzer aus Zürich': 'Happy user from Zurich',
    'Google Play Store': 'Google Play Store',
    'Apple App Store': 'Apple App Store',
    'Für immer kostenlos': 'Free forever',
    'Jederzeit kündbar': 'Cancel anytime',
    'Softwareentwickler': 'Software engineer',
    'Bald im Play Store': 'Coming soon to Play Store',
    'Bald im App Store': 'Coming soon to App Store',
    'Web-App bereits jetzt kostenlos nutzbar — Apps folgen in Kürze.':
      'Web app available for free now — mobile apps coming soon.',
    'Bereit für deine': 'Ready for your',
    'Traumstelle?': 'dream job?',
    'Erstelle in wenigen Minuten einen Lebenslauf, der überzeugt. Kostenlos, ohne Kreditkarte.':
      'Build a convincing resume in minutes. Free, no credit card.',
    'Kostenlos starten': 'Start for free',
    'Volle Offline-Unterstützung': 'Full offline support',
    'Push-Erinnerungen für Deadlines': 'Push notifications for deadlines',
    'Native PDF-Speicherung': 'Native PDF storage',
    'Nahtlose iCloud-Synchronisation': 'Seamless iCloud sync',
    'Face ID & Touch ID Login': 'Face ID & Touch ID login',
    'Apple Pencil Unterstützung': 'Apple Pencil support',

    // ── Plan-Preise ──────────────────────────────────────
    'pro Monat': 'per month',
    'pro Jahr': 'per year',
    'Für Anfänger': 'For beginners',
    'Für Profis': 'For pros',
    'Bis zu': 'Up to',

    // ── Plan-Section additional ──────────────────────────
    'AKTIV': 'ACTIVE',
    'Pro-Plan aktiv': 'Pro plan active',
    'Free-Plan': 'Free plan',
  },
};

interface I18nStore {
  locale: Locale;
  setLocale: (l: Locale) => void;
}

function initialLocale(): Locale {
  if (typeof window === 'undefined') return 'de';
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === 'de' || stored === 'en') return stored;
  // Default = Deutsch. Sprache laesst sich ueber den Picker (LandingPage /
  // AccountPage) umschalten und wird in localStorage persistiert.
  return 'de';
}

export const useI18n = create<I18nStore>((set) => ({
  locale: initialLocale(),
  setLocale: (locale) => {
    try { localStorage.setItem(STORAGE_KEY, locale); } catch { /* ignore */ }
    document.documentElement.setAttribute('lang', locale);
    set({ locale });
    updateUserPrefs({ locale });
  },
}));

/** Aus Cloud-Prefs uebernehmen, ohne erneut zurueckzupushen. */
export function applyCloudLocale(locale: Locale) {
  try { localStorage.setItem(STORAGE_KEY, locale); } catch { /* ignore */ }
  document.documentElement.setAttribute('lang', locale);
  useI18n.setState({ locale });
}

/**
 * Reaktive Translator-Funktion fuer Komponenten. Liefert eine Function,
 * die unter dem aktuellen Locale uebersetzt — und re-rendert die
 * Komponente, sobald sich das Locale aendert.
 */
export function useT() {
  const locale = useI18n(s => s.locale);
  return (key: string): string => TRANSLATIONS[locale][key] ?? key;
}

/**
 * Nicht-reaktive Translator-Funktion fuer Helfer ausserhalb von React
 * (z. B. lib/userError). Liefert die aktuelle Uebersetzung, ohne dass
 * eine Komponente re-rendert.
 */
export function tr(key: string): string {
  const locale = useI18n.getState().locale;
  return TRANSLATIONS[locale][key] ?? key;
}

/** Locale am App-Start ans <html lang="..."> binden. */
export function initI18n() {
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('lang', useI18n.getState().locale);
  }
}
