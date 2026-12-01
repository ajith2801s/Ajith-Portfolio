import { SERVICES, type ServiceItem } from './services';
import { SKILL_CATEGORIES, ALL_SKILLS, type SkillCategory, type SkillItem } from './skills';
import { WORKFLOW_STAGES, type WorkflowStage } from './workflow';

export interface SocialLink {
  id: string;
  label: string;
  url: string;
  enabled: boolean;
}

export interface ProjectCaseStudy {
  overview: string;
  architecture: string;
  highlights: string[];
  concepts?: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  platform: string;
  role?: string;
  description: string;
  tags: string[];
  url?: string;
  caseStudy: ProjectCaseStudy;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  detail: string;
}

export interface PortfolioConfig {
  identity: {
    displayName: string;
    fullName: string;
    role: string;
    roleShort: string;
    experienceLabel: string;
    experienceNote: string;
    education: string;
    location: string;
    tagline: string;
    motto: string;
    year: string;
    domains: string[];
    domainsSubtitle: string;
    email: string;
  };
  company: {
    name: string;
    shortName: string;
    position: string;
    positionShort: string;
    website: string;
    headline: string;
    description: string;
  };
  about: {
    paragraphs: string[];
    stats: Array<{ value: string; label: string }>;
  };
  portraitAssets: {
    photo: string;
  };
  socials: SocialLink[];
  services: ServiceItem[];
  skillCategories: SkillCategory[];
  allSkills: SkillItem[];
  workflow: WorkflowStage[];
  sectionVisibility: {
    about: boolean;
    services: boolean;
    technicalStack: boolean;
    workflow: boolean;
    company: boolean;
    contact: boolean;
    projects: boolean;
    certifications: boolean;
    achievements: boolean;
  };
  projects: ProjectItem[];
  achievements: AchievementItem[];
  certifications: CertificationItem[];
  certificationsNote: string;
  cinematic: {
    defaultMode: 'auto' | 'scroll';
    durationSeconds: number;
  };
}

export const PORTFOLIO_CONFIG: PortfolioConfig = {
  identity: {
    displayName: 'AJITH S',
    fullName: 'Ajith Sethuraman',
    role: 'TECHNOLOGY DEVELOPER · PRODUCT BUILDER · ASPIRING CLOUD SECURITY ENGINEER',
    roleShort: 'TECHNOLOGY DEVELOPER',
    experienceLabel: 'HANDS-ON BUILDER',
    experienceNote:
      'Hands-on experience in software development, Android application development, Linux systems and cybersecurity learning. (Professional experience duration not yet established.)',
    education: 'B.E. Computer Science and Engineering (Cybersecurity) — Sophomore',
    location: 'Kumbakonam, Tamil Nadu, India',
    tagline: 'Building Beyond Code. Engineering What Comes Next.',
    motto: 'Understand Deeply. Build Fearlessly. Improve Relentlessly.',
    year: '2026',
    domains: ['SOFTWARE', 'ANDROID', 'CLOUD SEC'],
    domainsSubtitle: 'SOFTWARE DEVELOPMENT · ANDROID · LINUX SYSTEMS · CLOUD SECURITY',
    email: 'ajith2801.me@gmail.com',
  },
  company: {
    name: 'CREAREMIND DIGITAL SOLUTIONS',
    shortName: 'CREAREMIND',
    position: 'Co-Founder & COO',
    positionShort: 'CO-FOUNDER & COO — CREAREMIND DIGITAL SOLUTIONS',
    website: 'https://www.crearemind.in/',
    headline: 'Building software products, websites, and digital experiences.',
    description:
      'CREAREMIND DIGITAL SOLUTIONS is a technology and digital solutions venture focused on building software products, websites, and functional digital experiences.',
  },
  about: {
    paragraphs: [
      'I am Ajith Sethuraman, a technology developer and product builder passionate about engineering software, exploring cybersecurity, and developing practical digital solutions.',
      'My interests span software development, cloud computing, cybersecurity, Linux systems, networking, artificial intelligence, and product engineering.',
      'I enjoy understanding how systems work beneath the surface, experimenting with emerging technologies, and transforming ideas into functional products.',
      'As Co-Founder of CREAREMIND, I am involved in building digital products and technology-driven solutions. My long-term ambition is to become a Cloud Security Engineer while continuously developing my capabilities as an engineer and entrepreneur.',
    ],
    stats: [
      { value: '04', label: 'Selected Projects' },
      { value: '08', label: 'Capabilities' },
      { value: String(ALL_SKILLS.length), label: 'Technical Skills' },
      { value: 'Co-Founder & COO', label: 'CREAREMIND' },
    ],
  },
  portraitAssets: {
    photo: '/assets/portrait/ajith-photo.jpg',
  },
  socials: [
    {
      id: 'email',
      label: 'Email',
      url: 'mailto:ajith2801.me@gmail.com',
      enabled: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/ajith-sethuraman-745b71416',
      enabled: true,
    },
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/ajith2801p-pixel',
      enabled: true,
    },
    {
      id: 'instagram',
      label: 'Instagram',
      url: 'https://www.instagram.com/ajith2817s/',
      enabled: true,
    },
    {
      id: 'company',
      label: 'CREAREMIND Digital Solutions',
      url: 'https://www.crearemind.in/',
      enabled: true,
    },
  ],
  services: SERVICES,
  skillCategories: SKILL_CATEGORIES,
  allSkills: ALL_SKILLS,
  workflow: WORKFLOW_STAGES,
  sectionVisibility: {
    about: true,
    services: true,
    technicalStack: true,
    workflow: true,
    company: true,
    contact: true,
    projects: true,
    certifications: true,
    achievements: true,
  },
  projects: [
    {
      id: 'clever-keyboard',
      index: '01',
      title: 'CleverKeyboard',
      platform: 'Android',
      role: 'Product Developer & Technical Lead',
      description:
        'Developing an intelligent Android keyboard focused on typing experience, AI-assisted features, multilingual support, customization and privacy.',
      tags: ['Kotlin', 'Jetpack Compose', 'Android IME', 'AI-Assisted Typing', 'Privacy-First'],
      caseStudy: {
        overview:
          'CleverKeyboard is an Android Input Method Editor (IME) engineered to combine fluid typing ergonomics with intelligent, privacy-respecting AI assistance and multilingual adaptability.',
        architecture:
          'Built natively in Kotlin with Jetpack Compose for customizable keyboard layouts, modular input state management, and strict on-device privacy boundaries.',
        highlights: [
          'Leading end-to-end product architecture, UI engineering, and technical direction.',
          'Designed modular Compose keyboard surfaces supporting theme customization and responsive key feedback.',
          'Integrated AI-assisted writing workflows and multilingual support with privacy-conscious data handling.',
        ],
      },
    },
    {
      id: 'transaction-tracker',
      index: '02',
      title: 'Transaction Tracker',
      platform: 'Android',
      role: 'Android Developer',
      description:
        'Personal finance tracking application that automatically identifies payment notifications and organizes income and expenses.',
      tags: ['Kotlin', 'Jetpack Compose', 'Room Database', 'NotificationListenerService'],
      caseStudy: {
        overview:
          'A working Android personal finance prototype that removes manual expense logging by automatically parsing incoming payment notifications in real time.',
        architecture:
          'Uses Android NotificationListenerService to capture and classify transaction alerts locally, persisting structured income and expense records inside Room Database for a reactive Jetpack Compose UI.',
        highlights: [
          'Automated notification capture and parsing pipeline for debit and credit alerts.',
          'Local-first persistence using Room Database for fast querying and offline reliability.',
          'Clean Jetpack Compose dashboard categorizing income, expenses, and transaction history.',
        ],
      },
    },
    {
      id: 'linux-shell',
      index: '03',
      title: 'Linux Shell',
      platform: 'Linux',
      role: 'Systems Programmer',
      description:
        'A custom Linux shell implementation supporting command execution, built-in commands and pipeline operations.',
      tags: ['C++', 'Linux', 'fork()', 'execvp()', 'wait()', 'pipes', 'dup2()'],
      caseStudy: {
        overview:
          'A custom POSIX-style Linux command interpreter written in C++ to explore process lifecycles, file descriptor redirection, and inter-process communication beneath the surface.',
        architecture:
          'Parses user input into command tokens and pipeline stages, spawning child processes via fork() and execvp(), synchronizing execution with wait(), and wiring multi-stage pipelines via pipe() and dup2().',
        highlights: [
          'Supports external binary execution, built-in shell commands, and chained command pipelines.',
          'Direct file descriptor management using pipe() and dup2() without higher-level shell wrappers.',
          'Hands-on exploration of OS process scheduling, zombie prevention via wait(), and system call error handling.',
        ],
        concepts: ['fork()', 'execvp()', 'wait()', 'pipes', 'dup2()', 'Process Management', 'System Calls'],
      },
    },
    {
      id: 'crearemind',
      index: '04',
      title: 'CREAREMIND',
      platform: 'Venture / Digital Solutions',
      role: 'Co-Founder & COO',
      description:
        'A technology and digital solutions venture focused on building software products, websites and digital experiences.',
      tags: ['Co-Founder & COO', 'Software Products', 'Web Engineering', 'Digital Experiences'],
      url: 'https://www.crearemind.in/',
      caseStudy: {
        overview:
          'CREAREMIND DIGITAL SOLUTIONS is a technology and digital solutions venture co-founded to craft reliable software products, modern websites, and functional digital experiences.',
        architecture:
          'Operating across product strategy, engineering execution, UI/UX craftsmanship, and client delivery — separating venture operations cleanly from personal engineering identity.',
        highlights: [
          'Co-founded CREAREMIND DIGITAL SOLUTIONS and oversee operations and product delivery as COO.',
          'Guiding cross-functional product execution from discovery and architecture through deployment.',
          'Delivering modern web platforms, custom software systems, and digital brand experiences.',
        ],
      },
    },
  ],
  achievements: [
    {
      id: 'ach-1',
      title: 'Android Transaction-Tracking Prototype',
      detail: 'Developed a working Android transaction-tracking prototype using NotificationListenerService and Room Database.',
    },
    {
      id: 'ach-2',
      title: 'Custom Linux Shell in C++',
      detail: 'Built a custom Linux shell using C++ and Linux system calls (fork, execvp, wait, pipe, dup2).',
    },
    {
      id: 'ach-3',
      title: 'CleverKeyboard Technical Lead',
      detail: 'Leading technical product development initiatives for CleverKeyboard on Android.',
    },
    {
      id: 'ach-4',
      title: 'Co-Founder of CREAREMIND',
      detail: 'Co-founded CREAREMIND DIGITAL SOLUTIONS to build software products and digital experiences.',
    },
    {
      id: 'ach-5',
      title: 'Engineering & Product Execution',
      detail: 'Building practical software projects while pursuing a B.E. in Computer Science and Engineering (Cybersecurity).',
    },
  ],
  certifications: [],
  certificationsNote: 'No verified professional certifications currently provided.',
  cinematic: {
    defaultMode: 'scroll',
    durationSeconds: 30,
  },
};
