export interface WorkflowStage {
  step: string;
  number: string;
  title: string;
  description: string;
}

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    step: 'STEP 01',
    number: '01',
    title: 'Research',
    description:
      'Research and understand the problem deeply — examining constraints, user pain points, and system behavior before writing code.',
  },
  {
    step: 'STEP 02',
    number: '02',
    title: 'Architecture',
    description:
      'Define functional requirements, system boundaries, data flow, and security architecture for reliable execution.',
  },
  {
    step: 'STEP 03',
    number: '03',
    title: 'Tech Stack',
    description:
      'Select appropriate programming languages, frameworks, storage engines, and cloud tools suited to the problem.',
  },
  {
    step: 'STEP 04',
    number: '04',
    title: 'System Design',
    description:
      'Design the user experience and underlying system structure with clean hierarchy and intuitive interaction flows.',
  },
  {
    step: 'STEP 05',
    number: '05',
    title: 'Development',
    description:
      'Develop modular, readable, and maintainable code across Android, Linux systems, web, and backend layers.',
  },
  {
    step: 'STEP 06',
    number: '06',
    title: 'Test & Optimize',
    description:
      'Test edge cases, debug low-level execution paths, and optimize latency, memory usage, and stability.',
  },
  {
    step: 'STEP 07',
    number: '07',
    title: 'Deploy & Document',
    description:
      'Deploy reliably and produce clear technical documentation covering architecture, setup, and usage.',
  },
  {
    step: 'STEP 08',
    number: '08',
    title: 'Iterate',
    description:
      'Continuously improve product quality, security posture, and developer experience based on real feedback.',
  },
];
