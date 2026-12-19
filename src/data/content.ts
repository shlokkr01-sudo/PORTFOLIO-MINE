export interface NavItem {
  id: 'home' | 'about' | 'work' | 'skills' | 'contact';
  label: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface ValueCard {
  title: string;
  description: string;
}

export interface ProjectItem {
  name: string;
  description: string;
  tech: string[];
  metric: string;
  year: string;
  link: string;
  previewImage?: string;
}

export interface TimelineItem {
  role: string;
  place: string;
  year: string;
  isCurrent?: boolean;
}

export interface ToolkitCard {
  index: string;
  title: string;
  description: string;
  tech: string[];
}

export const portfolioContent = {
  brand: {
    initials: 'SP',
    fullName: 'Shlok Kr Poddar',
    copyright: '© 2026 Shlok Kr Poddar',
  },

  nav: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'work', label: 'Work' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' },
  ] satisfies NavItem[],

  basic: {
    name: 'Shlok Kr Poddar',
    roleLine: 'Mathematics & Computing Student | Aspiring Full Stack Developer',
    city: 'Bhagalpur, Bihar, India',
    languages: 'Hindi, English',
    college: 'Bhagalpur College of Engineering (BCE), Bhagalpur',
    course: 'B.Tech in Mathematics and Computing Engineering (1st year)',
    focus: 'Full stack web development, Programming fundamentals, Problem solving',
  },

  hero: {
    backdropWord: 'PORTFOLIO',
    greeting: "Hello, I'm",
    nameLines: ['SHLOK KR', 'PODDAR.'],
    roleLines: ['MATHEMATICS & COMPUTING STUDENT', 'ASPIRING FULL STACK DEVELOPER'],
    bio: 'First-year Mathematics and Computing student at BCE Bhagalpur, aspiring to become a software engineer. I am learning full stack web development and building solid projects.',
    primaryCta: {
      label: 'View My Work',
      href: '#work',
    },
    secondaryCta: {
      label: 'Get in touch',
      href: '#contact',
    },
    photo: {
      src: '/assets/shlok-hero.png',
      alt: 'Shlok Kr Poddar',
    },
    currently: {
      eyebrow: 'CURRENTLY',
      location: 'BHAGALPUR, INDIA',
      title: 'Learning full stack web development (HTML, CSS, JavaScript) and building real projects',
    },
    stats: [
      { value: '1st Year', label: 'B.Tech student' },
      { value: 'SIH 2026', label: 'Team Leader' },
      { value: '2-3', label: 'Projects built' },
    ] satisfies StatItem[],
    techTicker: ['C', 'HTML', 'CSS', 'JAVASCRIPT', '[Add here]'],
  },

  about: {
    eyebrow: '01 — ABOUT',
    heading: 'Background & Philosophy',
    paragraph:
      'I am a first-year B.Tech student in Mathematics and Computing at Bhagalpur College of Engineering. I completed C programming and I am now learning full stack web development. I like building real, useful things, from a hackathon healthcare project to a website for a family restaurant. I want to grow into a software engineer who builds solid products that people actually use.',
    highlightPhrases: ['real, useful things', 'solid products'],
    meta: [
      { label: 'BASED IN', value: 'Bhagalpur, IN' },
      { label: 'SPEAKS', value: 'Hindi, English' },
      { label: 'FOCUS', value: 'Full stack web development' },
    ],
    values: [
      {
        title: 'Build real things',
        description: 'I learn by making projects people can actually use.',
      },
      {
        title: 'Strong fundamentals',
        description: 'C and maths first, then the web.',
      },
      {
        title: 'Lead and collaborate',
        description: 'I led my team at Smart India Hackathon 2026.',
      },
    ] satisfies ValueCard[],
  },

  work: {
    headingPrefix: "Things I've",
    headingAccent: 'SHIPPED.',
    subtext: 'Real projects I have built while learning and leading in hackathons.',
    projects: [
      {
        name: 'MediKiosk',
        description:
          'Pre-consultation clinical intake & patient case-taking software (SIH26047, Team Sanjivini Squad) with voice/touch intake, OCR, and structured clinical timeline.',
        tech: ['Web Kiosk', 'STT / OCR / NLP', 'RBAC / API', 'HL7 FHIR'],
        metric: 'SIH26047',
        year: '2026',
        link: 'https://health-narrate-pro.lovable.app/',
        previewImage: '/assets/project-medikiosk.svg',
      },
      {
        name: 'Udayashree',
        description: 'Website built for a private family restaurant.',
        tech: ['HTML', 'CSS', 'JavaScript'],
        metric: '[Add here]',
        year: '[Add here]',
        link: '[Add here]',
        previewImage: '/assets/project-udayashree.svg',
      },
      {
        name: '[Add here]',
        description: '[Add here]',
        tech: ['[Add here]'],
        metric: '[Add here]',
        year: '[Add here]',
        link: '[Add here]',
        previewImage: '/assets/project-placeholder.svg',
      },
    ] satisfies ProjectItem[],
  },

  results: {
    headingLines: ['FAST HANDS.', 'REAL RESULTS.'],
    bigStatNumber: 2026,
    bigStatSuffix: '',
    caption: 'Smart India Hackathon team leader, building real solutions.',
    timeline: [
      {
        role: 'Team Leader, Sanjivini Squad',
        place: 'Smart India Hackathon 2026',
        year: '2026',
      },
      {
        role: 'Qualified, College Level Hackathon',
        place: 'Team Sanjivini Squad',
        year: '[Add here]',
      },
      {
        role: 'Built Udayashree restaurant website',
        place: 'Freelance / private client',
        year: '[Add here]',
      },
      {
        role: 'Completed C Programming',
        place: 'Self-learning',
        year: '[Add here]',
      },
      {
        role: 'B.Tech, Mathematics & Computing',
        place: 'Bhagalpur College of Engineering',
        year: '[Add here] - Now',
        isCurrent: true,
      },
    ] satisfies TimelineItem[],
  },

  quote: {
    headingTop: 'LESS TALK.',
    headingAccent: 'MORE BUILDS.',
    subtext: 'Focused on strong fundamentals, hands-on projects, and steady progress.',
    // Replace "[Add here]" with your own motto, e.g. "Learn it. Build it. Ship it."
    cardLabel: 'CORE PRINCIPLE',
    motto: '[Add here]',
    cardFooter: 'SHLOK KR PODDAR • BCE BHAGALPUR',
  },

  toolkit: {
    headingPrefix: 'THE',
    headingAccent: 'TOOLKIT.',
    subtext: 'Core fundamentals and technologies I use and am actively building with.',
    cards: [
      {
        index: '/01',
        title: 'Frontend',
        description: 'Building clean, responsive web pages.',
        tech: ['HTML', 'CSS', 'JavaScript'],
      },
      {
        index: '/02',
        title: 'Programming',
        description: 'Strong fundamentals in logic and problem solving.',
        tech: ['C'],
      },
      {
        index: '/03',
        title: 'Currently Learning',
        description: 'Full stack web development.',
        tech: ['[Add here]'],
      },
    ] satisfies ToolkitCard[],
  },

  contact: {
    headingPrefix: "LET'S BUILD",
    headingAccent: 'SOMETHING BOLD.',
    subtext: 'Open to learning opportunities, hackathon teams and project collaborations.',
    email: 'shlokkr01@gmail.com',
    phone: '+91 86038 06046',
    phoneHref: 'tel:+918603806046',
    copyLabel: 'Copy email address',
    copiedLabel: 'Copied to clipboard',
    socials: [
      {
        label: 'LINKEDIN',
        value: 'in/shlok-poddar',
        href: 'https://www.linkedin.com/in/shlok-poddar-108617453?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      },
      { label: 'GITHUB', value: '[Add here]', href: '[Add here]' },
    ],
    sphereCaption: 'OPEN TO COLLABORATE & LEARN',
    footerName: 'SHLOK KR PODDAR',
    footerMeta: 'BHAGALPUR, INDIA • BCE',
  },
} as const;
