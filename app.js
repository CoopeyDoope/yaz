/* ───────────── Yaz · gym tracker ─────────────
   Plain JavaScript, no build step. All data lives on the device (localStorage).
*/
'use strict';

/* ───── Constants ───── */
const KEY = 'yaz-gym-v1';
const DOW_NAME = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const DOW_ABBR = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const DOW_LETTER = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const WEEK = [1, 2, 3, 4, 5, 6, 0]; // Monday-first
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const ACCENTS = [
  { id: 'rose', name: 'Rose', c: '#ff4f86', ink: '#fff' },
  { id: 'coral', name: 'Coral', c: '#ff6b4f', ink: '#fff' },
  { id: 'gold', name: 'Gold', c: '#f2b02c', ink: '#1d1400' },
  { id: 'sage', name: 'Sage', c: '#4cc38a', ink: '#04210f' },
  { id: 'teal', name: 'Teal', c: '#25b8c4', ink: '#03272a' },
  { id: 'ocean', name: 'Ocean', c: '#3d86ff', ink: '#fff' },
  { id: 'lavender', name: 'Lavender', c: '#9b7bff', ink: '#fff' },
  { id: 'plum', name: 'Plum', c: '#c95fd8', ink: '#fff' },
];
const RECOVERY_ITEMS = ['Walk', 'Stretching', 'Mobility', 'Foam rolling', 'Yoga', 'Swim', 'Cycle', 'Sauna'];
const TIMER_PRESETS = [30, 60, 90, 120, 180];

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
    exercises[id] = { id, name, perSide: !!o.side, assisted: !!o.assisted, note: '' };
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
    0: { name: 'Rest', tag: '', type: 'rest', items: [] },
  };
  return {
    v: 1,
    settings: defaultSettings(),
    exercises,
    days,
    sessions: [],
    active: null,
    timer: null,
  };
}
function defaultSettings() {
  return { accent: 'rose', theme: 'dark', rest: 90, inc: 2.5, autoRest: true, sound: true, wake: true };
}

/* ───── Persistence ───── */
function load() {
  try {
    const raw = localStorage.getItem(KEY);
    const v2 = localStorage.getItem('yaz-gym-v2');
    if (v2 && !localStorage.getItem('yaz-from-v2')) return fromV2(raw && normalise(JSON.parse(raw)), normalise(JSON.parse(v2)));
    if (raw) return normalise(JSON.parse(raw));
  } catch (e) { console.warn('Load failed', e); }
  return seed();
}
/* Runs once after going back from 2.0: her 1.0 plan and settings, with everything logged in 2.0 kept.
   The 2.0 data itself (yaz-gym-v2) is left as it was. */
function fromV2(old, v2) {
  const s = old || { ...v2, v: 1, days: { ...v2.days, 0: { name: 'Rest', tag: '', type: 'rest', items: [] } } };
  for (const e of Object.values(v2.exercises)) {
    if (!s.exercises[e.id]) s.exercises[e.id] = e;
    else if (e.note) s.exercises[e.id].note = e.note;
  }
  const kg = (p) => (v2.exercises[p.exId]?.kind || 'w') === 'w'; // 1.0 shows every best in kg
  s.sessions = v2.sessions.map((x) => (x.pbs ? { ...x, pbs: x.pbs.filter(kg) } : x));
  s.active = v2.active;
  s.timer = null;
  localStorage.setItem(KEY, JSON.stringify(s));
  localStorage.setItem('yaz-from-v2', '1');
  return s;
}
function normalise(s) {
  if (!s || typeof s !== 'object' || !s.days || !s.exercises) throw new Error('Not a Yaz backup');
  s.settings = { ...defaultSettings(), ...(s.settings || {}) };
  s.sessions = Array.isArray(s.sessions) ? s.sessions : [];
  s.active = s.active || null;
  s.timer = s.timer || null;
  for (let d = 0; d < 7; d++) s.days[d] = s.days[d] || { name: 'Rest', tag: '', type: 'rest', items: [] };
  return s;
}
let saveQueued = false;
function save() {
  if (saveQueued) return;
  saveQueued = true;
  queueMicrotask(() => {
    saveQueued = false;
    try { localStorage.setItem(KEY, JSON.stringify(S)); }
    catch (e) { toast('Couldn’t save — storage full?'); }
  });
}

let S = load();
const U = {
  view: 'today',
  dow: new Date().getDay(),
  sheet: null,
  expanded: new Set(),
  pop: null,
  filter: 'all',
  timerPick: S.settings.rest,
  rec: { items: [], steps: '', note: '' },
};

/* ───── Data queries ───── */
const exName = (id) => S.exercises[id]?.name ?? 'Exercise';
const sortedSessions = () => S.sessions; // kept newest-first on insert
function lastEntry(exId) {
  for (const s of S.sessions) {
    if (s.type !== 'workout') continue;
    const e = s.entries.find((x) => x.exId === exId && x.sets.length);
    if (e) return { date: s.date, sets: e.sets };
  }
  return null;
}
function suggestion(exId, item) {
  const ex = S.exercises[exId];
  const last = lastEntry(exId);
  if (!ex || !last || !item) return null;
  if (last.sets.length < item.sets) return null;
  if (!last.sets.every((s) => s.r >= item.repMax)) return null;
  const ws = last.sets.map((s) => s.w).filter((w) => w != null);
  if (!ws.length) return null;
  const inc = S.settings.inc;
  if (ex.assisted) {
    const base = Math.min(...ws);
    if (base <= 0) return null;
    const w = Math.max(0, Math.round((base - inc) * 100) / 100);
    return { w, label: w === 0 ? 'Ready to try unassisted' : `Ready for less assist · ${fmtW(w)} kg` };
  }
  const w = Math.round((Math.max(...ws) + inc) * 100) / 100;
  return { w, label: `Ready to go up · ${fmtW(w)} kg` };
}
function bestFor(exId, sessions = S.sessions) {
  const assisted = S.exercises[exId]?.assisted;
  let best = null;
  for (const s of sessions) {
    if (s.type !== 'workout') continue;
    for (const e of s.entries) {
      if (e.exId !== exId) continue;
      for (const set of e.sets) {
        if (set.w == null) continue;
        if (best == null || (assisted ? set.w < best : set.w > best)) best = set.w;
      }
    }
  }
  return best;
}
function itemFor(exId, dow) {
  const d = S.days[dow];
  return d?.items.find((i) => i.exId === exId) || Object.values(S.days).flatMap((x) => x.items).find((i) => i.exId === exId);
}
function sessionsOn(key) { return S.sessions.filter((s) => s.date === key); }
function workoutDaysCount() { return Object.values(S.days).filter((d) => d.type === 'workout').length || 1; }
function weekWorkouts(start) {
  const end = new Date(start); end.setDate(end.getDate() + 7);
  const a = dkey(start), b = dkey(end);
  return new Set(S.sessions.filter((s) => s.type === 'workout' && s.date >= a && s.date < b).map((s) => s.date)).size;
}
function weekStreak() {
  const target = workoutDaysCount();
  let ws = weekStart(new Date());
  let streak = 0;
  if (weekWorkouts(ws) >= target) streak++;
  for (;;) {
    ws = new Date(ws); ws.setDate(ws.getDate() - 7);
    if (weekWorkouts(ws) >= target) streak++; else break;
    if (streak > 520) break;
  }
  return streak;
}
function volume(entries) {
  let v = 0;
  for (const e of entries) {
    if (S.exercises[e.exId]?.assisted) continue;
    for (const s of e.sets) v += (s.w || 0) * (s.r || 0);
  }
  return v;
}
const setCount = (entries) => entries.reduce((n, e) => n + e.sets.length, 0);

/* ───── Theme ───── */
const mq = window.matchMedia('(prefers-color-scheme: dark)');
function applyTheme() {
  const st = S.settings;
  const theme = st.theme === 'auto' ? (mq.matches ? 'dark' : 'light') : st.theme;
  const acc = ACCENTS.find((a) => a.id === st.accent) || ACCENTS[0];
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.style.setProperty('--accent', acc.c);
  root.style.setProperty('--on-accent', acc.ink);
  const meta = $('meta[name="theme-color"]');
  if (meta) meta.content = theme === 'dark' ? '#0a0a0c' : '#f3f2f5';
}
mq.addEventListener?.('change', () => S.settings.theme === 'auto' && applyTheme());

/* ───── Render: root ───── */
function render() {
  applyTheme();
  const views = { today: vToday, history: vHistory, progress: vProgress, plan: vPlan };
  $('#main').innerHTML = views[U.view]();
  renderDock();
  renderTabs();
  renderPill();
  U.pop = null;
}
function renderTabs() {
  const tabs = [['today', 'Today', I.dumbbell], ['history', 'History', I.calendar], ['progress', 'Progress', I.chart], ['plan', 'Plan', I.list]];
  $('#tabs').innerHTML = tabs.map(([id, label, ic]) =>
    `<button class="tab ${U.view === id ? 'on' : ''}" data-a="tab" data-v="${id}" aria-label="${label}">${ic}<span>${label}</span></button>`).join('');
}
function renderDock() {
  let html = '';
  if (U.view === 'today') {
    if (S.active) {
      html = `<button class="btn" data-a="finish">${I.check}Finish workout</button>`;
    } else {
      const day = S.days[U.dow];
      if (day.type === 'workout' && day.items.length) html = `<button class="btn" data-a="start">Start ${esc(day.name.toLowerCase())}</button>`;
    }
  }
  $('#dock').innerHTML = html ? `<div class="inner">${html}</div>` : '';
  document.body.classList.toggle('has-dock', !!html);
}

/* ───── View: Today ───── */
function vToday() {
  const today = new Date();
  const dow = S.active ? S.active.dow : U.dow;
  const day = S.days[dow];
  const isToday = dow === today.getDay();
  const eyebrow = S.active
    ? `<span class="live"></span>In progress · <span class="num" data-elapsed>${mmss((Date.now() - S.active.start) / 1000)}</span>`
    : isToday ? `${DOW_NAME[dow]} ${today.getDate()} ${MONTHS[today.getMonth()]}` : `Previewing ${DOW_NAME[dow]}`;

  let h = `<header class="top">
    <div><div class="eyebrow">${eyebrow}</div><h1>${esc(S.active ? S.active.dayName : day.name)}</h1></div>
    <div class="top-actions">
      <button class="icon-btn" data-a="openTimer" aria-label="Timer">${I.timer}</button>
      <button class="icon-btn" data-a="openSettings" aria-label="Settings">${I.sliders}</button>
    </div></header>`;

  if (S.active) return h + activeView();

  if (day.tag) h += `<div class="tag">${day.type === 'recovery' ? I.leaf : day.type === 'rest' ? I.moon : I.sparkle}${esc(day.tag)}</div>`;
  h += dayStrip(dow);
  if (day.type === 'workout') h += previewView(dow);
  else if (day.type === 'recovery') h += recoveryView();
  else h += restView();
  return h;
}

function dayStrip(sel) {
  const now = new Date();
  const ws = weekStart(now);
  return `<div class="days">${WEEK.map((dow, i) => {
    const d = new Date(ws); d.setDate(ws.getDate() + i);
    const done = sessionsOn(dkey(d)).length > 0;
    const type = S.days[dow].type;
    return `<button class="day ${dow === sel ? 'sel' : ''} ${dow === now.getDay() ? 'today' : ''}" data-a="pickDay" data-dow="${dow}" aria-label="${DOW_NAME[dow]}">
      <b>${DOW_LETTER[dow]}</b><i class="dot ${done ? 'done' : type === 'rest' ? 'rest' : ''}"></i></button>`;
  }).join('')}</div>`;
}

function previewView(dow) {
  const day = S.days[dow];
  let h = '';
  const doneToday = sessionsOn(dkey()).find((s) => s.type === 'workout' && s.dow === dow);
  if (doneToday) h += `<div class="banner"><span class="ic">${I.check}</span><span>Done today — ${setCount(doneToday.entries)} sets in ${dur(doneToday.end - doneToday.start)}. Nice work.</span></div>`;
  if (!day.items.length) {
    return h + `<div class="empty"><div class="halo">${I.list}</div><h2>No exercises yet</h2><p>Add some in the Plan tab.</p>
      <button class="btn ghost sm mt" data-a="tab" data-v="plan" style="max-width:200px;margin-inline:auto">Open plan</button></div>`;
  }
  h += `<div class="list">${day.items.map((it, i) => {
    const ex = S.exercises[it.exId];
    const last = lastEntry(it.exId);
    const sug = suggestion(it.exId, it);
    const sub = sug ? `<span class="up">↑ ${esc(sug.label)}</span>`
      : last ? `Last · ${lastLine(last.sets)}` : 'No history yet';
    return `<div class="row preview-row"><span class="idx">${i + 1}</span>
      <div class="grow"><div class="t">${esc(ex?.name)}</div><div class="s">${sub}</div></div>
      <span class="target">${it.sets} × ${reps(it)}${ex?.perSide ? ' <small>ea</small>' : ''}</span></div>`;
  }).join('')}</div>`;
  return h;
}
function lastLine(sets) {
  if (!sets.length) return '';
  const ws = new Set(sets.map((s) => s.w));
  if (ws.size === 1 && sets[0].w != null) return `${fmtW(sets[0].w)} kg × ${sets.map((s) => s.r).join(', ')}`;
  return sets.map((s) => (s.w != null ? `${fmtW(s.w)}×${s.r}` : `${s.r}`)).join(' · ');
}

function recoveryView() {
  const key = dkey();
  const logged = sessionsOn(key).find((s) => s.type === 'recovery');
  if (logged && U.dow === new Date().getDay()) {
    const r = logged.recovery;
    return `<div class="card fade-in center" style="padding:28px 18px">
      <div class="empty" style="padding:0"><div class="halo">${I.leaf}</div><h2>Recovery logged</h2>
      <p>${esc([r.items.join(', '), r.steps ? `${fmtK(r.steps)} steps` : ''].filter(Boolean).join(' · ') || 'Rest taken.')}</p>
      ${r.note ? `<p class="mt small">“${esc(r.note)}”</p>` : ''}</div></div>`;
  }
  const R = U.rec;
  return `<div class="card">
      <div class="section-title" style="margin-top:2px">What did you do?</div>
      <div class="chips">${RECOVERY_ITEMS.map((x) => `<button class="chip ${R.items.includes(x) ? 'on' : ''}" data-a="recItem" data-x="${esc(x)}">${R.items.includes(x) ? I.check : ''}${esc(x)}</button>`).join('')}</div>
      <label class="field mt"><span>Steps (optional)</span><input class="input num" data-f="rec.steps" inputmode="numeric" placeholder="e.g. 8,000" value="${esc(R.steps)}"></label>
      <label class="field"><span>How do you feel?</span><textarea class="input" data-f="rec.note" placeholder="Sore legs, slept well…">${esc(R.note)}</textarea></label>
      <button class="btn mt" data-a="logRecovery">${I.leaf}Log recovery day</button>
    </div>`;
}
function restView() {
  const workouts = WEEK.filter((d) => S.days[d].type === 'workout');
  return `<div class="empty fade-in"><div class="halo">${I.moon}</div><h2>Rest day</h2><p>Recovery is where the progress happens. Fancy training anyway?</p></div>
    <div class="list">${workouts.map((d) => `<button class="row" data-a="pickDay" data-dow="${d}">
      <div class="grow"><div class="t">${esc(S.days[d].name)}</div><div class="s">${DOW_NAME[d]} · ${S.days[d].items.length} exercises</div></div><span class="chev">${I.right}</span></button>`).join('')}</div>`;
}

/* ───── Active session ───── */
function activeView() {
  const A = S.active;
  const total = A.entries.reduce((n, e) => n + e.sets.length, 0);
  const done = A.entries.reduce((n, e) => n + e.sets.filter((s) => s.done).length, 0);
  let h = `<div class="progress-line"><i style="width:${total ? (done / total) * 100 : 0}%"></i></div>`;
  h += A.entries.map((e, ei) => exCard(e, ei)).join('');
  h += `<div class="btn-row mt"><button class="btn ghost sm" data-a="addExercise">${I.plus}Add exercise</button></div>
    <div class="center mt"><button class="link-btn" data-a="discard">Discard workout</button></div>`;
  return h;
}
function exCard(e, ei) {
  const ex = S.exercises[e.exId] || { name: 'Exercise' };
  const complete = e.sets.length > 0 && e.sets.every((s) => s.done);
  const collapsed = complete && !U.expanded.has(ei);
  const target = `${e.target.sets} × ${reps(e.target)}${ex.perSide ? ' each side' : ''}`;
  if (collapsed) {
    return `<section class="ex collapsed fade-in"><button class="ex-head" style="width:100%;text-align:left" data-a="expand" data-ei="${ei}">
      <div class="grow"><h3>${esc(ex.name)}</h3><div class="summary num">${lastLine(e.sets.map((s) => ({ w: num(s.w), r: num(s.r) })))}</div></div>
      <span class="badge-done">${I.check}</span></button></section>`;
  }
  const last = lastEntry(e.exId);
  const sug = suggestion(e.exId, e.target);
  const ph = reps(e.target);
  return `<section class="ex">
    <div class="ex-head">
      <div class="grow"><h3>${esc(ex.name)}</h3>
        <div class="ex-meta"><span>${target}</span>${last ? `<span class="last">Last · ${lastLine(last.sets)}</span>` : ''}</div></div>
      ${complete ? `<button class="badge-done" data-a="collapse" data-ei="${ei}" aria-label="Collapse">${I.check}</button>` : ''}
    </div>
    ${sug && !complete ? `<button class="nudge" data-a="applySug" data-ei="${ei}">${ex.assisted ? I.arrowDown : I.arrowUp}${esc(sug.label)}</button>` : ''}
    ${ex.note ? `<div class="ex-note">${I.note}<span>${esc(ex.note)}</span></div>` : ''}
    <div class="sets">
      <div class="set-head"><span>Set</span><span>${ex.assisted ? 'Assist kg' : 'kg'}</span><span>Reps</span><span></span></div>
      ${e.sets.map((s, si) => `<div class="set ${s.done ? 'done' : ''}">
        <span class="set-n">${si + 1}</span>
        <input data-ei="${ei}" data-si="${si}" data-k="w" inputmode="decimal" enterkeyhint="next" placeholder="–" value="${esc(s.w)}" aria-label="Weight set ${si + 1}">
        <input data-ei="${ei}" data-si="${si}" data-k="r" inputmode="numeric" enterkeyhint="done" placeholder="${ph}" value="${esc(s.r)}" aria-label="Reps set ${si + 1}">
        <button class="tick ${U.pop === `${ei}.${si}` ? 'pop' : ''}" data-a="tick" data-ei="${ei}" data-si="${si}" aria-label="Complete set ${si + 1}">${I.check}</button>
      </div>`).join('')}
    </div>
    <div class="ex-foot">
      <button class="chip-btn" data-a="addSet" data-ei="${ei}">${I.plus}Set</button>
      ${e.sets.length > 1 && !e.sets[e.sets.length - 1].done ? `<button class="chip-btn" data-a="removeSet" data-ei="${ei}">${I.minus}Set</button>` : ''}
      <button class="chip-btn" data-a="editNote" data-ex="${e.exId}">${I.pencil}Note</button>
    </div>
  </section>`;
}
function makeEntry(exId, target) {
  const last = lastEntry(exId);
  const sets = [];
  for (let i = 0; i < target.sets; i++) {
    const p = last ? (last.sets[i] || last.sets[last.sets.length - 1]) : null;
    sets.push({ w: p && p.w != null ? fmtW(p.w) : '', r: p ? String(p.r) : '', done: false });
  }
  return { exId, target: { sets: target.sets, repMin: target.repMin, repMax: target.repMax }, sets };
}
function startWorkout() {
  const day = S.days[U.dow];
  S.active = {
    id: uid(), dow: U.dow, dayName: day.name, start: Date.now(),
    entries: day.items.map((it) => makeEntry(it.exId, it)),
  };
  U.expanded.clear();
  save(); render(); syncWake();
  window.scrollTo({ top: 0 });
}
async function finishWorkout() {
  const A = S.active;
  const entries = A.entries.map((e) => ({
    exId: e.exId,
    sets: e.sets.filter((s) => s.done).map((s) => ({ w: num(s.w), r: num(s.r) ?? 0 })),
  })).filter((e) => e.sets.length);
  if (!entries.length) {
    if (await confirmDialog('No sets completed', 'Nothing has been ticked off yet. Discard this workout?', 'Discard', true)) discardWorkout(true);
    return;
  }
  const incomplete = A.entries.reduce((n, e) => n + e.sets.filter((s) => !s.done).length, 0);
  if (incomplete && !(await confirmDialog('Finish workout?', `${incomplete} set${incomplete > 1 ? 's' : ''} not ticked off — they won’t be saved.`, 'Finish'))) return;

  const prior = S.sessions.slice();
  const pbs = [];
  for (const e of entries) {
    const assisted = S.exercises[e.exId]?.assisted;
    const prev = bestFor(e.exId, prior);
    const ws = e.sets.map((s) => s.w).filter((w) => w != null);
    if (prev == null || !ws.length) continue;
    const best = assisted ? Math.min(...ws) : Math.max(...ws);
    if (assisted ? best < prev : best > prev) pbs.push({ exId: e.exId, w: best });
  }
  const session = { id: A.id, type: 'workout', date: dkey(new Date(A.start)), dow: A.dow, dayName: A.dayName, start: A.start, end: Date.now(), entries, pbs };
  S.sessions.unshift(session);
  S.active = null;
  S.timer = null;
  U.expanded.clear();
  save(); render(); syncWake();
  window.scrollTo({ top: 0 });
  openSheet({ type: 'summary', id: session.id });
}
async function discardWorkout(skipConfirm) {
  if (!skipConfirm && !(await confirmDialog('Discard workout?', 'Everything logged in this session will be lost.', 'Discard', true))) return;
  S.active = null; S.timer = null; U.expanded.clear();
  save(); render(); syncWake();
}

/* ───── View: History ───── */
function vHistory() {
  const target = workoutDaysCount();
  const thisWeek = weekWorkouts(weekStart(new Date()));
  const streak = weekStreak();
  const total = S.sessions.filter((s) => s.type === 'workout').length;
  let h = `<header class="top"><div><div class="eyebrow">Your training</div><h1>History</h1></div></header>
    <div class="stats">
      <div class="stat"><div class="v">${thisWeek}<small>/${target}</small></div><div class="l">This week</div></div>
      <div class="stat"><div class="v">${streak}${streak ? I.flame : ''}</div><div class="l">Week streak</div></div>
      <div class="stat"><div class="v">${total}</div><div class="l">Workouts</div></div>
    </div>
    <div class="card">${heatmap()}</div>`;
  if (!S.sessions.length) {
    return h + `<div class="empty"><div class="halo">${I.calendar}</div><h2>Nothing yet</h2><p>Finished workouts and recovery days will show up here.</p></div>`;
  }
  let month = '';
  let open = false;
  for (const s of S.sessions) {
    const d = fromKey(s.date);
    const m = `${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
    if (m !== month) {
      if (open) h += '</div>';
      h += `<div class="section-title">${m}</div><div class="list">`;
      month = m; open = true;
    }
    const isW = s.type === 'workout';
    const sub = isW
      ? `${dur(s.end - s.start)} · ${setCount(s.entries)} sets${volume(s.entries) ? ` · ${fmtK(volume(s.entries))} kg` : ''}`
      : [s.recovery.items.join(', '), s.recovery.steps ? `${fmtK(s.recovery.steps)} steps` : ''].filter(Boolean).join(' · ') || 'Rest taken';
    h += `<button class="row" data-a="openSession" data-id="${s.id}">
      <div class="datebox ${isW ? '' : 'r'}"><b>${d.getDate()}</b><small>${DOW_ABBR[d.getDay()]}</small></div>
      <div class="grow"><div class="t">${esc(isW ? s.dayName : 'Recovery')}</div><div class="s">${esc(sub)}</div></div>
      ${isW && s.pbs?.length ? `<span class="pb">${I.trophy}${s.pbs.length}</span>` : ''}
      <span class="chev">${I.right}</span></button>`;
  }
  if (open) h += '</div>';
  return h;
}
function heatmap() {
  const weeks = 17;
  const today = new Date();
  const start = weekStart(today); start.setDate(start.getDate() - (weeks - 1) * 7);
  const byDay = {};
  for (const s of S.sessions) byDay[s.date] = byDay[s.date] === 'w' || s.type === 'workout' ? 'w' : 'r';
  const tk = dkey(today);
  let cells = '';
  for (let i = 0; i < weeks * 7; i++) {
    const d = new Date(start); d.setDate(start.getDate() + i);
    const k = dkey(d);
    cells += `<i class="${byDay[k] || ''} ${k === tk ? 't' : ''} ${k > tk ? 'f' : ''}"></i>`;
  }
  return `<div class="heat-wrap"><div class="heat-lbl">${WEEK.map((d, i) => `<span>${i % 2 === 0 ? DOW_LETTER[d] : ''}</span>`).join('')}</div>
    <div class="heat">${cells}</div></div>
    <div class="legend"><span><i></i>Workout</span><span><i class="r"></i>Recovery</span><span class="muted" style="margin-left:auto">Last ${weeks} weeks</span></div>`;
}

/* ───── View: Progress ───── */
function vProgress() {
  let h = `<header class="top"><div><div class="eyebrow">Getting stronger</div><h1>Progress</h1></div></header>`;
  const workoutDays = WEEK.filter((d) => S.days[d].type === 'workout');
  const seen = new Set();
  for (const s of S.sessions) if (s.type === 'workout') for (const e of s.entries) seen.add(e.exId);
  if (!seen.size) {
    return h + `<div class="empty"><div class="halo">${I.chart}</div><h2>Charts appear here</h2><p>Finish your first workout and every exercise gets its own progress chart and personal best.</p></div>`;
  }
  h += `<div class="filters"><button class="chip ${U.filter === 'all' ? 'on' : ''}" data-a="filter" data-f="all">All</button>
    ${workoutDays.map((d) => `<button class="chip ${U.filter === String(d) ? 'on' : ''}" data-a="filter" data-f="${d}">${esc(S.days[d].name)}</button>`).join('')}</div>`;

  // PBs in last 30 days
  const cutoff = Date.now() - 30 * 864e5;
  const recentPbs = S.sessions.filter((s) => s.type === 'workout' && s.end > cutoff).reduce((n, s) => n + (s.pbs?.length || 0), 0);
  if (recentPbs) h += `<div class="banner"><span class="ic">${I.trophy}</span><span><b>${recentPbs} personal best${recentPbs > 1 ? 's' : ''}</b> in the last 30 days.</span></div>`;

  let ids;
  if (U.filter === 'all') ids = [...seen];
  else ids = (S.days[U.filter]?.items || []).map((i) => i.exId).filter((id) => seen.has(id));
  if (!ids.length) return h + `<p class="muted center mt">No history for this day yet.</p>`;
  if (U.filter === 'all') ids.sort((a, b) => exName(a).localeCompare(exName(b)));

  h += `<div class="list">${ids.map((id) => {
    const series = seriesFor(id);
    const best = bestFor(id);
    const ex = S.exercises[id];
    return `<button class="row" data-a="openExercise" data-id="${id}">
      <div class="grow"><div class="t">${esc(ex?.name)}</div><div class="s">${series.length} session${series.length > 1 ? 's' : ''}</div></div>
      ${spark(series.map((p) => p.v))}
      <div class="best"><b>${best != null ? fmtW(best) : '—'}</b><small>${ex?.assisted ? 'least assist' : 'best kg'}</small></div>
    </button>`;
  }).join('')}</div>`;
  return h;
}
function seriesFor(exId) {
  const assisted = S.exercises[exId]?.assisted;
  const out = [];
  for (const s of S.sessions) {
    if (s.type !== 'workout') continue;
    const e = s.entries.find((x) => x.exId === exId);
    if (!e) continue;
    const ws = e.sets.map((x) => x.w).filter((w) => w != null);
    const top = ws.length ? (assisted ? Math.min(...ws) : Math.max(...ws)) : null;
    const totalReps = e.sets.reduce((n, x) => n + (x.r || 0), 0);
    out.push({ date: s.date, v: top ?? totalReps, top, reps: totalReps, sets: e.sets, pb: s.pbs?.some((p) => p.exId === exId) });
  }
  return out.reverse(); // oldest → newest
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
function bigChart(series, assisted) {
  const W = 340, H = 170, L = 34, R = 10, T = 12, B = 24;
  const pts = series.slice(-20);
  if (pts.length < 2) return `<p class="muted small center" style="padding:30px 0">Log this exercise again to see a chart.</p>`;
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
  </svg>${assisted ? '<p class="muted small" style="margin:6px 0 0">Assistance — lower is stronger.</p>' : ''}`;
}

/* ───── View: Plan ───── */
function vPlan() {
  let h = `<header class="top"><div><div class="eyebrow">Weekly split</div><h1>Plan</h1></div></header>
    <div class="list">${WEEK.map((dow) => {
      const d = S.days[dow];
      const ic = d.type === 'workout' ? I.dumbbell : d.type === 'recovery' ? I.leaf : I.moon;
      const sub = d.type === 'workout' ? `${d.items.length} exercise${d.items.length === 1 ? '' : 's'} · ${d.items.reduce((n, i) => n + i.sets, 0)} sets` : d.tag || (d.type === 'rest' ? 'Rest day' : 'Recovery');
      return `<button class="row plan-day" data-a="editDay" data-dow="${dow}">
        <span class="type ${d.type === 'rest' ? 'rest' : ''}">${ic}</span>
        <div class="grow"><div class="dow">${DOW_NAME[dow]}</div><div class="t">${esc(d.name)}</div><div class="s">${esc(sub)}</div></div>
        <span class="chev">${I.right}</span></button>`;
    }).join('')}</div>
    <p class="muted small center mt">Tap a day to rename it, change exercises, sets or reps.</p>`;
  return h;
}

/* ───── Sheets ───── */
function openSheet(sheet) {
  const fresh = !U.sheet;
  U.sheet = sheet;
  renderSheet(fresh);
}
function closeSheet() {
  const root = $('.sheet-root');
  U.sheet = null;
  if (!root) return;
  root.classList.remove('open', 'static');
  setTimeout(() => { if (!U.sheet) $('#sheet').innerHTML = ''; }, 380);
  render();
}
function renderSheet(animate = false) {
  if (!U.sheet) return;
  const fns = { timer: shTimer, settings: shSettings, session: shSession, summary: shSummary, exercise: shExercise, day: shDay, item: shItem, picker: shPicker, note: shNote };
  const prevScroll = $('.sheet')?.scrollTop || 0;
  $('#sheet').innerHTML = `<div class="sheet-root ${animate ? '' : 'open static'}"><div class="scrim" data-a="closeSheet"></div>
    <div class="sheet" role="dialog" aria-modal="true"><div class="grabber"></div>${fns[U.sheet.type]()}</div></div>`;
  const sh = $('.sheet');
  if (!animate) sh.scrollTop = prevScroll;
  if (animate) requestAnimationFrame(() => requestAnimationFrame(() => $('.sheet-root')?.classList.add('open')));
  const af = sh.querySelector('[autofocus]');
  if (af && animate) setTimeout(() => af.focus(), 350);
}
const head = (title, sub = '', btn = `<button class="icon-btn sm" data-a="closeSheet" aria-label="Close">${I.x}</button>`) =>
  `<div class="sheet-head"><div><h2>${title}</h2>${sub ? `<div class="sub">${sub}</div>` : ''}</div>${btn}</div>`;

/* Timer sheet */
function timerRemaining() {
  const t = S.timer;
  if (!t) return U.timerPick;
  if (t.running) return Math.max(0, (t.endAt - Date.now()) / 1000);
  return t.remaining ?? 0;
}
function shTimer() {
  const t = S.timer;
  const total = t ? t.duration : U.timerPick;
  const rem = timerRemaining();
  const C = 2 * Math.PI * 104;
  const frac = total ? rem / total : 0;
  const state = !t ? 'idle' : t.running ? 'running' : t.done ? 'done' : 'paused';
  const mainIc = state === 'running' ? I.pause : I.play;
  const mainA = state === 'running' ? 'timerPause' : state === 'paused' ? 'timerResume' : 'timerStart';
  return `${head('Rest timer', 'Runs in the background of your workout')}
    <div class="timer-face">
      <svg viewBox="0 0 240 240"><circle class="track" cx="120" cy="120" r="104" fill="none" stroke-width="12"/>
      <circle class="arc" data-timer-ring cx="120" cy="120" r="104" fill="none" stroke-width="12" stroke-linecap="round"
        stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - frac)}"/></svg>
      <div class="read"><div class="big" data-timer-big>${mmss(rem)}</div><div class="small" data-timer-state>${state === 'done' ? 'Rest over' : state === 'paused' ? 'Paused' : state === 'running' ? `of ${mmss(total)}` : 'Ready'}</div></div>
    </div>
    <div class="presets">${TIMER_PRESETS.map((p) => `<button class="chip ${total === p ? 'on' : ''}" data-a="timerPreset" data-s="${p}">${p < 60 ? `${p}s` : mmss(p)}</button>`).join('')}</div>
    <div class="controls">
      <button class="ctl" data-a="timerAdj" data-s="-15" aria-label="Minus 15 seconds">−15</button>
      <button class="ctl main" data-a="${mainA}" aria-label="${state === 'running' ? 'Pause' : 'Start'}">${mainIc}</button>
      <button class="ctl" data-a="timerAdj" data-s="15" aria-label="Plus 15 seconds">+15</button>
    </div>
    ${t ? `<div class="center"><button class="link-btn" data-a="timerStop">${state === 'done' ? 'Dismiss' : 'Reset'}</button></div>` : '<div style="height:8px"></div>'}`;
}
function startTimer(sec) {
  sec = clamp(Math.round(sec), 5, 3600);
  S.timer = { duration: sec, endAt: Date.now() + sec * 1000, running: true, remaining: sec, done: false };
  U.timerPick = sec;
  save(); renderPill();
  if (U.sheet?.type === 'timer') renderSheet();
}

/* Settings sheet */
function shSettings() {
  const st = S.settings;
  return `${head('Settings')}
    <div class="section-title">Colour</div>
    <div class="list"><div class="swatches">${ACCENTS.map((a) => `<button class="swatch ${st.accent === a.id ? 'on' : ''}" data-a="accent" data-id="${a.id}" style="--c:${a.c}">
      <i style="color:${a.ink}">${st.accent === a.id ? I.check : ''}</i>${a.name}</button>`).join('')}</div></div>
    <div class="section-title">Appearance</div>
    <div class="seg">${[['dark', 'Dark'], ['light', 'Light'], ['auto', 'Auto']].map(([v, l]) => `<button class="${st.theme === v ? 'on' : ''}" data-a="theme" data-v="${v}">${l}</button>`).join('')}</div>
    <div class="section-title">Workout</div>
    <div class="list">
      <div class="setting"><div><div class="lbl">Rest time</div><div class="sub">Default rest between sets</div></div>
        <div class="stepper"><button data-a="restAdj" data-s="-15" aria-label="Less">${I.minus}</button><output class="num">${mmss(st.rest)}</output><button data-a="restAdj" data-s="15" aria-label="More">${I.plus}</button></div></div>
      <div class="setting"><div><div class="lbl">Weight jumps</div><div class="sub">Used for “ready to go up”</div></div>
        <div class="stepper"><button data-a="incAdj" data-s="-1" aria-label="Smaller">${I.minus}</button><output class="num">${fmtW(st.inc)} kg</output><button data-a="incAdj" data-s="1" aria-label="Bigger">${I.plus}</button></div></div>
      <label class="setting"><div><div class="lbl">Auto-start rest timer</div><div class="sub">When you tick off a set</div></div><input type="checkbox" class="switch" data-a="toggle" data-k="autoRest" ${st.autoRest ? 'checked' : ''}></label>
      <label class="setting"><div><div class="lbl">Timer sound</div><div class="sub">Chime when rest is over</div></div><input type="checkbox" class="switch" data-a="toggle" data-k="sound" ${st.sound ? 'checked' : ''}></label>
      <label class="setting"><div><div class="lbl">Keep screen on</div><div class="sub">During a workout</div></div><input type="checkbox" class="switch" data-a="toggle" data-k="wake" ${st.wake ? 'checked' : ''}></label>
    </div>
    <div class="section-title">Your data</div>
    <div class="list">
      <button class="row" data-a="export"><span class="chev" style="color:var(--accent)">${I.download}</span><div class="grow"><div class="t">Back up</div><div class="s">Save a copy to Files or iCloud Drive</div></div></button>
      <button class="row" data-a="import"><span class="chev" style="color:var(--accent)">${I.upload}</span><div class="grow"><div class="t">Restore from backup</div><div class="s">Replaces everything on this phone</div></div></button>
      <button class="row" data-a="reset"><span class="chev" style="color:#ff453a">${I.trash}</span><div class="grow"><div class="t" style="color:#ff453a">Reset everything</div></div></button>
    </div>
    <p class="muted small center mt">Everything is stored on this iPhone only. Back up now and then.</p>`;
}
const INCS = [0.5, 1, 1.25, 2, 2.5, 5];

/* Session detail */
function shSession() {
  const s = S.sessions.find((x) => x.id === U.sheet.id);
  if (!s) return head('Not found');
  const del = `<button class="btn danger sm mt-l" data-a="deleteSession" data-id="${s.id}">${I.trash}Delete</button>`;
  if (s.type === 'recovery') {
    const r = s.recovery;
    return `${head('Recovery', prettyDate(s.date))}
      <div class="card">${r.items.length ? `<div class="chips">${r.items.map((x) => `<span class="chip on">${esc(x)}</span>`).join('')}</div>` : '<span class="muted">Rest taken</span>'}
      ${r.steps ? `<p class="mt" style="margin-bottom:0"><b class="num">${fmtK(r.steps)}</b> steps</p>` : ''}
      ${r.note ? `<p class="muted" style="margin-bottom:0">“${esc(r.note)}”</p>` : ''}</div>${del}`;
  }
  return `${head(esc(s.dayName), prettyDate(s.date))}
    <div class="kv"><div><b>${dur(s.end - s.start)}</b><small>Duration</small></div><div><b>${setCount(s.entries)}</b><small>Sets</small></div><div><b>${fmtK(volume(s.entries))}</b><small>kg lifted</small></div></div>
    <div class="list">${s.entries.map((e) => {
      const pb = s.pbs?.some((p) => p.exId === e.exId);
      return `<button class="row" data-a="openExercise" data-id="${e.exId}"><div class="grow"><div class="t">${esc(exName(e.exId))}</div>
        <div class="s num">${lastLine(e.sets)}</div></div>${pb ? `<span class="pb">${I.trophy}PB</span>` : ''}</button>`;
    }).join('')}</div>${del}`;
}
function shSummary() {
  const s = S.sessions.find((x) => x.id === U.sheet.id);
  if (!s) return '';
  const pbs = s.pbs || [];
  const lines = ['Strong session.', 'That’s one more in the bank.', 'Brilliant work today.', 'Consistency wins.', 'Another one done.'];
  return `<div class="celebrate"><div class="ring">${I.check}</div><h2>Workout complete</h2><p>${lines[S.sessions.length % lines.length]}</p></div>
    <div class="kv"><div><b>${dur(s.end - s.start)}</b><small>Duration</small></div><div><b>${setCount(s.entries)}</b><small>Sets</small></div><div><b>${fmtK(volume(s.entries))}</b><small>kg lifted</small></div></div>
    ${pbs.length ? `<div class="section-title">New personal bests</div><div class="list">${pbs.map((p) => `<div class="row"><span class="pb">${I.trophy}</span><div class="grow"><div class="t">${esc(exName(p.exId))}</div></div><b class="num">${fmtW(p.w)} kg</b></div>`).join('')}</div>` : ''}
    <button class="btn mt-l" data-a="closeSheet">Done</button>`;
}

/* Exercise progress detail */
function shExercise() {
  const id = U.sheet.id;
  const ex = S.exercises[id];
  if (!ex) return head('Not found');
  const series = seriesFor(id);
  const best = bestFor(id);
  const last = series[series.length - 1];
  const first = series[0];
  const change = first && last && first.top != null && last.top != null ? last.top - first.top : null;
  return `${head(esc(ex.name), `${series.length} session${series.length === 1 ? '' : 's'} logged`)}
    <div class="card">
      <div class="muted small" style="font-weight:600">${ex.assisted ? 'Least assistance' : 'Personal best'}</div>
      <div class="hero-num" style="margin:4px 0 12px">${best != null ? fmtW(best) : '—'}<small>kg</small></div>
      ${bigChart(series, ex.assisted)}
    </div>
    ${change != null && series.length > 1 ? `<div class="kv"><div><b>${change > 0 ? '+' : ''}${fmtW(change)} kg</b><small>Since first</small></div><div><b>${last && last.top != null ? fmtW(last.top) + ' kg' : '—'}</b><small>Last top set</small></div><div><b>${series.reduce((n, p) => n + p.sets.length, 0)}</b><small>Total sets</small></div></div>` : ''}
    ${ex.note ? `<div class="ex-note" style="margin:12px 0 0">${I.note}<span>${esc(ex.note)}</span></div>` : ''}
    <div class="section-title">Recent</div>
    <div class="list">${series.slice(-8).reverse().map((p) => `<div class="row"><div class="grow"><div class="t" style="font-size:15px">${prettyDate(p.date)}</div><div class="s num">${lastLine(p.sets)}</div></div>${p.pb ? `<span class="pb">${I.trophy}PB</span>` : ''}</div>`).join('')}</div>`;
}

/* Plan: day editor */
function shDay() {
  const dow = U.sheet.dow;
  const d = S.days[dow];
  return `${head(DOW_NAME[dow], '', `<button class="btn sm" style="width:auto;padding:0 18px" data-a="closeSheet">Done</button>`)}
    <div class="seg">${[['workout', 'Workout'], ['recovery', 'Recovery'], ['rest', 'Rest']].map(([v, l]) => `<button class="${d.type === v ? 'on' : ''}" data-a="dayType" data-v="${v}">${l}</button>`).join('')}</div>
    <label class="field mt"><span>Name</span><input class="input" data-f="day.name" value="${esc(d.name)}" placeholder="e.g. Legs"></label>
    <label class="field"><span>Focus / note</span><input class="input" data-f="day.tag" value="${esc(d.tag)}" placeholder="e.g. Glute priority"></label>
    ${d.type === 'workout' ? `<div class="section-title">Exercises</div>
      ${d.items.length ? `<div class="list">${d.items.map((it, i) => `<div class="row" style="padding:10px 12px 10px 8px">
        <div class="reorder"><button data-a="moveItem" data-i="${i}" data-d="-1" ${i === 0 ? 'disabled' : ''} aria-label="Move up">${I.up}</button><button data-a="moveItem" data-i="${i}" data-d="1" ${i === d.items.length - 1 ? 'disabled' : ''} aria-label="Move down">${I.down}</button></div>
        <button class="grow" style="text-align:left" data-a="editItem" data-i="${i}"><div class="t">${esc(exName(it.exId))}</div><div class="s">${it.sets} × ${reps(it)}${S.exercises[it.exId]?.perSide ? ' each side' : ''}${S.exercises[it.exId]?.assisted ? ' · assisted' : ''}</div></button>
        <button class="chev" data-a="editItem" data-i="${i}" aria-label="Edit">${I.right}</button></div>`).join('')}</div>` : '<p class="muted center">No exercises yet.</p>'}
      <button class="btn ghost sm mt" data-a="pickExercise">${I.plus}Add exercise</button>` : ''}`;
}
/* Plan: single exercise in a day */
function shItem() {
  const { dow, i } = U.sheet;
  const it = S.days[dow].items[i];
  if (!it) return head('Not found');
  const ex = S.exercises[it.exId];
  const step = (k, v) => `<div class="stepper"><button data-a="itemAdj" data-k="${k}" data-s="-1" aria-label="Less">${I.minus}</button><output class="num">${v}</output><button data-a="itemAdj" data-k="${k}" data-s="1" aria-label="More">${I.plus}</button></div>`;
  return `${head('Exercise', DOW_NAME[dow], `<button class="btn sm" style="width:auto;padding:0 18px" data-a="backToDay">Done</button>`)}
    <label class="field"><span>Name</span><input class="input" data-f="ex.name" value="${esc(ex.name)}"></label>
    <p class="muted small" style="margin:6px 4px 0">Renaming keeps its history and updates it on every day it appears.</p>
    <div class="list mt">
      <div class="setting"><div class="lbl">Sets</div>${step('sets', it.sets)}</div>
      <div class="setting"><div class="lbl">Reps from</div>${step('repMin', it.repMin)}</div>
      <div class="setting"><div class="lbl">Reps to</div>${step('repMax', it.repMax)}</div>
      <label class="setting"><div><div class="lbl">Each side</div><div class="sub">e.g. split squats</div></div><input type="checkbox" class="switch" data-a="exFlag" data-k="perSide" ${ex.perSide ? 'checked' : ''}></label>
      <label class="setting"><div><div class="lbl">Assisted</div><div class="sub">Weight is assistance — less is better</div></div><input type="checkbox" class="switch" data-a="exFlag" data-k="assisted" ${ex.assisted ? 'checked' : ''}></label>
    </div>
    <button class="btn danger sm mt-l" data-a="removeItem">${I.trash}Remove from ${esc(S.days[dow].name)}</button>`;
}
/* Exercise picker (plan or active workout) */
function shPicker() {
  const q = (U.sheet.q || '').trim();
  const ctx = U.sheet.ctx;
  const exclude = new Set(ctx === 'active' ? S.active.entries.map((e) => e.exId) : S.days[U.sheet.dow].items.map((i) => i.exId));
  const all = Object.values(S.exercises).filter((e) => !exclude.has(e.id) && e.name.toLowerCase().includes(q.toLowerCase())).sort((a, b) => a.name.localeCompare(b.name));
  const exact = Object.values(S.exercises).some((e) => e.name.toLowerCase() === q.toLowerCase());
  return `${head('Add exercise')}
    <label class="field"><input class="input" data-f="picker.q" placeholder="Search or type a new exercise" value="${esc(q)}" autofocus autocomplete="off"></label>
    ${q && !exact ? `<button class="btn sm mt" data-a="createExercise">${I.plus}Create “${esc(q)}”</button>` : ''}
    <div class="list mt">${all.length ? all.map((e) => `<button class="row" data-a="chooseExercise" data-id="${e.id}"><div class="grow"><div class="t">${esc(e.name)}</div></div><span class="chev" style="color:var(--accent)">${I.plus}</span></button>`).join('') : `<div class="row"><span class="muted">${q ? 'No matches' : 'All exercises already added'}</span></div>`}</div>`;
}
function shNote() {
  const ex = S.exercises[U.sheet.id];
  return `${head('Note', esc(ex.name), `<button class="btn sm" style="width:auto;padding:0 18px" data-a="closeSheet">Save</button>`)}
    <label class="field"><textarea class="input" data-f="note" placeholder="Seat height 4, slow on the way down…" autofocus>${esc(ex.note)}</textarea></label>
    <p class="muted small" style="margin:8px 4px 0">Shown every time you do this exercise.</p>`;
}

/* ───── Dialog & toast ───── */
function confirmDialog(title, text, okLabel = 'OK', danger = false) {
  return new Promise((resolve) => {
    const root = $('#dialog');
    root.innerHTML = `<div class="dialog-root"><div class="scrim" data-d="0"></div><div class="dialog" role="alertdialog">
      <h3>${esc(title)}</h3><p>${esc(text)}</p>
      <div class="btn-row"><button class="btn ghost sm" data-d="0">Cancel</button><button class="btn sm ${danger ? 'danger' : ''}" data-d="1">${esc(okLabel)}</button></div></div></div>`;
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

/* ───── Timer pill & tick loop ───── */
function renderPill() {
  const t = S.timer;
  const el = $('#pill');
  if (!t || U.sheet?.type === 'timer') { el.innerHTML = ''; return; }
  const rem = timerRemaining();
  const p = t.duration ? (1 - rem / t.duration) * 100 : 100;
  const existing = el.querySelector('.pill');
  if (existing && existing.classList.contains('done') === !!t.done) {
    existing.style.setProperty('--p', `${p}%`);
    existing.querySelector('.tt').textContent = t.done ? 'Rest over' : mmss(rem);
    existing.querySelector('.tl').textContent = t.done ? 'Next set' : t.running ? 'Rest' : 'Paused';
    return;
  }
  el.innerHTML = `<div class="pill ${t.done ? 'done' : ''}" style="--p:${p}%">
    <button style="display:flex;align-items:center;gap:10px;flex:1" data-a="openTimer"><span class="ic">${I.timer}</span>
    <span class="tt">${t.done ? 'Rest over' : mmss(rem)}</span><span class="tl">${t.done ? 'Next set' : t.running ? 'Rest' : 'Paused'}</span></button>
    <button class="x" data-a="timerStop" aria-label="Stop timer">${I.x}</button></div>`;
}
function tick() {
  const t = S.timer;
  if (t && t.running && Date.now() >= t.endAt) {
    const late = Date.now() - t.endAt;
    t.running = false; t.remaining = 0; t.done = true; t.doneAt = Date.now();
    save();
    if (late < 15000) beep();
    if (U.sheet?.type === 'timer') renderSheet();
  }
  if (t && t.done && Date.now() - t.doneAt > 8000 && U.sheet?.type !== 'timer') { S.timer = null; save(); }
  renderPill();
  if (U.sheet?.type === 'timer') {
    const rem = timerRemaining();
    const total = S.timer ? S.timer.duration : U.timerPick;
    const big = $('[data-timer-big]'); if (big) big.textContent = mmss(rem);
    const ring = $('[data-timer-ring]');
    if (ring) { const C = 2 * Math.PI * 104; ring.style.strokeDashoffset = C * (1 - (total ? rem / total : 0)); }
  }
  if (S.active) { const el = $('[data-elapsed]'); if (el) el.textContent = mmss((Date.now() - S.active.start) / 1000); }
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
document.addEventListener('visibilitychange', () => { syncWake(); tick(); });

/* ───── Backup ───── */
async function exportData() {
  const json = JSON.stringify({ ...S, exportedAt: new Date().toISOString() }, null, 2);
  const name = `yaz-backup-${dkey()}.json`;
  const file = new File([json], name, { type: 'application/json' });
  try {
    if (navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], title: 'Yaz backup' }); return; }
  } catch (e) { if (e.name === 'AbortError') return; }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(file); a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
$('#importFile').addEventListener('change', async (ev) => {
  const f = ev.target.files[0];
  ev.target.value = '';
  if (!f) return;
  try {
    const data = normalise(JSON.parse(await f.text()));
    const n = data.sessions.length;
    if (!(await confirmDialog('Restore backup?', `This replaces everything on this phone with ${n} logged session${n === 1 ? '' : 's'} from the backup.`, 'Restore', true))) return;
    delete data.exportedAt;
    S = data; save(); closeSheet(); toast('Backup restored');
  } catch (e) { toast('That file isn’t a Yaz backup'); }
});

/* ───── Actions ───── */
const A = {
  tab(b) { U.view = b.dataset.v; if (U.view === 'today' && !S.active) U.dow = U.dow ?? new Date().getDay(); render(); window.scrollTo({ top: 0 }); },
  pickDay(b) { U.dow = Number(b.dataset.dow); U.view = 'today'; render(); window.scrollTo({ top: 0 }); },
  start: startWorkout,
  finish: finishWorkout,
  discard: () => discardWorkout(false),
  tick(b) {
    const e = S.active.entries[+b.dataset.ei];
    const s = e.sets[+b.dataset.si];
    if (!s.done) {
      if (num(s.r) == null) {
        const inp = $(`input[data-ei="${b.dataset.ei}"][data-si="${b.dataset.si}"][data-k="r"]`);
        inp?.focus(); toast('Add your reps first'); return;
      }
      s.done = true;
      // carry weight forward into empty later sets
      for (let i = +b.dataset.si + 1; i < e.sets.length; i++) if (e.sets[i].w === '' && !e.sets[i].done) e.sets[i].w = s.w;
      U.pop = `${b.dataset.ei}.${b.dataset.si}`;
      const allDone = S.active.entries.every((x) => x.sets.every((y) => y.done));
      if (S.settings.autoRest && !allDone) startTimer(S.settings.rest);
      if (allDone) toast('All sets done — tap Finish 🎉');
    } else s.done = false;
    document.activeElement?.blur?.();
    save(); render();
  },
  expand(b) { U.expanded.add(+b.dataset.ei); render(); },
  collapse(b) { U.expanded.delete(+b.dataset.ei); render(); },
  applySug(b) {
    const e = S.active.entries[+b.dataset.ei];
    const sug = suggestion(e.exId, e.target);
    if (!sug) return;
    e.sets.forEach((s) => { if (!s.done) { s.w = fmtW(sug.w); s.r = String(e.target.repMin); } });
    save(); render(); toast(`Set to ${fmtW(sug.w)} kg`);
  },
  addSet(b) {
    const e = S.active.entries[+b.dataset.ei];
    const p = e.sets[e.sets.length - 1];
    e.sets.push({ w: p ? p.w : '', r: p ? p.r : '', done: false });
    save(); render();
  },
  removeSet(b) { const e = S.active.entries[+b.dataset.ei]; if (e.sets.length > 1) e.sets.pop(); save(); render(); },
  editNote(b) { openSheet({ type: 'note', id: b.dataset.ex }); },
  addExercise() { openSheet({ type: 'picker', ctx: 'active', q: '' }); },
  pickExercise() { openSheet({ type: 'picker', ctx: 'plan', dow: U.sheet.dow, q: '' }); },
  chooseExercise(b) { addPicked(b.dataset.id); },
  createExercise() {
    const name = U.sheet.q.trim();
    if (!name) return;
    const id = uid();
    S.exercises[id] = { id, name: name.charAt(0).toUpperCase() + name.slice(1), perSide: false, assisted: false, note: '' };
    addPicked(id);
  },

  openTimer() { unlockAudio(); if (!S.timer) U.timerPick = U.timerPick || S.settings.rest; openSheet({ type: 'timer' }); renderPill(); },
  timerPreset(b) {
    const s = +b.dataset.s;
    U.timerPick = s;
    if (S.timer && !S.timer.done) startTimer(s); else { S.timer = null; save(); renderSheet(); }
  },
  timerStart() { unlockAudio(); startTimer(U.timerPick); },
  timerPause() { const t = S.timer; t.remaining = Math.max(0, (t.endAt - Date.now()) / 1000); t.running = false; save(); renderSheet(); },
  timerResume() { const t = S.timer; t.endAt = Date.now() + t.remaining * 1000; t.running = true; save(); renderSheet(); },
  timerAdj(b) {
    const d = +b.dataset.s;
    const t = S.timer;
    if (!t || t.done) { U.timerPick = clamp(U.timerPick + d, 15, 3600); S.timer = null; }
    else if (t.running) { t.endAt = Math.max(Date.now() + 1000, t.endAt + d * 1000); t.duration = Math.max(5, t.duration + d); }
    else { t.remaining = Math.max(1, t.remaining + d); t.duration = Math.max(5, t.duration + d); }
    save(); if (U.sheet?.type === 'timer') renderSheet(); renderPill();
  },
  timerStop() { S.timer = null; save(); renderPill(); if (U.sheet?.type === 'timer') renderSheet(); },

  openSettings() { openSheet({ type: 'settings' }); },
  accent(b) { S.settings.accent = b.dataset.id; save(); applyTheme(); renderSheet(); render(); },
  theme(b) { S.settings.theme = b.dataset.v; save(); applyTheme(); renderSheet(); },
  restAdj(b) { S.settings.rest = clamp(S.settings.rest + +b.dataset.s, 15, 600); U.timerPick = S.settings.rest; save(); renderSheet(); },
  incAdj(b) { const i = clamp(INCS.indexOf(S.settings.inc) + +b.dataset.s, 0, INCS.length - 1); S.settings.inc = INCS[i < 0 ? 4 : i]; save(); renderSheet(); },
  toggle(b) { S.settings[b.dataset.k] = b.checked; save(); if (b.dataset.k === 'wake') syncWake(); },
  export: exportData,
  import() { $('#importFile').click(); },
  async reset() {
    if (!(await confirmDialog('Reset everything?', 'All workouts, history and plan changes will be deleted. This can’t be undone.', 'Reset', true))) return;
    localStorage.removeItem(KEY); S = seed(); save(); closeSheet(); toast('Fresh start');
  },

  openSession(b) { openSheet({ type: 'session', id: b.dataset.id }); },
  async deleteSession(b) {
    if (!(await confirmDialog('Delete this session?', 'It will be removed from your history and charts.', 'Delete', true))) return;
    S.sessions = S.sessions.filter((s) => s.id !== b.dataset.id); save(); closeSheet();
  },
  openExercise(b) { openSheet({ type: 'exercise', id: b.dataset.id }); },
  filter(b) { U.filter = b.dataset.f; render(); },

  logRecovery() {
    const steps = num(U.rec.steps.replace(/[^\d.]/g, ''));
    S.sessions.unshift({ id: uid(), type: 'recovery', date: dkey(), dow: new Date().getDay(), start: Date.now(), end: Date.now(), recovery: { items: U.rec.items.slice(), steps: steps ? Math.round(steps) : null, note: U.rec.note.trim() } });
    U.rec = { items: [], steps: '', note: '' };
    save(); render(); toast('Recovery logged');
  },
  recItem(b) { const x = b.dataset.x; const a = U.rec.items; const i = a.indexOf(x); i < 0 ? a.push(x) : a.splice(i, 1); render(); },

  editDay(b) { openSheet({ type: 'day', dow: +b.dataset.dow }); },
  dayType(b) { S.days[U.sheet.dow].type = b.dataset.v; save(); renderSheet(); },
  moveItem(b) {
    const items = S.days[U.sheet.dow].items; const i = +b.dataset.i; const j = i + +b.dataset.d;
    if (j < 0 || j >= items.length) return;
    [items[i], items[j]] = [items[j], items[i]]; save(); renderSheet();
  },
  editItem(b) { openSheet({ type: 'item', dow: U.sheet.dow, i: +b.dataset.i }); },
  backToDay() { openSheet({ type: 'day', dow: U.sheet.dow }); },
  itemAdj(b) {
    const it = S.days[U.sheet.dow].items[U.sheet.i]; const k = b.dataset.k; const d = +b.dataset.s;
    if (k === 'sets') it.sets = clamp(it.sets + d, 1, 10);
    if (k === 'repMin') { it.repMin = clamp(it.repMin + d, 1, 100); if (it.repMax < it.repMin) it.repMax = it.repMin; }
    if (k === 'repMax') { it.repMax = clamp(it.repMax + d, 1, 100); if (it.repMin > it.repMax) it.repMin = it.repMax; }
    save(); renderSheet();
  },
  exFlag(b) { const it = S.days[U.sheet.dow].items[U.sheet.i]; S.exercises[it.exId][b.dataset.k] = b.checked; save(); },
  async removeItem() {
    const { dow, i } = U.sheet;
    if (!(await confirmDialog('Remove exercise?', `Its history is kept — you can add it back any time.`, 'Remove', true))) return;
    S.days[dow].items.splice(i, 1); save(); openSheet({ type: 'day', dow });
  },
  closeSheet,
};
function addPicked(id) {
  const sh = U.sheet;
  if (sh.ctx === 'active') {
    const it = itemFor(id, S.active.dow) || { sets: 2, repMin: 10, repMax: 12 };
    S.active.entries.push(makeEntry(id, it));
    save(); closeSheet();
    setTimeout(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }), 50);
  } else {
    const items = S.days[sh.dow].items;
    items.push({ exId: id, sets: 2, repMin: 10, repMax: 12 });
    save(); openSheet({ type: 'item', dow: sh.dow, i: items.length - 1 });
  }
}

/* ───── Event wiring ───── */
document.addEventListener('pointerdown', unlockAudio, { once: false, passive: true });
document.addEventListener('click', (ev) => {
  const b = ev.target.closest('[data-a]');
  if (!b || b.disabled) return;
  if (b.type === 'checkbox') return; // handled in change
  const fn = A[b.dataset.a];
  if (fn) { ev.preventDefault(); fn(b); }
});
document.addEventListener('change', (ev) => {
  const b = ev.target;
  if (b.matches('input[type="checkbox"][data-a]')) A[b.dataset.a]?.(b);
});
document.addEventListener('input', (ev) => {
  const t = ev.target;
  if (t.dataset.k && t.dataset.ei != null && S.active) {
    const s = S.active.entries[+t.dataset.ei]?.sets[+t.dataset.si];
    if (s) { s[t.dataset.k] = t.value.replace(',', '.'); save(); }
    return;
  }
  const f = t.dataset.f;
  if (!f) return;
  if (f === 'rec.steps') U.rec.steps = t.value;
  else if (f === 'rec.note') U.rec.note = t.value;
  else if (f === 'day.name') { S.days[U.sheet.dow].name = t.value; save(); }
  else if (f === 'day.tag') { S.days[U.sheet.dow].tag = t.value; save(); }
  else if (f === 'ex.name') { const it = S.days[U.sheet.dow].items[U.sheet.i]; if (t.value.trim()) S.exercises[it.exId].name = t.value.trim(); save(); }
  else if (f === 'note') { S.exercises[U.sheet.id].note = t.value; save(); }
  else if (f === 'picker.q') {
    U.sheet.q = t.value;
    const pos = t.selectionStart;
    renderSheet();
    const n = $('[data-f="picker.q"]'); n.focus(); n.setSelectionRange(pos, pos);
  }
});
// Enter on weight → jump to reps; Enter on reps → tick the set
document.addEventListener('keydown', (ev) => {
  if (ev.key !== 'Enter') return;
  const t = ev.target;
  if (t.dataset?.k === 'w') { ev.preventDefault(); $(`input[data-ei="${t.dataset.ei}"][data-si="${t.dataset.si}"][data-k="r"]`)?.focus(); }
  else if (t.dataset?.k === 'r') { ev.preventDefault(); const b = $(`.tick[data-ei="${t.dataset.ei}"][data-si="${t.dataset.si}"]`); if (b && !b.closest('.set').classList.contains('done')) A.tick(b); }
  else if (t.dataset?.f === 'picker.q' && U.sheet?.q?.trim()) { ev.preventDefault(); const first = $('[data-a="chooseExercise"]'); first ? A.chooseExercise(first) : A.createExercise(); }
});

/* ───── Boot ───── */
render();
syncWake();
navigator.storage?.persist?.().catch(() => {});
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
