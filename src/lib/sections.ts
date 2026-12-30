export const labs = [
  {
    id: 'lifecycle',
    title: 'Request lifecycle',
    category: 'System design',
    text: 'Follow a request through DNS, TLS, a CDN and a database. Compare four scenarios hop by hop.',
    task: 'Compare a cache hit with a cache miss. Which steps disappear and how much time do they save?',
  },
  {
    id: 'attention',
    title: 'Self-attention',
    category: 'Transformers',
    text: 'Select a token and see how masking and temperature change the words it attends to.',
    task: 'Choose “it” and switch the causal mask on. Can a future word receive attention?',
  },
  {
    id: 'gpucalc',
    title: 'GPU roofline',
    category: 'AI infrastructure',
    text: 'Change hardware, precision and batch size to explore the limits on model throughput.',
    task: 'Increase the batch size. Watch for the point where compute capacity becomes the limit.',
  },
  {
    id: 'raglab',
    title: 'Hybrid search',
    category: 'Retrieval',
    text: 'See how a search for a refund combines keyword matches and similar meanings.',
    task: 'Why does the refund policy outrank the error-code glossary? Compare their two score contributions, then change the ranking constant.',
  },
];
export const pathTitles = [
  'AI & LLM engineer',
  'Backend & distributed systems',
  'European job preparation',
];
export const pathBlurbs = [
  'Build from machine learning fundamentals to retrieval, agents and deployment.',
  'Connect databases, APIs, operating systems and large-scale service design.',
  'Practice algorithms, prepare for interviews and plan applications in Germany, the Netherlands and Austria.',
];
