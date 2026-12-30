export type RecordData = {
  notes?: string;
  bookmark?: boolean;
};
type Records = Record<string, RecordData>;
type Backup = { python?: Records; courses?: Record<string, Records>; [key: string]: unknown };
const read = (key: string) => {
  try {
    return JSON.parse(localStorage.getItem(key) || '{}') || {};
  } catch {
    return {};
  }
};
const key = 'hub_studio_v1';
const collections = {
  bookmarks: 'th_v4_bm',
  savedAdvice: 'th_saved_advice_v1',
};
type List = keyof typeof collections;
const array = (x: unknown): string[] =>
  Array.isArray(x) ? x.filter((v) => typeof v === 'string') : [];
function classicList(field: List) {
  const name = collections[field];
  try {
    return read(localStorage.getItem(name) === null ? name.replace('th_v4_', 'ss_v3_') : name);
  } catch {
    return [];
  }
}
function values(field: List, b: any) {
  const hidden = new Set(array(b.hiddenItems?.[field]));
  return [...new Set([...array(b[field]), ...array(classicList(field))])].filter(
    (id) => !hidden.has(id),
  );
}
export function items(field: List) {
  return values(field, read(key));
}
function commit(b: any) {
  try {
    localStorage.setItem(key, JSON.stringify(b));
    window.dispatchEvent(new Event('study'));
  } catch {
    alert('Unable to save. Check browser storage.');
  }
}
export function toggle(field: List, id: string) {
  const b = read(key),
    current = values(field, b),
    on = !current.includes(id);
  const hidden = new Set(array(b.hiddenItems?.[field]));
  if (on) hidden.delete(id);
  else hidden.add(id);
  (b.hiddenItems ??= {})[field] = [...hidden];
  b[field] = on ? [id, ...current] : current.filter((v) => v !== id);
  commit(b);
}
export function note(id: string): string {
  const val = read(key).notes?.[id] ?? read('th_v4_notes')[id];
  return typeof val === 'string' ? val : '';
}
export function annotate(id: string, value: string) {
  const b = read(key);
  b.notes = { ...b.notes, [id]: value };
  commit(b);
}

export function record(c: string, id: string): RecordData {
  const original = c === 'python' ? read('th_python_v1') : read('th_courses_v1')[c];
  const backup: Backup = read(key);
  const entry = {
    ...original?.[id],
    ...(c === 'python' ? backup.python : backup.courses?.[c])?.[id],
  };
  return { notes: entry.notes, bookmark: entry.bookmark };
}
export function update(c: string, id: string, change: RecordData) {
  const backup = read(key);
  const bucket = c === 'python' ? (backup.python ??= {}) : ((backup.courses ??= {})[c] ??= {});
  bucket[id] = { ...bucket[id], ...change };
  try {
    localStorage.setItem(key, JSON.stringify(backup));
    window.dispatchEvent(new Event('study'));
  } catch {
    alert('Storage is full or unavailable. Your latest change could not be saved.');
  }
}
export function stories() {
  return { ...read('ss_v3_stars'), ...read('th_v4_stars'), ...read(key).stars };
}
export function saveStory(id: string, text: string) {
  const b = read(key);
  b.stars = { ...b.stars, [id]: text };
  commit(b);
}
