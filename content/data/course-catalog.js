// Stable keys also identify bookmark routes and progress records.
window.HubCatalog = [
  {
    key: 'python', menuLabel: 'Python · Zero to Advanced', name: 'Python', icon: '🐍', title: 'Python from zero to advanced',
    summary: 'Start with a blank page and finish with a concurrent data loader. Run everything here, no setup needed.',
    units: [
      { title: 'First programs', level: 'Beginner', size: 8 },
      { title: 'Working with data', level: 'Foundations', size: 8 },
      { title: 'Reusable software', level: 'Intermediate', size: 8 },
      { title: 'Advanced Python', level: 'Advanced', size: 8 }
    ],
    lessons: window.PythonLessons
  },
  {
    key: 'computing', name: 'Computer fundamentals', icon: '▦', title: 'Computer fundamentals',
    summary: 'Follow information from a single bit to a busy server. Model memory, schedule CPU time and measure how long requests wait.',
    units: [
      { title: 'Information and storage', level: 'Beginner', size: 8 },
      { title: 'Processors and memory', level: 'Foundations', size: 8 },
      { title: 'Operating systems', level: 'Intermediate', size: 8 },
      { title: 'Networks and performance', level: 'Advanced', size: 8 }
    ],
    lessons: window.ComputingLessons
  },
  {
    key: 'mathematics', name: 'Mathematics', icon: '∑', title: 'Mathematics for engineering',
    summary: 'Start on the number line. Build up to projections, uncertainty and training a linear model from scratch.',
    units: [
      { title: 'Arithmetic and algebra', level: 'Beginner', size: 8 },
      { title: 'Linear algebra', level: 'Foundations', size: 8 },
      { title: 'Probability and statistics', level: 'Intermediate', size: 8 },
      { title: 'Calculus and optimization', level: 'Advanced', size: 8 }
    ],
    lessons: window.MathLessons
  },
  {
    key: 'software', name: 'Software engineering', icon: '⚙', title: 'Software engineering fundamentals',
    summary: 'Master SDLC models, requirements engineering, software design, testing levels, maintenance and release engineering.',
    units: [
      { title: 'SDLC and process models', level: 'Beginner', size: 4 },
      { title: 'Requirements engineering', level: 'Foundations', size: 4 },
      { title: 'Software design and architecture', level: 'Intermediate', size: 4 },
      { title: 'Testing, maintenance and SCM', level: 'Advanced', size: 4 }
    ],
    lessons: window.SoftwareLessons
  },
  ...window.DataCourses
].map(course => {
  // A section's size affects display only. Progress follows stable lesson IDs.
  if(course.library){
    window.Curriculum.apply(course);
    for(const lesson of course.lessons){
      lesson.depth=window.LessonDepth[lesson.id];
      lesson.depthDocs=course.docs;
    }
  }
  let offset = 0;
  const sections = course.units.map(({title, level, size}) => {
    const lessons = course.lessons.slice(offset, offset + size);
    offset += size;
    return {title, level, lessons};
  });
  return {...course, sections};
});
