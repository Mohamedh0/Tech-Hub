// Classic scripts keep the local file entry point usable without a server.
window.TechHub = { views: Object.create(null), labs: Object.create(null) };

TechHub.createCatalog = function createCatalog(source) {
  const lessons=new Map((source.ArticleLessons||[]).map(l=>[l.id,[l.goal,l.intro,l.mechanism,l.task,l.advanced].join(" ")]));
  const TRACKS_MAP = Object.create(null);
  (source.TECH_TRACKS || []).forEach(t => { TRACKS_MAP[t.id] = t; });

  const DEPARTMENTS = (source.TECH_DEPARTMENTS || []).map(d => {
    const articles = [];
    (d.trackIds || []).forEach(tid => {
      const tr = TRACKS_MAP[tid];
      if (!tr) return;
      tr.articles.forEach(a => {
        if (d.articleFilter && !d.articleFilter.includes(a.id)) return;
        articles.push({
          ...a, lessonText: lessons.get(a.id)||"",
          deptId: d.id,
          deptName: d.name,
          deptShort: d.short,
          deptIcon: d.icon,
          trackName: tr.name,
          prereqs: d.prereqs
        });
      });
    });
    return { ...d, articles };
  });

  const ARTICLES = [];
  const ARTICLE_MAP = Object.create(null);
  DEPARTMENTS.forEach(d => d.articles.forEach(a => {
    ARTICLES.push(a);
    ARTICLE_MAP[a.id] = a;
  }));

  const CARDS = (source.TECH_CORE && source.TECH_CORE.cards) || [];
  const QUIZZES = (source.TECH_CORE && source.TECH_CORE.quizzes) || [];
  const MODS = source.TECH_MODULES || { patterns: [], grindPlan: [], starPrompts: [], resumeChecklist: [] };
  const PATHS = source.LEARNING_PATHS || [];
  const STUDY_PLANS = source.STUDY_PLANS_30_60_90 || [];

  return { DEPARTMENTS, ARTICLES, ARTICLE_MAP, CARDS, QUIZZES, MODS, PATHS, STUDY_PLANS };
};
