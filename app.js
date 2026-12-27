/* Yaz 2.0. Plain JavaScript, no build step. All data stays on the phone (localStorage). */
'use strict';

const KEY = 'yaz-gym-v2';
const KEY_V1 = 'yaz-gym-v1'; // read once when upgrading and never written, so 1.0 data survives untouched
const DOW_NAME = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const DOW_ABBR = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const DOW_LETTER = ['Su', 'M', 'Tu', 'W', 'Th', 'F', 'Sa'];
const WEEK = [1, 2, 3, 4, 5, 6, 0]; // Monday first
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const ACCENTS = [
  { id: 'rose', name: 'Rose', c: '#e0316b', ink: '#ffffff', h: 6 },
  { id: 'coral', name: 'Coral', c: '#d8462a', ink: '#ffffff', h: 35 },
  { id: 'gold', name: 'Gold', c: '#f2b02c', ink: '#2a1a00', h: 78 },
  { id: 'sage', name: 'Sage', c: '#56c08d', ink: '#04261a', h: 160 },
  { id: 'teal', name: 'Teal', c: '#2bb7c3', ink: '#032b30', h: 205 },
  { id: 'ocean', name: 'Ocean', c: '#2f6be0', ink: '#ffffff', h: 260 },
  { id: 'lavender', name: 'Lavender', c: '#7a5ae6', ink: '#ffffff', h: 288 },
  { id: 'plum', name: 'Plum', c: '#a83fbd', ink: '#ffffff', h: 322 },
];
const RECOVERY_ITEMS = ['Walk', 'Stretching', 'Mobility', 'Foam rolling', 'Yoga', 'Swim', 'Cycle', 'Sauna'];
const TIMER_PRESETS = [30, 60, 90, 120, 180];
const INCS = [0.5, 1, 1.25, 2, 2.5, 5];
const FEELS = { easy: 'Easy', good: 'Just right', hard: 'Too hard' };

/* ───── Icons ───── */
const svg = (d, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const I = {
  dumbbell: svg('<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9.5v5M20.5 9.5v5M6.5 12h11"/>'),
  calendar: svg('<rect x="3" y="4.5" width="18" height="16.5" rx="3.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>'),
  chart: svg('<path d="M4 4v16h16"/><path d="M8 15l3.5-4 3 2.5L20 7"/>'),
  list: svg('<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r=".6"/><circle cx="4.5" cy="12" r=".6"/><circle cx="4.5" cy="18" r=".6"/>'),
  sliders: svg('<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/>'),
  timer: svg('<circle cx="12" cy="13.5" r="7.5"/><path d="M12 10v3.5l2.2 1.6M9.5 2.5h5M19 6.5l1.2-1.2"/>'),
  check: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
  plus: svg('<path d="M12 5v14M5 12h14"/>'),
  minus: svg('<path d="M5 12h14"/>'),
  x: svg('<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>'),
  trash: svg('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 002 2h6a2 2 0 002-2l1-12M9 7V4.5h6V7"/>'),
  pencil: svg('<path d="M4 20h4L19 9a2.8 2.8 0 00-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/>'),
  note: svg('<path d="M6 3.5h9l4 4V20a.5.5 0 01-.5.5h-12A.5.5 0 016 20V3.5z"/><path d="M9 11h6M9 15h4"/>'),
  up: svg('<path d="M6 15l6-6 6 6"/>'),
  down: svg('<path d="M6 9l6 6 6-6"/>'),
  right: svg('<path d="M9 6l6 6-6 6"/>'),
  arrowUp: svg('<path d="M12 19V5M6 11l6-6 6 6"/>'),
  arrowDown: svg('<path d="M12 5v14M6 13l6 6 6-6"/>'),
  trophy: svg('<path d="M8 4h8v5a4 4 0 01-8 0V4zM8 6H5.5a2.5 2.5 0 002.8 4M16 6h2.5a2.5 2.5 0 01-2.8 4M12 13v4M9 21h6M10 17h4v4h-4z"/>'),
  flame: svg('<path d="M12 3c1 4 5.5 5.5 5.5 10.5a5.5 5.5 0 01-11 0c0-2.6 1.4-4.3 2.6-5.3 0 2 1 3.3 2.2 3.3C11.3 8.4 10.5 6 12 3z"/>'),
  leaf: svg('<path d="M5 19c0-8.5 5.5-14 15-14 0 9.5-5.5 15-14 15"/><path d="M5 19l7.5-7.5"/>'),
  moon: svg('<path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/>'),
  play: svg('<path d="M8 5.5v13l11-6.5-11-6.5z"/>', 'fill'),
  pause: svg('<rect x="6.5" y="5" width="3.8" height="14" rx="1.2"/><rect x="13.7" y="5" width="3.8" height="14" rx="1.2"/>', 'fill'),
  reset: svg('<path d="M4.5 12a7.5 7.5 0 107.5-7.5 7.6 7.6 0 00-5.6 2.5"/><path d="M6 3v4h4"/>'),
  search: svg('<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>'),
  download: svg('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>'),
  upload: svg('<path d="M12 20V9M7 14l5-5 5 5M5 4h14"/>'),
  clock: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
  swap: svg('<path d="M4 8h13M13 4l4 4-4 4M20 16H7M11 12l-4 4 4 4"/>'),
  help: svg('<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 014.8.9c0 1.7-2.4 2-2.4 3.7M12 17.2v.1"/>'),
  share: svg('<path d="M12 15V3.5M8 7l4-4 4 4M6 11H5v9.5h14V11h-1"/>'),
  sparkle: svg('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/>'),
};

/* ───── Small helpers ───── */
const $ = (s, el = document) => el.querySelector(s);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = (n) => String(n).padStart(2, '0');
const dkey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fromKey = (k) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const num = (v) => { if (v === '' || v == null) return null; const n = parseFloat(String(v).replace(',', '.')); return Number.isFinite(n) ? n : null; };
const fmtW = (w) => (w == null || w === '' ? '' : String(Math.round(Number(w) * 100) / 100));
const fmtK = (n) => Math.round(n).toLocaleString('en-GB');
const mmss = (s) => { s = Math.max(0, Math.ceil(s)); return `${Math.floor(s / 60)}:${pad(s % 60)}`; };
const dur = (ms) => { const m = Math.max(1, Math.round(ms / 60000)); return m < 60 ? `${m} min` : `${Math.floor(m / 60)}h ${pad(m % 60)}m`; };
const reps = (it) => (it.repMin === it.repMax ? `${it.repMin}` : `${it.repMin}–${it.repMax}`);
const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
const weekStart = (d) => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; };
const prettyDate = (k) => { const d = fromKey(k); return `${DOW_NAME[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`; };

/* ───── Seed data (Yaz's current plan) ───── */
function seed() {
  const exercises = {};
  const byName = {};
  const ex = (name, o = {}) => {
    const k = name.toLowerCase();
    if (byName[k]) return byName[k];
    const id = uid();
    exercises[id] = newExercise(id, name);
    return (byName[k] = id);
  };
  const it = (name, sets, min, max = min, o) => ({ exId: ex(name, o), sets, repMin: min, repMax: max });

  const days = {
    1: { name: 'Legs', tag: 'Quads, hamstrings & glutes', type: 'workout', items: [
      it('Barbell back squats', 3, 8, 10), it('Hack squat', 3, 10), it('V-squat machine', 2, 10),
      it('Leg press', 2, 12), it('Leg extensions', 2, 12), it('Leg curls', 2, 12),
      it('Bulgarian split squats', 2, 10, 10, { side: true }), it('Calf raises', 2, 15),
      it('Hip abductor', 2, 15), it('Hip adductor', 2, 15),
    ] },
    2: { name: 'Chest, shoulders & triceps', tag: 'Push', type: 'workout', items: [
      it('Chest press machine', 3, 10), it('Incline press (Smith machine)', 2, 10), it('Pec deck', 2, 12),
      it('Cable chest fly', 2, 12), it('Shoulder press', 2, 10), it('Lateral raises', 3, 12),
      it('Upright rows', 2, 12), it('Tricep pushdowns', 2, 12), it('Overhead tricep extensions', 2, 12),
      it('Tricep machine', 2, 12), it('Assisted dips', 2, 8, 10, { assisted: true }),
    ] },
    3: { name: 'Recovery', tag: 'Rest or comfortable everyday activity', type: 'recovery', items: [] },
    4: { name: 'Glutes & hamstrings', tag: 'Glute priority', type: 'workout', items: [
      it('Hip thrust machine', 3, 10), it('Standing hip thrust machine', 2, 10),
      it('Bulgarian split squats', 2, 10, 10, { side: true }), it('Cable glute kickbacks', 2, 12),
      it('Leg curls', 2, 12), it('Leg extensions', 2, 12), it('Hip abductor', 2, 15), it('Hip adductor', 2, 15),
    ] },
    5: { name: 'Back & biceps', tag: 'Pull', type: 'workout', items: [
      it('Assisted pull-ups', 3, 8, 10, { assisted: true }), it('Lat pulldowns', 2, 10, 12),
      it('Close-grip lat pulldowns', 2, 10, 12), it('Seated cable rows', 2, 10, 12),
      it('Supinated cable rows', 2, 10, 12), it('Chest-supported rows', 2, 10), it('Reverse pec deck', 2, 12),
      it('Cable face pulls', 2, 12), it('Straight-arm cable pulldowns', 2, 12), it('Cable bicep curls', 2, 12),
      it('Hammer curls', 2, 12),
    ] },
    6: { name: 'Rest', tag: '', type: 'rest', items: [] },
    0: sundayDay((n) => ex(n)),
  };
  return {
    v: 2,
    sundaySet: true,
    goals: [{ from: '0000-00-00', n: 4 }],
    lastBackup: null,
    settings: defaultSettings(),
    exercises,
    days,
    sessions: [],
    active: null,
    timer: null,
  };
}
function newExercise(id, name) {
  const l = LIB[name.trim().toLowerCase()];
  return { id, name, lib: l ? name.trim().toLowerCase() : null, kind: l?.kind || 'w', perSide: !!l?.side, assisted: !!l?.assisted, muscle: null, note: '' };
}
function sundayDay(idFor) {
  return { name: 'Full body', tag: 'A bit of everything', type: 'workout', items: SUNDAY.map(([n, sets, repMin, repMax]) => ({ exId: idFor(n), sets, repMin, repMax })) };
}
function defaultSettings() {
  return { accent: 'rose', theme: 'dark', rest: 90, inc: 2.5, bar: 20, autoRest: true, sound: true, wake: true };
}

/* ───── Persistence and upgrade from 1.0 ───── */
function load() {
  let raw = null;
  try {
    raw = localStorage.getItem(KEY) || localStorage.getItem(KEY_V1);
    if (raw) return normalise(JSON.parse(raw));
  } catch (e) {
    console.warn('Load failed', e);
    try { if (raw) localStorage.setItem('yaz-gym-unreadable', raw); } catch (_) { /* ignore */ }
  }
  return seed();
}
function normalise(s) {
  if (!s || typeof s !== 'object' || !s.days || !s.exercises) throw new Error('Not a Yaz backup');
  s.settings = { ...defaultSettings(), ...(s.settings || {}) };
  s.sessions = Array.isArray(s.sessions) ? s.sessions : [];
  s.active = s.active || null;
  s.timer = s.timer || null;
  s.lastBackup = s.lastBackup || null;
  for (let d = 0; d < 7; d++) s.days[d] = s.days[d] || { name: 'Rest', tag: '', type: 'rest', items: [] };
  if (!(s.v >= 2)) upgrade(s);
  setSunday(s);
  s.goals = s.goals?.length ? s.goals : [{ from: '0000-00-00', n: 4 }];
  return s;
}
function upgrade(s) {
  // The weekly goal used to be "number of workout days". Keep that number so her streak isn't changed by Sunday.
  s.goals = [{ from: '0000-00-00', n: Object.values(s.days).filter((d) => d.type === 'workout').length || 4 }];
  for (const e of Object.values(s.exercises)) {
    const fresh = newExercise(e.id, e.name);
    s.exercises[e.id] = { ...fresh, ...e, lib: fresh.lib, kind: fresh.kind };
  }
  s.v = 2;
}
/* Puts the full body workout on Sunday, once. Leaves her own Sunday exercises alone, and if she makes Sunday a rest day later it stays that way. */
function setSunday(s) {
  if (s.sundaySet) return;
  s.sundaySet = true;
  if (s.days[0].type === 'workout' && s.days[0].items.length) return;
  s.days[0] = sundayDay((n) => {
    const have = Object.values(s.exercises).find((e) => e.name.toLowerCase() === n.toLowerCase());
    if (have) return have.id;
    const id = uid();
    s.exercises[id] = newExercise(id, n);
    return id;
  });
}
let saveQueued = false;
function save() {
  if (saveQueued) return;
  saveQueued = true;
  queueMicrotask(() => {
    saveQueued = false;
    try { localStorage.setItem(KEY, JSON.stringify(S)); }
    catch (e) { toast('Couldn’t save. Storage may be full.'); }
  });
}

let S = load();
const U = {
  view: 'today', dow: new Date().getDay(), openedOn: dkey(), sheet: null,
  focus: !!S.active, sel: null, hold: null, short: false,
  prog: 'muscles', range: 7, filter: 'all', timerPick: S.settings.rest,
  rec: { items: [], steps: '', note: '' },
};
save();

/* ───── Exercise facts ───── */
const EX = (id) => S.exercises[id] || { id, name: 'Exercise', kind: 'w' };
const exName = (id) => EX(id).name;
const libOf = (ex) => LIB[ex.lib] || LIB[ex.name.toLowerCase()] || null;
function muscles(ex) {
  if (ex.muscle) return { p: [ex.muscle], s: [] };
  const l = libOf(ex);
  if (l) return l;
  const g = GUESS.find(([re]) => re.test(ex.name.toLowerCase()));
  return { p: g ? [g[1]] : [], s: [] };
}
const unit = (ex) => (ex.kind === 'timed' ? 'secs' : 'reps');
const target = (it, ex) => `${it.sets} × ${reps(it)}${ex.kind === 'timed' ? ' secs' : ''}${ex.perSide ? ' each side' : ''}`;
function lastLine(sets, ex = {}) {
  if (!sets.length) return '';
  const ws = new Set(sets.map((s) => s.w));
  const u = ex.kind === 'timed' ? ' secs' : ex.kind === 'bw' ? ' reps' : '';
  if (ws.size === 1) return sets[0].w != null ? `${fmtW(sets[0].w)} kg × ${sets.map((s) => s.r).join(', ')}` : sets.map((s) => s.r).join(', ') + (u || ' reps');
  return sets.map((s) => (s.w != null ? `${fmtW(s.w)}×${s.r}` : `${s.r}`)).join(', ');
}
/* Newest first: every time this exercise was done */
function entriesFor(exId, limit = Infinity, sessions = S.sessions) {
  const out = [];
  for (const s of sessions) {
    if (s.type !== 'workout') continue;
    for (const e of s.entries) if (e.exId === exId && e.sets.length) out.push({ date: s.date, feel: s.feel, sets: e.sets });
    if (out.length >= limit) break;
  }
  return out;
}
const lastEntry = (exId) => entriesFor(exId, 1)[0] || null;
/* Ready to progress: every set of a full-length session hit the top of the range */
function suggestion(exId, item) {
  const ex = EX(exId);
  if (ex.kind !== 'w' || !item) return null;
  const recent = entriesFor(exId, 4);
  const full = recent.find((e) => e.sets.length >= item.sets);
  if (!full || full.feel === 'hard' || !full.sets.every((s) => s.r >= item.repMax)) return null;
  const ws = full.sets.map((s) => s.w).filter((w) => w != null);
  if (!ws.length) return null;
  const inc = S.settings.inc;
  const since = recent.slice(0, recent.indexOf(full)).flatMap((e) => e.sets.map((s) => s.w)).filter((w) => w != null);
  if (ex.assisted) {
    const base = Math.min(...ws);
    const w = Math.max(0, Math.round((base - inc) * 100) / 100);
    if (base <= 0 || since.some((x) => x <= w)) return null;
    return { w, label: w === 0 ? 'Try it with no assistance' : `Try less help: ${fmtW(w)} kg` };
  }
  const w = Math.round((Math.max(...ws) + inc) * 100) / 100;
  if (since.some((x) => x >= w)) return null;
  return { w, label: `Go up to ${fmtW(w)} kg` };
}
/* One number per session that should improve over time */
function topOf(ex, sets) {
  if (ex.kind !== 'w') return sets.length ? Math.max(...sets.map((s) => s.r || 0)) : null;
  const ws = sets.map((s) => s.w).filter((w) => w != null);
  return ws.length ? (ex.assisted ? Math.min(...ws) : Math.max(...ws)) : null;
}
const better = (ex, a, b) => (ex.kind === 'w' && ex.assisted ? a < b : a > b);
const topUnit = (ex) => (ex.kind === 'timed' ? 'secs' : ex.kind === 'bw' ? 'reps' : 'kg');
function bestFor(exId) {
  const ex = EX(exId);
  let best = null;
  for (const e of entriesFor(exId)) { const t = topOf(ex, e.sets); if (t != null && (best == null || better(ex, t, best))) best = t; }
  return best;
}
/* Personal bests are worked out from history, so edits and deletions stay honest */
function recomputePbs() {
  S.sessions.sort((a, b) => b.start - a.start);
  const best = {};
  for (let i = S.sessions.length - 1; i >= 0; i--) {
    const s = S.sessions[i];
    if (s.type !== 'workout') continue;
    s.pbs = [];
    for (const e of s.entries) {
      const ex = EX(e.exId);
      const t = topOf(ex, e.sets);
      if (t == null) continue;
      if (best[e.exId] != null && better(ex, t, best[e.exId])) s.pbs.push({ exId: e.exId, w: t });
      if (best[e.exId] == null || better(ex, t, best[e.exId])) best[e.exId] = t;
    }
  }
}
function itemFor(exId, dow) {
  return S.days[dow]?.items.find((i) => i.exId === exId) || Object.values(S.days).flatMap((d) => d.items).find((i) => i.exId === exId);
}
const sessionsOn = (key) => S.sessions.filter((s) => s.date === key);
const workouts = () => S.sessions.filter((s) => s.type === 'workout');
const setCount = (entries) => entries.reduce((n, e) => n + e.sets.length, 0);
function volume(entries) {
  let v = 0;
  for (const e of entries) if (!EX(e.exId).assisted) for (const s of e.sets) v += (s.w || 0) * (s.r || 0);
  return v;
}
const heavy = (kg) => (kg >= 10000 ? `${(kg / 1000).toFixed(1).replace(/\.0$/, '')} t` : `${fmtK(kg)} kg`);

/* Weeks, goals, streaks */
const goalFor = (key) => { let n = 4; for (const g of S.goals) if (g.from <= key) n = g.n; return n; };
const currentGoal = () => goalFor(dkey(weekStart(new Date())));
function weekCounts() {
  const seen = {};
  for (const s of workouts()) { const k = dkey(weekStart(fromKey(s.date))); (seen[k] = seen[k] || new Set()).add(s.date); }
  const out = {};
  for (const k in seen) out[k] = seen[k].size;
  return out;
}
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
function streaks() {
  const c = weekCounts();
  const keys = Object.keys(c).sort();
  let best = 0, run = 0;
  const now = weekStart(new Date());
  if (keys.length) {
    for (let d = fromKey(keys[0]); d <= now; d = addDays(d, 7)) {
      const k = dkey(d);
      if ((c[k] || 0) >= goalFor(k)) { run++; best = Math.max(best, run); }
      else if (d < now) run = 0; // this week isn't over yet, so it can't break a streak
    }
  }
  return { now: run, best };
}
/* Sets per muscle: main muscles count 1, helpers count a half */
function muscleLoad(entries, count = (e) => e.sets.length) {
  const m = {};
  for (const e of entries) {
    const { p, s } = muscles(EX(e.exId));
    for (const k of p) m[k] = (m[k] || 0) + count(e);
    for (const k of s) m[k] = (m[k] || 0) + count(e) / 2;
  }
  return m;
}
const estimate = (items) => { const m = items.reduce((n, i) => n + i.sets * (40 + S.settings.rest) + 60, 0) / 60; return Math.max(5, Math.round(m / 5) * 5); };
/* Short on time: one exercise per main muscle first, then fill up to about half the session */
function shorten(items) {
  const keep = new Set(), hit = new Set();
  const max = Math.max(4, Math.ceil(items.length * 0.55));
  items.forEach((it, i) => { const p = muscles(EX(it.exId)).p; if (keep.size < max && p.some((m) => !hit.has(m))) { keep.add(i); p.forEach((m) => hit.add(m)); } });
  items.forEach((_, i) => { if (keep.size < max) keep.add(i); });
  return items.filter((_, i) => keep.has(i));
}
const todaysItems = () => { const it = S.days[U.dow].items; return U.short ? shorten(it) : it; };

/* ───── Milestones ───── */
function milestones() {
  const w = workouts();
  const tonnes = Math.floor(w.reduce((n, s) => n + volume(s.entries), 0) / 1000);
  const groups = [
    ['workouts', 'workout', w.length, [1, 10, 25, 50, 100, 200]],
    ['streak', 'week streak', streaks().best, [2, 4, 8, 12, 26, 52]],
    ['pbs', 'personal best', w.reduce((n, s) => n + (s.pbs?.length || 0), 0), [1, 10, 25, 50, 100, 200]],
    ['tonnes', 'tonnes lifted', tonnes, [5, 25, 50, 100, 250, 500]],
  ];
  return groups.flatMap(([g, label, have, steps]) => steps.map((n) => ({
    id: `${g}${n}`, g, n, have, done: have >= n,
    label: g === 'streak' || g === 'tonnes' ? label : n === 1 ? (g === 'workouts' ? 'First workout' : 'First best') : `${label}s`,
  })));
}
const plate = (m) => `<div class="plate ${m.done ? 'on' : ''}"><i><b>${m.n}</b></i><span>${m.label}</span></div>`;

/* ───── Muscle map ───── */
function figure(view, lvl, cls = '') {
  const half = (d, a) => `<path d="${d}" ${a}/><path d="${d}" ${a} transform="matrix(-1 0 0 1 100 0)"/>`;
  const base = [BODY.bun, BODY.head, BODY.skin].map((d) => half(d, 'class="b"')).join('');
  const parts = Object.entries(BODY[view]).map(([m, d]) => {
    const l = lvl[m] || 0;
    return half(d, 'class="m"') + (l ? half(d, `class="lit" style="opacity:${l.toFixed(2)}"`) : '');
  }).join('');
  return `<svg class="fig ${cls}" viewBox="12 -7 76 217" aria-hidden="true">${base}${parts}</svg>`;
}
const pair = (lvl) => `<div class="figs">${figure('front', lvl)}${figure('back', lvl)}</div>`;
function levels(load) {
  const max = Math.max(1, ...Object.values(load));
  const out = {};
  for (const k in load) if (load[k] > 0) out[k] = 0.25 + 0.75 * Math.min(1, load[k] / max);
  return out;
}
const levelsEx = (ex) => { const { p, s } = muscles(ex); return Object.fromEntries([...s.map((m) => [m, 0.42]), ...p.map((m) => [m, 1])]); };
const sideFor = (ex) => { const p = muscles(ex).p; const hits = (v) => p.filter((m) => BODY[v][m]).length; return hits('back') > hits('front') || ['glutes', 'triceps', 'calves'].includes(p[0]) ? 'back' : 'front'; };
const muscleText = (load, n = 3) => { const a = Object.entries(load).sort((x, y) => y[1] - x[1]).slice(0, n).map(([k]) => MUSCLES[k]); return a.join(', '); };

/* ───── Theme ───── */
const mq = window.matchMedia('(prefers-color-scheme: dark)');
function applyTheme() {
  const st = S.settings;
  const a = ACCENTS.find((x) => x.id === st.accent) || ACCENTS[0];
  const root = document.documentElement;
  root.dataset.theme = st.theme === 'auto' ? (mq.matches ? 'dark' : 'light') : st.theme;
  root.style.setProperty('--accent', a.c);
  root.style.setProperty('--on-accent', a.ink);
  root.style.setProperty('--h', a.h);
  $('meta[name="theme-color"]').content = a.c;
}
mq.addEventListener?.('change', () => S.settings.theme === 'auto' && applyTheme());

/* ───── Render ───── */
const inFocus = () => U.view === 'today' && S.active && U.focus;
function render() {
  applyTheme();
  document.body.classList.toggle('focus', !!inFocus());
  $('#main').innerHTML = inFocus() ? vFocus() : { today: vToday, history: vHistory, progress: vProgress, plan: vPlan }[U.view]();
  renderDock();
  const tabs = [['today', 'Today', I.dumbbell], ['history', 'History', I.calendar], ['progress', 'Progress', I.chart], ['plan', 'Plan', I.list]];
  $('#tabs').innerHTML = tabs.map(([id, label, ic]) => `<button class="tab ${U.view === id ? 'on' : ''}" ${U.view === id ? 'aria-current="page"' : ''} data-a="tab" data-v="${id}">${ic}<span>${label}</span></button>`).join('');
  renderPill();
}
const hero = (title, sub, body = '', tools = '') => `<header class="hero"><div class="hero-top"><div><p>${sub}</p><h1>${title}</h1></div><div class="tools">${tools}</div></div>${body}</header>`;
const TOOLS = `<button class="round" data-a="openTimer" aria-label="Rest timer">${I.timer}</button><button class="round" data-a="openSettings" aria-label="Settings">${I.sliders}</button>`;

function renderDock() {
  let h = '';
  if (inFocus()) h = focusDock();
  else if (S.active) h = `<button class="btn" data-a="resume">${I.play}Back to ${esc(S.active.dayName.toLowerCase())}</button>`;
  else if (U.view === 'today') {
    const day = S.days[U.dow];
    if (day.type === 'workout' && day.items.length) h = `<button class="btn" data-a="start">Start ${esc(day.name.toLowerCase())}</button>`;
  }
  $('#dock').innerHTML = h ? `<div class="inner">${h}</div>` : '';
  document.body.classList.toggle('has-dock', !!h);
}

/* ───── Today ───── */
function dayStrip(sel, cls = '') {
  const now = new Date(), ws = weekStart(now);
  return `<div class="days ${cls}">${WEEK.map((dow, i) => {
    const done = sessionsOn(dkey(addDays(ws, i))).length > 0;
    const t = S.days[dow].type;
    return `<button class="day ${dow === sel ? 'sel' : ''} ${t === 'rest' ? 'rest' : ''}" data-a="pickDay" data-dow="${dow}" aria-label="${DOW_NAME[dow]}, ${esc(S.days[dow].name)}${done ? ', done' : ''}" aria-pressed="${dow === sel}">
      <i>${DOW_LETTER[dow]}${done ? `<u>${I.check}</u>` : ''}</i><span class="${dow === now.getDay() ? 'now' : ''}"></span></button>`;
  }).join('')}</div>`;
}
function vToday() {
  const now = new Date(), dow = U.dow, day = S.days[dow];
  const sub = dow === now.getDay() ? `${DOW_NAME[dow]} ${now.getDate()} ${MONTHS[now.getMonth()]}` : `Looking at ${DOW_NAME[dow]}`;
  if (day.type !== 'workout') {
    const rest = day.type === 'rest';
    return hero(esc(day.name), sub, dayStrip(dow), TOOLS) + `<div class="page">${nudges()}${rest ? restView() : recoveryView()}</div>`;
  }
  const items = todaysItems();
  const load = muscleLoad(items, (e) => e.sets);
  const body = items.length ? `<div class="hero-main"><dl>
      <div><dd>${items.length}</dd><dt>exercises</dt></div><div><dd>${items.reduce((n, i) => n + i.sets, 0)}</dd><dt>sets</dt></div><div><dd>${estimate(items)}</dd><dt>minutes or so</dt></div>
    </dl>${pair(levels(load))}</div>` : '';
  return hero(esc(day.name), sub, dayStrip(dow) + body, TOOLS) + `<div class="page">${nudges()}${sessionList(day, items, dow)}</div>`;
}
function nudges() {
  const n = workouts().length, b = S.lastBackup;
  const since = n - (b ? b.count : 0);
  if (since < 8 || S.active) return '';
  return `<button class="notice" data-a="export">${I.download}<span><b>Back up ${since} workouts</b>They’re only on this phone. It takes a few seconds.</span></button>`;
}
function sessionList(day, items, dow) {
  if (!day.items.length) return `<div class="empty"><h2>No exercises yet</h2><p>Add some and they’ll show up here.</p><button class="btn quiet" data-a="editDay" data-dow="${dow}">Edit ${DOW_NAME[dow]}</button></div>`;
  const done = sessionsOn(dkey()).find((s) => s.type === 'workout' && s.dow === dow);
  let h = '';
  if (done) h += `<button class="notice" data-a="openSession" data-id="${done.id}">${I.check}<span><b>Done today</b>${setCount(done.entries)} sets in ${dur(done.end - done.start)}</span></button>`;
  if (shorten(day.items).length < day.items.length) h += `<label class="line"><div class="grow"><b>Short on time</b><small>Keeps the exercises that cover the most, about ${estimate(shorten(day.items))} minutes</small></div><input type="checkbox" class="switch" data-a="short" ${U.short ? 'checked' : ''}></label>`;
  h += `<button class="line" data-a="warmup"><div class="grow"><b>Warm up first</b><small>About 5 minutes</small></div>${I.right}</button>`;
  h += `<ol class="exlist">${items.map((it) => {
    const ex = EX(it.exId), last = lastEntry(it.exId), sug = suggestion(it.exId, it);
    return `<li><button class="line" data-a="guide" data-id="${it.exId}"><div class="grow"><b>${esc(ex.name)}</b>
      <small>${sug ? `<em>${I.arrowUp}${esc(sug.label)}</em>` : last ? `Last time ${lastLine(last.sets, ex)}` : 'First time'}</small></div><span class="n">${it.sets} × ${reps(it)}${ex.kind === 'timed' ? 's' : ''}</span></button></li>`;
  }).join('')}</ol>`;
  return h;
}
function recoveryView() {
  const logged = sessionsOn(dkey()).find((s) => s.type === 'recovery');
  if (logged && U.dow === new Date().getDay()) {
    const r = logged.recovery;
    return `<div class="empty"><h2>Recovery logged</h2><p>${esc([r.items.join(', '), r.steps ? `${fmtK(r.steps)} steps` : ''].filter(Boolean).join('. ') || 'Rest taken.')}</p>${r.note ? `<p>“${esc(r.note)}”</p>` : ''}</div>`;
  }
  const R = U.rec;
  return `<h2 class="h">What did you do?</h2>
    <div class="chips">${RECOVERY_ITEMS.map((x) => `<button class="chip ${R.items.includes(x) ? 'on' : ''}" aria-pressed="${R.items.includes(x)}" data-a="recItem" data-x="${x}">${x}</button>`).join('')}</div>
    <label class="field"><span>Steps, if you know them</span><input class="input" data-f="rec.steps" inputmode="numeric" placeholder="8,000" value="${esc(R.steps)}"></label>
    <label class="field"><span>How do you feel?</span><textarea class="input" data-f="rec.note" placeholder="Sore legs, slept well">${esc(R.note)}</textarea></label>
    <button class="btn" data-a="logRecovery">Log recovery for today</button>`;
}
function restView() {
  return `<div class="empty"><h2>Nothing to do today</h2><p>Rest is when your muscles rebuild. If you missed a session, you can pick it up here.</p></div>
    ${WEEK.filter((d) => S.days[d].type === 'workout').map((d) => `<button class="line" data-a="pickDay" data-dow="${d}"><div class="grow"><b>${esc(S.days[d].name)}</b><small>${DOW_NAME[d]}, ${S.days[d].items.length} exercises</small></div>${I.right}</button>`).join('')}`;
}

/* ───── Workout: one exercise at a time ───── */
const cur = () => S.active.entries[S.active.cur];
const doneSets = (e) => e.sets.filter((s) => s.done).length;
const isDone = (e) => e.sets.length > 0 && e.sets.every((s) => s.done);
const selSet = () => { const e = cur(); if (U.sel != null && e.sets[U.sel]) return U.sel; const i = e.sets.findIndex((s) => !s.done); return i < 0 ? null : i; };
function nextIndex() {
  const A = S.active, n = A.entries.length;
  for (let k = 1; k <= n; k++) { const i = (A.cur + k) % n; if (!isDone(A.entries[i])) return i; }
  return null;
}
function plates(w) {
  const side = (w - S.settings.bar) / 2;
  if (!(w > 0)) return '';
  if (side < 0) return `The bar alone is ${S.settings.bar} kg`;
  if (side === 0) return `Just the ${S.settings.bar} kg bar`;
  let left = side; const out = [];
  for (const p of [20, 15, 10, 5, 2.5, 1.25]) while (left >= p - 1e-9) { out.push(p); left -= p; }
  return left > 0.01 ? '' : `Each side: ${out.join(' + ')} kg`;
}
function vFocus() {
  const A = S.active;
  A.cur = clamp(A.cur || 0, 0, A.entries.length - 1);
  const e = cur(), ex = EX(e.exId), last = lastEntry(e.exId), sug = suggestion(e.exId, e.target);
  const i = selSet(), s = i == null ? null : e.sets[i];
  const w = ex.kind === 'w';
  const step = (k, label, val, ph) => `<div class="step"><span>${label}</span><div>
      <button data-a="nudge" data-k="${k}" data-s="-1" aria-label="Less">${I.minus}</button>
      <input data-k="${k}" data-si="${i}" inputmode="${k === 'w' ? 'decimal' : 'numeric'}" enterkeyhint="done" value="${esc(val)}" placeholder="${ph}" aria-label="${label}">
      <button data-a="nudge" data-k="${k}" data-s="1" aria-label="More">${I.plus}</button></div></div>`;
  const nx = nextIndex();
  return `<header class="hero fh">
      <div class="fh-top"><button class="round" data-a="minimise" aria-label="Leave workout open and go back">${I.down}</button>
        <div class="segs" role="img" aria-label="Exercise ${A.cur + 1} of ${A.entries.length}">${A.entries.map((x, k) => `<i class="${k === A.cur ? 'cur' : ''}"><u style="width:${x.sets.length ? (doneSets(x) / x.sets.length) * 100 : 0}%"></u></i>`).join('')}</div>
        <button class="round" data-a="overview" aria-label="All exercises">${I.list}</button></div>
      ${dayStrip(A.dow, 'slim')}
      <div class="fh-main"><div><p>${DOW_NAME[A.dow]}, ${esc(A.dayName.toLowerCase())}</p><h1>${esc(ex.name)}</h1>
        <p class="tgt">${target(e.target, ex)}</p><p>${last ? `Last time ${lastLine(last.sets, ex)}` : 'First time doing this'}</p></div>${figure(sideFor(ex), levelsEx(ex))}</div>
      <div class="acts"><button data-a="guide" data-id="${e.exId}">${I.help}How to</button><button data-a="swap">${I.swap}Swap</button><button data-a="editNote" data-ex="${e.exId}">${I.pencil}Note</button></div>
    </header>
    <div class="page fbody">
      ${ex.note ? `<p class="note">${esc(ex.note)}</p>` : ''}
      ${sug && !doneSets(e) && !e.sets.every((x) => num(x.w) === sug.w) ? `<button class="notice go" data-a="applySug">${ex.assisted ? I.arrowDown : I.arrowUp}<span><b>${esc(sug.label)}</b>You hit every rep last time. Tap to use it.</span></button>` : ''}
      <div class="sets">${e.sets.map((x, k) => `<button class="set ${x.done ? 'done' : ''} ${k === i ? 'sel' : ''}" data-a="pickSet" data-si="${k}" aria-label="Set ${k + 1}${x.done ? ', done' : ''}">
          <small>Set ${k + 1}</small><b>${x.done ? (w && num(x.w) != null ? `${fmtW(num(x.w))}×${x.r}` : `${x.r}${ex.kind === 'timed' ? 's' : ''}`) : '–'}</b></button>`).join('')}
        <button class="set add" data-a="addSet" aria-label="Add a set">${I.plus}</button></div>
      ${s ? `<div class="steps ${w ? '' : 'one'}">${w ? step('w', ex.assisted ? 'Help, kg' : 'Weight, kg', s.w, '0') : ''}${step('r', ex.kind === 'timed' ? 'Seconds' : ex.perSide ? 'Reps each side' : 'Reps', s.r, String(e.target.repMin))}</div>
        <p class="plates" id="plates">${libOf(ex)?.bar ? plates(num(s.w)) : ''}</p>
        ${s.done ? `<button class="text" data-a="untick">Undo set ${i + 1}</button>` : e.sets.length > 1 && i === e.sets.length - 1 ? `<button class="text" data-a="removeSet">Remove this set</button>` : ''}`
      : `<div class="upnext"><p>${nx == null ? 'That’s everything.' : 'Up next'}</p>${nx == null ? `<h2>Great work, Yaz</h2>` : `<h2>${esc(exName(A.entries[nx].exId))}</h2><p>${target(A.entries[nx].target, EX(A.entries[nx].exId))}</p>`}</div>`}
    </div>`;
}
function focusDock() {
  const e = cur(), ex = EX(e.exId), i = selSet(), t = S.timer;
  const rest = t ? `<div class="restbar ${t.done ? 'over' : ''}" data-rest><button data-a="timerAdj" data-s="-15" aria-label="15 seconds less">−15</button><button class="mid" data-a="openTimer"><b data-resttime></b><small data-restlabel></small></button><button data-a="timerAdj" data-s="15" aria-label="15 seconds more">+15</button><button data-a="timerStop" aria-label="Skip rest">${I.x}</button></div>` : '';
  let b;
  if (i == null) b = nextIndex() == null ? `<button class="btn" data-a="finish">Finish workout</button>` : `<button class="btn" data-a="next">Next exercise${I.right}</button>`;
  else if (e.sets[i].done) b = `<button class="btn quiet" data-a="deselect">Done editing</button>`;
  else if (ex.kind === 'timed') b = U.hold ? `<button class="btn" data-a="holdStop">Stop at <span data-hold></span></button>` : `<div class="two"><button class="btn quiet" data-a="log">Log set ${i + 1}</button><button class="btn" data-a="holdStart">${I.play}Start hold</button></div>`;
  else b = `<button class="btn" data-a="log">${I.check}Log set ${i + 1}</button>`;
  return rest + b;
}
function makeEntry(exId, t) {
  const last = lastEntry(exId);
  const sets = Array.from({ length: t.sets }, (_, i) => {
    const p = last ? last.sets[i] || last.sets[last.sets.length - 1] : null;
    return { w: p && p.w != null ? fmtW(p.w) : '', r: p ? String(p.r) : '', done: false };
  });
  return { exId, target: { sets: t.sets, repMin: t.repMin, repMax: t.repMax }, sets };
}
function goTo(i) { S.active.cur = i; U.sel = null; U.hold = null; save(); render(); window.scrollTo(0, 0); }
async function finishWorkout() {
  const A = S.active;
  const entries = A.entries.map((e) => ({ exId: e.exId, sets: e.sets.filter((s) => s.done).map((s) => ({ w: EX(e.exId).kind === 'w' ? num(s.w) : null, r: num(s.r) ?? 0 })) })).filter((e) => e.sets.length);
  if (!entries.length) { if (await confirmDialog('No sets logged', 'There’s nothing to save yet. Discard this workout?', 'Discard', true)) discard(); return; }
  const left = A.entries.reduce((n, e) => n + e.sets.length - doneSets(e), 0);
  if (left && !(await confirmDialog('Finish now?', `${left} set${left > 1 ? 's' : ''} not logged. Everything you’ve logged will be saved.`, 'Finish'))) return;
  const before = new Set(milestones().filter((m) => m.done).map((m) => m.id));
  // If she forgot to press finish, end the session at the last thing she logged
  const idle = Date.now() - (A.lastAt || Date.now());
  const end = idle > 20 * 60000 ? A.lastAt : Date.now();
  const session = { id: A.id, type: 'workout', date: dkey(new Date(A.start)), dow: A.dow, dayName: A.dayName, start: A.start, end, entries, pbs: [] };
  S.sessions.unshift(session);
  recomputePbs();
  const won = milestones().filter((m) => m.done && !before.has(m.id)).map((m) => m.id);
  closeWorkout();
  openSheet({ type: 'summary', id: session.id, won });
}
function closeWorkout() {
  S.active = null; S.timer = null; U.sel = null; U.hold = null; U.focus = false; U.short = false;
  save(); if (U.sheet) closeSheet(); render(); syncWake(); window.scrollTo(0, 0);
}
const discard = closeWorkout;

/* ───── History ───── */
function vHistory() {
  const st = streaks(), goal = currentGoal();
  const wk = weekCounts()[dkey(weekStart(new Date()))] || 0;
  const body = `<div class="goal"><div class="pips">${Array.from({ length: Math.max(goal, wk) }, (_, i) => `<i class="${i < wk ? 'on' : ''}"></i>`).join('')}</div>
    <p>${wk >= goal ? `Goal reached: ${wk} workout${wk === 1 ? '' : 's'} this week` : `${wk} of ${goal} workouts this week`}</p>
    <p>${st.now ? `${st.now} week streak${st.best > st.now ? `, best ${st.best}` : ''}` : st.best ? `Best streak ${st.best} week${st.best > 1 ? 's' : ''}` : 'Hit your goal to start a streak'}</p></div>`;
  let h = hero('History', `${workouts().length} workout${workouts().length === 1 ? '' : 's'} logged`, body) + `<div class="page">${heatmap()}`;
  if (!S.sessions.length) return h + `<div class="empty"><h2>Nothing logged yet</h2><p>Finish a workout and it’ll be saved here.</p></div></div>`;
  let month = '';
  for (const s of S.sessions) {
    const d = fromKey(s.date), m = `${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
    if (m !== month) { h += `<h2 class="h">${m}</h2>`; month = m; }
    const isW = s.type === 'workout';
    const v = isW ? volume(s.entries) : 0;
    const sub = isW ? `${dur(s.end - s.start)}, ${setCount(s.entries)} sets${v ? `, ${fmtK(v)} kg` : ''}` : [s.recovery.items.join(', '), s.recovery.steps ? `${fmtK(s.recovery.steps)} steps` : ''].filter(Boolean).join(', ') || 'Rest taken';
    h += `<button class="line" data-a="openSession" data-id="${s.id}"><div class="date"><b>${d.getDate()}</b><small>${DOW_ABBR[d.getDay()]}</small></div>
      <div class="grow"><b>${esc(isW ? s.dayName : 'Recovery')}</b><small>${esc(sub)}</small></div>${s.pbs?.length ? `<span class="pb">${I.trophy}${s.pbs.length}</span>` : ''}${I.right}</button>`;
  }
  return h + '</div>';
}
function heatmap() {
  const weeks = 18, today = new Date(), start = addDays(weekStart(today), -(weeks - 1) * 7), tk = dkey(today), by = {};
  for (const s of S.sessions) by[s.date] = by[s.date] === 'w' || s.type === 'workout' ? 'w' : 'r';
  let c = '';
  for (let i = 0; i < weeks * 7; i++) { const k = dkey(addDays(start, i)); c += `<i class="${by[k] || ''} ${k === tk ? 't' : ''} ${k > tk ? 'f' : ''}"></i>`; }
  return `<div class="heat" role="img" aria-label="Training days in the last ${weeks} weeks">${c}</div><div class="legend"><span><i class="w"></i>Workout</span><span><i class="r"></i>Recovery</span><span>Last ${weeks} weeks</span></div>`;
}

/* ───── Progress ───── */
function vProgress() {
  const seg = `<div class="seg on-hero">${[['muscles', 'Muscles'], ['strength', 'Strength'], ['milestones', 'Milestones']].map(([v, l]) => `<button class="${U.prog === v ? 'on' : ''}" aria-pressed="${U.prog === v}" data-a="prog" data-v="${v}">${l}</button>`).join('')}</div>`;
  const total = workouts().reduce((n, s) => n + volume(s.entries), 0);
  const sub = total ? `${heavy(total)} lifted so far` : 'Starts with your first workout';
  if (U.prog === 'muscles') {
    const from = dkey(addDays(new Date(), -(U.range - 1)));
    const load = muscleLoad(workouts().filter((s) => s.date >= from).flatMap((s) => s.entries));
    const max = Math.max(1, ...Object.values(load));
    const rows = Object.keys(MUSCLES).map((k) => [k, load[k] || 0]).sort((a, b) => b[1] - a[1]);
    const none = rows.filter((r) => !r[1]).map((r) => MUSCLES[r[0]].toLowerCase());
    return hero('Progress', sub, seg + `<div class="map">${pair(levels(load))}</div>`) + `<div class="page">
      <div class="seg">${[[7, 'Last 7 days'], [28, 'Last 4 weeks']].map(([v, l]) => `<button class="${U.range === v ? 'on' : ''}" aria-pressed="${U.range === v}" data-a="range" data-v="${v}">${l}</button>`).join('')}</div>
      <h2 class="h">Sets for each muscle</h2>
      ${rows.map(([k, n]) => `<div class="bar"><span>${MUSCLES[k]}</span><i><u style="width:${(n / max) * 100}%"></u></i><b>${fmtW(Math.round(n * 2) / 2)}</b></div>`).join('')}
      <p class="fine">${none.length && none.length < 12 ? `Not trained in this time: ${none.join(', ')}. ` : ''}An exercise counts as a full set for its main muscles and half a set for the ones that help.</p></div>`;
  }
  if (U.prog === 'milestones') {
    const ms = milestones();
    const titles = { workouts: 'Workouts', streak: 'Weeks in a row on goal', pbs: 'Personal bests', tonnes: 'Tonnes lifted' };
    return hero('Progress', sub, seg) + `<div class="page">${Object.keys(titles).map((g) => {
      const a = ms.filter((m) => m.g === g), nx = a.find((m) => !m.done);
      return `<h2 class="h">${titles[g]}<small>${nx ? `${a[0].have} of ${nx.n}` : 'All done'}</small></h2><div class="plates-row">${a.map(plate).join('')}</div>`;
    }).join('')}</div>`;
  }
  const seen = new Set(workouts().flatMap((s) => s.entries.map((e) => e.exId)));
  let h = hero('Progress', sub, seg) + '<div class="page">';
  if (!seen.size) return h + `<div class="empty"><h2>No charts yet</h2><p>Finish a workout and each exercise gets its own chart and personal best.</p></div></div>`;
  h += `<div class="filters"><button class="chip ${U.filter === 'all' ? 'on' : ''}" data-a="filter" data-v="all">All</button>${WEEK.filter((d) => S.days[d].type === 'workout').map((d) => `<button class="chip ${U.filter === String(d) ? 'on' : ''}" data-a="filter" data-v="${d}">${esc(S.days[d].name)}</button>`).join('')}</div>`;
  let ids = U.filter === 'all' ? [...seen].sort((a, b) => exName(a).localeCompare(exName(b))) : S.days[U.filter].items.map((i) => i.exId).filter((id) => seen.has(id));
  if (!ids.length) return h + `<div class="empty"><p>Nothing logged for this day yet.</p></div></div>`;
  return h + ids.map((id) => {
    const ex = EX(id), se = seriesFor(id), best = bestFor(id);
    return `<button class="line" data-a="openExercise" data-id="${id}"><div class="grow"><b>${esc(ex.name)}</b><small>${se.length} session${se.length > 1 ? 's' : ''}</small></div>${spark(se.map((p) => p.v))}<div class="best"><b>${best != null ? fmtW(best) : '–'}</b><small>${ex.assisted ? 'kg help' : topUnit(ex)}</small></div></button>`;
  }).join('') + '</div>';
}
function seriesFor(exId) {
  const ex = EX(exId), out = [];
  for (const s of S.sessions) {
    if (s.type !== 'workout') continue;
    const sets = s.entries.filter((x) => x.exId === exId).flatMap((x) => x.sets);
    if (!sets.length) continue;
    const top = topOf(ex, sets);
    if (top != null) out.push({ date: s.date, v: top, top, sets, pb: s.pbs?.some((p) => p.exId === exId) });
  }
  return out.reverse();
}
function spark(vals) {
  if (vals.length < 2) return `<svg class="spark" viewBox="0 0 76 30"></svg>`;
  const v = vals.slice(-12);
  const min = Math.min(...v), max = Math.max(...v), span = max - min || 1;
  const pts = v.map((x, i) => [(i / (v.length - 1)) * 72 + 2, 26 - ((x - min) / span) * 22]);
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join('');
  const lp = pts[pts.length - 1];
  return `<svg class="spark" viewBox="0 0 76 30"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${lp[0]}" cy="${lp[1]}" r="2.6" fill="currentColor"/></svg>`;
}
function bigChart(series, ex) {
  const W = 340, H = 170, L = 34, R = 10, T = 12, B = 24;
  const pts = series.slice(-20);
  if (pts.length < 2) return `<p class="fine">Do this once more to see a chart.</p>`;
  const vals = pts.map((p) => p.v);
  let min = Math.min(...vals), max = Math.max(...vals);
  if (min === max) { min -= 2.5; max += 2.5; }
  const padv = (max - min) * 0.12; min -= padv; max += padv;
  const x = (i) => L + (i / (pts.length - 1)) * (W - L - R);
  const y = (v) => T + (1 - (v - min) / (max - min)) * (H - T - B);
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(p.v).toFixed(1)}`).join('');
  const area = `${line}L${x(pts.length - 1).toFixed(1)},${H - B}L${L},${H - B}Z`;
  const ticks = [max - padv, (max + min) / 2, min + padv];
  const lbl = (k) => { const d = fromKey(k); return `${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)}`; };
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Progress chart">
    <defs><linearGradient id="g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="currentColor" stop-opacity=".28"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs>
    ${ticks.map((t) => `<line class="grid" x1="${L}" x2="${W - R}" y1="${y(t)}" y2="${y(t)}"/><text x="${L - 6}" y="${y(t) + 4}" text-anchor="end">${fmtW(Math.round(t * 2) / 2)}</text>`).join('')}
    <path d="${area}" fill="url(#g)"/>
    <path d="${line}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    ${pts.map((p, i) => `<circle cx="${x(i)}" cy="${y(p.v)}" r="${p.pb ? 5 : 3.2}" fill="${p.pb ? 'currentColor' : 'var(--sheet)'}" stroke="currentColor" stroke-width="2"/>`).join('')}
    <text x="${L}" y="${H - 6}">${lbl(pts[0].date)}</text>
    <text x="${W - R}" y="${H - 6}" text-anchor="end">${lbl(pts[pts.length - 1].date)}</text>
  </svg>${ex.assisted ? '<p class="fine">This is how much the machine helps, so lower is stronger.</p>' : ''}`;
}


/* ───── Plan ───── */
function vPlan() {
  const goal = currentGoal();
  return hero('Plan', 'Your week', '') + `<div class="page">${WEEK.map((dow) => {
    const d = S.days[dow];
    const sub = d.type === 'workout' ? `${d.items.length} exercise${d.items.length === 1 ? '' : 's'}, ${d.items.reduce((n, i) => n + i.sets, 0)} sets` : d.tag || 'Nothing planned';
    return `<button class="line day-line" data-a="editDay" data-dow="${dow}"><span class="dow">${DOW_ABBR[dow]}</span><div class="grow"><b>${esc(d.name)}</b><small>${esc(sub)}</small></div>
      ${d.type === 'workout' && d.items.length ? `<span class="mini">${figure('front', levels(muscleLoad(d.items, (e) => e.sets)))}${figure('back', levels(muscleLoad(d.items, (e) => e.sets)))}</span>` : ''}${I.right}</button>`;
  }).join('')}
    <div class="line"><div class="grow"><b>Weekly goal</b><small>Hitting it keeps your streak going. Past weeks keep the goal they had.</small></div>${stepper('goalAdj', goal, '')}</div></div>`;
}
const stepper = (a, val, extra) => `<div class="stepper"><button data-a="${a}" ${extra} data-s="-1" aria-label="Less">${I.minus}</button><output>${val}</output><button data-a="${a}" ${extra} data-s="1" aria-label="More">${I.plus}</button></div>`;

/* ───── Sheets ───── */
function openSheet(sheet) { const fresh = !U.sheet; U.sheet = sheet; renderSheet(fresh); if (sheet.type === 'timer') renderPill(); }
function closeSheet() {
  const root = $('.sheet-root'), was = U.sheet;
  U.sheet = null;
  if (was?.edit) commitEdit(was);
  if (!root) return;
  root.classList.remove('open', 'static');
  setTimeout(() => { if (!U.sheet) $('#sheet').innerHTML = ''; }, 340);
  render();
}
function renderSheet(animate = false) {
  if (!U.sheet) return;
  const fns = { timer: shTimer, settings: shSettings, session: shSession, summary: shSummary, exercise: shExercise, day: shDay, item: shItem, picker: shPicker, note: shNote, guide: shGuide, swap: shSwap, overview: shOverview, warmup: shWarmup };
  const key = U.sheet.type + (U.sheet.id || '') + (U.sheet.i ?? '');
  const old = $('.sheet'), top = old && old.dataset.key === key ? old.scrollTop : 0;
  $('#sheet').innerHTML = `<div class="sheet-root ${animate ? '' : 'open static'}"><div class="scrim" data-a="closeSheet"></div><div class="sheet" data-key="${key}" role="dialog" aria-modal="true" tabindex="-1">${fns[U.sheet.type]()}</div></div>`;
  $('.sheet').scrollTop = top;
  if (animate) requestAnimationFrame(() => requestAnimationFrame(() => $('.sheet-root')?.classList.add('open')));
  const af = $('.sheet [autofocus]');
  if (af && animate) setTimeout(() => af.focus(), 320);
}
const X = `<button class="round soft" data-a="closeSheet" aria-label="Close">${I.x}</button>`;
const DONE = (a = 'closeSheet', t = 'Done') => `<button class="btn mini-btn" data-a="${a}">${t}</button>`;
const head = (title, sub = '', btn = X) => `<div class="sheet-head"><div><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div>${btn}</div>`;

function shGuide() {
  const ex = EX(U.sheet.id), l = libOf(ex), m = muscles(ex), lv = levelsEx(ex);
  return `${head(esc(ex.name), [...m.p, ...m.s].length ? `${m.p.map((k) => MUSCLES[k]).join(', ')}${m.s.length ? `, helped by ${m.s.map((k) => MUSCLES[k].toLowerCase()).join(' and ')}` : ''}` : '')}
    <div class="guide-fig">${pair(lv)}</div>
    ${l ? `<ol class="how">${l.how.map((x) => `<li>${esc(x)}</li>`).join('')}</ol><p class="notice flat">${I.sparkle}<span>${esc(l.tip)}</span></p>` : `<p class="fine">There’s no guide for this one. Add your own reminders as a note.</p>`}
    <div class="two"><button class="btn quiet" data-a="editNote" data-ex="${ex.id}">${ex.note ? 'Edit note' : 'Add a note'}</button>${seriesFor(ex.id).length ? `<button class="btn quiet" data-a="openExercise" data-id="${ex.id}">See progress</button>` : ''}</div>
    ${ex.note ? `<p class="note">${esc(ex.note)}</p>` : ''}`;
}
function shWarmup() {
  const p = new Set(todaysItems().flatMap((i) => muscles(EX(i.exId)).p));
  const lower = ['glutes', 'quads', 'hamstrings', 'inner', 'calves'].some((m) => p.has(m)), upper = ['chest', 'shoulders', 'triceps', 'biceps', 'upperback', 'lats'].some((m) => p.has(m));
  return `${head('Warm up', 'About 5 minutes')}<ol class="how">${WARMUPS[lower && upper ? 'full' : upper ? 'upper' : 'lower'].map((x) => `<li>${x}</li>`).join('')}</ol>
    <p class="notice flat">${I.sparkle}<span>Then do one easy set of your first exercise with about half the weight. In your working sets, finish with one or two good reps left in you.</span></p>`;
}
function swapOptions() {
  const e = cur(), ex = EX(e.exId), p = muscles(ex).p, have = new Set(S.active.entries.map((x) => exName(x.exId).toLowerCase()));
  const all = {};
  for (const l of Object.values(LIB)) all[l.name.toLowerCase()] = { name: l.name, m: l.p };
  for (const x of Object.values(S.exercises)) all[x.name.toLowerCase()] = { name: x.name, m: muscles(x).p, id: x.id };
  return Object.entries(all).filter(([k, o]) => !have.has(k) && o.m.includes(p[0])).map(([, o]) => ({ ...o, used: o.id ? lastEntry(o.id) : null, score: (o.m[0] === p[0] ? 2 : 0) + o.m.filter((m) => p.includes(m)).length }))
    .sort((a, b) => b.score - a.score || (b.used ? 1 : 0) - (a.used ? 1 : 0)).slice(0, 8);
}
function shSwap() {
  const e = cur(), ex = EX(e.exId), o = swapOptions();
  return `${head('Swap exercise', `Instead of ${esc(ex.name)}, just for today`)}
    ${nextIndex() != null && nextIndex() !== S.active.cur ? `<button class="line" data-a="later"><div class="grow"><b>Machine busy? Do it later</b><small>Moves it to the end of today’s workout</small></div>${I.right}</button>` : ''}
    <h3 class="h">Works the same muscles</h3>
    ${o.length ? o.map((x) => `<button class="line" data-a="doSwap" data-name="${esc(x.name)}"><div class="grow"><b>${esc(x.name)}</b><small>${x.used ? `Last time ${lastLine(x.used.sets)}` : x.m.map((m) => MUSCLES[m]).join(', ')}</small></div>${I.swap}</button>`).join('') : '<p class="fine">Nothing similar left. You can add any exercise from the list instead.</p>'}`;
}
function shOverview() {
  const A = S.active, done = A.entries.reduce((n, e) => n + doneSets(e), 0), all = setCount(A.entries);
  return `${head(esc(A.dayName), `${done} of ${all} sets logged, <span data-elapsed></span>`)}
    ${A.entries.map((e, i) => `<button class="line ${i === A.cur ? 'here' : ''}" data-a="jump" data-i="${i}"><span class="state ${isDone(e) ? 'on' : ''}">${isDone(e) ? I.check : `${doneSets(e)}/${e.sets.length}`}</span><div class="grow"><b>${esc(exName(e.exId))}</b><small>${doneSets(e) ? lastLine(e.sets.filter((s) => s.done).map((s) => ({ w: num(s.w), r: num(s.r) })), EX(e.exId)) : target(e.target, EX(e.exId))}</small></div>${I.right}</button>`).join('')}
    <div class="two"><button class="btn quiet" data-a="addExercise">${I.plus}Add</button><button class="btn" data-a="finish">Finish workout</button></div>
    <button class="text bad" data-a="discard">Discard workout</button>`;
}
/* Timer */
function timerRemaining() { const t = S.timer; return !t ? U.timerPick : t.running ? Math.max(0, (t.endAt - Date.now()) / 1000) : t.remaining ?? 0; }
const RC = 2 * Math.PI * 104;
function shTimer() {
  const t = S.timer, total = t ? t.duration : U.timerPick, rem = timerRemaining();
  const st = !t ? 'idle' : t.running ? 'running' : t.done ? 'done' : 'paused';
  return `${head('Rest timer')}
    <div class="face"><svg viewBox="0 0 240 240"><circle class="track" cx="120" cy="120" r="104"/><circle class="arc" data-timer-ring cx="120" cy="120" r="104" stroke-dasharray="${RC}" stroke-dashoffset="${RC * (1 - (total ? rem / total : 0))}"/></svg>
      <div><b data-timer-big>${mmss(rem)}</b><small>${{ idle: 'Ready', running: `of ${mmss(total)}`, done: 'Rest over', paused: 'Paused' }[st]}</small></div></div>
    <div class="chips mid">${TIMER_PRESETS.map((p) => `<button class="chip ${total === p ? 'on' : ''}" data-a="timerPreset" data-s="${p}">${mmss(p)}</button>`).join('')}</div>
    <div class="ctls"><button data-a="timerAdj" data-s="-15" aria-label="15 seconds less">−15</button><button class="main" data-a="${{ running: 'timerPause', paused: 'timerResume' }[st] || 'timerStart'}" aria-label="${st === 'running' ? 'Pause' : 'Start'}">${st === 'running' ? I.pause : I.play}</button><button data-a="timerAdj" data-s="15" aria-label="15 seconds more">+15</button></div>
    ${t ? `<button class="text" data-a="timerStop">Reset</button>` : ''}`;
}
function startTimer(sec) {
  sec = clamp(Math.round(sec), 5, 3600);
  S.timer = { duration: sec, endAt: Date.now() + sec * 1000, running: true, remaining: sec, done: false };
  save();
}
const refreshTimer = () => { save(); if (U.sheet?.type === 'timer') renderSheet(); renderDock(); renderPill(); tick(); };
/* Settings */
function shSettings() {
  const st = S.settings, sw = (k, l, s) => `<label class="line"><div class="grow"><b>${l}</b><small>${s}</small></div><input type="checkbox" class="switch" data-a="toggle" data-k="${k}" ${st[k] ? 'checked' : ''}></label>`;
  return `${head('Settings')}
    <h3 class="h">Colour</h3><div class="swatches">${ACCENTS.map((a) => `<button class="${st.accent === a.id ? 'on' : ''}" data-a="accent" data-id="${a.id}" aria-pressed="${st.accent === a.id}" style="--c:${a.c};--i:${a.ink}"><i>${st.accent === a.id ? I.check : ''}</i>${a.name}</button>`).join('')}</div>
    <div class="seg">${[['dark', 'Dark'], ['light', 'Light'], ['auto', 'Match phone']].map(([v, l]) => `<button class="${st.theme === v ? 'on' : ''}" data-a="theme" data-v="${v}">${l}</button>`).join('')}</div>
    <h3 class="h">In a workout</h3>
    <div class="line"><div class="grow"><b>Rest between sets</b></div>${stepper('restAdj', mmss(st.rest), '')}</div>
    <div class="line"><div class="grow"><b>Weight steps</b><small>For plus, minus and “go up”</small></div>${stepper('incAdj', `${fmtW(st.inc)} kg`, '')}</div>
    <div class="line"><div class="grow"><b>Barbell weight</b><small>To work out plates for squats</small></div>${stepper('barAdj', `${fmtW(st.bar)} kg`, '')}</div>
    ${sw('autoRest', 'Start rest timer for me', 'When you log a set')}${sw('sound', 'Chime when rest is over', 'Only while the app is open')}${sw('wake', 'Keep screen on', 'During a workout')}
    <h3 class="h">Your data</h3>
    <button class="line" data-a="export">${I.download}<div class="grow"><b>Back up</b><small>${S.lastBackup ? `Last backed up ${prettyDate(dkey(new Date(S.lastBackup.at)))}` : 'Save a copy to Files or iCloud Drive'}</small></div></button>
    <button class="line" data-a="import">${I.upload}<div class="grow"><b>Restore a backup</b><small>Replaces everything on this phone</small></div></button>
    <button class="line bad" data-a="reset">${I.trash}<div class="grow"><b>Delete everything</b></div></button>
    <p class="fine">Yaz 2.0.2. Everything is stored on this phone. Removing the app from the Home Screen deletes it, so back up first.</p>`;
}
/* Sessions */
const facts = (s) => `<div class="facts"><div><b>${dur(s.end - s.start)}</b><small>Time</small></div><div><b>${setCount(s.entries)}</b><small>Sets</small></div><div><b>${heavy(volume(s.entries))}</b><small>Lifted</small></div></div>`;
const find = (id) => S.sessions.find((x) => x.id === id);
function shSession() {
  const s = find(U.sheet.id);
  if (!s) return head('Not found');
  const del = `<button class="text bad" data-a="deleteSession" data-id="${s.id}">Delete this ${s.type === 'workout' ? 'workout' : 'entry'}</button>`;
  if (s.type === 'recovery') {
    const r = s.recovery;
    return `${head('Recovery', prettyDate(s.date))}<p>${esc(r.items.join(', ') || 'Rest taken')}</p>${r.steps ? `<p>${fmtK(r.steps)} steps</p>` : ''}${r.note ? `<p class="note">${esc(r.note)}</p>` : ''}${del}`;
  }
  if (U.sheet.edit) return `${head('Edit workout', prettyDate(s.date), DONE('saveEdit', 'Save'))}
    ${s.entries.map((e, ei) => { const ex = EX(e.exId); return `<h3 class="h">${esc(ex.name)}</h3><div class="edit-grid ${ex.kind === 'w' ? '' : 'one'}">${e.sets.map((x, si) => `${ex.kind === 'w' ? `<label><input class="input" inputmode="decimal" data-f="ses" data-e="${ei}" data-n="${si}" data-p="w" value="${fmtW(x.w)}"><span>kg</span></label>` : ''}<label><input class="input" inputmode="numeric" data-f="ses" data-e="${ei}" data-n="${si}" data-p="r" value="${x.r}"><span>${unit(ex)}</span></label>`).join('')}</div>`; }).join('')}
    <p class="fine">Clear the ${'reps'} to remove a set.</p>`;
  return `${head(esc(s.dayName), prettyDate(s.date))}${facts(s)}<div class="guide-fig">${pair(levels(muscleLoad(s.entries)))}</div>
    ${s.feel || s.note ? `<p class="note">${s.feel ? `Felt ${FEELS[s.feel].toLowerCase()}. ` : ''}${esc(s.note || '')}</p>` : ''}
    ${s.entries.map((e) => `<button class="line" data-a="openExercise" data-id="${e.exId}"><div class="grow"><b>${esc(exName(e.exId))}</b><small>${lastLine(e.sets, EX(e.exId))}</small></div>${s.pbs?.some((p) => p.exId === e.exId) ? `<span class="pb">${I.trophy}Best</span>` : ''}${I.right}</button>`).join('')}
    <div class="two"><button class="btn quiet" data-a="editSession">${I.pencil}Edit</button><button class="btn quiet" data-a="shareSession" data-id="${s.id}">${I.share}Share</button></div>${del}`;
}
function commitEdit(sh) {
  const s = find(sh.id);
  if (!s) return;
  for (const [k, v] of Object.entries(sh.changes || {})) { const [e, n, p] = k.split('.'); const set = s.entries[e]?.sets[n]; if (set) set[p] = p === 'w' ? num(v) : num(v); }
  s.entries.forEach((e) => { e.sets = e.sets.filter((x) => x.r > 0); });
  s.entries = s.entries.filter((e) => e.sets.length);
  if (!s.entries.length) S.sessions = S.sessions.filter((x) => x !== s);
  recomputePbs(); save();
}
function shSummary() {
  const s = find(U.sheet.id);
  if (!s) return '';
  const wk = weekCounts()[dkey(weekStart(fromKey(s.date)))] || 0, goal = goalFor(dkey(weekStart(fromKey(s.date))));
  const won = milestones().filter((m) => U.sheet.won?.includes(m.id));
  return `<div class="won"><h2>${esc(s.dayName)}, done</h2><p>${wk >= goal ? `That’s your weekly goal: ${wk} workouts.` : `${wk} of ${goal} workouts this week.`}</p>${pair(levels(muscleLoad(s.entries)))}</div>
    ${facts(s)}
    ${won.length ? `<h3 class="h">New milestone${won.length > 1 ? 's' : ''}</h3><div class="plates-row stamp">${won.map(plate).join('')}</div>` : ''}
    ${s.pbs.length ? `<h3 class="h">Personal bests</h3>${s.pbs.map((p) => `<div class="line">${I.trophy}<div class="grow"><b>${esc(exName(p.exId))}</b></div><span class="n">${fmtW(p.w)} ${topUnit(EX(p.exId))}</span></div>`).join('')}` : ''}
    <h3 class="h">How did it feel?</h3><div class="seg">${Object.entries(FEELS).map(([k, l]) => `<button class="${s.feel === k ? 'on' : ''}" aria-pressed="${s.feel === k}" data-a="feel" data-v="${k}">${l}</button>`).join('')}</div>
    <label class="field"><textarea class="input" data-f="ses.note" placeholder="Anything to remember for next time">${esc(s.note || '')}</textarea></label>
    <div class="two"><button class="btn quiet" data-a="shareSession" data-id="${s.id}">${I.share}Share</button><button class="btn" data-a="closeSheet">Done</button></div>`;
}
function shExercise() {
  const id = U.sheet.id, ex = EX(id), se = seriesFor(id), best = bestFor(id), a = se[0], z = se[se.length - 1], u = topUnit(ex);
  const diff = a && z ? z.top - a.top : 0;
  return `${head(esc(ex.name), `${se.length} session${se.length === 1 ? '' : 's'}`)}
    <div class="big"><b>${best != null ? fmtW(best) : '–'}</b><span>${u} ${ex.assisted ? 'least help' : 'best'}${se.length > 1 && diff ? `<small>${diff > 0 ? '+' : '−'}${fmtW(Math.abs(diff))} ${u} since ${prettyDate(a.date).split(' ').slice(1).join(' ')}</small>` : ''}</span></div>
    ${bigChart(se, ex)}
    <h3 class="h">Recent</h3>${se.slice(-10).reverse().map((p) => `<div class="line"><div class="grow"><b>${lastLine(p.sets, ex)}</b><small>${prettyDate(p.date)}</small></div>${p.pb ? `<span class="pb">${I.trophy}Best</span>` : ''}</div>`).join('') || '<p class="fine">Nothing logged yet.</p>'}
    <button class="btn quiet" data-a="guide" data-id="${id}">How to do it</button>`;
}
/* Plan editing */
function shDay() {
  const dow = U.sheet.dow, d = S.days[dow];
  return `${head(DOW_NAME[dow], '', DONE())}
    <div class="seg">${[['workout', 'Workout'], ['recovery', 'Recovery'], ['rest', 'Rest']].map(([v, l]) => `<button class="${d.type === v ? 'on' : ''}" data-a="dayType" data-v="${v}">${l}</button>`).join('')}</div>
    <label class="field"><span>Name</span><input class="input" data-f="day.name" value="${esc(d.name)}" placeholder="Legs"></label>
    ${d.type === 'workout' ? `<h3 class="h">Exercises<small>About ${d.items.length ? estimate(d.items) : 0} minutes</small></h3>
      ${d.items.map((it, i) => `<div class="line"><div class="order"><button data-a="moveItem" data-i="${i}" data-d="-1" ${i ? '' : 'disabled'} aria-label="Move up">${I.up}</button><button data-a="moveItem" data-i="${i}" data-d="1" ${i < d.items.length - 1 ? '' : 'disabled'} aria-label="Move down">${I.down}</button></div>
        <button class="grow" data-a="editItem" data-i="${i}"><b>${esc(exName(it.exId))}</b><small>${target(it, EX(it.exId))}</small></button>${I.right}</div>`).join('') || '<p class="fine">No exercises yet.</p>'}
      <button class="btn quiet" data-a="pickExercise">${I.plus}Add exercise</button>` : `<label class="field"><span>Note</span><input class="input" data-f="day.tag" value="${esc(d.tag)}" placeholder="Easy walk"></label>`}`;
}
function shItem() {
  const { dow, i } = U.sheet, it = S.days[dow].items[i];
  if (!it) return head('Not found');
  const ex = EX(it.exId), timed = ex.kind === 'timed', m = muscles(ex).p[0];
  const row = (k, l, v) => `<div class="line"><div class="grow"><b>${l}</b></div>${stepper('itemAdj', v, `data-k="${k}"`)}</div>`;
  const flag = (k, l, s) => `<label class="line"><div class="grow"><b>${l}</b><small>${s}</small></div><input type="checkbox" class="switch" data-a="exFlag" data-k="${k}" ${ex[k] ? 'checked' : ''}></label>`;
  return `${head('Edit exercise', DOW_NAME[dow], DONE('backToDay'))}
    <label class="field"><span>Name</span><input class="input" data-f="ex.name" value="${esc(ex.name)}"></label>
    ${row('sets', 'Sets', it.sets)}${row('repMin', timed ? 'Seconds from' : 'Reps from', it.repMin)}${row('repMax', timed ? 'Seconds to' : 'Reps to', it.repMax)}
    <h3 class="h">What to record</h3><div class="seg">${[['w', 'Weight'], ['bw', 'Reps only'], ['timed', 'Time']].map(([v, l]) => `<button class="${ex.kind === v ? 'on' : ''}" data-a="exKind" data-v="${v}">${l}</button>`).join('')}</div>
    ${flag('perSide', 'Each side', 'Like split squats')}${ex.kind === 'w' ? flag('assisted', 'Assisted', 'The weight helps you, so less is better') : ''}
    <h3 class="h">Main muscle</h3><div class="chips">${Object.entries(MUSCLES).map(([k, l]) => `<button class="chip ${m === k ? 'on' : ''}" data-a="exMuscle" data-v="${k}">${l}</button>`).join('')}</div>
    <p class="fine">Changes to the name, what’s recorded and the muscle apply on every day this exercise appears. Its history is kept.</p>
    <button class="text bad" data-a="removeItem">Remove from ${DOW_NAME[dow]}</button>`;
}
function shPicker() {
  const q = (U.sheet.q || '').trim(), ql = q.toLowerCase();
  const skip = new Set((U.sheet.ctx === 'active' ? S.active.entries : S.days[U.sheet.dow].items).map((e) => exName(e.exId).toLowerCase()));
  const all = {};
  for (const l of Object.values(LIB)) all[l.name.toLowerCase()] = { name: l.name, m: l.p };
  for (const e of Object.values(S.exercises)) all[e.name.toLowerCase()] = { name: e.name, m: muscles(e).p };
  const list = Object.entries(all).filter(([k, o]) => !skip.has(k) && (k.includes(ql) || o.m.some((m) => MUSCLES[m].toLowerCase().includes(ql)))).map(([, o]) => o).sort((a, b) => a.name.localeCompare(b.name));
  return `${head('Add exercise')}<label class="field"><input class="input" data-f="picker.q" placeholder="Search a name or muscle" value="${esc(U.sheet.q || '')}" autofocus autocomplete="off" aria-label="Search exercises"></label>
    ${q && !all[ql] ? `<button class="btn quiet" data-a="choose" data-name="${esc(q[0].toUpperCase() + q.slice(1))}">${I.plus}Create “${esc(q)}”</button>` : ''}
    ${list.map((e) => `<button class="line" data-a="choose" data-name="${esc(e.name)}"><div class="grow"><b>${esc(e.name)}</b><small>${e.m.map((m) => MUSCLES[m]).join(', ')}</small></div>${I.plus}</button>`).join('') || (q ? '' : '<p class="fine">Everything is already in this workout.</p>')}`;
}
function shNote() {
  const ex = EX(U.sheet.id);
  return `${head('Note', esc(ex.name), DONE('closeSheet', 'Save'))}<label class="field"><textarea class="input" data-f="note" placeholder="Seat on 4, slow on the way down" autofocus>${esc(ex.note)}</textarea></label><p class="fine">You’ll see this every time you do this exercise.</p>`;
}
function exerciseId(name) {
  const have = Object.values(S.exercises).find((e) => e.name.toLowerCase() === name.toLowerCase());
  if (have) return have.id;
  const id = uid();
  S.exercises[id] = newExercise(id, name);
  return id;
}

/* ───── Dialog & toast ───── */
function confirmDialog(title, text, okLabel = 'OK', danger = false) {
  return new Promise((resolve) => {
    const root = $('#dialog');
    root.innerHTML = `<div class="dialog-root"><div class="scrim" data-d="0"></div><div class="dialog" role="alertdialog">
      <h3>${esc(title)}</h3><p>${esc(text)}</p>
      <div class="two"><button class="btn quiet" data-d="0">Cancel</button><button class="btn ${danger ? 'danger' : ''}" data-d="1">${esc(okLabel)}</button></div></div></div>`;
    root.onclick = (ev) => {
      const b = ev.target.closest('[data-d]');
      if (!b) return;
      root.innerHTML = ''; root.onclick = null;
      resolve(b.dataset.d === '1');
    };
  });
}
let toastT;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('show'), 2200);
}


/* ───── Clock: timer, elapsed time, rest bar ───── */
function renderPill() {
  const t = S.timer, el = $('#pill');
  if (!t || inFocus() || U.sheet?.type === 'timer') { el.innerHTML = ''; return; }
  const txt = t.done ? 'Rest over' : mmss(timerRemaining());
  if (el.firstChild) { $('b', el).textContent = txt; return; }
  el.innerHTML = `<div class="pill"><button data-a="openTimer">${I.timer}<b>${txt}</b></button><button data-a="timerStop" aria-label="Stop timer">${I.x}</button></div>`;
}
function tick() {
  const t = S.timer;
  if (t?.running && Date.now() >= t.endAt) {
    const late = Date.now() - t.endAt;
    Object.assign(t, { running: false, remaining: 0, done: true, doneAt: Date.now() });
    save(); if (late < 15000) beep();
    if (U.sheet?.type === 'timer') renderSheet();
    if (inFocus()) renderDock();
  } else if (t?.done && Date.now() - t.doneAt > 12000 && U.sheet?.type !== 'timer') { S.timer = null; save(); if (inFocus()) renderDock(); }
  renderPill();
  const rem = timerRemaining(), total = S.timer ? S.timer.duration : U.timerPick, f = total ? clamp(rem / total, 0, 1) : 0;
  const big = $('[data-timer-big]'); if (big) big.textContent = mmss(rem);
  const ring = $('[data-timer-ring]'); if (ring) ring.style.strokeDashoffset = RC * (1 - f);
  const rb = $('[data-rest]');
  if (rb && S.timer) { rb.style.setProperty('--f', f); $('[data-resttime]').textContent = S.timer.done ? 'Go' : mmss(rem); $('[data-restlabel]').textContent = S.timer.done ? 'rest is over' : S.timer.running ? 'rest' : 'paused'; }
  const hold = $('[data-hold]'); if (hold && U.hold) hold.textContent = `${Math.floor((Date.now() - U.hold) / 1000)}s`;
  const el = $('[data-elapsed]'); if (el && S.active) { const m = Math.floor((Date.now() - S.active.start) / 60000); el.textContent = m < 1 ? 'just started' : `${m < 60 ? `${m} min` : dur(m * 60000)} in`; }
}
setInterval(tick, 250);

/* ───── Sound & wake lock ───── */
let actx = null;
function unlockAudio() {
  try {
    if (!actx) { const AC = window.AudioContext || window.webkitAudioContext; if (AC) actx = new AC(); }
    if (actx && actx.state === 'suspended') actx.resume();
  } catch (e) { /* ignore */ }
}
function beep() {
  if (!S.settings.sound || !actx) return;
  try {
    if (navigator.audioSession) navigator.audioSession.type = 'transient';
    const t0 = actx.currentTime + 0.02;
    [[0, 880], [0.2, 880], [0.4, 1318.5]].forEach(([d, f]) => {
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t0 + d);
      g.gain.exponentialRampToValueAtTime(0.4, t0 + d + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + d + (d === 0.4 ? 0.45 : 0.16));
      o.connect(g).connect(actx.destination);
      o.start(t0 + d); o.stop(t0 + d + 0.5);
    });
  } catch (e) { /* ignore */ }
}
let wakeLock = null;
async function syncWake() {
  const want = !!S.active && S.settings.wake && document.visibilityState === 'visible';
  try {
    if (want && !wakeLock && 'wakeLock' in navigator) {
      wakeLock = await navigator.wakeLock.request('screen');
      wakeLock.addEventListener('release', () => { wakeLock = null; });
    } else if (!want && wakeLock) { await wakeLock.release(); wakeLock = null; }
  } catch (e) { wakeLock = null; }
}

/* Coming back to the app on a new day shows the new day */
document.addEventListener('visibilitychange', () => {
  syncWake();
  if (document.visibilityState === 'visible' && U.openedOn !== dkey()) { U.openedOn = dkey(); if (!S.active) { U.dow = new Date().getDay(); U.short = false; if (!U.sheet) render(); } }
  tick();
});

/* ───── Backup ───── */
async function giveFile(file, title) {
  try { if (navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], title }); return true; } }
  catch (e) { if (e.name === 'AbortError') return false; }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(file); a.download = file.name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  return true;
}
async function exportData() {
  const mark = { at: Date.now(), count: workouts().length };
  const file = new File([JSON.stringify({ ...S, lastBackup: mark, active: null, timer: null }, null, 1)], `yaz-backup-${dkey()}.json`, { type: 'application/json' });
  if (await giveFile(file, 'Yaz backup')) { S.lastBackup = mark; save(); render(); if (U.sheet?.type === 'settings') renderSheet(); toast('Backup ready'); }
}
$('#importFile').addEventListener('change', async (ev) => {
  const f = ev.target.files[0];
  ev.target.value = '';
  if (!f) return;
  let data;
  try { data = normalise(JSON.parse(await f.text())); } catch (e) { toast('That file isn’t a Yaz backup'); return; }
  const n = data.sessions.length;
  if (!(await confirmDialog('Restore this backup?', `Everything on this phone will be replaced with the ${n} session${n === 1 ? '' : 's'} in the file.`, 'Restore', true))) return;
  S = data; U.focus = !!S.active; recomputePbs(); save(); closeSheet(); toast('Backup restored');
});

/* ───── Share picture ───── */
async function sharePicture(s) {
  const W = 1080, H = 1350, c = document.createElement('canvas'), g = c.getContext('2d');
  c.width = W; c.height = H;
  const a = ACCENTS.find((x) => x.id === S.settings.accent) || ACCENTS[0], F = (n) => `800 ${n}px Montserrat, sans-serif`;
  try { await document.fonts.load(F(40)); } catch (e) { /* falls back */ }
  g.fillStyle = a.c; g.fillRect(0, 0, W, H);
  const lv = levels(muscleLoad(s.entries)), k = 3.5;
  ['front', 'back'].forEach((v, i) => {
    const ox = i ? 560 : 170, oy = 330;
    const put = (d, fill, al) => { g.fillStyle = fill; g.globalAlpha = al; const p = new Path2D(d); g.setTransform(k, 0, 0, k, ox, oy); g.fill(p); g.setTransform(-k, 0, 0, k, ox + 100 * k, oy); g.fill(p); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; };
    [BODY.bun, BODY.head, BODY.skin].forEach((d) => { put(d, a.c, 1); put(d, '#000', 0.26); });
    for (const m in BODY[v]) { put(BODY[v][m], a.c, 0.45); if (lv[m]) put(BODY[v][m], a.ink, lv[m]); }
  });
  g.fillStyle = a.ink; g.textBaseline = 'alphabetic';
  let size = 104; g.font = F(size);
  while (g.measureText(s.dayName).width > W - 160 && size > 40) g.font = F(size -= 4);
  g.fillText(s.dayName, 80, 190);
  g.font = '600 38px Montserrat, sans-serif'; g.fillText(prettyDate(s.date), 80, 256);
  const cols = [[dur(s.end - s.start), 'time'], [String(setCount(s.entries)), 'sets'], [heavy(volume(s.entries)), 'lifted'], [String(s.pbs?.length || 0), s.pbs?.length === 1 ? 'best' : 'bests']];
  let x = 80; const gap = (W - 160) / 4;
  cols.forEach(([v, l]) => { let z = 48; g.font = F(z); while (g.measureText(v).width > gap - 20 && z > 20) g.font = F(z -= 2); g.fillText(v, x, 1220); g.font = '600 30px Montserrat, sans-serif'; g.fillText(l, x, 1266); x += gap; });
  return new Promise((r) => c.toBlob((b) => r(new File([b], `yaz-${s.date}.png`, { type: 'image/png' })), 'image/png'));
}

/* ───── Actions ───── */
const A = {
  tab(b) { U.view = b.dataset.v; if (U.view === 'today' && S.active) U.focus = true; render(); window.scrollTo(0, 0); },
  pickDay(b) {
    const d = +b.dataset.dow;
    if (inFocus()) { if (d === S.active.dow) return; U.focus = false; window.scrollTo(0, 0); } // look at another day, the workout stays open
    U.dow = d; U.short = false; U.view = 'today'; render();
  },
  short(b) { U.short = b.checked; render(); },
  warmup() { openSheet({ type: 'warmup' }); },
  start() {
    const day = S.days[U.dow];
    S.active = { id: uid(), dow: U.dow, dayName: day.name, start: Date.now(), lastAt: Date.now(), cur: 0, entries: todaysItems().map((it) => makeEntry(it.exId, it)) };
    U.focus = true; U.sel = null; save(); render(); syncWake(); window.scrollTo(0, 0);
  },
  resume() { U.view = 'today'; U.focus = true; render(); window.scrollTo(0, 0); },
  minimise() { U.focus = false; U.dow = S.active.dow; render(); window.scrollTo(0, 0); },
  finish: finishWorkout,
  async discard() { if (await confirmDialog('Discard workout?', 'Everything logged in this workout will be lost.', 'Discard', true)) discard(); },
  overview() { openSheet({ type: 'overview' }); tick(); },
  jump(b) { closeSheet(); goTo(+b.dataset.i); },
  next() { const i = nextIndex(); if (i != null) goTo(i); },
  pickSet(b) { U.sel = +b.dataset.si; U.hold = null; render(); },
  deselect() { U.sel = null; render(); },
  nudge(b) {
    const e = cur(), i = selSet(), k = b.dataset.k, d = +b.dataset.s, ex = EX(e.exId);
    const now = num(e.sets[i][k]);
    const v = k === 'w' ? Math.max(0, (now ?? 0) + d * S.settings.inc) : now == null ? e.target.repMin : Math.max(0, now + d * (ex.kind === 'timed' ? 5 : 1));
    setVal(e, i, k, fmtW(v)); save(); render();
  },
  log() {
    const e = cur(), i = selSet(), s = e.sets[i];
    if (num(s.r) == null) s.r = String(e.target.repMin);
    if (!(num(s.r) > 0)) { toast(`Add your ${unit(EX(e.exId))} first`); return; }
    if (EX(e.exId).kind === 'w' && num(s.w) == null) { toast('Add the weight first, or 0 for none'); return; }
    s.done = true; S.active.lastAt = Date.now(); U.sel = null; U.hold = null;
    if (S.settings.autoRest && S.active.entries.some((x) => !isDone(x))) startTimer(S.settings.rest); else S.timer = null;
    save(); render(); tick();
  },
  holdStart() { U.hold = Date.now(); S.timer = null; save(); renderDock(); tick(); },
  holdStop() { const e = cur(), i = selSet(); e.sets[i].r = String(Math.max(1, Math.floor((Date.now() - U.hold) / 1000))); A.log(); },
  untick() { const i = selSet(); cur().sets[i].done = false; save(); render(); },
  addSet() { const e = cur(), p = e.sets[e.sets.length - 1]; e.sets.push({ w: p?.w || '', r: p?.r || '', done: false }); U.sel = null; save(); render(); },
  removeSet() { cur().sets.pop(); U.sel = null; save(); render(); },
  applySug() { const e = cur(), g = suggestion(e.exId, e.target); if (!g) return; e.sets.forEach((s) => { if (!s.done) { s.w = fmtW(g.w); s.r = String(e.target.repMin); } }); save(); render(); },
  swap() { openSheet({ type: 'swap' }); },
  doSwap(b) {
    const list = S.active.entries, i = S.active.cur, e = list[i], n = doneSets(e);
    const id = exerciseId(b.dataset.name), it = itemFor(id, S.active.dow), kind = EX(id).kind;
    const t = it || (kind === 'timed' ? { repMin: 30, repMax: 45 } : EX(e.exId).kind === 'timed' ? { repMin: 10, repMax: 12 } : e.target);
    const fresh = makeEntry(id, { repMin: t.repMin, repMax: t.repMax, sets: Math.max(1, e.sets.length - n) });
    if (n) { e.sets = e.sets.filter((s) => s.done); list.splice(i + 1, 0, fresh); S.active.cur = i + 1; } else list[i] = fresh;
    U.sel = null; save(); closeSheet(); window.scrollTo(0, 0);
  },
  later() { const l = S.active.entries, [e] = l.splice(S.active.cur, 1); l.push(e); if (isDone(l[S.active.cur])) S.active.cur = l.findIndex((x) => !isDone(x)); U.sel = null; save(); closeSheet(); toast('Moved to the end'); },
  guide(b) { openSheet({ type: 'guide', id: b.dataset.id }); },
  editNote(b) { openSheet({ type: 'note', id: b.dataset.ex }); },
  addExercise() { openSheet({ type: 'picker', ctx: 'active', q: '' }); },
  pickExercise() { openSheet({ type: 'picker', ctx: 'plan', dow: U.sheet.dow, q: '' }); },
  choose(b) {
    const sh = U.sheet, id = exerciseId(b.dataset.name), ex = EX(id);
    const t = itemFor(id, U.dow) || { sets: 2, repMin: ex.kind === 'timed' ? 30 : 10, repMax: ex.kind === 'timed' ? 45 : 12 };
    if (sh.ctx === 'active') { S.active.entries.push(makeEntry(id, t)); closeSheet(); goTo(S.active.entries.length - 1); }
    else { const items = S.days[sh.dow].items; items.push({ exId: id, sets: t.sets, repMin: t.repMin, repMax: t.repMax }); save(); openSheet({ type: 'item', dow: sh.dow, i: items.length - 1 }); }
  },

  openTimer() { openSheet({ type: 'timer' }); },
  timerPreset(b) { U.timerPick = +b.dataset.s; if (S.timer?.running) startTimer(U.timerPick); else S.timer = null; refreshTimer(); },
  timerStart() { startTimer(U.timerPick); refreshTimer(); },
  timerPause() { const t = S.timer; t.remaining = timerRemaining(); t.running = false; refreshTimer(); },
  timerResume() { const t = S.timer; t.endAt = Date.now() + t.remaining * 1000; t.running = true; refreshTimer(); },
  timerAdj(b) {
    const d = +b.dataset.s, t = S.timer;
    if (!t) U.timerPick = clamp(U.timerPick + d, 15, 3600);
    else if (t.done) { if (d > 0) startTimer(d); else S.timer = null; }
    else { const rem = Math.max(1, timerRemaining() + d); t.duration = Math.max(rem, t.duration + d); t.remaining = rem; t.endAt = Date.now() + rem * 1000; }
    refreshTimer();
  },
  timerStop() { S.timer = null; refreshTimer(); },

  openSettings() { openSheet({ type: 'settings' }); },
  accent(b) { S.settings.accent = b.dataset.id; save(); render(); renderSheet(); },
  theme(b) { S.settings.theme = b.dataset.v; save(); render(); renderSheet(); },
  restAdj(b) { S.settings.rest = clamp(S.settings.rest + b.dataset.s * 15, 15, 600); U.timerPick = S.settings.rest; save(); renderSheet(); },
  incAdj(b) { const i = INCS.indexOf(S.settings.inc); S.settings.inc = INCS[clamp((i < 0 ? 4 : i) + +b.dataset.s, 0, INCS.length - 1)]; save(); renderSheet(); },
  barAdj(b) { S.settings.bar = clamp(S.settings.bar + b.dataset.s * 2.5, 5, 25); save(); renderSheet(); },
  goalAdj(b) {
    const n = clamp(currentGoal() + +b.dataset.s, 1, 7), from = dkey(weekStart(new Date()));
    S.goals = S.goals.filter((g) => g.from !== from); S.goals.push({ from, n }); save(); render();
  },
  toggle(b) { S.settings[b.dataset.k] = b.checked; save(); syncWake(); },
  export: exportData,
  import() { $('#importFile').click(); },
  async reset() {
    if (!(await confirmDialog('Delete everything?', 'All workouts, history and plan changes will be gone for good. Back up first if you’re unsure.', 'Delete', true))) return;
    localStorage.removeItem(KEY_V1); S = seed(); U.focus = false; save(); closeSheet(); toast('Everything deleted');
  },

  openSession(b) { openSheet({ type: 'session', id: b.dataset.id }); },
  editSession() { openSheet({ type: 'session', id: U.sheet.id, edit: true, changes: {} }); },
  saveEdit() { const sh = U.sheet; commitEdit(sh); U.sheet = { type: 'session', id: sh.id }; if (find(sh.id)) { renderSheet(); render(); } else closeSheet(); toast('Workout updated'); },
  async deleteSession(b) { if (!(await confirmDialog('Delete this?', 'It’ll be removed from your history and charts.', 'Delete', true))) return; S.sessions = S.sessions.filter((s) => s.id !== b.dataset.id); recomputePbs(); save(); closeSheet(); },
  async shareSession(b) { const f = await sharePicture(find(b.dataset.id)); await giveFile(f, 'Workout'); },
  feel(b) { const s = find(U.sheet.id); s.feel = s.feel === b.dataset.v ? null : b.dataset.v; save(); renderSheet(); },
  openExercise(b) { openSheet({ type: 'exercise', id: b.dataset.id }); },
  prog(b) { U.prog = b.dataset.v; render(); },
  range(b) { U.range = +b.dataset.v; render(); },
  filter(b) { U.filter = b.dataset.v; const x = $('.filters').scrollLeft; render(); $('.filters').scrollLeft = x; },

  logRecovery() {
    const steps = num(U.rec.steps.replace(/[^\d.]/g, ''));
    S.sessions.unshift({ id: uid(), type: 'recovery', date: dkey(), dow: new Date().getDay(), start: Date.now(), end: Date.now(), recovery: { items: U.rec.items.slice(), steps: steps ? Math.round(steps) : null, note: U.rec.note.trim() } });
    U.rec = { items: [], steps: '', note: '' }; save(); render(); toast('Recovery logged');
  },
  recItem(b) { const a = U.rec.items, i = a.indexOf(b.dataset.x); i < 0 ? a.push(b.dataset.x) : a.splice(i, 1); render(); },

  editDay(b) { openSheet({ type: 'day', dow: +b.dataset.dow }); },
  dayType(b) { const d = S.days[U.sheet.dow]; d.type = b.dataset.v; if (['Rest', 'Recovery', 'Workout', ''].includes(d.name)) d.name = { rest: 'Rest', recovery: 'Recovery', workout: 'Workout' }[d.type]; save(); renderSheet(); },
  moveItem(b) { const l = S.days[U.sheet.dow].items, i = +b.dataset.i, j = i + +b.dataset.d; [l[i], l[j]] = [l[j], l[i]]; save(); renderSheet(); },
  editItem(b) { openSheet({ type: 'item', dow: U.sheet.dow, i: +b.dataset.i }); },
  backToDay() { openSheet({ type: 'day', dow: U.sheet.dow }); },
  itemAdj(b) {
    const it = S.days[U.sheet.dow].items[U.sheet.i], k = b.dataset.k, d = +b.dataset.s * (k !== 'sets' && EX(it.exId).kind === 'timed' ? 5 : 1);
    it[k] = clamp(it[k] + d, 1, k === 'sets' ? 10 : 300);
    if (it.repMin > it.repMax) { if (k === 'repMin') it.repMax = it.repMin; else it.repMin = it.repMax; }
    save(); renderSheet();
  },
  exFlag(b) { S.exercises[S.days[U.sheet.dow].items[U.sheet.i].exId][b.dataset.k] = b.checked; recomputePbs(); save(); },
  exKind(b) { S.exercises[S.days[U.sheet.dow].items[U.sheet.i].exId].kind = b.dataset.v; recomputePbs(); save(); renderSheet(); },
  exMuscle(b) { S.exercises[S.days[U.sheet.dow].items[U.sheet.i].exId].muscle = b.dataset.v; save(); renderSheet(); },
  async removeItem() { const { dow, i } = U.sheet; if (!(await confirmDialog('Remove exercise?', 'Its history is kept, so you can add it back any time.', 'Remove', true))) return; S.days[dow].items.splice(i, 1); save(); openSheet({ type: 'day', dow }); },
  closeSheet,
};
/* Changing a weight carries to the later sets that still had the old one */
function setVal(e, i, k, v) {
  const old = e.sets[i][k];
  e.sets[i][k] = v;
  if (k === 'w') for (let j = i + 1; j < e.sets.length; j++) if (!e.sets[j].done && (e.sets[j].w === old || e.sets[j].w === '')) e.sets[j].w = v;
}

/* ───── Events ───── */
document.addEventListener('pointerdown', unlockAudio, { passive: true });
document.addEventListener('click', (ev) => {
  const b = ev.target.closest('[data-a]');
  if (!b || b.disabled || b.type === 'checkbox') return;
  if (document.activeElement?.matches('.step input')) document.activeElement.blur(); // iOS keeps focus on tap, so commit the typed number first
  A[b.dataset.a]?.(b);
});
document.addEventListener('change', (ev) => { if (ev.target.matches('input[type="checkbox"][data-a]')) A[ev.target.dataset.a]?.(ev.target); });
document.addEventListener('focusin', (ev) => { if (ev.target.matches('.step input')) { ev.target.dataset.old = ev.target.value; ev.target.select(); } });
document.addEventListener('focusout', (ev) => {
  // Apply a typed weight to the later sets once, when she's finished typing
  const t = ev.target;
  if (!t.matches?.('.step input') || !S.active || t.dataset.k !== 'w' || t.value === t.dataset.old) return;
  const e = cur(), i = +t.dataset.si;
  if (!e.sets[i]) return;
  e.sets[i].w = t.dataset.old; setVal(e, i, 'w', fmtW(num(t.value))); save();
});
document.addEventListener('input', (ev) => {
  const t = ev.target, f = t.dataset.f;
  if (t.matches('.step input') && S.active) {
    const s = cur().sets[+t.dataset.si];
    if (s) { s[t.dataset.k] = num(t.value) == null ? '' : fmtW(num(t.value)); save(); const p = $('#plates'); if (p && t.dataset.k === 'w' && libOf(EX(cur().exId))?.bar) p.textContent = plates(num(t.value)); }
    return;
  }
  if (!f) return;
  if (f === 'rec.steps') U.rec.steps = t.value;
  else if (f === 'rec.note') U.rec.note = t.value;
  else if (f === 'ses') { U.sheet.changes[`${t.dataset.e}.${t.dataset.n}.${t.dataset.p}`] = t.value; return; }
  else if (f === 'ses.note') find(U.sheet.id).note = t.value;
  else if (f === 'day.name') S.days[U.sheet.dow].name = t.value.trim() || DOW_NAME[U.sheet.dow];
  else if (f === 'day.tag') S.days[U.sheet.dow].tag = t.value;
  else if (f === 'ex.name') { if (t.value.trim()) EX(S.days[U.sheet.dow].items[U.sheet.i].exId).name = t.value.trim(); }
  else if (f === 'note') EX(U.sheet.id).note = t.value;
  else if (f === 'picker.q') { U.sheet.q = t.value; const p = t.selectionStart; renderSheet(); const n = $('[data-f="picker.q"]'); n.focus(); n.setSelectionRange(p, p); return; }
  save();
});
document.addEventListener('keydown', (ev) => {
  if (ev.key === 'Escape' && U.sheet) closeSheet();
  if (ev.key === 'Enter' && ev.target.matches('.step input, input.input')) ev.target.blur();
});

/* ───── Start ───── */
recomputePbs(); render(); tick(); syncWake();
navigator.storage?.persist?.().catch(() => {});
if ('serviceWorker' in navigator && window.isSecureContext) {
  const had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (had && !S.active && !U.sheet) location.reload(); });
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
