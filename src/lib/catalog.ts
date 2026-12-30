import data from '../../.generated/catalog.json';
export type Lesson = {
  id: string;
  title: string;
  goal: string;
  intro: string;
  mechanism: string;
  example: string;
  lineNotes?: string[];
  trace: string;
  task: string;
  starter: string;
  hint: string;
  answer: string;
  tests: string;
  question: string;
  options: string[];
  why: string;
  stretch: string;
  article: string;
  visual: string;
  native?: string;
  advanced?: string;
  depth?: {
    guide: string;
    terms: string[][];
    title: string;
    theory: string;
    result: number;
    question: string;
    reason: string;
    program: string;
  };
  lab?: string;
  practice?: { prompt: string; result: number; solution: string };
};
export type Course = {
  key: string;
  title: string;
  summary: string;
  library?: string;
  docs?: string;
  packages?: string;
  study?: {
    title: string;
    intro: string;
    steps: string;
    code: string;
    result: string;
    stretch: string;
  };
  units: { level: string; title: string; ids: string[] }[];
  lessons: Lesson[];
};
export const courses: Course[] = data.courses as Course[];
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const courseUrl = (c: Course) => base + 'learn/' + c.key + '/';
export const lessonUrl = (c: Course, l: Lesson) => courseUrl(c) + l.id + '/';
export const level = (c: Course, l: Lesson) => c.units.find((s) => s.ids.includes(l.id))?.level;
export const group: Record<string, string> = {
  python: 'Programming',
  computing: 'Foundations',
  mathematics: 'Foundations',
  software: 'Programming',
  analysis: 'Data science',
  classical: 'Data science',
  deep: 'AI & ML',
  vision: 'AI & ML',
  language: 'AI & ML',
  tensorflow: 'AI & ML',
  pytorch: 'AI & ML',
};
export const names: Record<string, string> = {
  python: 'Python',
  computing: 'Computer fundamentals',
  mathematics: 'Mathematics',
  software: 'Software engineering',
  analysis: 'Data analysis with Python',
  classical: 'Classical machine learning',
  deep: 'Deep learning',
  vision: 'Computer vision',
  language: 'NLP & LLMs',
  tensorflow: 'TensorFlow',
  pytorch: 'PyTorch',
};
export const descriptions: Record<string, string> = {
  python: 'Write your first program and grow into a confident Python developer.',
  computing: 'Explore how computers process, store and move information.',
  mathematics: 'Build intuition for algebra, calculus, probability and statistics.',
  analysis: 'Explore real questions with Python, pandas and visualizations.',
  software: 'Plan, design, test and maintain reliable software.',
  classical: 'Train and compare models, from regression to clustering.',
  deep: 'Learn how neural networks make predictions and improve.',
  tensorflow: 'Build, train and save neural networks with Keras.',
  pytorch: 'Work with tensors, gradients and training loops.',
  vision: 'Explore how machines interpret pixels, patterns and objects.',
  language: 'Move from words and tokens to attention and generation.',
};
