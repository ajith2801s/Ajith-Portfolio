export interface ServiceItem {
  id: string;
  index: string;
  name: string;
  verb: string;
  keyword: string;
  description: string;
  theme: 'light' | 'purple';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'software-development',
    index: '01 / 08',
    name: 'Software Development',
    verb: 'Engineering',
    keyword: 'Software',
    description:
      'Modular, maintainable software systems designed with strong architectural clarity, clean abstractions, and practical engineering discipline.',
    theme: 'light',
  },
  {
    id: 'android-app-development',
    index: '02 / 08',
    name: 'Android Application Development',
    verb: 'Building',
    keyword: 'Android Apps',
    description:
      'Native Android applications crafted with Kotlin, Jetpack Compose, Room Database, and background system services for responsive mobile experiences.',
    theme: 'purple',
  },
  {
    id: 'product-development',
    index: '03 / 08',
    name: 'Product Development',
    verb: 'Crafting',
    keyword: 'Products',
    description:
      'Transforming ideas from early problem discovery into functional, user-focused digital products built for real-world utility.',
    theme: 'light',
  },
  {
    id: 'cloud-computing-security',
    index: '04 / 08',
    name: 'Cloud Computing & Cloud Security',
    verb: 'Securing',
    keyword: 'Cloud Systems',
    description:
      'Designing and hardening cloud-native infrastructure on AWS with security-first architecture, access control, and resilient networking.',
    theme: 'purple',
  },
  {
    id: 'cybersecurity-research',
    index: '05 / 08',
    name: 'Cybersecurity Research and Learning',
    verb: 'Exploring',
    keyword: 'Cybersecurity',
    description:
      'Investigating system internals, threat surfaces, secure coding fundamentals, and network defense to build resilient software from the ground up.',
    theme: 'light',
  },
  {
    id: 'linux-systems-engineering',
    index: '06 / 08',
    name: 'Linux Systems Engineering',
    verb: 'Mastering',
    keyword: 'Linux Systems',
    description:
      'Low-level systems programming in C++ covering process management, system calls, pipelines, and inter-process communication.',
    theme: 'purple',
  },
  {
    id: 'ui-ux-digital-product',
    index: '07 / 08',
    name: 'UI/UX and Digital Product Development',
    verb: 'Designing',
    keyword: 'Experiences',
    description:
      'Editorial, minimalist digital interfaces, interactive web experiences, and cohesive product design systems engineered for clarity.',
    theme: 'light',
  },
  {
    id: 'technology-consulting',
    index: '08 / 08',
    name: 'Technology Consulting',
    verb: 'Advising',
    keyword: 'Architecture',
    description:
      'Helping teams and ventures evaluate technology stacks, structure scalable workflows, and ship reliable digital solutions.',
    theme: 'purple',
  },
];
