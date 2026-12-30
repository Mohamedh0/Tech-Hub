import { resolve } from 'node:path';
import { cpSync, readFileSync, writeFileSync, mkdirSync, renameSync } from 'node:fs';
import { createContext, runInContext } from 'node:vm';
export function prepare() {
  const root = resolve('content');
  const read = (file) =>
    readFileSync(resolve(file === 'js/markdown.js' ? 'runtime' : root, file), 'utf8');
  const manifest = JSON.parse(read('manifest.json'));
  const out = resolve('.assets/classic');
  mkdirSync(out, { recursive: true });
  cpSync('runtime', '.assets/runtime', { recursive: true });
  // Serve the bundled notice on hosts that treat extensionless paths as page routes.
  const notice = '.assets/runtime/vendor/mermaid-11.17.2/LICENSE';
  renameSync(notice, notice + '.txt');
  mkdirSync('.assets/runtime/data', { recursive: true });
  cpSync('content/data/python-checks.js', '.assets/runtime/data/python-checks.js');
  const app = {};
  app.window = app;
  const ctx = createContext(app);
  for (const file of manifest) runInContext(read(file), ctx, { filename: file });
  const longform = app.LessonArticles;
  const courses = app.HubCatalog.map((c) => ({
    key: c.key,
    title: c.name,
    summary: c.summary,
    library: c.library,
    docs: c.docs,
    packages: c.packages,
    study: app.CourseCases[c.key],
    units: c.sections.map((s) => ({
      level: s.level,
      title: s.title,
      ids: s.lessons.map((l) => l.id),
    })),
    lessons: c.lessons.map((l) => ({
      ...l,
      article: longform[l.id] ? app.TechMD.render(longform[l.id]).html : '',
      visual: app.VisualLessons.items.has(l.id) ? app.VisualLessons.panel(l) : '',
    })),
  }));
  const { ARTICLES, DEPARTMENTS, PATHS, CARDS, MODS, STUDY_PLANS } = app.TechHub.createCatalog(app);
  const departments = DEPARTMENTS.map(({ id, short, name, desc, prereqs, coverageNote }) => ({
    id,
    short,
    name,
    desc,
    prereqs,
    coverageNote,
  }));
  const guides = app.StudyGuides.sections.map(({ name, items }) => ({
    name,
    items: items.map((item) => ({
      ...item,
      sources: item.refs.map((i) => app.StudyGuides.sources[i]),
    })),
  }));
  const articles = ARTICLES.map(
    ({
      id,
      title,
      short,
      summary,
      trackName,
      deptId,
      level,
      readMin,
      markdown,
      sources,
      prereqs,
    }) => {
      const lesson = app.ArticleLessons.find((l) => l.id === id);
      const rendered = app.TechMD.render(markdown);
      return {
        id,
        title,
        short,
        summary,
        topic: trackName,
        deptId,
        level,
        readMin,
        prereqs,
        lesson,
        ...rendered,
        sources: [
          ...new Map(
            [...sources, ...lesson.refs.map((i) => app.ArticleSources[i])].map((s) => [s.url, s]),
          ).values(),
        ],
      };
    },
  );
  const phaseNames = [
    'Operating systems',
    'Databases',
    'Software engineering',
    'Networks and processors',
    'Machine learning and language models',
    'Retrieval and evaluation',
    'Agents and tools',
    'Model operations and acceleration',
    'System design',
    'Algorithms',
    'Interviews and career',
    'FastAPI backend engineering',
    'Database design and SQL',
  ];
  let offset = 0;
  const phases = [5, 5, 6, 2, 10, 10, 5, 9, 8, 9, 6, 6, 6].map((n, i) => ({
    name: phaseNames[i],
    ids: app.ArticleLessons.slice(offset, (offset += n)).map((l) => l.id),
  }));
  if (offset !== articles.length) throw Error('Update the reading phases for new articles');
  mkdirSync('.assets/downloads', { recursive: true });
  for (const course of app.HubCatalog) {
    if (course.library)
      writeFileSync(
        '.assets/downloads/' + course.key + '.ipynb',
        JSON.stringify(app.CourseNotebook.build(course)),
      );
    for (const lesson of course.lessons)
      writeFileSync('.assets/downloads/' + lesson.id + '.py', lesson.native || lesson.example);
  }
  const { patterns, grindPlan, starPrompts } = MODS;
  // Only compatibility links live under /classic/.
  const redirects = {
    home: '',
    paths: 'roadmaps/',
    quiz: 'advice/',
    departments: 'departments/',
    labs: 'labs/',
    flashcards: 'flashcards/',
    patterns: 'patterns/',
    'career-center': 'career/',
  };
  for (const name of ['attention', 'lifecycle', 'gpucalc', 'raglab'])
    redirects[name] = 'labs/' + name + '/';
  for (const d of departments) redirects['dept:' + d.id] = 'departments/#' + d.id;
  for (const a of articles) redirects['article:' + a.id] = 'library/' + a.id + '/';
  for (const c of courses) {
    redirects[c.key] = 'learn/' + c.key + '/';
    for (const l of c.lessons) redirects[c.key + ':' + l.id] = redirects[c.key] + l.id + '/';
  }
  writeFileSync(
    resolve(out, 'index.html'),
    '<!doctype html><meta charset="utf-8"><title>Tech Hub</title><a href="../">Open Tech Hub</a><script>const routes=' +
      JSON.stringify(redirects) +
      ';let key="home";try{key=decodeURIComponent(location.hash.slice(1))}catch{}location.replace("../"+(Object.hasOwn(routes,key)?routes[key]:""))</script>',
  );
  writeFileSync(
    resolve(out, 'legacy.html'),
    '<!doctype html><meta charset="utf-8"><title>Tech Hub</title><a href="../learning/">Notes and bookmarks</a><script>location.replace(location.hash?"./"+location.hash:"../learning/#backups")</script>',
  );
  const advice = app.SENIOR_ADVICE;
  mkdirSync('.generated', { recursive: true });
  writeFileSync(
    '.generated/catalog.json',
    JSON.stringify({
      courses,
      articles,
      departments,
      paths: PATHS,
      guides,
      phases,
      advice,
      patterns,
      grindPlan,
      starPrompts,
      plans: STUDY_PLANS,
      cards: CARDS,
    }),
  );
  writeFileSync(
    '.assets/search.json',
    JSON.stringify([
      ...patterns.map((p, i) => ({
        title: p.name,
        topic: 'Coding patterns',
        path: 'patterns/#pattern-' + i,
      })),
      ...CARDS.map((c) => ({ title: c.q, topic: 'Flashcards', path: 'flashcards/#' + c.id })),
      ...departments.map((d) => ({
        title: d.name,
        topic: 'Departments',
        path: 'departments/#' + d.id,
      })),
      ...['Career', 'Review', 'Flashcards', 'Patterns', 'Departments'].map((title) => ({
        title,
        topic: 'Study tools',
        path: title.toLowerCase() + '/',
      })),
      ...courses.flatMap((c) =>
        c.lessons.map((l) => ({
          title: l.title,
          topic: c.title,
          path: 'learn/' + c.key + '/' + l.id + '/',
        })),
      ),
      ...articles.map(({ title, topic, id }) => ({ title, topic, path: 'library/' + id + '/' })),
      ...advice.map(({ title, id }) => ({ title, topic: 'Senior Advice', path: 'advice/#' + id })),
      ...PATHS.map(({ title, id }) => ({ title, topic: 'Roadmap', path: 'roadmaps/#' + id })),
    ]),
  );
  const visuals = manifest.filter(
    (f) =>
      f.startsWith('data/visual-') || f === 'js/vision-diagrams.js' || f === 'js/visual-lessons.js',
  );
  writeFileSync('.assets/visuals.js', ['js/markdown.js', ...visuals].map(read).join('\n;\n'));
}
