// Build ordinary TechMD so the reader and notebook share one source.
(() => {
  const reading = {
    "ma-29": ["MIT gradients and directional derivatives","https://www.ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/pages/2.-partial-derivatives/part-b-chain-rule-gradient-and-directional-derivatives/"],
    "ma-24": ["Penn State inference for two samples","https://online.stat.psu.edu/stat200/Lesson09"],
    "ma-23": ["NIST confidence limits for a mean","https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm"],
    "ma-22": ["NIST binomial distribution","https://www.itl.nist.gov/div898/handbook/eda/section3/eda366i.htm"],
    "ma-21": ["Population and sample variance","https://docs.python.org/3/library/statistics.html#statistics.variance"],
    "ma-07": ["Combinations and permutations","https://docs.python.org/3/library/math.html"],
    "ma-01": ["Python arithmetic precedence","https://docs.python.org/3/reference/expressions.html#operator-precedence"],
    "cf-31": ["Percentile conventions","https://numpy.org/doc/stable/reference/generated/numpy.percentile.html"],
    "cf-29": ["Amdahl’s law","https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/index.html"],
    "cf-24": ["Round-robin scheduling","https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched.pdf"],
    "cf-23": ["Queue capacity and blocking","https://docs.python.org/3/library/queue.html"],
    "cf-20": ["Python locks","https://docs.python.org/3/library/threading.html"],
    "cf-19": ["Paging and address translation","https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf"],
    "cf-18": ["Scheduling policies","https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched.pdf"],
    "cf-16": ["Cache design","https://computationstructures.org/lectures/caches/caches.html"],
    "cf-15": ["Cache design","https://computationstructures.org/lectures/caches/caches.html"],
    "cf-14": ["Array memory layout","https://numpy.org/doc/stable/reference/arrays.ndarray.html"],
    "cf-12": ["Instruction set architectures","https://computationstructures.org/lectures/isa/isa.html"],
    "cf-08": ["Array layouts","https://numpy.org/doc/stable/reference/arrays.ndarray.html"],
    "cf-07": ["Python file size and allocation","https://docs.python.org/3/library/os.html#os.stat_result"],
    "cf-05": ["NIST binary prefixes","https://physics.nist.gov/cuu/Units/binary.html"],
    "cf-04": ["CSS hexadecimal colors","https://www.w3.org/TR/css-color-4/#hex-notation"],
    'cf-06': ['Unicode HOWTO', 'https://docs.python.org/3/howto/unicode.html'],
    'cf-11': ['Floating-point arithmetic', 'https://docs.python.org/3/tutorial/floatingpoint.html'],
    'cf-22': ['Linux path resolution', 'https://man7.org/linux/man-pages/man7/path_resolution.7.html'],
    'cf-26': ['CIDR addressing', 'https://www.rfc-editor.org/rfc/rfc4632.html'],
    'cf-27': ['TLS 1.3', 'https://www.rfc-editor.org/rfc/rfc8446.html'],
    'ma-30': ['Gradient descent', 'https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent'],
  };
  function reference(id) {
    if (reading[id]) return reading[id];
    const n = Number(id.slice(3));
    if (id.startsWith('cf')) {
      if (n <= 10) return ['Python numeric and binary types', 'https://docs.python.org/3/library/stdtypes.html'];
      if (n === 25) return ['Internet Protocol', 'https://www.rfc-editor.org/rfc/rfc791.html'];
      return ['Operating Systems: Three Easy Pieces', 'https://pages.cs.wisc.edu/~remzi/OSTEP/'];
    }
    if (n <= 8) return ['College Algebra', 'https://openstax.org/details/books/college-algebra-2e'];
    if (n <= 16) return ['MIT Linear Algebra', 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/'];
    if (n <= 24) return ['Introductory Statistics', 'https://openstax.org/details/books/introductory-statistics-2e'];
    if (n >= 29) return ['Linear regression', 'https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent'];
    return ['Calculus, volume 1', 'https://openstax.org/details/books/calculus-volume-1'];
  }

  for (const lesson of window.HubCatalog.flatMap(course => course.lessons)) {
    const { id, title } = lesson;
    if (!/^(cf|ma)-/.test(id)) continue;
    const guide = window.FoundationGuides[id];
    const scenario = window.FoundationCases[id];
    if (!guide || window.LessonArticles[id]) throw Error('Missing or duplicate guide ' + id);
    const [head, ...rows] = guide.table;
    const table = [head, head.map(() => '---'), ...rows]
      .map(row => '| ' + row.join(' | ') + ' |').join('\n');
    const [name, url] = reference(id);
    lesson.lineNotes = guide.notes;
    window.LessonArticles[id] = [
      '## ' + title + ' — Complete Guide',
      '**' + guide.question + '**',
      '> [!NOTE]\n> ' + guide.analogy,
      '### 1. How it works',
      guide.theory,
      '### 2. Work through the numbers',
      table,
      '### 3. Predict the Python output',
      '```python\n' + guide.experiment + '\n```',
      ':::qa Show the output and explanation\n' +
        guide.expected.split('\n').map(line => '`' + line + '`').join('\n') +
        '\n' + guide.explanation + '\n:::',
      '### 4. ' + scenario.title,
      scenario.lesson,
      '> [!WARNING]\n> ' + guide.pitfall,
      '### 5. Quick review',
      ':::qa ' + guide.review.join('\n') + '\n:::',
      ':::qa ' + scenario.question + '\n' + scenario.answer + '\n:::',
      '### Further reading',
      '[' + name + '](' + url + ')',
    ].join('\n\n');
  }
})();
