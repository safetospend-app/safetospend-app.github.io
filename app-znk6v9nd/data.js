/* The Vista: dates, saved data, the example year */
const DAY = 864e5, pad = n => String(n).padStart(2, '0');
const ds = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const pd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d, 12); };
const FAKE = (new URLSearchParams(location.search).get('date') || '').match(/^\d{4}-\d\d-\d\d$/), FAKEH = +(new URLSearchParams(location.search).get('hour') || NaN);
const NOW = () => { const n = new Date(); if (!FAKE) return n; const d = pd(FAKE[0]); d.setHours(isNaN(FAKEH) ? n.getHours() : FAKEH, n.getMinutes()); return d; };
const today = () => ds(NOW());
const plus = (s, n) => { const d = pd(s); d.setDate(d.getDate() + n); return ds(d); };
const gap = (a, b) => Math.round((pd(b) - pd(a)) / DAY);
const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], WD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const nice = s => { const d = pd(s); return MON[d.getMonth()].slice(0, 3) + ' ' + d.getDate(); };
const long = s => { const d = pd(s); return WD[d.getDay()] + ', ' + MON[d.getMonth()] + ' ' + d.getDate(); };
const rel = s => { const n = gap(today(), s); return n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : n === -1 ? 'Yesterday' : n > 1 && n < 7 ? WD[pd(s).getDay()] : nice(s); };
const id = () => Math.random().toString(36).slice(2, 9);
const YEAR0 = () => { const d = NOW(); return d.getMonth() === 11 ? d.getFullYear() + 1 : d.getFullYear(); };
const week = (s = today()) => { const d = pd(s), k = (d.getDay() + 6) % 7; return Array.from({ length: 7 }, (_, i) => plus(s, i - k)); };

const PHOTOS = ['iceland', 'peony', 'cottage', 'surfer', 'piano', 'tea', 'tulips', 'dinner', 'puppy', 'friends', 'umbrella', 'croissant', 'coast', 'turtle', 'woodroom', 'library', 'espresso', 'sail', 'rocks', 'bay', 'beach', 'forest', 'camera', 'typewriter', 'pan', 'salad', 'bowl', 'toast', 'veg', 'kettle', 'mug', 'window', 'fence', 'carrots', 'berries', 'market', 'lens', 'stairs', 'museum', 'tourist', 'cliff', 'stones', 'hurdles', 'cat', 'loungechair', 'cafe', 'sofa', 'skate', 'palms', 'board', 'lift', 'poolhead', 'poolwoman', 'hotel', 'tennis', 'racket', 'deck', 'wild', 'cookbeans', 'curry', 'eggs', 'farm', 'laptop'];
const IDEAS = [
  { t: 'Ten days in Iceland', p: 'iceland', a: 'Travel', why: 'I want to be small next to something big.', num: { have: 0, goal: 2900, unit: '', pre: '$' }, s: ['Choose the dates', 'Ask for the time off', 'Book the flights', 'Reserve the guesthouses', 'Pack for rain'], m: 9 },
  { t: 'Sell flowers on Saturdays', p: 'peony', a: 'Work', why: 'To earn one good day a week with my own hands.', num: null, s: ['Find a grower I like', 'Price ten bouquets', 'Apply for a market stall', 'Paint the sign', 'First market day'], m: 5 },
  { t: 'A little house of our own', p: 'cottage', a: 'Home', why: 'A door we can paint any colour we want.', num: { have: 0, goal: 20000, unit: '', pre: '$' }, s: ['Ask the bank what we can borrow', 'Write the must-have list', 'Visit five houses'], m: 12 },
  { t: 'Play one song to the end', p: 'piano', a: 'Learning', why: 'The one Grandma used to hum.', num: { have: 0, goal: 60, unit: 'practice days', pre: '' }, s: ['Tune the piano', 'Learn the left hand', 'Learn the right hand', 'Play it for someone'], m: 6 },
  { t: 'Catch a green wave', p: 'surfer', a: 'Health', why: 'Because I said I would when I was twelve.', num: { have: 0, goal: 10, unit: 'lessons', pre: '' }, s: ['Book the beginner block', 'Buy a proper wetsuit', 'Stand up on the board'], m: 8 },
  { t: 'Read 24 books', p: 'tea', a: 'Just for me', why: 'Less scrolling, more chapters.', num: { have: 0, goal: 24, unit: 'books', pre: '' }, s: ['Get a library card', 'List ten I am curious about'], m: 12 },
  { t: 'Move four times a week', p: 'lift', a: 'Health', why: 'I sleep better when I do.', num: { have: 0, goal: 180, unit: 'workouts', pre: '' }, s: ['Pick my four days', 'Lay the clothes out at night', 'Do the first full month'], m: 12 },
  { t: 'Three months of savings', p: 'umbrella', a: 'Money', why: 'So bad luck stays small.', num: { have: 0, goal: 6000, unit: '', pre: '$' }, s: ['Open a separate account', 'Set up a weekly transfer'], m: 10 },
  { t: 'A job I look forward to', p: 'laptop', a: 'Work', why: 'Sunday evenings should feel fine.', num: null, s: ['Write what I am good at', 'Update my CV', 'Talk to three people who do it', 'Send five applications'], m: 6 },
  { t: 'Bring home a puppy', p: 'puppy', a: 'Home', why: 'The house is too quiet.', num: null, s: ['Ask the landlord', 'Visit the shelter', 'Puppy-proof the kitchen', 'Choose a name'], m: 4 },
  { t: 'Host a dinner every month', p: 'dinner', a: 'Friends', why: 'I miss long tables.', num: { have: 0, goal: 12, unit: 'dinners', pre: '' }, s: ['Buy six more plates', 'Send the first invitation'], m: 12 },
  { t: 'Learn to take real photos', p: 'camera', a: 'Learning', why: 'Our albums are all blurry.', num: null, s: ['Learn what aperture does', 'One photo a day for a month', 'Print the best ten'], m: 7 }
];
const BINGO = [['Swim before breakfast', 'poolhead'], ['See a sea turtle', 'turtle'], ['Take the camera out', 'camera'], ['Host a long dinner', 'dinner'], ['Go sailing once', 'sail'], ['Curry from scratch', 'curry'], ['Sleep in a cabin', 'woodroom'], ['Read in a grand library', 'library'], ['Grow tulips', 'tulips'], ['Try a skateboard', 'skate'], ['Make a perfect espresso', 'espresso'], ['A morning with no phone', 'mug'], ['Walk under palm trees', 'palms'], ['Pick blueberries', 'berries'], ['Lift my own weight', 'lift'], ['Type a real letter', 'typewriter'], ['Foster a puppy', 'puppy'], ['Nap by the water', 'umbrella'], ['Play tennis badly', 'racket'], ['Autumn walk, no rush', 'forest'], ['A museum on my own', 'museum'], ['Cook a whole market basket', 'market'], ['Watch the sun go down', 'farm'], ['Photo with old friends', 'friends'], ['Breakfast in bed', 'croissant'], ['Swim in a hidden bay', 'rocks'], ['A night in a hotel', 'hotel'], ['Climb to a viewpoint', 'cliff'], ['Stack ten stones', 'stones'], ['Run a race', 'hurdles']];
const AREAS = ['Health', 'Work', 'Money', 'Home', 'Love', 'Friends', 'Learning', 'Joy'];
const HUES = { Travel: 'c3', Work: 'c4', Home: 'c2', Learning: 'c1', Health: 'c5', Money: 'c2', Friends: 'c4', 'Just for me': 'c1', '': 'c3' };
const WIDGETS = { time: 'Time left today', month: 'This month’s income', dinner: 'Dinner tonight', saved: 'Saved so far', moves: 'Workouts this week', bingo: 'Bingo squares', habits: 'Habits', energy: 'Energy', count: 'Countdown photo', goals: 'Goals' };

const mkGoal = (I, yr) => ({ id: id(), title: I.t, why: I.why, area: I.a, img: 'ph:' + I.p, due: `${yr}-${pad(I.m)}-18`, num: I.num ? { ...I.num } : null, steps: I.s.map(t => ({ id: id(), t, done: '' })), touched: today(), count: 0 });
const blank = () => { const yr = YEAR0(); return { v: 1, year: yr, name: '', word: '', feel: '', view: 'cloud', hide: [], goals: [], tasks: [], habits: [], bingo: Array.from({ length: 24 }, (_, i) => ({ t: '', p: BINGO[i][1], d: '' })), board: [{ id: 'word', k: 'word', s: 'w' }, { id: 'feel', k: 'feel', s: 's' }], money: { target: 0, list: [] }, work: [], content: [], meals: {}, shop: [], chores: [], moves: {}, moveGoal: 4, water: {}, sleep: {}, energy: {}, notes: [], wheel: [], letter: { t: '', sealed: '' } }; };
function sample() {
  const S = blank(), T = today(), yr = S.year; Object.assign(S, { name: 'Isla', word: 'brave', feel: 'Salt in my hair and nowhere to hurry.', sample: true });
  const set = [[2, 1820, 9], [3, null, 5], [1, 6400, 12], [2, 26, 6], [1, 3, 8], [1, 7, 12]];
  S.goals = set.map(([n, have, m], i) => { const g = mkGoal(IDEAS[i], yr); g.id = 'g' + i; g.due = `${yr}-${pad(m)}-${[4, 8, 1, 21, 15, 20][i]}`; g.steps.forEach((s, j) => { s.id = g.id + 's' + j; if (j < n) s.done = plus(T, -3 - (n - j) * 5); }); if (have !== null) g.num.have = have; g.touched = plus(T, [-1, -2, -6, -12, -3, 0][i]); return g; });
  S.goals[0].count = 1;
  const t = (t, o) => ({ id: id(), t, date: T, time: '', goal: '', step: '', star: 0, done: '', mins: 0, rep: '', ...o });
  S.tasks = [t('Book the flights', { goal: 'g0', step: 'g0s2', star: 1, mins: 40 }), t('Paint the market sign', { goal: 'g1', step: 'g1s3', star: 1, mins: 90 }), t('Practise the left hand', { goal: 'g3', star: 1, mins: 25 }), t('Morning stretch', { time: '07:15', mins: 15, rep: 'day' }), t('Order ribbon and paper', { goal: 'g1', time: '11:00', mins: 20 }), t('Call Mum', { time: '19:30', mins: 20 }), t('Dentist', { date: plus(T, 1), time: '09:20', mins: 45 }), t('Surf lesson four', { goal: 'g4', date: plus(T, 2), time: '08:00', mins: 120 }), t('Visit the blue-door house', { goal: 'g2', date: plus(T, 4), time: '14:00', mins: 60 }), t('Return library books', { goal: 'g5', date: plus(T, 5), mins: 20 }), t('Market stall set-up', { goal: 'g1', date: plus(T, 9), time: '06:30', mins: 180 })];
  const h = (t, i, k) => { const d = {}; for (let n = 1; n < 30; n++) if ((n * 5 + k) % 7 > 1) d[plus(T, -n)] = 1; return { id: id(), t, i, d }; };
  S.habits = [h('Glass of water first', 'drop', 1), h('Ten minutes outside', 'sun', 3), h('Read before bed', 'book', 6), h('Make something', 'pen', 2), h('No phone at meals', 'phone', 5), h('Lights out by eleven', 'moon', 4)];
  S.bingo = BINGO.slice(0, 24).map(([t, p]) => ({ t, p, d: '' })); [0, 3, 10, 11, 13, 16, 22].forEach((i, n) => S.bingo[i].d = plus(T, -40 + n * 5));
  S.board = [{ id: 'b0', k: 'goal', g: 'g0', s: 'l' }, { id: 'word', k: 'word', s: 'x' }, { id: 'b1', k: 'goal', g: 'g1', s: 's' }, { id: 'b2', k: 'goal', g: 'g2', s: 's' }, { id: 'feel', k: 'feel', s: 's' }, { id: 'b4', k: 'goal', g: 'g4', s: 't' }, { id: 'p1', k: 'pic', img: 'ph:dinner', t: 'Long tables', s: 'w' }, { id: 'b3', k: 'goal', g: 'g3', s: 's' }, { id: 'p2', k: 'pic', img: 'ph:umbrella', t: '', s: 't' }, { id: 'b5', k: 'goal', g: 'g5', s: 's' }, { id: 'p3', k: 'pic', img: 'ph:puppy', t: 'One day', s: 's' }, { id: 'p4', k: 'pic', img: 'ph:friends', t: 'These four', s: 's' }, { id: 'p5', k: 'pic', img: 'ph:croissant', t: 'Slow Sundays', s: 's' }];
  const mo = T.slice(0, 8), dn = +T.slice(8), day = n => mo + pad(Math.max(1, Math.min(dn, n)));
  S.money = { target: 4200, list: [['Salary', 2450, 'in', 1, 'Work'], ['Wedding table flowers', 380, 'in', 6, 'Flowers'], ['Two birthday bouquets', 96, 'in', 11, 'Flowers'], ['Rent', 890, 'out', 1, 'Home'], ['Groceries', 74, 'out', 4, 'Food'], ['Peony stems', 120, 'out', 5, 'Flowers'], ['Iceland pot', 260, 'out', 7, 'Savings'], ['Groceries', 81, 'out', 11, 'Food'], ['Train pass', 49, 'out', 9, 'Travel'], ['Dinner with Noor', 38, 'out', 13, 'Joy'], ['Surf lesson', 45, 'out', 12, 'Joy']].map(([t, a, k, d, c]) => ({ id: id(), t, a, k, d: day(d), c })) };
  S.work = [['Quote for the June wedding', 0, plus(T, 2)], ['Photograph new bouquets', 0, ''], ['Stall permit', 1, plus(T, 6)], ['Spring price list', 1, plus(T, 3)], ['Invoice café table flowers', 2, ''], ['Order kraft paper', 2, '']].map(([t, c, d]) => ({ id: id(), t, c, d }));
  S.content = [['How I wrap a bouquet', 0, 'Reel', ''], ['Five flowers that last', 0, 'Post', ''], ['Market morning, 5 am', 1, 'Vlog', plus(T, 4)], ['What peonies cost me', 1, 'Reel', plus(T, 2)], ['Sign painting time-lapse', 2, 'Reel', plus(T, 1)], ['My tiny studio', 3, 'Post', plus(T, -2)]].map(([t, c, w, d]) => ({ id: id(), t, c, w, d }));
  week().forEach((d, i) => S.meals[d] = ['Lemon pasta', 'Chickpea curry', 'Salmon and greens', 'Mushroom risotto', 'Pizza night', 'Dinner at Noor’s', 'Roast vegetables'][i]);
  S.shop = [['Chickpeas', 1], ['Coconut milk', 0], ['Lemons', 0], ['Arborio rice', 0], ['Baby spinach', 1], ['Parmesan', 0]].map(([t, d]) => ({ id: id(), t, d }));
  S.chores = [['Change the sheets', 7, 5], ['Water the plants', 3, 3], ['Clean the bathroom', 7, 2], ['Wipe the fridge', 30, 21]].map(([t, e, a]) => ({ id: id(), t, e, last: plus(T, -a) }));
  for (let i = 0; i < 21; i++) { const d = plus(T, -i); S.energy[d] = [72, 64, 58, 70, 81, 66, 49, 55, 68, 74, 60, 52, 71, 77, 63, 58, 69, 73, 48, 61, 66][i]; S.sleep[d] = [7.5, 7, 6.5, 8, 7.5, 6, 6.5, 7, 7.5, 8, 7, 6, 7.5, 8, 7, 6.5, 7, 7.5, 6, 7, 7][i]; S.water[d] = i ? 4 + (i * 3) % 5 : 3; } [1, 3, 5, 6, 8, 10, 13, 15].forEach((n, i) => S.moves[plus(T, -n)] = ['Run', 'Surf', 'Yoga', 'Strength'][i % 4]);
  S.notes = [['Names for the stall: Stem & Co, The Petal Cart, Isla Grows', 'c4', 1], ['Noor said the campsite near Vík has hot showers.', 'c3', 0], ['Song: start again from bar 17, slower.', 'c1', 0], ['Ask the house agent about the damp in the back room.', 'c2', 0], ['Books: The Summer Book, Circe, Braiding Sweetgrass', 'c5', 0]].map(([t, c, p], i) => ({ id: id(), t, c, p, d: plus(T, -i * 2) }));
  S.wheel = [{ d: plus(T, -45), v: [5, 6, 4, 6, 8, 5, 4, 5] }, { d: plus(T, -3), v: [7, 7, 5, 6, 8, 4, 6, 7] }];
  return S;
}

const DB = (() => {
  const build = document.documentElement.dataset.build || 'app', key = 'the-vista' + (build === 'app' ? '' : '-' + build), pics = new Map(); let mem = null, t = 0, db = null;
  const op = (m, f) => new Promise(r => { if (!db) return r(null); try { const x = db.transaction('p', m).objectStore('p'), q = f(x); q.onsuccess = () => r(q.result); q.onerror = () => r(null); } catch (e) { r(null); } });
  return {
    build, load() { try { const s = JSON.parse(localStorage.getItem(key)); return s && s.v ? { ...blank(), ...s } : null; } catch (e) { return mem; } },
    save(S, now) { mem = S; clearTimeout(t); const f = () => { try { localStorage.setItem(key, JSON.stringify(S)); } catch (e) { } }; now ? f() : t = setTimeout(f, 150); },
    async pictures() { await new Promise(r => { try { const q = indexedDB.open(key + '-pictures', 1); q.onupgradeneeded = () => q.result.createObjectStore('p'); q.onsuccess = () => { db = q.result; r(); }; q.onerror = () => r(); setTimeout(r, 1500); } catch (e) { r(); } }); const ks = await op('readonly', x => x.getAllKeys()) || [], vs = await op('readonly', x => x.getAll()) || []; ks.forEach((k, i) => pics.set(k, vs[i])); },
    pic: k => pics.get(k), async addPic(k, v) { pics.set(k, v); return op('readwrite', x => x.put(v, k)); }, async wipe() { pics.clear(); await op('readwrite', x => x.clear()); }, all: () => Object.fromEntries(pics)
  };
})();
addEventListener('pagehide', () => window.S && DB.save(window.S, true));

/* 0 to 1. Steps and the number each count for half when a goal has both. */
const prog = g => { const a = []; if (g.steps.length) a.push(g.steps.filter(s => s.done).length / g.steps.length); if (g.num && g.num.goal > 0) a.push(Math.max(0, Math.min(1, g.num.have / g.num.goal))); return a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0; };
const quiet = g => prog(g) < 1 && gap(g.touched, today()) >= 10;
const nextStep = g => g.steps.find(s => !s.done);
const money = n => '$' + Math.round(n).toLocaleString('en-US');
const have = n => `${fmt({ pre: n.pre }, n.have)} of ${fmt(n, n.goal)}`;
const fmt = (n, v) => (n.pre || '') + (+(+v).toFixed(1)).toLocaleString('en-US') + (n.unit ? ' ' + n.unit : '');
const LINES = (() => { const L = []; for (let i = 0; i < 5; i++) { L.push([0, 1, 2, 3, 4].map(k => i * 5 + k)); L.push([0, 1, 2, 3, 4].map(k => k * 5 + i)); } L.push([0, 6, 12, 18, 24], [4, 8, 12, 16, 20]); return L; })();
const sq = (S, i) => i === 12 ? { t: S.word, d: 'x', free: 1 } : S.bingo[i < 12 ? i : i - 1];
const lines = S => LINES.filter(L => L.every(i => sq(S, i).d));
const close1 = S => LINES.map(L => L.filter(i => !sq(S, i).d)).filter(m => m.length === 1).map(m => m[0]);
