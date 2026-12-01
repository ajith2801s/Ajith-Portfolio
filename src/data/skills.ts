import {
  siCplusplus,
  siPython,
  siKotlin,
  siOpenjdk,
  siAndroid,
  siJetpackcompose,
  siSqlite,
  siJavascript,
  siGit,
  siLinux,
} from 'simple-icons';

export interface SkillItem {
  name: string;
  svgPath: string;
  viewBox?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  items: SkillItem[];
}

const CUSTOM_PATHS = {
  sql: 'M12 3C7.58 3 4 4.79 4 7v10c0 2.21 3.58 4 8 4s8-1.79 8-4V7c0-2.21-3.58-4-8-4zm0 2c3.31 0 6 1.12 6 2s-2.69 2-6 2-6-1.12-6-2 2.69-2 6-2zm6 12c0 .88-2.69 2-6 2s-6-1.12-6-2v-2.23c1.61.78 3.72 1.23 6 1.23s4.39-.45 6-1.23V17zm0-5c0 .88-2.69 2-6 2s-6-1.12-6-2V9.77C7.61 10.55 9.72 11 12 11s4.39-.45 6-1.23V12z',
  terminal:
    'M4 5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H4zm0 2h16v10H4V7zm2.5 2.5 3.5 2.5-3.5 2.5 1.1 1.5L12.5 12 7.6 8 6.5 9.5zM13 14h5v2h-5v-2z',
  process:
    'M9 3v2H5a2 2 0 0 0-2 2v4h2V7h4v2h6V7h4v4h2V7a2 2 0 0 0-2-2h-4V3H9zm-6 10v4a2 2 0 0 0 2 2h4v2h6v-2h4a2 2 0 0 0 2-2v-4h-2v4h-4v-2H9v2H5v-4H3zm8-3h2v4h-2v-4z',
  ipc: 'M7 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm10 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM9.8 11.4l4.4 2.2.9-1.8-4.4-2.2-.9 1.8zM12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16z',
  network:
    'M12 2a3 3 0 0 0-1 5.83V11H6a2 2 0 0 0-2 2v3.17a3 3 0 1 0 2 0V13h5v3.17a3 3 0 1 0 2 0V13h5v3.17a3 3 0 1 0 2 0V13a2 2 0 0 0-2-2h-5V7.83A3 3 0 0 0 12 2z',
  shield:
    'M12 2 4 5.5v6c0 5.1 3.4 9.7 8 11 4.6-1.3 8-5.9 8-11v-6L12 2zm0 2.2 6 2.6v4.7c0 4-2.5 7.7-6 8.9-3.5-1.2-6-4.9-6-8.9V6.8l6-2.6zm-1 10.6-3-3 1.4-1.4 1.6 1.6 3.6-3.6L16 9.8l-5 5z',
  aws: 'M6.8 14.3c-.7.5-1.6.8-2.5.8-1.5 0-2.5-.9-2.5-2.3 0-1.5 1.1-2.4 2.9-2.4.7 0 1.4.1 2 .3v-.5c0-.9-.6-1.4-1.7-1.4-.7 0-1.4.2-2 .5l-.5-1.3c.8-.4 1.8-.6 2.8-.6 2 0 3.1 1 3.1 2.8v4.8H6.9l-.1-.7zm-.1-2.3c-.5-.2-1-.3-1.6-.3-.9 0-1.5.4-1.5 1.1 0 .6.4 1 1.1 1 .8 0 1.5-.4 2-.9V12zm5.6 3-1.9-7.4h1.7l1.1 5.2 1.4-5.2h1.5l1.4 5.2 1.1-5.2h1.7L18.4 15h-1.6l-1.4-5.1L14 15h-1.7zm9.5-1.6c0 1.1-.9 1.8-2.3 1.8-.9 0-1.8-.2-2.4-.6l.5-1.3c.6.3 1.2.5 1.9.5.6 0 1-.2 1-.6s-.4-.6-1.2-.8c-1.2-.3-2-.9-2-2 0-1.1.9-1.9 2.3-1.9.8 0 1.6.2 2.1.5l-.4 1.3c-.5-.3-1.1-.4-1.6-.4-.6 0-.9.2-.9.6 0 .4.4.6 1.2.8 1.2.3 1.8.9 1.8 2.1zM3.2 17.6c4.9 3.1 12.6 3.2 17.8.2.4-.2.8.2.5.5-5.3 3.4-13.7 3.3-18.8-.2-.4-.3 0-.8.5-.5z',
  cloudShield:
    'M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM12 17l-3.5-1.8v-2.8L12 10.8l3.5 1.6v2.8L12 17z',
  ai: 'M12 2a2 2 0 0 1 2 2v1.09A7 7 0 0 1 18.91 10H20a2 2 0 1 1 0 4h-1.09A7 7 0 0 1 14 18.91V20a2 2 0 1 1-4 0v-1.09A7 7 0 0 1 5.09 14H4a2 2 0 1 1 0-4h1.09A7 7 0 0 1 10 5.09V4a2 2 0 0 1 2-2zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 2.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5z',
  cube3d:
    'M12 2 3 7v10l9 5 9-5V7l-9-5zm0 2.3L18.6 8 12 11.7 5.4 8 12 4.3zM5 9.8l6 3.3v6.5l-6-3.3V9.8zm8 9.8v-6.5l6-3.3v6.5l-6 3.3z',
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    items: [
      { name: 'C++ (Intermediate)', svgPath: siCplusplus.path },
      { name: 'Python', svgPath: siPython.path },
      { name: 'Kotlin', svgPath: siKotlin.path },
      { name: 'Java', svgPath: siOpenjdk.path },
      { name: 'SQL', svgPath: CUSTOM_PATHS.sql },
    ],
  },
  {
    id: 'development',
    title: 'Development',
    items: [
      { name: 'Android Development', svgPath: siAndroid.path },
      { name: 'Jetpack Compose', svgPath: siJetpackcompose.path },
      { name: 'Room Database', svgPath: siSqlite.path },
      { name: 'HTML, CSS and JavaScript', svgPath: siJavascript.path },
      { name: 'Git and GitHub', svgPath: siGit.path },
    ],
  },
  {
    id: 'systems-cybersecurity',
    title: 'Systems & Cybersecurity',
    items: [
      { name: 'Linux', svgPath: siLinux.path },
      { name: 'Process Management', svgPath: CUSTOM_PATHS.process },
      { name: 'System Calls', svgPath: CUSTOM_PATHS.terminal },
      { name: 'Inter-Process Communication', svgPath: CUSTOM_PATHS.ipc },
      { name: 'Computer Networking', svgPath: CUSTOM_PATHS.network },
      { name: 'Cybersecurity Fundamentals', svgPath: CUSTOM_PATHS.shield },
    ],
  },
  {
    id: 'cloud-emerging',
    title: 'Cloud & Emerging Technologies',
    items: [
      { name: 'AWS', svgPath: CUSTOM_PATHS.aws },
      { name: 'Cloud Security', svgPath: CUSTOM_PATHS.cloudShield },
      { name: 'Networking Infrastructure', svgPath: CUSTOM_PATHS.network },
      { name: 'Artificial Intelligence', svgPath: CUSTOM_PATHS.ai },
      { name: '3D Web Experiences', svgPath: CUSTOM_PATHS.cube3d },
    ],
  },
];

export const ALL_SKILLS: SkillItem[] = SKILL_CATEGORIES.flatMap((c) => c.items);
