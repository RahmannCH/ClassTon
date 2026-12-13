export type Role = "siswa" | "guru";

export type Submission = { code: string; passed: boolean; at: string };

export type Profile = {
  id: string;
  name: string;
  role: Role;
  classCode?: string;
  xp: number;
  streak: number;
  lastActive: string;
  badges: string[];
  done: string[];
  submissions: Record<string, Submission>;
};

export type ClassRoom = { id: string; name: string; code: string; teacher: string };

type Store = { profiles: Profile[]; classes: ClassRoom[]; currentId: string | null };

const KEY = "classton.v1";

const empty: Store = { profiles: [], classes: [], currentId: null };

export function load(): Store {
  try {
    return { ...empty, ...JSON.parse(localStorage.getItem(KEY) ?? "{}") };
  } catch {
    return { ...empty };
  }
}

function save(s: Store) {
  localStorage.setItem(KEY, JSON.stringify(s));
}

export function currentProfile(): Profile | null {
  const s = load();
  return s.profiles.find((p) => p.id === s.currentId) ?? null;
}

export function listProfiles(): Profile[] {
  return load().profiles;
}

export function listClasses(): ClassRoom[] {
  return load().classes;
}

export function setCurrent(id: string) {
  const s = load();
  s.currentId = id;
  save(s);
}

export function createProfile(name: string, role: Role, classCode?: string): Profile {
  const s = load();
  const p: Profile = {
    id: crypto.randomUUID(),
    name,
    role,
    classCode,
    xp: 0,
    streak: 0,
    lastActive: new Date().toISOString(),
    badges: [],
    done: [],
    submissions: {},
  };
  s.profiles.push(p);
  s.currentId = p.id;
  save(s);
  return p;
}

export function createClass(name: string, teacher: string): ClassRoom {
  const s = load();
  const c: ClassRoom = {
    id: crypto.randomUUID(),
    name,
    code: Math.random().toString(36).slice(2, 7).toUpperCase(),
    teacher,
  };
  s.classes.push(c);
  save(s);
  return c;
}

export function touch() {
  const s = load();
  const p = s.profiles.find((x) => x.id === s.currentId);
  if (!p) return;
  const today = new Date().toDateString();
  const last = new Date(p.lastActive).toDateString();
  if (last !== today) {
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    p.streak = last === yesterday ? p.streak + 1 : 1;
  }
  p.lastActive = new Date().toISOString();
  save(s);
}

export function completeLesson(lessonSlug: string, xp: number, submission?: Submission) {
  const s = load();
  const p = s.profiles.find((x) => x.id === s.currentId);
  if (!p) return;
  if (!p.done.includes(lessonSlug)) {
    p.done.push(lessonSlug);
    p.xp += xp;
  }
  if (submission) p.submissions[lessonSlug] = submission;
  const badgeAt = [3, 5, 8, 10];
  for (const n of badgeAt) {
    const b = `bab-${n}`;
    if (p.done.length >= n && !p.badges.includes(b)) p.badges.push(b);
  }
  save(s);
}

export function exportData(): string {
  return JSON.stringify(load(), null, 2);
}

export function importData(json: string): boolean {
  try {
    const parsed = JSON.parse(json) as Store;
    if (!Array.isArray(parsed.profiles)) return false;
    save({ profiles: parsed.profiles, classes: parsed.classes ?? [], currentId: parsed.currentId ?? null });
    return true;
  } catch {
    return false;
  }
}

export function levelOf(xp: number): number {
  return Math.floor(xp / 100) + 1;
}
