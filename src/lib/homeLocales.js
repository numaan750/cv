import { faqItems, howItWorksSteps, testimonials } from "@/lib/homeContent";

export const supportedLocales = [
  "us",
  "uk",
  "de",
  "fr",
  "ru",
  "cn",
  "br",
  "jp",
  "mx",
  "vn",
  "it",
  "sa",
];

export const localeConfig = {
  us: {
    language: "en-US",
    ogLocale: "en_US",
    path: "/",
    countryCode: "US",
    countryName: "United States",
  },
  uk: {
    language: "en-GB",
    ogLocale: "en_GB",
    path: "/uk",
    countryCode: "GB",
    countryName: "United Kingdom",
  },
  de: {
    language: "de-DE",
    ogLocale: "de_DE",
    path: "/de",
    countryCode: "DE",
    countryName: "Deutschland",
  },
  fr: {
    language: "fr-FR",
    ogLocale: "fr_FR",
    path: "/fr",
    countryCode: "FR",
    countryName: "France",
  },
  ru: {
    language: "ru-RU",
    ogLocale: "ru_RU",
    path: "/ru",
    countryCode: "RU",
    countryName: "Россия",
  },
  cn: {
    language: "zh-CN",
    ogLocale: "zh_CN",
    path: "/cn",
    countryCode: "CN",
    countryName: "中国",
  },
  br: {
    language: "pt-BR",
    ogLocale: "pt_BR",
    path: "/br",
    countryCode: "BR",
    countryName: "Brasil",
  },
  jp: {
    language: "ja-JP",
    ogLocale: "ja_JP",
    path: "/jp",
    countryCode: "JP",
    countryName: "日本",
  },
  mx: {
    language: "es-MX",
    ogLocale: "es_MX",
    path: "/mx",
    countryCode: "MX",
    countryName: "México",
  },
  vn: {
    language: "vi-VN",
    ogLocale: "vi_VN",
    path: "/vn",
    countryCode: "VN",
    countryName: "Việt Nam",
  },
  it: {
    language: "it-IT",
    ogLocale: "it_IT",
    path: "/it",
    countryCode: "IT",
    countryName: "Italia",
  },
  sa: {
    language: "ar-SA",
    ogLocale: "ar_SA",
    path: "/sa",
    countryCode: "SA",
    countryName: "المملكة العربية السعودية",
  },
};

const us = {
  metadata: {
    title: "Resume Builder: Create a CV That Stands Out | Resume Builder",
    description:
      "Create an ATS-friendly CV with Resume Builder, professional templates, and easy PDF downloads. Build a polished resume and start applying with confidence today.",
    imageAlt: "Resume Builder — create a professional CV that stands out",
  },
  nav: {
    home: "Home",
    features: "Features",
    templates: "Templates",
    faq: "FAQ",
    blog: "Blog",
    about: "About Us",
    download: "Download App",
    downloadLabel: "Download Resume Builder App",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    logoAlt: "Resume Builder logo",
  },
  hero: {
    trustedBefore: "Trusted by",
    trustedAfter: "job seekers",
    keyword: "Resume Builder",
    headline: "Create a Job-Winning CV in Minutes",
    intro:
      "Resume Builder helps you create a professional, ATS-friendly resume, choose from modern templates, and apply to jobs with confidence.",
    primaryCta: "Build My Resume Now",
    secondaryCta: "Upload My CV",
    stats: ["1M+ Resumes Created", "4.8/5 User Rating", "ATS Friendly"],
    underlineAlt: "Decorative underline",
    imageAlt: "Resume Builder app showing a professional CV preview",
  },
  definition: {
    eyebrow: "Resume Builder Explained",
    headingBefore: "What Is a",
    headingHighlight: "Resume Builder?",
    body: "A resume builder is a guided CV creation tool that organizes your work experience, education, and skills into a clear professional resume. Resume Builder combines step-by-step prompts with customizable, ATS-friendly resume templates so you can create a polished application without formatting every section yourself.",
  },
  templates: {
    badge: "Resume Templates",
    headingBefore: "Choose From Professional",
    headingHighlight: "Resume Templates",
    intro:
      "Choose a clean, modern layout that presents your experience clearly and customize it for every application.",
    imageAlts: [
      "Richard Morrison professional resume template",
      "Lisa Eisenhower professional resume template",
      "Jessica Morrison professional resume template",
      "Angela Thomson professional resume template",
      "Christina professional resume template",
    ],
    show: "Show",
    previous: "Previous template",
    next: "Next template",
    goTo: "Go to template",
    cta: "See All Resume Templates",
  },
  howItWorks: {
    badge: "How It Works",
    headingBefore: "How Our Resume Builder Works in",
    headingHighlight: "3 Simple Steps",
    intro:
      "Add your experience, select a professional resume template, and download a polished CV that is ready for your next opportunity.",
    steps: howItWorksSteps,
  },
  benefits: {
    eyebrow: "Features and Benefits",
    headingBefore: "Build a Better CV with a",
    headingHighlight: "Professional Resume Builder",
    intro:
      "Create a job-ready resume faster with practical tools that simplify writing, design, customization, and downloading.",
    items: [
      {
        title: "ATS-Friendly Resume Structure",
        text: "Use clear sections and professional layouts designed to keep your experience readable for recruiters and applicant tracking systems.",
      },
      {
        title: "Professional Resume Templates",
        text: "Choose a modern template and customize your CV without spending hours adjusting fonts, spacing, or page layouts.",
      },
      {
        title: "Guided Resume Creation",
        text: "Follow simple prompts for your work history, education, skills, and contact details so important information is not missed.",
      },
      {
        title: "Easy PDF Download and Sharing",
        text: "Review your completed resume, download a polished PDF, and share it with employers when you are ready to apply.",
      },
    ],
  },
  about: {
    badge: "About the App",
    headingBefore: "About the",
    headingHighlight: "Resume Templates App",
    intro:
      "Create a professional resume, highlight your skills, and get ready for your next career opportunity.",
    imageAlt: "Resume Builder app with professional resume templates",
    cardHeading: "Build a Job-Ready Resume in Minutes",
    body: "Our app helps you create a professional, ATS-friendly resume with ready-to-use templates, easy customization, and a simple, step-by-step process—so you can apply for jobs with confidence.",
    platform: "Choose Your Platform",
    cta: "Get the App",
    availability:
      "Available for iOS. Free to download; optional in-app purchases are available.",
  },
  testimonials: {
    headingBefore: "Trusted",
    headingAfter: "by Job Seekers Worldwide",
    intro:
      "See how job seekers use Resume Builder to create professional resumes, improve their CVs, and get ready for new career opportunities.",
    items: testimonials,
  },
  faq: {
    badge: "FAQs",
    headingBefore: "Resume Builder",
    headingHighlight: "FAQs",
    intro:
      "Answers to common questions about creating, customizing, and downloading a professional resume.",
    items: faqItems,
  },
  contact: {
    badge: "Contact Us",
    headingBefore: "Get in Touch with",
    headingHighlight: "Resume Builder",
    intro:
      "Have a question, feedback, or need support? We’re here to help. Reach out anytime, and we’ll get back to you soon.",
    sendHeading: "Send Us a Message",
    sentHeading: "Message Sent Successfully",
    thanks: "Thank you for reaching out!",
    sentVia: "Your message was sent through the Resume Builder website.",
    teamReply: "Our team will get back to you as soon as possible.",
    fields: {
      firstName: "First Name",
      lastName: "Last Name",
      email: "Email Address",
      subject: "Subject",
      support: "Support",
      feedback: "Feedback",
      partnership: "Partnership",
      other: "Other",
      message: "Your Message",
      code: "Code",
    },
    securityCheck: "Security check",
    captchaAlt: "CAPTCHA code with six mixed-case letters and numbers",
    captchaInput: "Enter the CAPTCHA code",
    refreshCaptcha: "Refresh CAPTCHA",
    newCode: "Get a new security code",
    loading: "Loading...",
    unavailable: "Unavailable",
    sending: "Sending...",
    send: "Send Message",
    loadError: "The security check could not be loaded. Please try again.",
    sendError: "We couldn't send your message. Please try again.",
    captchaError: "Please try a new security code.",
    sentFallback: "Your message has been sent.",
  },
  footer: {
    heading: "Download Resume Builder App",
    intro:
      "Build your resume with professional design guidance. Explore templates, make changes, and create a polished CV wherever you are.",
    home: "Home",
    blog: "Blog",
    privacy: "Privacy Policy",
    terms: "Terms & Conditions",
    contact: "Contact Us",
    copyright:
      "© 2026 Resume Builder. Built with love by Devsrank Pvt. Ltd. All rights reserved.",
  },
  loading: {
    templates: "Resume templates",
    testimonials: "Testimonials",
    faq: "Frequently asked questions",
    contact: "Contact form",
    prefix: "Loading",
  },
};

const uk = {
  ...us,
  metadata: {
    title: "CV Builder: Create a CV That Stands Out | Resume Builder",
    description:
      "Create an ATS-friendly CV with Resume Builder, professional templates and simple PDF downloads. Build your polished CV and start applying with confidence today.",
    imageAlt: "Resume Builder — create a professional CV that stands out",
  },
  hero: {
    ...us.hero,
    headline: "Create a Job-Winning CV in Minutes",
    intro:
      "Resume Builder helps you create a professional, ATS-friendly CV, choose from modern templates and apply for jobs with confidence.",
    primaryCta: "Build My CV Now",
    stats: ["1M+ CVs Created", "4.8/5 User Rating", "ATS Friendly"],
    imageAlt: "Resume Builder app showing a professional CV preview",
  },
  definition: {
    ...us.definition,
    body: "A CV builder is a guided creation tool that organises your work experience, education and skills into a clear professional CV. Resume Builder combines step-by-step prompts with customisable, ATS-friendly CV templates so you can create a polished application without formatting every section yourself.",
  },
  templates: {
    ...us.templates,
    badge: "CV Templates",
    headingBefore: "Choose From Professional",
    headingHighlight: "CV Templates",
    intro:
      "Choose a clean, modern layout that presents your experience clearly and customise it for every application.",
    imageAlts: us.templates.imageAlts.map((alt) =>
      alt.replace(/resume/gi, "CV"),
    ),
    cta: "See All CV Templates",
  },
  howItWorks: {
    ...us.howItWorks,
    intro:
      "Add your experience, select a professional CV template and download a polished CV that is ready for your next opportunity.",
    steps: us.howItWorks.steps.map((step) => ({
      ...step,
      title: step.title.replace(/resume/gi, "CV"),
      text: step.text.replace(/resume/gi, "CV"),
      alt: step.alt.replace(/resume/gi, "CV"),
    })),
  },
  benefits: {
    ...us.benefits,
    headingBefore: "Build a Better CV with a",
    intro:
      "Create a job-ready CV faster with practical tools that simplify writing, design, customisation and downloading.",
    items: us.benefits.items.map((item) => ({
      ...item,
      title: item.title.replace(/resume/gi, "CV"),
      text: item.text
        .replace(/resume/gi, "CV")
        .replace("customize", "customise"),
    })),
  },
  about: {
    ...us.about,
    intro:
      "Create a professional CV, highlight your skills and get ready for your next career opportunity.",
    headingHighlight: "CV Templates App",
    imageAlt: "Resume Builder app with professional CV templates",
    cardHeading: "Build a Job-Ready CV in Minutes",
    body: "Our app helps you create a professional, ATS-friendly CV with ready-to-use templates, easy customisation and a simple step-by-step process—so you can apply for jobs with confidence.",
  },
  testimonials: {
    ...us.testimonials,
    intro:
      "See how job seekers use Resume Builder to create professional CVs, improve their applications and get ready for new career opportunities.",
    items: us.testimonials.items.map((item) => ({
      ...item,
      text: item.text.replace(/resume/gi, "CV"),
    })),
  },
  faq: {
    ...us.faq,
    intro:
      "Answers to common questions about creating, customising and downloading a professional CV.",
    items: us.faq.items.map((item) => ({
      ...item,
      question: item.question.replace(/resume/gi, "CV"),
      answer: item.answer.replace(/resume/gi, "CV"),
    })),
  },
  footer: {
    ...us.footer,
    intro:
      "Build your CV with professional design guidance. Explore templates, make changes and create a polished application wherever you are.",
  },
};

const de = {
  metadata: {
    title: "Lebenslauf erstellen: Professionell bewerben | Resume Builder",
    description:
      "Erstelle mit Resume Builder einen ATS-optimierten Lebenslauf, nutze professionelle Vorlagen und lade dein PDF herunter. Starte jetzt deine Bewerbung.",
    imageAlt: "Resume Builder — professionellen Lebenslauf erstellen",
  },
  nav: {
    home: "Start",
    features: "Vorteile",
    templates: "Vorlagen",
    faq: "FAQ",
    blog: "Blog",
    about: "Über uns",
    download: "App laden",
    downloadLabel: "Resume Builder App herunterladen",
    openMenu: "Menü öffnen",
    closeMenu: "Menü schließen",
    logoAlt: "Resume Builder Logo",
  },
  hero: {
    trustedBefore: "Vertrauen von",
    trustedAfter: "Bewerbenden",
    keyword: "Resume Builder",
    headline: "Erstelle deinen überzeugenden Lebenslauf in Minuten",
    intro:
      "Resume Builder hilft dir, einen professionellen, ATS-optimierten Lebenslauf zu erstellen, moderne Vorlagen zu wählen und dich selbstbewusst zu bewerben.",
    primaryCta: "Lebenslauf jetzt erstellen",
    secondaryCta: "Lebenslauf hochladen",
    stats: ["1 Mio.+ Lebensläufe", "4,8/5 Nutzerbewertung", "ATS-optimiert"],
    underlineAlt: "Dekorative Unterstreichung",
    imageAlt: "Resume Builder App mit Vorschau eines professionellen Lebenslaufs",
  },
  definition: {
    eyebrow: "Resume Builder erklärt",
    headingBefore: "Was ist ein",
    headingHighlight: "Resume Builder?",
    body: "Ein Resume Builder ist ein geführtes Tool zur Lebenslauferstellung, das Berufserfahrung, Ausbildung und Fähigkeiten übersichtlich in einem professionellen Lebenslauf ordnet. Schrittweise Hinweise und anpassbare, ATS-optimierte Vorlagen helfen dir, eine überzeugende Bewerbung ohne aufwendige Formatierung zu erstellen.",
  },
  templates: {
    badge: "Lebenslaufvorlagen",
    headingBefore: "Wähle aus professionellen",
    headingHighlight: "Lebenslaufvorlagen",
    intro:
      "Wähle ein klares, modernes Layout, das deine Erfahrung übersichtlich zeigt, und passe es für jede Bewerbung an.",
    imageAlts: [
      "Professionelle Lebenslaufvorlage Richard Morrison",
      "Professionelle Lebenslaufvorlage Lisa Eisenhower",
      "Professionelle Lebenslaufvorlage Jessica Morrison",
      "Professionelle Lebenslaufvorlage Angela Thomson",
      "Professionelle Lebenslaufvorlage Christina",
    ],
    show: "Anzeigen:",
    previous: "Vorherige Vorlage",
    next: "Nächste Vorlage",
    goTo: "Gehe zu Vorlage",
    cta: "Alle Lebenslaufvorlagen ansehen",
  },
  howItWorks: {
    badge: "So funktioniert es",
    headingBefore: "So funktioniert unser Resume Builder in",
    headingHighlight: "3 einfachen Schritten",
    intro:
      "Ergänze deine Erfahrung, wähle eine professionelle Vorlage und lade einen überzeugenden Lebenslauf für deine nächste Chance herunter.",
    steps: [
      {
        ...howItWorksSteps[0],
        step: "Schritt 1",
        title: "Angaben hinzufügen",
        text: "Trage persönliche Daten, Berufserfahrung, Ausbildung und Fähigkeiten ein. Unser Formular führt dich durch jeden Abschnitt.",
        alt: "Vorschau: Angaben zum Lebenslauf hinzufügen",
      },
      {
        ...howItWorksSteps[1],
        step: "Schritt 2",
        title: "Vorlage auswählen",
        text: "Wähle eine moderne, ATS-optimierte Vorlage und wechsle jederzeit das Design.",
        alt: "Vorschau: Lebenslaufvorlage auswählen",
      },
      {
        ...howItWorksSteps[2],
        step: "Schritt 3",
        title: "Herunterladen und teilen",
        text: "Lade deinen Lebenslauf als PDF herunter oder teile ihn direkt mit Unternehmen.",
        alt: "Vorschau: Lebenslauf herunterladen und teilen",
      },
    ],
  },
  benefits: {
    eyebrow: "Funktionen und Vorteile",
    headingBefore: "Erstelle einen besseren Lebenslauf mit einem",
    headingHighlight: "professionellen Resume Builder",
    intro:
      "Erstelle schneller einen bewerbungsfertigen Lebenslauf mit praktischen Werkzeugen für Text, Design, Anpassung und Download.",
    items: [
      {
        title: "ATS-optimierte Struktur",
        text: "Klare Abschnitte und professionelle Layouts machen deine Erfahrung für Personalverantwortliche und Bewerbermanagementsysteme gut lesbar.",
      },
      {
        title: "Professionelle Lebenslaufvorlagen",
        text: "Wähle eine moderne Vorlage und passe deinen Lebenslauf an, ohne stundenlang Schriften, Abstände oder Seitenlayouts zu bearbeiten.",
      },
      {
        title: "Geführte Lebenslauferstellung",
        text: "Einfache Hinweise für Berufserfahrung, Ausbildung, Fähigkeiten und Kontaktdaten sorgen dafür, dass keine wichtige Angabe fehlt.",
      },
      {
        title: "Einfacher PDF-Download",
        text: "Prüfe deinen fertigen Lebenslauf, lade ein professionelles PDF herunter und teile es, sobald du dich bewerben möchtest.",
      },
    ],
  },
  about: {
    badge: "Über die App",
    headingBefore: "Über die",
    headingHighlight: "Lebenslaufvorlagen-App",
    intro:
      "Erstelle einen professionellen Lebenslauf, hebe deine Fähigkeiten hervor und bereite dich auf deine nächste Karrierechance vor.",
    imageAlt: "Resume Builder App mit professionellen Lebenslaufvorlagen",
    cardHeading: "Bewerbungsfertiger Lebenslauf in Minuten",
    body: "Unsere App hilft dir, mit fertigen Vorlagen, einfacher Anpassung und einem klaren Schritt-für-Schritt-Prozess einen professionellen, ATS-optimierten Lebenslauf zu erstellen.",
    platform: "Plattform auswählen",
    cta: "App laden",
    availability:
      "Für iOS verfügbar. Kostenloser Download; optionale In-App-Käufe sind verfügbar.",
  },
  testimonials: {
    headingBefore: "Vertraut",
    headingAfter: "von Jobsuchenden weltweit",
    intro:
      "Erfahre, wie Jobsuchende mit Resume Builder professionelle Lebensläufe erstellen und sich auf neue Karrierechancen vorbereiten.",
    items: [
      {
        name: "Alex M.",
        rating: 5,
        text: "Meinen Lebenslauf zu erstellen war sehr einfach. Ich habe eine professionelle Vorlage gewählt, meine Angaben ergänzt und meinen Lebenslauf in wenigen Minuten heruntergeladen.",
      },
      {
        name: "Sophia",
        rating: 5,
        text: "Die Anpassung ist unkompliziert. Ich konnte meine Erfahrung ordnen, Fähigkeiten hervorheben und einen professionellen Lebenslauf erstellen.",
      },
      {
        name: "Liam",
        rating: 5,
        text: "Die Vorlagen wirken klar und professionell. Der gesamte Ablauf war einfach, und ich teile meinen Lebenslauf jetzt selbstbewusst mit Unternehmen.",
      },
    ],
  },
  faq: {
    badge: "FAQ",
    headingBefore: "Resume Builder",
    headingHighlight: "FAQ",
    intro:
      "Antworten auf häufige Fragen zum Erstellen, Anpassen und Herunterladen eines professionellen Lebenslaufs.",
    items: [
      {
        question: "Was ist ein Resume Builder?",
        answer:
          "Ein Resume Builder ist ein geführtes Tool, mit dem du mithilfe fertiger Vorlagen, anpassbarer Abschnitte und hilfreicher Hinweise einen professionellen Lebenslauf erstellst.",
      },
      {
        question: "Wie funktioniert Resume Builder?",
        answer:
          "Ergänze Kontaktdaten, Berufserfahrung, Ausbildung und Fähigkeiten, wähle eine Vorlage und lade anschließend deinen fertigen Lebenslauf herunter.",
      },
      {
        question: "Bietet Resume Builder professionelle Vorlagen?",
        answer:
          "Ja. Du kannst aus klaren, professionellen Lebenslaufvorlagen wählen und die Inhalte an deine Erfahrung und deinen Stil anpassen.",
      },
      {
        question: "Kann ich einen ATS-optimierten Lebenslauf erstellen?",
        answer:
          "Ja. Die geführten Abschnitte und klaren Vorlagen helfen dir, einen Lebenslauf zu erstellen, den Personalverantwortliche und ATS-Systeme gut lesen können.",
      },
      {
        question: "Kann ich meinen Lebenslauf herunterladen und teilen?",
        answer:
          "Sobald dein Lebenslauf fertig ist, kannst du ihn speichern, als PDF herunterladen und für Bewerbungen teilen.",
      },
    ],
  },
  contact: {
    badge: "Kontakt",
    headingBefore: "Kontaktiere",
    headingHighlight: "Resume Builder",
    intro:
      "Hast du eine Frage, Feedback oder benötigst Hilfe? Wir unterstützen dich gern und melden uns so schnell wie möglich.",
    sendHeading: "Nachricht senden",
    sentHeading: "Nachricht erfolgreich gesendet",
    thanks: "Vielen Dank für deine Nachricht!",
    sentVia: "Deine Nachricht wurde über die Resume Builder Website gesendet.",
    teamReply: "Unser Team meldet sich so schnell wie möglich.",
    fields: {
      firstName: "Vorname",
      lastName: "Nachname",
      email: "E-Mail-Adresse",
      subject: "Betreff",
      support: "Support",
      feedback: "Feedback",
      partnership: "Partnerschaft",
      other: "Sonstiges",
      message: "Deine Nachricht",
      code: "Code",
    },
    securityCheck: "Sicherheitsprüfung",
    captchaAlt: "CAPTCHA-Code mit sechs Buchstaben und Zahlen",
    captchaInput: "CAPTCHA-Code eingeben",
    refreshCaptcha: "CAPTCHA aktualisieren",
    newCode: "Neuen Sicherheitscode laden",
    loading: "Wird geladen...",
    unavailable: "Nicht verfügbar",
    sending: "Wird gesendet...",
    send: "Nachricht senden",
    loadError:
      "Die Sicherheitsprüfung konnte nicht geladen werden. Bitte versuche es erneut.",
    sendError: "Die Nachricht konnte nicht gesendet werden. Bitte versuche es erneut.",
    captchaError: "Bitte versuche es mit einem neuen Sicherheitscode.",
    sentFallback: "Deine Nachricht wurde gesendet.",
  },
  footer: {
    heading: "Resume Builder App herunterladen",
    intro:
      "Erstelle deinen Lebenslauf mit professioneller Designhilfe. Entdecke Vorlagen, passe Inhalte an und gestalte überall einen überzeugenden Lebenslauf.",
    home: "Start",
    blog: "Blog",
    privacy: "Datenschutz",
    terms: "Nutzungsbedingungen",
    contact: "Kontakt",
    copyright:
      "© 2026 Resume Builder. Mit Liebe von Devsrank Pvt. Ltd. entwickelt. Alle Rechte vorbehalten.",
  },
  loading: {
    templates: "Lebenslaufvorlagen",
    testimonials: "Erfahrungsberichte",
    faq: "Häufig gestellte Fragen",
    contact: "Kontaktformular",
    prefix: "Lädt",
  },
};

const fr = {
  metadata: {
    title: "Créer un CV professionnel en quelques minutes | Resume Builder",
    description:
      "Créez un CV professionnel compatible avec les ATS grâce à Resume Builder, ses modèles et ses téléchargements PDF faciles. Préparez une candidature soignée et postulez en toute confiance.",
    imageAlt: "Resume Builder — créez un CV professionnel qui se démarque",
  },
  nav: {
    home: "Accueil",
    features: "Fonctionnalités",
    templates: "Modèles",
    faq: "FAQ",
    blog: "Blog",
    about: "À propos",
    download: "Télécharger l’application",
    downloadLabel: "Télécharger l’application Resume Builder",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    logoAlt: "Logo Resume Builder",
  },
  hero: {
    trustedBefore: "La confiance de",
    trustedAfter: "candidats",
    keyword: "Resume Builder",
    headline: "Créez un CV qui fera la différence en quelques minutes",
    intro:
      "Resume Builder vous aide à créer un CV professionnel compatible avec les ATS, à choisir parmi des modèles modernes et à postuler en toute confiance.",
    primaryCta: "Créer mon CV",
    secondaryCta: "Importer mon CV",
    stats: ["Plus d’un million de CV créés", "Note de 4,8/5", "Compatible avec les ATS"],
    underlineAlt: "Soulignement décoratif",
    imageAlt: "Application Resume Builder affichant l’aperçu d’un CV professionnel",
  },
  definition: {
    eyebrow: "Resume Builder expliqué",
    headingBefore: "Qu’est-ce qu’un",
    headingHighlight: "créateur de CV ?",
    body: "Un créateur de CV est un outil guidé qui organise votre expérience professionnelle, votre formation et vos compétences dans un CV clair et professionnel. Resume Builder associe des étapes simples à des modèles personnalisables compatibles avec les ATS pour vous aider à préparer une candidature soignée sans mettre chaque rubrique en forme vous-même.",
  },
  templates: {
    badge: "Modèles de CV",
    headingBefore: "Choisissez parmi des modèles",
    headingHighlight: "professionnels",
    intro:
      "Choisissez une mise en page claire et moderne qui présente votre expérience, puis personnalisez-la pour chaque candidature.",
    imageAlts: [
      "Modèle de CV professionnel de Richard Morrison",
      "Modèle de CV professionnel de Lisa Eisenhower",
      "Modèle de CV professionnel de Jessica Morrison",
      "Modèle de CV professionnel d’Angela Thomson",
      "Modèle de CV professionnel de Christina",
    ],
    show: "Afficher",
    previous: "Modèle précédent",
    next: "Modèle suivant",
    goTo: "Afficher le modèle",
    cta: "Voir tous les modèles de CV",
  },
  howItWorks: {
    badge: "Comment ça marche",
    headingBefore: "Créez votre CV en",
    headingHighlight: "3 étapes simples",
    intro:
      "Ajoutez votre expérience, choisissez un modèle professionnel et téléchargez un CV soigné, prêt pour votre prochaine opportunité.",
    steps: [
      {
        ...howItWorksSteps[0],
        step: "Étape 1",
        title: "Ajoutez vos informations",
        text: "Renseignez vos coordonnées, votre expérience, votre formation et vos compétences. Le formulaire vous guide dans chaque rubrique.",
        alt: "Aperçu de l’étape : ajouter vos informations",
      },
      {
        ...howItWorksSteps[1],
        step: "Étape 2",
        title: "Choisissez un modèle",
        text: "Choisissez un modèle moderne compatible avec les ATS et changez de mise en page quand vous le souhaitez.",
        alt: "Aperçu de l’étape : choisir un modèle de CV",
      },
      {
        ...howItWorksSteps[2],
        step: "Étape 3",
        title: "Téléchargez et partagez",
        text: "Téléchargez votre CV au format PDF ou partagez-le directement avec des recruteurs.",
        alt: "Aperçu de l’étape : télécharger et partager un CV",
      },
    ],
  },
  benefits: {
    eyebrow: "Fonctionnalités et avantages",
    headingBefore: "Améliorez votre CV avec un",
    headingHighlight: "créateur professionnel",
    intro:
      "Préparez plus rapidement un CV prêt à envoyer grâce à des outils qui simplifient la rédaction, la mise en page, la personnalisation et le téléchargement.",
    items: [
      {
        title: "Une structure de CV compatible avec les ATS",
        text: "Des rubriques claires et des mises en page professionnelles rendent votre expérience facile à lire pour les recruteurs et les logiciels de suivi des candidatures.",
      },
      {
        title: "Des modèles de CV professionnels",
        text: "Choisissez un modèle moderne et personnalisez votre CV sans passer des heures à régler les polices, les espacements ou la mise en page.",
      },
      {
        title: "Une création de CV guidée",
        text: "Des indications simples vous accompagnent pour renseigner votre expérience, votre formation, vos compétences et vos coordonnées, sans oublier d’informations importantes.",
      },
      {
        title: "Téléchargement et partage PDF faciles",
        text: "Relisez votre CV, téléchargez un PDF soigné et partagez-le avec des employeurs lorsque vous êtes prêt à postuler.",
      },
    ],
  },
  about: {
    badge: "À propos de l’application",
    headingBefore: "Découvrez l’application",
    headingHighlight: "de modèles de CV",
    intro:
      "Créez un CV professionnel, mettez vos compétences en valeur et préparez votre prochaine étape de carrière.",
    imageAlt: "Application Resume Builder avec des modèles de CV professionnels",
    cardHeading: "Créez un CV prêt à envoyer en quelques minutes",
    body: "Notre application vous aide à créer un CV professionnel compatible avec les ATS grâce à des modèles prêts à l’emploi, une personnalisation facile et un parcours guidé étape par étape, pour postuler en toute confiance.",
    platform: "Choisissez votre plateforme",
    cta: "Télécharger l’application",
    availability:
      "Disponible sur iOS. Téléchargement gratuit ; achats intégrés facultatifs.",
  },
  testimonials: {
    headingBefore: "Plébiscitée",
    headingAfter: "par les candidats du monde entier",
    intro:
      "Découvrez comment les candidats utilisent Resume Builder pour créer des CV professionnels et se préparer à de nouvelles opportunités.",
    items: [
      {
        name: "Alex M.",
        rating: 5,
        text: "Créer mon CV a été très simple. J’ai choisi un modèle professionnel, ajouté mes informations et téléchargé mon CV en quelques minutes.",
      },
      {
        name: "Sophia",
        rating: 5,
        text: "La personnalisation est vraiment facile. J’ai pu organiser mon expérience, mettre mes compétences en valeur et créer un CV très professionnel.",
      },
      {
        name: "Liam",
        rating: 5,
        text: "Les modèles sont clairs et professionnels. Tout s’est déroulé simplement et je peux enfin envoyer mon CV aux employeurs en toute confiance.",
      },
    ],
  },
  faq: {
    badge: "FAQ",
    headingBefore: "Resume Builder",
    headingHighlight: " : vos questions",
    intro:
      "Réponses aux questions fréquentes sur la création, la personnalisation et le téléchargement d’un CV professionnel.",
    items: [
      {
        question: "Qu’est-ce qu’un créateur de CV ?",
        answer:
          "Un créateur de CV est un outil guidé qui vous aide à créer un CV professionnel à l’aide de modèles, de rubriques personnalisables et de suggestions utiles.",
      },
      {
        question: "Comment fonctionne Resume Builder ?",
        answer:
          "Ajoutez vos coordonnées, votre expérience, votre formation et vos compétences, choisissez un modèle, puis relisez et téléchargez votre CV.",
      },
      {
        question: "Resume Builder propose-t-il des modèles professionnels ?",
        answer:
          "Oui. Choisissez parmi des modèles de CV clairs et professionnels, puis adaptez le contenu à votre expérience et à votre style.",
      },
      {
        question: "Puis-je créer un CV compatible avec les ATS ?",
        answer:
          "Oui. Les rubriques guidées et la structure claire des modèles vous aident à créer un CV facile à lire pour les recruteurs et les logiciels de suivi des candidatures.",
      },
      {
        question: "Puis-je télécharger et partager mon CV ?",
        answer:
          "Une fois votre CV terminé, vous pouvez l’enregistrer, le télécharger au format PDF et le partager pour postuler.",
      },
    ],
  },
  contact: {
    badge: "Contact",
    headingBefore: "Contactez",
    headingHighlight: "Resume Builder",
    intro:
      "Une question, une suggestion ou besoin d’aide ? Nous sommes là pour vous aider. Écrivez-nous et nous vous répondrons rapidement.",
    sendHeading: "Envoyez-nous un message",
    sentHeading: "Message envoyé",
    thanks: "Merci pour votre message !",
    sentVia: "Votre message a été envoyé depuis le site Resume Builder.",
    teamReply: "Notre équipe vous répondra dès que possible.",
    fields: {
      firstName: "Prénom",
      lastName: "Nom",
      email: "Adresse e-mail",
      subject: "Objet",
      support: "Assistance",
      feedback: "Commentaire",
      partnership: "Partenariat",
      other: "Autre",
      message: "Votre message",
      code: "Code",
    },
    securityCheck: "Vérification de sécurité",
    captchaAlt: "Code CAPTCHA composé de six lettres et chiffres",
    captchaInput: "Saisissez le code CAPTCHA",
    refreshCaptcha: "Actualiser le CAPTCHA",
    newCode: "Obtenir un nouveau code de sécurité",
    loading: "Chargement…",
    unavailable: "Indisponible",
    sending: "Envoi en cours…",
    send: "Envoyer le message",
    loadError: "Impossible de charger la vérification de sécurité. Réessayez.",
    sendError: "Impossible d’envoyer votre message. Réessayez.",
    captchaError: "Veuillez essayer un nouveau code de sécurité.",
    sentFallback: "Votre message a été envoyé.",
  },
  footer: {
    heading: "Téléchargez l’application Resume Builder",
    intro:
      "Créez votre CV avec des conseils de mise en page professionnels. Découvrez les modèles, personnalisez votre document et préparez un CV soigné où que vous soyez.",
    home: "Accueil",
    blog: "Blog",
    privacy: "Politique de confidentialité",
    terms: "Conditions générales",
    contact: "Contact",
    copyright:
      "© 2026 Resume Builder. Créé avec soin par Devsrank Pvt. Ltd. Tous droits réservés.",
  },
  loading: {
    templates: "Modèles de CV",
    testimonials: "Témoignages",
    faq: "Questions fréquentes",
    contact: "Formulaire de contact",
    prefix: "Chargement",
  },
};

const ru = {
  metadata: {
    title: "Создайте профессиональное резюме | Resume Builder",
    description:
      "Создайте резюме, удобное для систем ATS, с помощью Resume Builder. Выбирайте профессиональные шаблоны и легко скачивайте PDF, чтобы уверенно откликаться на вакансии.",
    imageAlt: "Resume Builder — создайте профессиональное резюме",
  },
  nav: {
    home: "Главная",
    features: "Возможности",
    templates: "Шаблоны",
    faq: "Вопросы и ответы",
    blog: "Блог",
    about: "О нас",
    download: "Скачать приложение",
    downloadLabel: "Скачать приложение Resume Builder",
    openMenu: "Открыть меню",
    closeMenu: "Закрыть меню",
    logoAlt: "Логотип Resume Builder",
  },
  hero: {
    trustedBefore: "Нам доверяют",
    trustedAfter: "соискатели",
    keyword: "Resume Builder",
    headline: "Создайте резюме, которое поможет получить работу, за несколько минут",
    intro:
      "Resume Builder поможет создать профессиональное резюме, удобное для систем ATS, выбрать современный шаблон и уверенно откликаться на вакансии.",
    primaryCta: "Создать резюме",
    secondaryCta: "Загрузить резюме",
    stats: ["Более 1 млн резюме", "Оценка пользователей — 4,8/5", "Подходит для ATS"],
    underlineAlt: "Декоративное подчёркивание",
    imageAlt: "Приложение Resume Builder с предварительным просмотром резюме",
  },
  definition: {
    eyebrow: "Что такое Resume Builder",
    headingBefore: "Что такое",
    headingHighlight: "конструктор резюме?",
    body: "Конструктор резюме — это пошаговый инструмент, который помогает структурировать опыт работы, образование и навыки в понятном профессиональном резюме. Resume Builder предлагает подсказки и настраиваемые шаблоны, удобные для систем ATS, чтобы вы могли подготовить аккуратную заявку без самостоятельного форматирования каждого раздела.",
  },
  templates: {
    badge: "Шаблоны резюме",
    headingBefore: "Выберите профессиональный",
    headingHighlight: "шаблон резюме",
    intro:
      "Выберите современный лаконичный макет, который наглядно представит ваш опыт, и настройте его для каждой вакансии.",
    imageAlts: [
      "Профессиональный шаблон резюме Ричарда Моррисона",
      "Профессиональный шаблон резюме Лизы Эйзенхауэр",
      "Профессиональный шаблон резюме Джессики Моррисон",
      "Профессиональный шаблон резюме Анджелы Томсон",
      "Профессиональный шаблон резюме Кристины",
    ],
    show: "Показать",
    previous: "Предыдущий шаблон",
    next: "Следующий шаблон",
    goTo: "Перейти к шаблону",
    cta: "Посмотреть все шаблоны резюме",
  },
  howItWorks: {
    badge: "Как это работает",
    headingBefore: "Создайте резюме за",
    headingHighlight: "3 простых шага",
    intro:
      "Добавьте сведения о своём опыте, выберите профессиональный шаблон и скачайте готовое резюме для следующего карьерного шага.",
    steps: [
      {
        ...howItWorksSteps[0],
        step: "Шаг 1",
        title: "Добавьте свои данные",
        text: "Укажите личные данные, опыт работы, образование и навыки. Форма подскажет, как заполнить каждый раздел.",
        alt: "Предварительный просмотр шага: добавление данных",
      },
      {
        ...howItWorksSteps[1],
        step: "Шаг 2",
        title: "Выберите шаблон",
        text: "Выберите современный шаблон, удобный для систем ATS, и меняйте оформление в любое время.",
        alt: "Предварительный просмотр шага: выбор шаблона резюме",
      },
      {
        ...howItWorksSteps[2],
        step: "Шаг 3",
        title: "Скачайте и поделитесь",
        text: "Скачайте резюме в формате PDF или отправьте его работодателям.",
        alt: "Предварительный просмотр шага: скачивание и отправка резюме",
      },
    ],
  },
  benefits: {
    eyebrow: "Возможности и преимущества",
    headingBefore: "Улучшите резюме с помощью",
    headingHighlight: "профессионального конструктора",
    intro:
      "Быстрее подготовьте резюме для отклика на вакансии с помощью инструментов для написания, оформления, настройки и скачивания.",
    items: [
      {
        title: "Структура резюме для систем ATS",
        text: "Понятные разделы и профессиональный макет помогают рекрутерам и системам отслеживания кандидатов легко читать ваше резюме.",
      },
      {
        title: "Профессиональные шаблоны резюме",
        text: "Выберите современный шаблон и настройте резюме без долгой работы со шрифтами, отступами и разметкой страниц.",
      },
      {
        title: "Пошаговое создание резюме",
        text: "Подсказки помогут заполнить сведения об опыте работы, образовании, навыках и контактах, чтобы не упустить важное.",
      },
      {
        title: "Удобное скачивание и отправка PDF",
        text: "Проверьте готовое резюме, скачайте аккуратно оформленный PDF и отправьте его работодателям, когда будете готовы.",
      },
    ],
  },
  about: {
    badge: "О приложении",
    headingBefore: "О приложении",
    headingHighlight: "с шаблонами резюме",
    intro:
      "Создайте профессиональное резюме, подчеркните свои навыки и подготовьтесь к новой карьерной возможности.",
    imageAlt: "Приложение Resume Builder с профессиональными шаблонами резюме",
    cardHeading: "Подготовьте резюме для отклика за несколько минут",
    body: "Наше приложение поможет создать профессиональное резюме, удобное для систем ATS, с помощью готовых шаблонов, простых настроек и пошаговых подсказок — чтобы вы могли уверенно откликаться на вакансии.",
    platform: "Выберите платформу",
    cta: "Скачать приложение",
    availability:
      "Доступно для iOS. Загрузка бесплатна; доступны дополнительные встроенные покупки.",
  },
  testimonials: {
    headingBefore: "Нам доверяют",
    headingAfter: "соискатели по всему миру",
    intro:
      "Узнайте, как соискатели используют Resume Builder, чтобы создавать профессиональные резюме и готовиться к новым карьерным возможностям.",
    items: [
      {
        name: "Alex M.",
        rating: 5,
        text: "Создать резюме оказалось очень просто. Я выбрал профессиональный шаблон, добавил свои данные и скачал готовый документ всего за несколько минут.",
      },
      {
        name: "Sophia",
        rating: 5,
        text: "Мне понравилось, как легко всё настроить. Я структурировала свой опыт, выделила навыки и создала резюме с профессиональным оформлением.",
      },
      {
        name: "Liam",
        rating: 5,
        text: "Шаблоны выглядят аккуратно и профессионально. Весь процесс прошёл легко, и теперь я уверенно отправляю резюме работодателям.",
      },
    ],
  },
  faq: {
    badge: "Вопросы и ответы",
    headingBefore: "Resume Builder",
    headingHighlight: ": частые вопросы",
    intro:
      "Ответы на частые вопросы о создании, настройке и скачивании профессионального резюме.",
    items: [
      {
        question: "Что такое конструктор резюме?",
        answer:
          "Конструктор резюме — это пошаговый инструмент, который помогает создать профессиональное резюме с помощью готовых шаблонов, настраиваемых разделов и полезных подсказок.",
      },
      {
        question: "Как работает Resume Builder?",
        answer:
          "Добавьте контактные данные, опыт работы, образование и навыки, выберите шаблон, затем проверьте и скачайте готовое резюме.",
      },
      {
        question: "Есть ли в Resume Builder профессиональные шаблоны?",
        answer:
          "Да. Вы можете выбрать лаконичный профессиональный шаблон резюме и настроить содержание с учётом своего опыта и стиля.",
      },
      {
        question: "Можно ли создать резюме, подходящее для ATS?",
        answer:
          "Да. Пошаговые разделы и понятная структура шаблонов помогают создать резюме, которое удобно читать рекрутерам и системам ATS.",
      },
      {
        question: "Можно ли скачать резюме и поделиться им?",
        answer:
          "Когда резюме будет готово, сохраните его, скачайте в формате PDF и отправляйте вместе с откликами на вакансии.",
      },
    ],
  },
  contact: {
    badge: "Связаться с нами",
    headingBefore: "Напишите в",
    headingHighlight: "Resume Builder",
    intro:
      "Есть вопрос, отзыв или нужна помощь? Мы готовы помочь. Напишите нам, и мы скоро ответим.",
    sendHeading: "Отправить сообщение",
    sentHeading: "Сообщение успешно отправлено",
    thanks: "Спасибо, что написали нам!",
    sentVia: "Ваше сообщение отправлено через сайт Resume Builder.",
    teamReply: "Наша команда ответит вам как можно скорее.",
    fields: {
      firstName: "Имя",
      lastName: "Фамилия",
      email: "Адрес электронной почты",
      subject: "Тема",
      support: "Поддержка",
      feedback: "Отзыв",
      partnership: "Сотрудничество",
      other: "Другое",
      message: "Ваше сообщение",
      code: "Код",
    },
    securityCheck: "Проверка безопасности",
    captchaAlt: "Код CAPTCHA из шести букв и цифр",
    captchaInput: "Введите код CAPTCHA",
    refreshCaptcha: "Обновить CAPTCHA",
    newCode: "Получить новый код безопасности",
    loading: "Загрузка…",
    unavailable: "Недоступно",
    sending: "Отправка…",
    send: "Отправить сообщение",
    loadError: "Не удалось загрузить проверку безопасности. Попробуйте ещё раз.",
    sendError: "Не удалось отправить сообщение. Попробуйте ещё раз.",
    captchaError: "Попробуйте ввести новый код безопасности.",
    sentFallback: "Ваше сообщение отправлено.",
  },
  footer: {
    heading: "Скачайте приложение Resume Builder",
    intro:
      "Создайте резюме с профессиональными рекомендациями по оформлению. Выбирайте шаблоны, редактируйте документ и готовьте аккуратное резюме в любом месте.",
    home: "Главная",
    blog: "Блог",
    privacy: "Политика конфиденциальности",
    terms: "Условия использования",
    contact: "Контакты",
    copyright:
      "© 2026 Resume Builder. Создано с заботой командой Devsrank Pvt. Ltd. Все права защищены.",
  },
  loading: {
    templates: "Шаблоны резюме",
    testimonials: "Отзывы",
    faq: "Часто задаваемые вопросы",
    contact: "Форма обратной связи",
    prefix: "Загрузка",
  },
};

const cn = {
  metadata: {
    title: "简历制作工具：几分钟打造专业简历 | Resume Builder",
    description:
      "使用 Resume Builder 创建适合 ATS 系统的专业简历，选择精美模板并轻松下载 PDF。快速完善简历，自信申请心仪职位。",
    imageAlt: "Resume Builder — 打造脱颖而出的专业简历",
  },
  nav: {
    home: "首页",
    features: "功能",
    templates: "模板",
    faq: "常见问题",
    blog: "博客",
    about: "关于我们",
    download: "下载应用",
    downloadLabel: "下载 Resume Builder 应用",
    openMenu: "打开菜单",
    closeMenu: "关闭菜单",
    logoAlt: "Resume Builder 标志",
  },
  hero: {
    trustedBefore: "深受",
    trustedAfter: "求职者信赖",
    keyword: "Resume Builder",
    headline: "几分钟打造助你求职成功的简历",
    intro:
      "Resume Builder 帮助你创建适合 ATS 系统的专业简历，从现代模板中挑选设计，自信申请职位。",
    primaryCta: "立即制作简历",
    secondaryCta: "上传简历",
    stats: ["已创建 100 万份以上简历", "用户评分 4.8/5", "适合 ATS 系统"],
    underlineAlt: "装饰性下划线",
    imageAlt: "Resume Builder 应用中的专业简历预览",
  },
  definition: {
    eyebrow: "了解 Resume Builder",
    headingBefore: "什么是",
    headingHighlight: "简历制作工具？",
    body: "简历制作工具可以引导你整理工作经历、教育背景和技能，生成清晰专业的简历。Resume Builder 结合分步提示和可自定义的 ATS 友好型模板，让你无需手动调整每个版块，也能轻松完成精美简历。",
  },
  templates: {
    badge: "简历模板",
    headingBefore: "挑选专业",
    headingHighlight: "简历模板",
    intro:
      "选择清晰现代的版式展示个人经历，并根据每次求职申请进行自定义。",
    imageAlts: [
      "Richard Morrison 专业简历模板",
      "Lisa Eisenhower 专业简历模板",
      "Jessica Morrison 专业简历模板",
      "Angela Thomson 专业简历模板",
      "Christina 专业简历模板",
    ],
    show: "显示",
    previous: "上一个模板",
    next: "下一个模板",
    goTo: "前往模板",
    cta: "查看全部简历模板",
  },
  howItWorks: {
    badge: "使用方法",
    headingBefore: "三步轻松完成",
    headingHighlight: "专业简历",
    intro:
      "填写个人经历，选择专业简历模板，然后下载精美简历，为下一次职业机会做好准备。",
    steps: [
      {
        ...howItWorksSteps[0],
        step: "第 1 步",
        title: "填写个人信息",
        text: "填写个人资料、工作经历、教育背景和技能。表单会引导你完成每个版块。",
        alt: "步骤预览：填写个人简历信息",
      },
      {
        ...howItWorksSteps[1],
        step: "第 2 步",
        title: "选择模板",
        text: "挑选适合 ATS 系统的现代模板，并可随时更换设计。",
        alt: "步骤预览：选择简历模板",
      },
      {
        ...howItWorksSteps[2],
        step: "第 3 步",
        title: "下载并分享",
        text: "将简历下载为 PDF，或直接分享给招聘人员。",
        alt: "步骤预览：下载并分享简历",
      },
    ],
  },
  benefits: {
    eyebrow: "功能与优势",
    headingBefore: "借助专业简历工具",
    headingHighlight: "打造更出色的简历",
    intro:
      "使用实用工具简化撰写、设计、自定义和下载流程，更快完成可用于求职的简历。",
    items: [
      {
        title: "适合 ATS 系统的简历结构",
        text: "清晰的版块和专业版式让招聘人员及申请人跟踪系统更容易阅读你的经历。",
      },
      {
        title: "专业简历模板",
        text: "选择现代模板并自定义简历，无需花费数小时调整字体、间距或页面布局。",
      },
      {
        title: "分步制作简历",
        text: "按照简单提示填写工作经历、教育背景、技能和联系方式，避免遗漏重要信息。",
      },
      {
        title: "轻松下载和分享 PDF",
        text: "检查完成后的简历，下载精美 PDF，并在准备好申请时分享给雇主。",
      },
    ],
  },
  about: {
    badge: "关于应用",
    headingBefore: "关于",
    headingHighlight: "简历模板应用",
    intro: "制作专业简历，展现个人技能，为下一次职业机会做好准备。",
    imageAlt: "Resume Builder 应用中的专业简历模板",
    cardHeading: "几分钟完成可用于求职的简历",
    body: "我们的应用提供现成模板、便捷的自定义选项和清晰的分步流程，帮助你创建适合 ATS 系统的专业简历，自信申请职位。",
    platform: "选择你的平台",
    cta: "获取应用",
    availability: "适用于 iOS。免费下载；另有可选的应用内购买项目。",
  },
  testimonials: {
    headingBefore: "深受",
    headingAfter: "全球求职者信赖",
    intro:
      "了解求职者如何使用 Resume Builder 制作专业简历、完善求职材料并迎接新的职业机会。",
    items: [
      {
        name: "Alex M.",
        rating: 5,
        text: "制作简历非常简单。我选了一个专业模板，填写个人信息，几分钟后就下载好了简历。",
      },
      {
        name: "Sophia",
        rating: 5,
        text: "自定义过程很轻松。我整理了工作经历，突出个人技能，做出了一份看起来很专业的简历。",
      },
      {
        name: "Liam",
        rating: 5,
        text: "模板简洁又专业，整个过程也很顺畅。现在我可以自信地把简历分享给雇主了。",
      },
    ],
  },
  faq: {
    badge: "常见问题",
    headingBefore: "Resume Builder",
    headingHighlight: "常见问题",
    intro: "关于创建、自定义和下载专业简历的常见问题解答。",
    items: [
      {
        question: "什么是简历制作工具？",
        answer:
          "简历制作工具通过现成模板、可自定义版块和实用提示，引导你创建专业简历。",
      },
      {
        question: "Resume Builder 如何使用？",
        answer:
          "填写联系方式、工作经历、教育背景和技能，选择模板，然后检查并下载完成的简历。",
      },
      {
        question: "Resume Builder 提供专业简历模板吗？",
        answer:
          "提供。你可以从简洁专业的模板中进行选择，并根据个人经历和风格自定义内容。",
      },
      {
        question: "可以制作适合 ATS 系统的简历吗？",
        answer:
          "可以。分步填写的版块和清晰的模板结构有助于制作便于招聘人员及 ATS 系统阅读的简历。",
      },
      {
        question: "可以下载和分享简历吗？",
        answer:
          "简历完成后，你可以保存、下载为 PDF，并在申请职位时分享。",
      },
    ],
  },
  contact: {
    badge: "联系我们",
    headingBefore: "联系",
    headingHighlight: "Resume Builder",
    intro:
      "有疑问、建议或需要帮助？欢迎随时联系我们，我们会尽快回复。",
    sendHeading: "给我们留言",
    sentHeading: "消息已成功发送",
    thanks: "感谢你的留言！",
    sentVia: "你的消息已通过 Resume Builder 网站发送。",
    teamReply: "我们的团队会尽快回复。",
    fields: {
      firstName: "名字",
      lastName: "姓氏",
      email: "电子邮箱",
      subject: "主题",
      support: "支持",
      feedback: "反馈",
      partnership: "合作",
      other: "其他",
      message: "留言内容",
      code: "验证码",
    },
    securityCheck: "安全验证",
    captchaAlt: "由六位字母和数字组成的 CAPTCHA 验证码",
    captchaInput: "请输入 CAPTCHA 验证码",
    refreshCaptcha: "刷新 CAPTCHA",
    newCode: "获取新的安全验证码",
    loading: "正在加载…",
    unavailable: "不可用",
    sending: "正在发送…",
    send: "发送消息",
    loadError: "无法加载安全验证，请重试。",
    sendError: "消息发送失败，请重试。",
    captchaError: "请尝试新的安全验证码。",
    sentFallback: "消息已发送。",
  },
  footer: {
    heading: "下载 Resume Builder 应用",
    intro:
      "借助专业设计指引制作简历。浏览模板、修改内容，随时随地打造精美简历。",
    home: "首页",
    blog: "博客",
    privacy: "隐私政策",
    terms: "条款与条件",
    contact: "联系我们",
    copyright:
      "© 2026 Resume Builder。由 Devsrank Pvt. Ltd. 用心打造。保留所有权利。",
  },
  loading: {
    templates: "简历模板",
    testimonials: "用户评价",
    faq: "常见问题",
    contact: "联系表单",
    prefix: "正在加载",
  },
};

const br = {
  metadata: {
    title: "Crie um currículo profissional em minutos | Resume Builder",
    description:
      "Crie um currículo profissional compatível com sistemas ATS usando o Resume Builder. Escolha modelos prontos e baixe seu PDF com facilidade para se candidatar com confiança.",
    imageAlt: "Resume Builder — crie um currículo profissional que se destaque",
  },
  nav: {
    home: "Início",
    features: "Recursos",
    templates: "Modelos",
    faq: "Perguntas frequentes",
    blog: "Blog",
    about: "Sobre nós",
    download: "Baixar aplicativo",
    downloadLabel: "Baixar o aplicativo Resume Builder",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    logoAlt: "Logotipo do Resume Builder",
  },
  hero: {
    trustedBefore: "A confiança de",
    trustedAfter: "profissionais",
    keyword: "Resume Builder",
    headline: "Crie um currículo que se destaque em poucos minutos",
    intro:
      "O Resume Builder ajuda você a criar um currículo profissional compatível com sistemas ATS, escolher modelos modernos e se candidatar a vagas com confiança.",
    primaryCta: "Criar meu currículo",
    secondaryCta: "Enviar meu currículo",
    stats: ["Mais de 1 milhão de currículos criados", "Nota dos usuários: 4,8/5", "Compatível com ATS"],
    underlineAlt: "Sublinhado decorativo",
    imageAlt: "Aplicativo Resume Builder exibindo a prévia de um currículo profissional",
  },
  definition: {
    eyebrow: "Conheça o Resume Builder",
    headingBefore: "O que é um",
    headingHighlight: "criador de currículos?",
    body: "Um criador de currículos é uma ferramenta guiada que organiza sua experiência profissional, formação e habilidades em um documento claro e profissional. O Resume Builder combina orientações passo a passo com modelos personalizáveis compatíveis com sistemas ATS para você preparar uma candidatura bem-acabada sem precisar formatar cada seção por conta própria.",
  },
  templates: {
    badge: "Modelos de currículo",
    headingBefore: "Escolha entre modelos",
    headingHighlight: "profissionais",
    intro:
      "Escolha um layout moderno e claro para apresentar sua experiência e personalize-o para cada candidatura.",
    imageAlts: [
      "Modelo profissional de currículo de Richard Morrison",
      "Modelo profissional de currículo de Lisa Eisenhower",
      "Modelo profissional de currículo de Jessica Morrison",
      "Modelo profissional de currículo de Angela Thomson",
      "Modelo profissional de currículo de Christina",
    ],
    show: "Exibir",
    previous: "Modelo anterior",
    next: "Próximo modelo",
    goTo: "Ir para o modelo",
    cta: "Ver todos os modelos de currículo",
  },
  howItWorks: {
    badge: "Como funciona",
    headingBefore: "Crie seu currículo em",
    headingHighlight: "3 passos simples",
    intro:
      "Adicione sua experiência, escolha um modelo profissional e baixe um currículo pronto para sua próxima oportunidade.",
    steps: [
      {
        ...howItWorksSteps[0],
        step: "Passo 1",
        title: "Adicione seus dados",
        text: "Informe seus dados pessoais, experiência profissional, formação e habilidades. O formulário orienta você em cada seção.",
        alt: "Prévia da etapa: adicionar seus dados",
      },
      {
        ...howItWorksSteps[1],
        step: "Passo 2",
        title: "Escolha um modelo",
        text: "Escolha um modelo moderno compatível com sistemas ATS e altere o visual sempre que quiser.",
        alt: "Prévia da etapa: escolher um modelo de currículo",
      },
      {
        ...howItWorksSteps[2],
        step: "Passo 3",
        title: "Baixe e compartilhe",
        text: "Baixe seu currículo em PDF ou compartilhe-o diretamente com recrutadores.",
        alt: "Prévia da etapa: baixar e compartilhar o currículo",
      },
    ],
  },
  benefits: {
    eyebrow: "Recursos e benefícios",
    headingBefore: "Melhore seu currículo com um",
    headingHighlight: "criador profissional",
    intro:
      "Prepare seu currículo para novas oportunidades com ferramentas que simplificam a escrita, o design, a personalização e o download.",
    items: [
      {
        title: "Estrutura de currículo compatível com ATS",
        text: "Seções claras e layouts profissionais facilitam a leitura da sua experiência por recrutadores e sistemas de rastreamento de candidatos.",
      },
      {
        title: "Modelos profissionais de currículo",
        text: "Escolha um modelo moderno e personalize seu currículo sem perder horas ajustando fontes, espaçamento ou páginas.",
      },
      {
        title: "Criação de currículo guiada",
        text: "Orientações simples ajudam você a incluir experiência profissional, formação, habilidades e contato sem deixar informações importantes de fora.",
      },
      {
        title: "Download e compartilhamento de PDF",
        text: "Revise seu currículo, baixe um PDF bem-formatado e compartilhe-o com empresas quando estiver pronto para se candidatar.",
      },
    ],
  },
  about: {
    badge: "Sobre o aplicativo",
    headingBefore: "Conheça o aplicativo de",
    headingHighlight: "modelos de currículo",
    intro:
      "Crie um currículo profissional, destaque suas habilidades e prepare-se para sua próxima oportunidade de carreira.",
    imageAlt: "Aplicativo Resume Builder com modelos profissionais de currículo",
    cardHeading: "Prepare seu currículo para uma vaga em poucos minutos",
    body: "Nosso aplicativo ajuda você a criar um currículo profissional compatível com sistemas ATS usando modelos prontos, personalização fácil e um processo simples, passo a passo, para se candidatar com confiança.",
    platform: "Escolha sua plataforma",
    cta: "Baixar o aplicativo",
    availability:
      "Disponível para iOS. Download gratuito; há compras opcionais no aplicativo.",
  },
  testimonials: {
    headingBefore: "Aprovado",
    headingAfter: "por profissionais do mundo todo",
    intro:
      "Veja como profissionais usam o Resume Builder para criar currículos, melhorar suas candidaturas e se preparar para novas oportunidades.",
    items: [
      {
        name: "Alex M.",
        rating: 5,
        text: "Criar meu currículo foi muito fácil. Escolhi um modelo profissional, adicionei meus dados e baixei o documento em poucos minutos.",
      },
      {
        name: "Sophia",
        rating: 5,
        text: "Adorei como é simples personalizar tudo. Organizei minha experiência, destaquei minhas habilidades e criei um currículo muito profissional.",
      },
      {
        name: "Liam",
        rating: 5,
        text: "Os modelos são claros e profissionais. O processo foi tranquilo e agora tenho confiança para compartilhar meu currículo com empresas.",
      },
    ],
  },
  faq: {
    badge: "Perguntas frequentes",
    headingBefore: "Resume Builder",
    headingHighlight: ": perguntas frequentes",
    intro:
      "Respostas para dúvidas comuns sobre como criar, personalizar e baixar um currículo profissional.",
    items: [
      {
        question: "O que é um criador de currículos?",
        answer:
          "É uma ferramenta guiada que ajuda você a criar um currículo profissional com modelos prontos, seções personalizáveis e sugestões úteis.",
      },
      {
        question: "Como o Resume Builder funciona?",
        answer:
          "Adicione seus contatos, experiência, formação e habilidades, escolha um modelo e depois revise e baixe seu currículo.",
      },
      {
        question: "O Resume Builder oferece modelos profissionais?",
        answer:
          "Sim. Você pode escolher entre modelos de currículo profissionais e personalizar o conteúdo de acordo com sua experiência e estilo.",
      },
      {
        question: "Posso criar um currículo compatível com sistemas ATS?",
        answer:
          "Sim. As seções guiadas e a estrutura clara dos modelos ajudam a criar um currículo fácil de ler para recrutadores e sistemas ATS.",
      },
      {
        question: "Posso baixar e compartilhar meu currículo?",
        answer:
          "Quando seu currículo estiver pronto, você poderá salvá-lo, baixá-lo em PDF e compartilhá-lo ao se candidatar a vagas.",
      },
    ],
  },
  contact: {
    badge: "Fale conosco",
    headingBefore: "Entre em contato com",
    headingHighlight: "o Resume Builder",
    intro:
      "Tem uma dúvida, sugestão ou precisa de ajuda? Estamos aqui para ajudar. Escreva para nós e responderemos em breve.",
    sendHeading: "Envie uma mensagem",
    sentHeading: "Mensagem enviada com sucesso",
    thanks: "Agradecemos seu contato!",
    sentVia: "Sua mensagem foi enviada pelo site do Resume Builder.",
    teamReply: "Nossa equipe responderá assim que possível.",
    fields: {
      firstName: "Nome",
      lastName: "Sobrenome",
      email: "E-mail",
      subject: "Assunto",
      support: "Suporte",
      feedback: "Sugestão",
      partnership: "Parceria",
      other: "Outro",
      message: "Sua mensagem",
      code: "Código",
    },
    securityCheck: "Verificação de segurança",
    captchaAlt: "Código CAPTCHA com seis letras e números",
    captchaInput: "Digite o código CAPTCHA",
    refreshCaptcha: "Atualizar CAPTCHA",
    newCode: "Gerar um novo código de segurança",
    loading: "Carregando…",
    unavailable: "Indisponível",
    sending: "Enviando…",
    send: "Enviar mensagem",
    loadError: "Não foi possível carregar a verificação de segurança. Tente novamente.",
    sendError: "Não foi possível enviar sua mensagem. Tente novamente.",
    captchaError: "Tente usar um novo código de segurança.",
    sentFallback: "Sua mensagem foi enviada.",
  },
  footer: {
    heading: "Baixe o aplicativo Resume Builder",
    intro:
      "Crie seu currículo com orientações profissionais de design. Explore modelos, faça ajustes e prepare um documento bem-acabado onde estiver.",
    home: "Início",
    blog: "Blog",
    privacy: "Política de privacidade",
    terms: "Termos e condições",
    contact: "Contato",
    copyright:
      "© 2026 Resume Builder. Feito com dedicação pela Devsrank Pvt. Ltd. Todos os direitos reservados.",
  },
  loading: {
    templates: "Modelos de currículo",
    testimonials: "Depoimentos",
    faq: "Perguntas frequentes",
    contact: "Formulário de contato",
    prefix: "Carregando",
  },
};

const jp = {
  metadata: {
    title: "プロフェッショナルな履歴書を簡単作成 | Resume Builder",
    description:
      "Resume BuilderでATSに対応した履歴書を作成。プロ仕様のテンプレートを選び、PDFを簡単にダウンロードして、自信を持って応募しましょう。",
    imageAlt: "Resume Builder — 印象に残るプロフェッショナルな履歴書を作成",
  },
  nav: {
    home: "ホーム",
    features: "機能",
    templates: "テンプレート",
    faq: "よくある質問",
    blog: "ブログ",
    about: "アプリについて",
    download: "アプリをダウンロード",
    downloadLabel: "Resume Builderアプリをダウンロード",
    openMenu: "メニューを開く",
    closeMenu: "メニューを閉じる",
    logoAlt: "Resume Builderのロゴ",
  },
  hero: {
    trustedBefore: "利用者数",
    trustedAfter: "求職者に選ばれています",
    keyword: "Resume Builder",
    headline: "採用につながる履歴書を数分で作成",
    intro:
      "Resume Builderなら、ATSに対応したプロフェッショナルな履歴書を作成し、モダンなテンプレートを選んで、自信を持って求人に応募できます。",
    primaryCta: "履歴書を作成する",
    secondaryCta: "履歴書をアップロード",
    stats: ["作成された履歴書 100万件以上", "ユーザー評価 4.8/5", "ATSに対応"],
    underlineAlt: "装飾用の下線",
    imageAlt: "プロフェッショナルな履歴書のプレビューを表示するResume Builderアプリ",
  },
  definition: {
    eyebrow: "Resume Builderとは",
    headingBefore: "履歴書作成ツールとは",
    headingHighlight: "何ですか？",
    body: "履歴書作成ツールは、職務経験、学歴、スキルを整理し、見やすくプロフェッショナルな履歴書にまとめるためのガイド付きツールです。Resume Builderでは、手順に沿った入力ガイドとカスタマイズ可能なATS対応テンプレートを利用できるため、各項目を自分で細かく書式設定しなくても、整った応募書類を作成できます。",
  },
  templates: {
    badge: "履歴書テンプレート",
    headingBefore: "プロフェッショナルな",
    headingHighlight: "テンプレートから選択",
    intro:
      "経験をわかりやすく伝える、すっきりとしたモダンなレイアウトを選び、応募先に合わせてカスタマイズできます。",
    imageAlts: [
      "Richard Morrisonのプロフェッショナルな履歴書テンプレート",
      "Lisa Eisenhowerのプロフェッショナルな履歴書テンプレート",
      "Jessica Morrisonのプロフェッショナルな履歴書テンプレート",
      "Angela Thomsonのプロフェッショナルな履歴書テンプレート",
      "Christinaのプロフェッショナルな履歴書テンプレート",
    ],
    show: "表示",
    previous: "前のテンプレート",
    next: "次のテンプレート",
    goTo: "テンプレートへ移動",
    cta: "すべての履歴書テンプレートを見る",
  },
  howItWorks: {
    badge: "使い方",
    headingBefore: "履歴書を作成する",
    headingHighlight: "簡単3ステップ",
    intro:
      "職務経験を入力し、プロ仕様のテンプレートを選んで、次のキャリアに向けた履歴書をダウンロードしましょう。",
    steps: [
      {
        ...howItWorksSteps[0],
        step: "ステップ1",
        title: "情報を入力",
        text: "基本情報、職務経験、学歴、スキルを入力します。フォームに沿って各項目を簡単に記入できます。",
        alt: "ステップのプレビュー：履歴書の情報を入力",
      },
      {
        ...howItWorksSteps[1],
        step: "ステップ2",
        title: "テンプレートを選択",
        text: "ATSに対応したモダンなテンプレートを選び、いつでもデザインを変更できます。",
        alt: "ステップのプレビュー：履歴書テンプレートを選択",
      },
      {
        ...howItWorksSteps[2],
        step: "ステップ3",
        title: "ダウンロードして共有",
        text: "履歴書をPDFでダウンロードするか、採用担当者に直接共有できます。",
        alt: "ステップのプレビュー：履歴書をダウンロードして共有",
      },
    ],
  },
  benefits: {
    eyebrow: "機能とメリット",
    headingBefore: "プロ仕様の履歴書作成ツールで",
    headingHighlight: "より良い履歴書を",
    intro:
      "文章作成、デザイン、カスタマイズ、ダウンロードを効率化するツールで、応募に使える履歴書をすばやく作成できます。",
    items: [
      {
        title: "ATSに対応した履歴書構成",
        text: "明確な項目とプロ仕様のレイアウトで、採用担当者や応募者追跡システムが職務経験を読み取りやすくなります。",
      },
      {
        title: "プロフェッショナルな履歴書テンプレート",
        text: "モダンなテンプレートを選び、フォントや余白、ページ構成を何時間も調整せずに履歴書をカスタマイズできます。",
      },
      {
        title: "ガイド付きの履歴書作成",
        text: "職務経歴、学歴、スキル、連絡先を簡単なガイドに沿って入力できるため、大切な情報を漏らしません。",
      },
      {
        title: "PDFのダウンロードと共有が簡単",
        text: "完成した履歴書を確認し、整ったPDFをダウンロードして、応募の準備ができたら企業に共有できます。",
      },
    ],
  },
  about: {
    badge: "アプリについて",
    headingBefore: "履歴書テンプレートアプリ",
    headingHighlight: "について",
    intro:
      "プロフェッショナルな履歴書を作成し、スキルをアピールして、次のキャリアに備えましょう。",
    imageAlt: "プロフェッショナルな履歴書テンプレートを備えたResume Builderアプリ",
    cardHeading: "応募に使える履歴書を数分で作成",
    body: "すぐに使えるテンプレート、簡単なカスタマイズ、わかりやすいステップ形式のガイドで、ATSに対応したプロフェッショナルな履歴書を作成できます。自信を持って求人に応募しましょう。",
    platform: "プラットフォームを選択",
    cta: "アプリを入手",
    availability:
      "iOSで利用できます。無料でダウンロードでき、アプリ内課金も利用できます。",
  },
  testimonials: {
    headingBefore: "世界中の求職者に",
    headingAfter: "選ばれています",
    intro:
      "Resume Builderでプロフェッショナルな履歴書を作成し、新しいキャリアの機会に備える方法をご紹介します。",
    items: [
      {
        name: "Alex M.",
        rating: 5,
        text: "履歴書の作成はとても簡単でした。プロ仕様のテンプレートを選び、情報を入力すると、数分でダウンロードできました。",
      },
      {
        name: "Sophia",
        rating: 5,
        text: "カスタマイズが簡単で気に入っています。経験を整理してスキルをアピールし、見栄えの良い履歴書を作成できました。",
      },
      {
        name: "Liam",
        rating: 5,
        text: "テンプレートは見やすくプロフェッショナルです。手順もスムーズで、自信を持って企業に履歴書を共有できるようになりました。",
      },
    ],
  },
  faq: {
    badge: "よくある質問",
    headingBefore: "Resume Builder",
    headingHighlight: "についてのよくある質問",
    intro:
      "プロフェッショナルな履歴書の作成、カスタマイズ、ダウンロードに関するよくある質問にお答えします。",
    items: [
      {
        question: "履歴書作成ツールとは何ですか？",
        answer:
          "履歴書作成ツールは、既成テンプレートやカスタマイズ可能な項目、便利な入力ガイドを使ってプロフェッショナルな履歴書を作成するためのツールです。",
      },
      {
        question: "Resume Builderはどのように使いますか？",
        answer:
          "連絡先、職務経験、学歴、スキルを入力し、テンプレートを選んでから、完成した履歴書を確認してダウンロードします。",
      },
      {
        question: "Resume Builderにはプロ仕様のテンプレートがありますか？",
        answer:
          "はい。見やすくプロフェッショナルなテンプレートから選び、経験や好みに合わせて内容をカスタマイズできます。",
      },
      {
        question: "ATSに対応した履歴書を作成できますか？",
        answer:
          "はい。入力ガイドと明確なテンプレート構成により、採用担当者やATSが読み取りやすい履歴書を作成できます。",
      },
      {
        question: "履歴書をダウンロードして共有できますか？",
        answer:
          "履歴書が完成したら保存してPDFでダウンロードし、求人への応募時に共有できます。",
      },
    ],
  },
  contact: {
    badge: "お問い合わせ",
    headingBefore: "Resume Builderへの",
    headingHighlight: "お問い合わせ",
    intro:
      "ご質問、ご意見、ご不明な点がございましたら、お気軽にご連絡ください。できるだけ早く返信いたします。",
    sendHeading: "メッセージを送信",
    sentHeading: "メッセージを送信しました",
    thanks: "お問い合わせありがとうございます。",
    sentVia: "メッセージはResume Builderのウェブサイトから送信されました。",
    teamReply: "担当チームよりできるだけ早くご連絡いたします。",
    fields: {
      firstName: "名",
      lastName: "姓",
      email: "メールアドレス",
      subject: "件名",
      support: "サポート",
      feedback: "ご意見",
      partnership: "パートナーシップ",
      other: "その他",
      message: "メッセージ",
      code: "コード",
    },
    securityCheck: "セキュリティ確認",
    captchaAlt: "英字と数字を含む6文字のCAPTCHAコード",
    captchaInput: "CAPTCHAコードを入力",
    refreshCaptcha: "CAPTCHAを更新",
    newCode: "新しいセキュリティコードを取得",
    loading: "読み込み中…",
    unavailable: "利用できません",
    sending: "送信中…",
    send: "メッセージを送信",
    loadError: "セキュリティ確認を読み込めませんでした。もう一度お試しください。",
    sendError: "メッセージを送信できませんでした。もう一度お試しください。",
    captchaError: "新しいセキュリティコードをお試しください。",
    sentFallback: "メッセージを送信しました。",
  },
  footer: {
    heading: "Resume Builderアプリをダウンロード",
    intro:
      "プロ仕様のデザインガイドで履歴書を作成。テンプレートを選び、内容を編集して、どこでも整った履歴書を作成できます。",
    home: "ホーム",
    blog: "ブログ",
    privacy: "プライバシーポリシー",
    terms: "利用規約",
    contact: "お問い合わせ",
    copyright:
      "© 2026 Resume Builder。Devsrank Pvt. Ltd.が心を込めて制作しました。無断転載を禁じます。",
  },
  loading: {
    templates: "履歴書テンプレート",
    testimonials: "利用者の声",
    faq: "よくある質問",
    contact: "お問い合わせフォーム",
    prefix: "読み込み中",
  },
};

const mx = {
  metadata: {
    title: "Crea un currículum profesional en minutos | Resume Builder",
    description:
      "Crea un currículum profesional compatible con sistemas ATS con Resume Builder. Elige plantillas profesionales y descarga tu PDF fácilmente para postularte con confianza.",
    imageAlt: "Resume Builder: crea un currículum profesional que destaque",
  },
  nav: {
    home: "Inicio",
    features: "Funciones",
    templates: "Plantillas",
    faq: "Preguntas frecuentes",
    blog: "Blog",
    about: "Acerca de",
    download: "Descargar la app",
    downloadLabel: "Descargar la aplicación Resume Builder",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    logoAlt: "Logotipo de Resume Builder",
  },
  hero: {
    trustedBefore: "La confianza de",
    trustedAfter: "personas que buscan empleo",
    keyword: "Resume Builder",
    headline: "Crea un currículum que destaque en pocos minutos",
    intro:
      "Resume Builder te ayuda a crear un currículum profesional compatible con sistemas ATS, elegir plantillas modernas y postularte con confianza.",
    primaryCta: "Crear mi currículum",
    secondaryCta: "Subir mi currículum",
    stats: ["Más de 1 millón de currículums creados", "Calificación de 4.8/5", "Compatible con ATS"],
    underlineAlt: "Subrayado decorativo",
    imageAlt: "Aplicación Resume Builder con la vista previa de un currículum profesional",
  },
  definition: {
    eyebrow: "Conoce Resume Builder",
    headingBefore: "¿Qué es un",
    headingHighlight: "creador de currículums?",
    body: "Un creador de currículums es una herramienta guiada que organiza tu experiencia laboral, estudios y habilidades en un documento claro y profesional. Resume Builder combina instrucciones paso a paso con plantillas personalizables compatibles con sistemas ATS para ayudarte a preparar una solicitud bien presentada sin tener que dar formato a cada sección por tu cuenta.",
  },
  templates: {
    badge: "Plantillas de currículum",
    headingBefore: "Elige entre plantillas",
    headingHighlight: "profesionales",
    intro:
      "Elige un diseño moderno y claro que presente tu experiencia y personalízalo para cada solicitud.",
    imageAlts: [
      "Plantilla profesional de currículum de Richard Morrison",
      "Plantilla profesional de currículum de Lisa Eisenhower",
      "Plantilla profesional de currículum de Jessica Morrison",
      "Plantilla profesional de currículum de Angela Thomson",
      "Plantilla profesional de currículum de Christina",
    ],
    show: "Mostrar",
    previous: "Plantilla anterior",
    next: "Siguiente plantilla",
    goTo: "Ir a la plantilla",
    cta: "Ver todas las plantillas de currículum",
  },
  howItWorks: {
    badge: "Cómo funciona",
    headingBefore: "Crea tu currículum en",
    headingHighlight: "3 sencillos pasos",
    intro:
      "Agrega tu experiencia, elige una plantilla profesional y descarga un currículum listo para tu próxima oportunidad.",
    steps: [
      {
        ...howItWorksSteps[0],
        step: "Paso 1",
        title: "Agrega tus datos",
        text: "Incluye tus datos personales, experiencia laboral, estudios y habilidades. El formulario te guía en cada sección.",
        alt: "Vista previa del paso: agrega tus datos",
      },
      {
        ...howItWorksSteps[1],
        step: "Paso 2",
        title: "Elige una plantilla",
        text: "Elige una plantilla moderna compatible con sistemas ATS y cambia el diseño cuando quieras.",
        alt: "Vista previa del paso: elige una plantilla de currículum",
      },
      {
        ...howItWorksSteps[2],
        step: "Paso 3",
        title: "Descarga y comparte",
        text: "Descarga tu currículum en PDF o compártelo directamente con reclutadores.",
        alt: "Vista previa del paso: descarga y comparte el currículum",
      },
    ],
  },
  benefits: {
    eyebrow: "Funciones y beneficios",
    headingBefore: "Mejora tu currículum con un",
    headingHighlight: "creador profesional",
    intro:
      "Prepara más rápido un currículum para postularte con herramientas que simplifican la redacción, el diseño, la personalización y la descarga.",
    items: [
      {
        title: "Estructura compatible con sistemas ATS",
        text: "Las secciones claras y los diseños profesionales facilitan que reclutadores y sistemas de seguimiento de candidatos lean tu experiencia.",
      },
      {
        title: "Plantillas profesionales de currículum",
        text: "Elige una plantilla moderna y personaliza tu currículum sin pasar horas ajustando fuentes, espacios o páginas.",
      },
      {
        title: "Creación guiada de currículums",
        text: "Las instrucciones sencillas te ayudan a incluir experiencia laboral, estudios, habilidades y datos de contacto sin omitir información importante.",
      },
      {
        title: "Descarga y comparte PDF fácilmente",
        text: "Revisa tu currículum, descarga un PDF bien presentado y compártelo con empresas cuando estés listo para postularte.",
      },
    ],
  },
  about: {
    badge: "Acerca de la app",
    headingBefore: "Acerca de la app de",
    headingHighlight: "plantillas de currículum",
    intro:
      "Crea un currículum profesional, destaca tus habilidades y prepárate para tu próxima oportunidad laboral.",
    imageAlt: "Aplicación Resume Builder con plantillas profesionales de currículum",
    cardHeading: "Prepara tu currículum para postularte en minutos",
    body: "Nuestra aplicación te ayuda a crear un currículum profesional compatible con sistemas ATS mediante plantillas listas para usar, personalización sencilla y un proceso claro paso a paso, para que te postules con confianza.",
    platform: "Elige tu plataforma",
    cta: "Obtén la app",
    availability:
      "Disponible para iOS. Descarga gratuita; hay compras opcionales dentro de la app.",
  },
  testimonials: {
    headingBefore: "La confianza de",
    headingAfter: "personas que buscan empleo en todo el mundo",
    intro:
      "Conoce cómo las personas usan Resume Builder para crear currículums profesionales y prepararse para nuevas oportunidades laborales.",
    items: [
      {
        name: "Alex M.",
        rating: 5,
        text: "Crear mi currículum fue muy fácil. Elegí una plantilla profesional, agregué mis datos y descargué el documento en unos minutos.",
      },
      {
        name: "Sophia",
        rating: 5,
        text: "Me encanta lo sencillo que es personalizarlo. Organicé mi experiencia, destaqué mis habilidades y creé un currículum muy profesional.",
      },
      {
        name: "Liam",
        rating: 5,
        text: "Las plantillas se ven claras y profesionales. Todo el proceso fue sencillo y ahora comparto mi currículum con las empresas con confianza.",
      },
    ],
  },
  faq: {
    badge: "Preguntas frecuentes",
    headingBefore: "Resume Builder",
    headingHighlight: ": preguntas frecuentes",
    intro:
      "Respuestas a preguntas comunes sobre cómo crear, personalizar y descargar un currículum profesional.",
    items: [
      {
        question: "¿Qué es un creador de currículums?",
        answer:
          "Es una herramienta guiada que te ayuda a crear un currículum profesional con plantillas listas para usar, secciones personalizables y sugerencias útiles.",
      },
      {
        question: "¿Cómo funciona Resume Builder?",
        answer:
          "Agrega tus datos de contacto, experiencia, estudios y habilidades; elige una plantilla y después revisa y descarga tu currículum.",
      },
      {
        question: "¿Resume Builder ofrece plantillas profesionales?",
        answer:
          "Sí. Puedes elegir entre plantillas claras y profesionales y adaptar el contenido a tu experiencia y estilo.",
      },
      {
        question: "¿Puedo crear un currículum compatible con sistemas ATS?",
        answer:
          "Sí. Las secciones guiadas y la estructura clara de las plantillas te ayudan a crear un currículum fácil de leer para reclutadores y sistemas ATS.",
      },
      {
        question: "¿Puedo descargar y compartir mi currículum?",
        answer:
          "Cuando termines tu currículum, puedes guardarlo, descargarlo en PDF y compartirlo al postularte a una vacante.",
      },
    ],
  },
  contact: {
    badge: "Contáctanos",
    headingBefore: "Ponte en contacto con",
    headingHighlight: "Resume Builder",
    intro:
      "¿Tienes una pregunta, un comentario o necesitas ayuda? Estamos aquí para apoyarte. Escríbenos y te responderemos pronto.",
    sendHeading: "Envíanos un mensaje",
    sentHeading: "Mensaje enviado correctamente",
    thanks: "¡Gracias por escribirnos!",
    sentVia: "Tu mensaje se envió desde el sitio web de Resume Builder.",
    teamReply: "Nuestro equipo te responderá lo antes posible.",
    fields: {
      firstName: "Nombre",
      lastName: "Apellido",
      email: "Correo electrónico",
      subject: "Asunto",
      support: "Soporte",
      feedback: "Comentarios",
      partnership: "Colaboración",
      other: "Otro",
      message: "Tu mensaje",
      code: "Código",
    },
    securityCheck: "Verificación de seguridad",
    captchaAlt: "Código CAPTCHA de seis letras y números",
    captchaInput: "Escribe el código CAPTCHA",
    refreshCaptcha: "Actualizar CAPTCHA",
    newCode: "Obtener un nuevo código de seguridad",
    loading: "Cargando…",
    unavailable: "No disponible",
    sending: "Enviando…",
    send: "Enviar mensaje",
    loadError: "No se pudo cargar la verificación de seguridad. Inténtalo de nuevo.",
    sendError: "No se pudo enviar tu mensaje. Inténtalo de nuevo.",
    captchaError: "Prueba con un nuevo código de seguridad.",
    sentFallback: "Tu mensaje se envió correctamente.",
  },
  footer: {
    heading: "Descarga la aplicación Resume Builder",
    intro:
      "Crea tu currículum con orientación de diseño profesional. Explora plantillas, edita el contenido y prepara un documento bien presentado donde estés.",
    home: "Inicio",
    blog: "Blog",
    privacy: "Aviso de privacidad",
    terms: "Términos y condiciones",
    contact: "Contacto",
    copyright:
      "© 2026 Resume Builder. Creado con dedicación por Devsrank Pvt. Ltd. Todos los derechos reservados.",
  },
  loading: {
    templates: "Plantillas de currículum",
    testimonials: "Opiniones",
    faq: "Preguntas frecuentes",
    contact: "Formulario de contacto",
    prefix: "Cargando",
  },
};

const vn = {
  metadata: {
    title: "Tạo CV chuyên nghiệp chỉ trong vài phút | Resume Builder",
    description:
      "Tạo CV chuyên nghiệp thân thiện với hệ thống ATS cùng Resume Builder. Chọn mẫu CV đẹp, tải PDF dễ dàng và tự tin ứng tuyển ngay hôm nay.",
    imageAlt: "Resume Builder — tạo CV chuyên nghiệp nổi bật",
  },
  nav: {
    home: "Trang chủ",
    features: "Tính năng",
    templates: "Mẫu CV",
    faq: "Câu hỏi thường gặp",
    blog: "Blog",
    about: "Giới thiệu",
    download: "Tải ứng dụng",
    downloadLabel: "Tải ứng dụng Resume Builder",
    openMenu: "Mở menu",
    closeMenu: "Đóng menu",
    logoAlt: "Logo Resume Builder",
  },
  hero: {
    trustedBefore: "Được",
    trustedAfter: "người tìm việc tin dùng",
    keyword: "Resume Builder",
    headline: "Tạo CV giúp bạn nổi bật chỉ trong vài phút",
    intro:
      "Resume Builder giúp bạn tạo CV chuyên nghiệp thân thiện với hệ thống ATS, chọn mẫu hiện đại và tự tin ứng tuyển công việc phù hợp.",
    primaryCta: "Tạo CV ngay",
    secondaryCta: "Tải CV của tôi lên",
    stats: ["Hơn 1 triệu CV đã tạo", "Đánh giá 4,8/5", "Thân thiện với ATS"],
    underlineAlt: "Đường gạch chân trang trí",
    imageAlt: "Ứng dụng Resume Builder hiển thị bản xem trước CV chuyên nghiệp",
  },
  definition: {
    eyebrow: "Resume Builder là gì?",
    headingBefore: "Trình tạo CV",
    headingHighlight: " là gì?",
    body: "Trình tạo CV là công cụ hướng dẫn bạn sắp xếp kinh nghiệm làm việc, học vấn và kỹ năng thành một bản CV rõ ràng, chuyên nghiệp. Resume Builder kết hợp các gợi ý từng bước với mẫu CV có thể tùy chỉnh và thân thiện với hệ thống ATS, giúp bạn hoàn thiện hồ sơ ứng tuyển mà không phải tự định dạng từng mục.",
  },
  templates: {
    badge: "Mẫu CV",
    headingBefore: "Chọn mẫu CV",
    headingHighlight: "chuyên nghiệp",
    intro:
      "Chọn bố cục hiện đại, rõ ràng để thể hiện kinh nghiệm và tùy chỉnh cho từng vị trí ứng tuyển.",
    imageAlts: [
      "Mẫu CV chuyên nghiệp của Richard Morrison",
      "Mẫu CV chuyên nghiệp của Lisa Eisenhower",
      "Mẫu CV chuyên nghiệp của Jessica Morrison",
      "Mẫu CV chuyên nghiệp của Angela Thomson",
      "Mẫu CV chuyên nghiệp của Christina",
    ],
    show: "Hiển thị",
    previous: "Mẫu trước",
    next: "Mẫu tiếp theo",
    goTo: "Đi đến mẫu",
    cta: "Xem tất cả mẫu CV",
  },
  howItWorks: {
    badge: "Cách sử dụng",
    headingBefore: "Tạo CV với",
    headingHighlight: "3 bước đơn giản",
    intro:
      "Thêm kinh nghiệm, chọn mẫu CV chuyên nghiệp và tải xuống hồ sơ chỉn chu để sẵn sàng cho cơ hội tiếp theo.",
    steps: [
      {
        ...howItWorksSteps[0],
        step: "Bước 1",
        title: "Thêm thông tin",
        text: "Điền thông tin cá nhân, kinh nghiệm làm việc, học vấn và kỹ năng. Biểu mẫu sẽ hướng dẫn bạn qua từng mục.",
        alt: "Xem trước bước thêm thông tin CV",
      },
      {
        ...howItWorksSteps[1],
        step: "Bước 2",
        title: "Chọn mẫu CV",
        text: "Chọn mẫu hiện đại thân thiện với hệ thống ATS và thay đổi thiết kế bất cứ lúc nào.",
        alt: "Xem trước bước chọn mẫu CV",
      },
      {
        ...howItWorksSteps[2],
        step: "Bước 3",
        title: "Tải xuống và chia sẻ",
        text: "Tải CV dưới dạng PDF hoặc chia sẻ trực tiếp với nhà tuyển dụng.",
        alt: "Xem trước bước tải xuống và chia sẻ CV",
      },
    ],
  },
  benefits: {
    eyebrow: "Tính năng và lợi ích",
    headingBefore: "Nâng cấp CV với",
    headingHighlight: "công cụ chuyên nghiệp",
    intro:
      "Tạo CV sẵn sàng ứng tuyển nhanh hơn với các công cụ giúp đơn giản hóa việc viết, thiết kế, tùy chỉnh và tải xuống.",
    items: [
      {
        title: "Cấu trúc CV thân thiện với ATS",
        text: "Các mục rõ ràng và bố cục chuyên nghiệp giúp nhà tuyển dụng và hệ thống theo dõi ứng viên dễ đọc kinh nghiệm của bạn.",
      },
      {
        title: "Mẫu CV chuyên nghiệp",
        text: "Chọn mẫu hiện đại và tùy chỉnh CV mà không mất hàng giờ chỉnh phông chữ, khoảng cách hay bố cục trang.",
      },
      {
        title: "Tạo CV theo hướng dẫn",
        text: "Gợi ý đơn giản giúp bạn điền kinh nghiệm làm việc, học vấn, kỹ năng và thông tin liên hệ để không bỏ sót nội dung quan trọng.",
      },
      {
        title: "Dễ dàng tải và chia sẻ PDF",
        text: "Xem lại CV hoàn chỉnh, tải xuống bản PDF chỉn chu và chia sẻ với nhà tuyển dụng khi bạn sẵn sàng ứng tuyển.",
      },
    ],
  },
  about: {
    badge: "Về ứng dụng",
    headingBefore: "Về ứng dụng",
    headingHighlight: "mẫu CV",
    intro:
      "Tạo CV chuyên nghiệp, làm nổi bật kỹ năng và sẵn sàng cho cơ hội nghề nghiệp tiếp theo.",
    imageAlt: "Ứng dụng Resume Builder với các mẫu CV chuyên nghiệp",
    cardHeading: "Hoàn thiện CV ứng tuyển chỉ trong vài phút",
    body: "Ứng dụng giúp bạn tạo CV chuyên nghiệp thân thiện với ATS bằng các mẫu có sẵn, tùy chỉnh dễ dàng và quy trình hướng dẫn từng bước, để bạn tự tin ứng tuyển công việc.",
    platform: "Chọn nền tảng",
    cta: "Tải ứng dụng",
    availability:
      "Có trên iOS. Tải miễn phí; có các giao dịch mua tùy chọn trong ứng dụng.",
  },
  testimonials: {
    headingBefore: "Được",
    headingAfter: "người tìm việc trên toàn thế giới tin dùng",
    intro:
      "Khám phá cách người tìm việc dùng Resume Builder để tạo CV chuyên nghiệp và chuẩn bị cho cơ hội nghề nghiệp mới.",
    items: [
      {
        name: "Alex M.",
        rating: 5,
        text: "Tạo CV thật dễ dàng. Tôi chọn một mẫu chuyên nghiệp, thêm thông tin và tải CV xuống chỉ trong vài phút.",
      },
      {
        name: "Sophia",
        rating: 5,
        text: "Tôi rất thích việc tùy chỉnh đơn giản. Tôi có thể sắp xếp kinh nghiệm, làm nổi bật kỹ năng và tạo một CV trông thật chuyên nghiệp.",
      },
      {
        name: "Liam",
        rating: 5,
        text: "Các mẫu CV rõ ràng và chuyên nghiệp. Quy trình rất thuận tiện, giờ tôi tự tin chia sẻ CV với nhà tuyển dụng.",
      },
    ],
  },
  faq: {
    badge: "Câu hỏi thường gặp",
    headingBefore: "Resume Builder",
    headingHighlight: ": câu hỏi thường gặp",
    intro:
      "Giải đáp các câu hỏi phổ biến về cách tạo, tùy chỉnh và tải xuống CV chuyên nghiệp.",
    items: [
      {
        question: "Trình tạo CV là gì?",
        answer:
          "Đây là công cụ hướng dẫn bạn tạo CV chuyên nghiệp bằng mẫu có sẵn, các mục có thể tùy chỉnh và gợi ý hữu ích.",
      },
      {
        question: "Resume Builder hoạt động như thế nào?",
        answer:
          "Thêm thông tin liên hệ, kinh nghiệm, học vấn và kỹ năng, chọn mẫu, sau đó xem lại và tải CV hoàn chỉnh.",
      },
      {
        question: "Resume Builder có mẫu CV chuyên nghiệp không?",
        answer:
          "Có. Bạn có thể chọn mẫu CV rõ ràng, chuyên nghiệp và tùy chỉnh nội dung theo kinh nghiệm cũng như phong cách của mình.",
      },
      {
        question: "Tôi có thể tạo CV thân thiện với ATS không?",
        answer:
          "Có. Các mục được hướng dẫn và cấu trúc mẫu rõ ràng giúp tạo CV dễ đọc cho nhà tuyển dụng và hệ thống ATS.",
      },
      {
        question: "Tôi có thể tải xuống và chia sẻ CV không?",
        answer:
          "Khi hoàn tất, bạn có thể lưu CV, tải xuống dưới dạng PDF và chia sẻ khi ứng tuyển.",
      },
    ],
  },
  contact: {
    badge: "Liên hệ",
    headingBefore: "Liên hệ với",
    headingHighlight: "Resume Builder",
    intro:
      "Bạn có câu hỏi, góp ý hay cần hỗ trợ? Chúng tôi luôn sẵn sàng giúp đỡ. Hãy gửi lời nhắn, chúng tôi sẽ phản hồi sớm.",
    sendHeading: "Gửi tin nhắn",
    sentHeading: "Đã gửi tin nhắn thành công",
    thanks: "Cảm ơn bạn đã liên hệ!",
    sentVia: "Tin nhắn của bạn đã được gửi qua trang web Resume Builder.",
    teamReply: "Đội ngũ của chúng tôi sẽ phản hồi sớm nhất có thể.",
    fields: {
      firstName: "Tên",
      lastName: "Họ",
      email: "Địa chỉ email",
      subject: "Chủ đề",
      support: "Hỗ trợ",
      feedback: "Góp ý",
      partnership: "Hợp tác",
      other: "Khác",
      message: "Tin nhắn của bạn",
      code: "Mã",
    },
    securityCheck: "Xác minh bảo mật",
    captchaAlt: "Mã CAPTCHA gồm sáu chữ cái và chữ số",
    captchaInput: "Nhập mã CAPTCHA",
    refreshCaptcha: "Làm mới CAPTCHA",
    newCode: "Lấy mã bảo mật mới",
    loading: "Đang tải…",
    unavailable: "Không khả dụng",
    sending: "Đang gửi…",
    send: "Gửi tin nhắn",
    loadError: "Không thể tải bước xác minh bảo mật. Vui lòng thử lại.",
    sendError: "Không thể gửi tin nhắn. Vui lòng thử lại.",
    captchaError: "Vui lòng thử mã bảo mật mới.",
    sentFallback: "Tin nhắn của bạn đã được gửi.",
  },
  footer: {
    heading: "Tải ứng dụng Resume Builder",
    intro:
      "Tạo CV với hướng dẫn thiết kế chuyên nghiệp. Khám phá mẫu, chỉnh sửa nội dung và hoàn thiện CV chỉn chu ở bất cứ đâu.",
    home: "Trang chủ",
    blog: "Blog",
    privacy: "Chính sách quyền riêng tư",
    terms: "Điều khoản và điều kiện",
    contact: "Liên hệ",
    copyright:
      "© 2026 Resume Builder. Được phát triển tận tâm bởi Devsrank Pvt. Ltd. Bảo lưu mọi quyền.",
  },
  loading: {
    templates: "Mẫu CV",
    testimonials: "Đánh giá",
    faq: "Câu hỏi thường gặp",
    contact: "Biểu mẫu liên hệ",
    prefix: "Đang tải",
  },
};

const it = {
  metadata: {
    title: "Crea un CV professionale in pochi minuti | Resume Builder",
    description:
      "Crea un CV professionale compatibile con i sistemi ATS con Resume Builder. Scegli modelli professionali e scarica facilmente il PDF per candidarti con sicurezza.",
    imageAlt: "Resume Builder: crea un CV professionale che si distingue",
  },
  nav: {
    home: "Home",
    features: "Funzionalità",
    templates: "Modelli",
    faq: "Domande frequenti",
    blog: "Blog",
    about: "Chi siamo",
    download: "Scarica l’app",
    downloadLabel: "Scarica l’app Resume Builder",
    openMenu: "Apri il menu",
    closeMenu: "Chiudi il menu",
    logoAlt: "Logo di Resume Builder",
  },
  hero: {
    trustedBefore: "Scelto da",
    trustedAfter: "chi cerca lavoro",
    keyword: "Resume Builder",
    headline: "Crea un CV efficace in pochi minuti",
    intro:
      "Resume Builder ti aiuta a creare un CV professionale compatibile con i sistemi ATS, scegliere modelli moderni e candidarti con sicurezza.",
    primaryCta: "Crea il mio CV",
    secondaryCta: "Carica il mio CV",
    stats: ["Oltre 1 milione di CV creati", "Valutazione utenti: 4,8/5", "Compatibile con ATS"],
    underlineAlt: "Sottolineatura decorativa",
    imageAlt: "App Resume Builder con l’anteprima di un CV professionale",
  },
  definition: {
    eyebrow: "Cos’è Resume Builder",
    headingBefore: "Cos’è un",
    headingHighlight: "creatore di CV?",
    body: "Un creatore di CV è uno strumento guidato che organizza esperienze professionali, formazione e competenze in un documento chiaro e professionale. Resume Builder combina indicazioni passo passo e modelli personalizzabili compatibili con i sistemi ATS, così puoi preparare una candidatura curata senza dover formattare ogni sezione da zero.",
  },
  templates: {
    badge: "Modelli di CV",
    headingBefore: "Scegli tra modelli",
    headingHighlight: "professionali",
    intro:
      "Scegli un layout moderno e ordinato che valorizzi la tua esperienza e personalizzalo per ogni candidatura.",
    imageAlts: [
      "Modello professionale di CV di Richard Morrison",
      "Modello professionale di CV di Lisa Eisenhower",
      "Modello professionale di CV di Jessica Morrison",
      "Modello professionale di CV di Angela Thomson",
      "Modello professionale di CV di Christina",
    ],
    show: "Mostra",
    previous: "Modello precedente",
    next: "Modello successivo",
    goTo: "Vai al modello",
    cta: "Scopri tutti i modelli di CV",
  },
  howItWorks: {
    badge: "Come funziona",
    headingBefore: "Crea il tuo CV in",
    headingHighlight: "3 semplici passaggi",
    intro:
      "Aggiungi la tua esperienza, scegli un modello professionale e scarica un CV curato, pronto per la prossima opportunità.",
    steps: [
      {
        ...howItWorksSteps[0],
        step: "Passaggio 1",
        title: "Aggiungi i tuoi dati",
        text: "Inserisci i dati personali, le esperienze professionali, la formazione e le competenze. Il modulo ti guida in ogni sezione.",
        alt: "Anteprima del passaggio: aggiungi i tuoi dati",
      },
      {
        ...howItWorksSteps[1],
        step: "Passaggio 2",
        title: "Scegli un modello",
        text: "Scegli un modello moderno compatibile con i sistemi ATS e cambia design quando vuoi.",
        alt: "Anteprima del passaggio: scegli un modello di CV",
      },
      {
        ...howItWorksSteps[2],
        step: "Passaggio 3",
        title: "Scarica e condividi",
        text: "Scarica il CV in PDF o condividilo direttamente con i recruiter.",
        alt: "Anteprima del passaggio: scarica e condividi il CV",
      },
    ],
  },
  benefits: {
    eyebrow: "Funzionalità e vantaggi",
    headingBefore: "Migliora il tuo CV con un",
    headingHighlight: "creatore professionale",
    intro:
      "Prepara più rapidamente un CV pronto per candidarti con strumenti che semplificano scrittura, design, personalizzazione e download.",
    items: [
      {
        title: "Struttura del CV compatibile con ATS",
        text: "Sezioni chiare e layout professionali aiutano recruiter e sistemi di tracciamento delle candidature a leggere facilmente la tua esperienza.",
      },
      {
        title: "Modelli professionali per il CV",
        text: "Scegli un modello moderno e personalizza il CV senza passare ore a regolare caratteri, spaziature o impaginazione.",
      },
      {
        title: "Creazione guidata del CV",
        text: "Indicazioni semplici ti aiutano a inserire esperienze, formazione, competenze e contatti senza tralasciare informazioni importanti.",
      },
      {
        title: "Scarica e condividi facilmente il PDF",
        text: "Rivedi il CV completato, scarica un PDF curato e condividilo con le aziende quando sei pronto a candidarti.",
      },
    ],
  },
  about: {
    badge: "Informazioni sull’app",
    headingBefore: "Scopri l’app con",
    headingHighlight: "modelli per il CV",
    intro:
      "Crea un CV professionale, valorizza le tue competenze e preparati alla prossima opportunità di carriera.",
    imageAlt: "App Resume Builder con modelli professionali per il CV",
    cardHeading: "Prepara il CV per candidarti in pochi minuti",
    body: "La nostra app ti aiuta a creare un CV professionale compatibile con i sistemi ATS grazie a modelli pronti all’uso, semplici opzioni di personalizzazione e un percorso guidato passo passo, così puoi candidarti con sicurezza.",
    platform: "Scegli la tua piattaforma",
    cta: "Scarica l’app",
    availability:
      "Disponibile per iOS. Download gratuito; sono disponibili acquisti in-app facoltativi.",
  },
  testimonials: {
    headingBefore: "Scelto",
    headingAfter: "da chi cerca lavoro in tutto il mondo",
    intro:
      "Scopri come chi cerca lavoro usa Resume Builder per creare CV professionali e prepararsi a nuove opportunità.",
    items: [
      {
        name: "Alex M.",
        rating: 5,
        text: "Creare il mio CV è stato semplicissimo. Ho scelto un modello professionale, inserito i miei dati e scaricato il documento in pochi minuti.",
      },
      {
        name: "Sophia",
        rating: 5,
        text: "Mi piace quanto sia facile personalizzarlo. Ho organizzato la mia esperienza, messo in risalto le competenze e creato un CV professionale.",
      },
      {
        name: "Liam",
        rating: 5,
        text: "I modelli sono chiari e professionali. Il processo è stato semplice e ora condivido il mio CV con le aziende con sicurezza.",
      },
    ],
  },
  faq: {
    badge: "Domande frequenti",
    headingBefore: "Resume Builder",
    headingHighlight: ": domande frequenti",
    intro:
      "Risposte alle domande più comuni su come creare, personalizzare e scaricare un CV professionale.",
    items: [
      {
        question: "Che cos’è un creatore di CV?",
        answer:
          "È uno strumento guidato che ti aiuta a creare un CV professionale con modelli pronti, sezioni personalizzabili e suggerimenti utili.",
      },
      {
        question: "Come funziona Resume Builder?",
        answer:
          "Aggiungi contatti, esperienze, formazione e competenze, scegli un modello e poi rivedi e scarica il CV completo.",
      },
      {
        question: "Resume Builder offre modelli professionali?",
        answer:
          "Sì. Puoi scegliere tra modelli di CV chiari e professionali e adattare i contenuti alla tua esperienza e al tuo stile.",
      },
      {
        question: "Posso creare un CV compatibile con i sistemi ATS?",
        answer:
          "Sì. Le sezioni guidate e la struttura chiara dei modelli aiutano a creare un CV facile da leggere per recruiter e sistemi ATS.",
      },
      {
        question: "Posso scaricare e condividere il mio CV?",
        answer:
          "Quando il CV è pronto, puoi salvarlo, scaricarlo in PDF e condividerlo per candidarti alle offerte di lavoro.",
      },
    ],
  },
  contact: {
    badge: "Contattaci",
    headingBefore: "Contatta",
    headingHighlight: "Resume Builder",
    intro:
      "Hai una domanda, un suggerimento o bisogno di assistenza? Siamo qui per aiutarti. Scrivici e ti risponderemo al più presto.",
    sendHeading: "Inviaci un messaggio",
    sentHeading: "Messaggio inviato correttamente",
    thanks: "Grazie per averci contattato!",
    sentVia: "Il tuo messaggio è stato inviato tramite il sito Resume Builder.",
    teamReply: "Il nostro team ti risponderà il prima possibile.",
    fields: {
      firstName: "Nome",
      lastName: "Cognome",
      email: "Indirizzo e-mail",
      subject: "Oggetto",
      support: "Assistenza",
      feedback: "Feedback",
      partnership: "Collaborazione",
      other: "Altro",
      message: "Il tuo messaggio",
      code: "Codice",
    },
    securityCheck: "Verifica di sicurezza",
    captchaAlt: "Codice CAPTCHA di sei lettere e numeri",
    captchaInput: "Inserisci il codice CAPTCHA",
    refreshCaptcha: "Aggiorna CAPTCHA",
    newCode: "Ottieni un nuovo codice di sicurezza",
    loading: "Caricamento…",
    unavailable: "Non disponibile",
    sending: "Invio in corso…",
    send: "Invia messaggio",
    loadError: "Impossibile caricare la verifica di sicurezza. Riprova.",
    sendError: "Impossibile inviare il messaggio. Riprova.",
    captchaError: "Prova con un nuovo codice di sicurezza.",
    sentFallback: "Il tuo messaggio è stato inviato.",
  },
  footer: {
    heading: "Scarica l’app Resume Builder",
    intro:
      "Crea il tuo CV con indicazioni professionali sul design. Esplora i modelli, modifica i contenuti e prepara un documento curato ovunque ti trovi.",
    home: "Home",
    blog: "Blog",
    privacy: "Informativa sulla privacy",
    terms: "Termini e condizioni",
    contact: "Contatti",
    copyright:
      "© 2026 Resume Builder. Realizzato con cura da Devsrank Pvt. Ltd. Tutti i diritti riservati.",
  },
  loading: {
    templates: "Modelli per il CV",
    testimonials: "Testimonianze",
    faq: "Domande frequenti",
    contact: "Modulo di contatto",
    prefix: "Caricamento",
  },
};

const sa = {
  metadata: {
    title: "أنشئ سيرة ذاتية احترافية خلال دقائق | Resume Builder",
    description:
      "أنشئ سيرة ذاتية احترافية متوافقة مع أنظمة ATS باستخدام Resume Builder. اختر قالبًا احترافيًا ونزّل ملف PDF بسهولة وقدّم على الوظائف بثقة.",
    imageAlt: "Resume Builder — أنشئ سيرة ذاتية احترافية تبرز بين المتقدمين",
  },
  nav: {
    home: "الرئيسية",
    features: "المميزات",
    templates: "القوالب",
    faq: "الأسئلة الشائعة",
    blog: "المدونة",
    about: "من نحن",
    download: "تنزيل التطبيق",
    downloadLabel: "تنزيل تطبيق Resume Builder",
    openMenu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",
    logoAlt: "شعار Resume Builder",
  },
  hero: {
    trustedBefore: "موثوق من",
    trustedAfter: "الباحثين عن عمل",
    keyword: "Resume Builder",
    headline: "أنشئ سيرة ذاتية تساعدك على التميز خلال دقائق",
    intro:
      "يساعدك Resume Builder على إنشاء سيرة ذاتية احترافية متوافقة مع أنظمة ATS، واختيار قالب عصري، والتقدم إلى الوظائف بثقة.",
    primaryCta: "أنشئ سيرتي الذاتية",
    secondaryCta: "ارفع سيرتي الذاتية",
    stats: ["أكثر من مليون سيرة ذاتية", "تقييم المستخدمين 4.8 من 5", "متوافق مع ATS"],
    underlineAlt: "خط سفلي للزينة",
    imageAlt: "تطبيق Resume Builder يعرض معاينة لسيرة ذاتية احترافية",
  },
  definition: {
    eyebrow: "ما هو Resume Builder؟",
    headingBefore: "ما هو",
    headingHighlight: "منشئ السير الذاتية؟",
    body: "منشئ السير الذاتية أداة إرشادية تساعدك على تنظيم خبراتك العملية وتعليمك ومهاراتك في سيرة ذاتية واضحة واحترافية. يجمع Resume Builder بين الإرشادات خطوة بخطوة والقوالب القابلة للتخصيص والمتوافقة مع أنظمة ATS، لتتمكن من إعداد طلب توظيف أنيق دون تنسيق كل قسم بنفسك.",
  },
  templates: {
    badge: "قوالب السير الذاتية",
    headingBefore: "اختر من بين قوالب",
    headingHighlight: "احترافية",
    intro:
      "اختر تصميمًا عصريًا وواضحًا يعرض خبراتك، ثم خصصه لكل طلب توظيف.",
    imageAlts: [
      "قالب سيرة ذاتية احترافي من Richard Morrison",
      "قالب سيرة ذاتية احترافي من Lisa Eisenhower",
      "قالب سيرة ذاتية احترافي من Jessica Morrison",
      "قالب سيرة ذاتية احترافي من Angela Thomson",
      "قالب سيرة ذاتية احترافي من Christina",
    ],
    show: "عرض",
    previous: "القالب السابق",
    next: "القالب التالي",
    goTo: "انتقل إلى القالب",
    cta: "عرض جميع قوالب السير الذاتية",
  },
  howItWorks: {
    badge: "كيف يعمل",
    headingBefore: "أنشئ سيرتك الذاتية في",
    headingHighlight: "3 خطوات بسيطة",
    intro:
      "أضف خبراتك، واختر قالبًا احترافيًا، ونزّل سيرة ذاتية منسقة لتكون مستعدًا لفرصتك القادمة.",
    steps: [
      {
        ...howItWorksSteps[0],
        step: "الخطوة 1",
        title: "أضف بياناتك",
        text: "أدخل بياناتك الشخصية وخبراتك العملية وتعليمك ومهاراتك. يرشدك النموذج خلال كل قسم.",
        alt: "معاينة الخطوة: إضافة بيانات السيرة الذاتية",
      },
      {
        ...howItWorksSteps[1],
        step: "الخطوة 2",
        title: "اختر قالبًا",
        text: "اختر قالبًا عصريًا متوافقًا مع أنظمة ATS، وغيّر التصميم متى شئت.",
        alt: "معاينة الخطوة: اختيار قالب للسيرة الذاتية",
      },
      {
        ...howItWorksSteps[2],
        step: "الخطوة 3",
        title: "نزّل وشارك",
        text: "نزّل سيرتك الذاتية بصيغة PDF أو شاركها مباشرة مع مسؤولي التوظيف.",
        alt: "معاينة الخطوة: تنزيل السيرة الذاتية ومشاركتها",
      },
    ],
  },
  benefits: {
    eyebrow: "المميزات والفوائد",
    headingBefore: "طوّر سيرتك الذاتية باستخدام",
    headingHighlight: "منشئ احترافي",
    intro:
      "أنشئ سيرة ذاتية جاهزة للتقديم بسرعة أكبر باستخدام أدوات تسهّل الكتابة والتصميم والتخصيص والتنزيل.",
    items: [
      {
        title: "تنسيق سيرة ذاتية متوافق مع ATS",
        text: "تساعد الأقسام الواضحة والتصاميم الاحترافية مسؤولي التوظيف وأنظمة تتبع المتقدمين على قراءة خبراتك بسهولة.",
      },
      {
        title: "قوالب سير ذاتية احترافية",
        text: "اختر قالبًا عصريًا وخصص سيرتك الذاتية دون قضاء ساعات في تعديل الخطوط أو المسافات أو تخطيط الصفحات.",
      },
      {
        title: "إنشاء سيرة ذاتية بإرشادات واضحة",
        text: "تساعدك الإرشادات البسيطة على إدخال خبراتك وتعليمك ومهاراتك وبيانات التواصل حتى لا تفوتك معلومات مهمة.",
      },
      {
        title: "تنزيل ملف PDF ومشاركته بسهولة",
        text: "راجع سيرتك الذاتية بعد إكمالها، ونزّل ملف PDF منسقًا، وشاركه مع أصحاب العمل عندما تكون مستعدًا للتقديم.",
      },
    ],
  },
  about: {
    badge: "عن التطبيق",
    headingBefore: "عن تطبيق",
    headingHighlight: "قوالب السير الذاتية",
    intro:
      "أنشئ سيرة ذاتية احترافية، وأبرز مهاراتك، واستعد لفرصتك المهنية القادمة.",
    imageAlt: "تطبيق Resume Builder مع قوالب احترافية للسير الذاتية",
    cardHeading: "جهّز سيرتك الذاتية للتقديم خلال دقائق",
    body: "يساعدك تطبيقنا على إنشاء سيرة ذاتية احترافية متوافقة مع أنظمة ATS باستخدام قوالب جاهزة وخيارات تخصيص سهلة وخطوات واضحة، لتتقدم إلى الوظائف بثقة.",
    platform: "اختر منصتك",
    cta: "احصل على التطبيق",
    availability:
      "متوفر لنظام iOS. التنزيل مجاني، مع توفر مشتريات اختيارية داخل التطبيق.",
  },
  testimonials: {
    headingBefore: "موثوق من",
    headingAfter: "الباحثين عن عمل حول العالم",
    intro:
      "اكتشف كيف يستخدم الباحثون عن عمل Resume Builder لإنشاء سير ذاتية احترافية والاستعداد لفرص مهنية جديدة.",
    items: [
      {
        name: "Alex M.",
        rating: 5,
        text: "كان إنشاء سيرتي الذاتية سهلًا جدًا. اخترت قالبًا احترافيًا وأضفت بياناتي ونزّلتها خلال دقائق.",
      },
      {
        name: "Sophia",
        rating: 5,
        text: "أعجبني مدى سهولة التخصيص. رتبت خبراتي وأبرزت مهاراتي وأنشأت سيرة ذاتية بمظهر احترافي.",
      },
      {
        name: "Liam",
        rating: 5,
        text: "القوالب واضحة واحترافية. كانت الخطوات سهلة، وأشارك سيرتي الذاتية الآن مع أصحاب العمل بثقة.",
      },
    ],
  },
  faq: {
    badge: "الأسئلة الشائعة",
    headingBefore: "Resume Builder",
    headingHighlight: ": الأسئلة الشائعة",
    intro:
      "إجابات عن الأسئلة الشائعة حول إنشاء سيرة ذاتية احترافية وتخصيصها وتنزيلها.",
    items: [
      {
        question: "ما هو منشئ السير الذاتية؟",
        answer:
          "هو أداة إرشادية تساعدك على إنشاء سيرة ذاتية احترافية باستخدام قوالب جاهزة وأقسام قابلة للتخصيص واقتراحات مفيدة.",
      },
      {
        question: "كيف يعمل Resume Builder؟",
        answer:
          "أضف بيانات التواصل والخبرات والتعليم والمهارات، واختر قالبًا، ثم راجع سيرتك الذاتية ونزّلها.",
      },
      {
        question: "هل يوفر Resume Builder قوالب احترافية؟",
        answer:
          "نعم. يمكنك الاختيار من قوالب واضحة واحترافية وتخصيص المحتوى بما يناسب خبراتك وأسلوبك.",
      },
      {
        question: "هل يمكنني إنشاء سيرة ذاتية متوافقة مع أنظمة ATS؟",
        answer:
          "نعم. تساعدك الأقسام الإرشادية والتنسيقات الواضحة على إنشاء سيرة ذاتية يسهل على مسؤولي التوظيف وأنظمة ATS قراءتها.",
      },
      {
        question: "هل يمكنني تنزيل سيرتي الذاتية ومشاركتها؟",
        answer:
          "بعد إكمال سيرتك الذاتية، يمكنك حفظها وتنزيلها بصيغة PDF ومشاركتها عند التقدم إلى الوظائف.",
      },
    ],
  },
  contact: {
    badge: "اتصل بنا",
    headingBefore: "تواصل مع",
    headingHighlight: "Resume Builder",
    intro:
      "هل لديك سؤال أو ملاحظة أو تحتاج إلى مساعدة؟ يسعدنا دعمك. أرسل رسالتك وسنرد عليك قريبًا.",
    sendHeading: "أرسل لنا رسالة",
    sentHeading: "تم إرسال الرسالة بنجاح",
    thanks: "شكرًا لتواصلك معنا!",
    sentVia: "تم إرسال رسالتك عبر موقع Resume Builder.",
    teamReply: "سيرد فريقنا عليك في أقرب وقت ممكن.",
    fields: {
      firstName: "الاسم الأول",
      lastName: "اسم العائلة",
      email: "البريد الإلكتروني",
      subject: "الموضوع",
      support: "الدعم",
      feedback: "ملاحظات",
      partnership: "شراكة",
      other: "أخرى",
      message: "رسالتك",
      code: "الرمز",
    },
    securityCheck: "التحقق الأمني",
    captchaAlt: "رمز CAPTCHA مكوّن من ستة أحرف وأرقام",
    captchaInput: "أدخل رمز CAPTCHA",
    refreshCaptcha: "تحديث CAPTCHA",
    newCode: "الحصول على رمز أمان جديد",
    loading: "جارٍ التحميل…",
    unavailable: "غير متاح",
    sending: "جارٍ الإرسال…",
    send: "إرسال الرسالة",
    loadError: "تعذر تحميل التحقق الأمني. يرجى المحاولة مرة أخرى.",
    sendError: "تعذر إرسال رسالتك. يرجى المحاولة مرة أخرى.",
    captchaError: "يرجى تجربة رمز أمان جديد.",
    sentFallback: "تم إرسال رسالتك.",
  },
  footer: {
    heading: "نزّل تطبيق Resume Builder",
    intro:
      "أنشئ سيرتك الذاتية بإرشادات تصميم احترافية. استكشف القوالب وعدّل المحتوى وجهّز سيرة ذاتية منسقة أينما كنت.",
    home: "الرئيسية",
    blog: "المدونة",
    privacy: "سياسة الخصوصية",
    terms: "الشروط والأحكام",
    contact: "اتصل بنا",
    copyright:
      "© 2026 Resume Builder. طُوّر بعناية بواسطة Devsrank Pvt. Ltd. جميع الحقوق محفوظة.",
  },
  loading: {
    templates: "قوالب السير الذاتية",
    testimonials: "آراء المستخدمين",
    faq: "الأسئلة الشائعة",
    contact: "نموذج التواصل",
    prefix: "جارٍ التحميل",
  },
};

const contentByLocale = { us, uk, de, fr, ru, cn, br, jp, mx, vn, it, sa };

export function isSupportedLocale(locale) {
  return supportedLocales.includes(locale);
}

export function getHomeContent(locale = "us") {
  return contentByLocale[isSupportedLocale(locale) ? locale : "us"];
}

export function getLocaleFromPathname(pathname = "/") {
  const locale = pathname.split("/").filter(Boolean)[0];
  return isSupportedLocale(locale) ? locale : "us";
}

export function getHomePathFromPathname(pathname = "/") {
  if (pathname === "/us" || pathname === "/us/") return "/";

  const locale = getLocaleFromPathname(pathname);
  return pathname === "/" || !pathname.startsWith(`/${locale}`)
    ? "/"
    : `/${locale}`;
}

export function isHomePath(pathname = "/") {
  return pathname === "/" || supportedLocales.some((locale) => pathname === `/${locale}`);
}

export const languageAlternates = {
  "en-US": "/",
  "en-GB": "/uk",
  "de-DE": "/de",
  "fr-FR": "/fr",
  "ru-RU": "/ru",
  "zh-CN": "/cn",
  "pt-BR": "/br",
  "ja-JP": "/jp",
  "es-MX": "/mx",
  "vi-VN": "/vn",
  "it-IT": "/it",
  "ar-SA": "/sa",
  "x-default": "/",
};
