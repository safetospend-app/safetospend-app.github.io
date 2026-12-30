(()=>{/* The fitting room: choices on the left, the real planner on the right. */
const DEMO = !!window.TY_DEMO, BUY = window.TY_BUY || 'https://thepetalo.etsy.com', $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const FITS = {
  all: ['The full wardrobe', 'Every page there is, with a journal page for each day.', { daily: 'everyday', page2: 'journal', dailyWE: '', weekly: 'classic', weekRev: true, mon: ['plan', 'habits', 'mood', 'money', 'memories', 'review'], secs: ['home', 'food', 'health', 'fit', 'mind', 'money', 'work', 'travel', 'fun', 'people'], font: 'tailor', style: 'lines', size: 'm', nb: ['My notebook', 'Projects', 'Ideas'] }, 0, 0],
  calm: ['Calm start', 'New to digital planning? Fewer pages, more room.', { daily: 'simple', page2: '', dailyWE: '', weekly: 'boxes', weekRev: false, mon: ['plan', 'review'], secs: ['home', 'food', 'health', 'money', 'fun'], font: 'couture', style: 'soft', size: 'l', nb: ['My notebook'] }, 17, 4],
  adhd: ['ADHD friendly', 'Brain dump first, tiny steps, easy-read letters.', { daily: 'adhd', page2: '', dailyWE: 'slow', weekly: 'adhd', weekRev: false, mon: ['plan', 'habits', 'mood'], secs: ['home', 'food', 'health', 'mind', 'money', 'work', 'fun'], font: 'easy', style: 'soft', size: 'l', nb: ['Brain dump', 'Projects'] }, 24, 21],
  work: ['Work week', 'Meetings, follow ups, projects, slow weekends.', { daily: 'work', page2: 'lined', dailyWE: 'slow', weekly: 'hourly', weekRev: true, mon: ['plan', 'money', 'review'], secs: ['work', 'money', 'health', 'travel', 'home', 'people'], font: 'studio', style: 'box', size: 'm', nb: ['Meetings', 'Projects', 'Ideas'] }, 3, 10],
  family: ['Family', 'Who does what, dinners, birthdays, school dates.', { daily: 'family', page2: '', dailyWE: 'slow', weekly: 'meals', weekRev: false, mon: ['plan', 'habits', 'money', 'memories', 'review'], secs: ['home', 'food', 'people', 'health', 'money', 'travel', 'pets', 'fun'], font: 'cosy', style: 'soft', size: 'm', nb: ['Family notes', 'School'] }, 14, 16],
  study: ['Student', 'Classes, homework, exams, a real timetable.', { daily: 'study', page2: 'lined', dailyWE: 'tasks', weekly: 'tasks', weekRev: true, mon: ['plan', 'habits', 'money', 'review'], secs: ['study', 'money', 'health', 'fit', 'fun', 'travel', 'people'], font: 'studio', style: 'lines', size: 'm', nb: ['Course 1', 'Course 2', 'Course 3', 'Course 4'], nbPages: 20 }, 5, 20],
  shop: ['Small business', 'Orders, content, stock, taxes.', { daily: 'shop', page2: '', dailyWE: 'slow', weekly: 'classic', weekRev: true, mon: ['plan', 'money', 'review'], secs: ['biz', 'work', 'money', 'home', 'health', 'fun'], font: 'tailor', style: 'box', size: 'm', nb: ['Product ideas', 'Suppliers'] }, 9, 18],
  shift: ['Shift work', 'Early, late, night. Handover and sleep.', { daily: 'shift', page2: '', dailyWE: 'shift', weekly: 'parts', weekRev: false, mon: ['plan', 'mood', 'money'], secs: ['work', 'health', 'food', 'money', 'home', 'people'], font: 'easy', style: 'lines', size: 'm', nb: ['My notebook'], from: 5, to: 23 }, 16, 5],
};
const PAGES2 = Object.keys(DAILY), MONP = { plan: 'Plan', habits: 'Habits', mood: 'Mood, energy, sleep', money: 'Money', memories: 'Memories', review: 'Review' };
const HOL = { none: 'None', us: 'United States', uk: 'United Kingdom', ca: 'Canada', au: 'Australia', de: 'Deutschland', fr: 'France', es: 'España' };
const LANGS = { en: 'English', de: 'Deutsch', fr: 'Français', es: 'Español' };
let S = { cfg: { ...DEFAULT, ...JSON.parse(JSON.stringify(FITS.all[2])) }, cover: { ...galleryCover(GALLERY[0]) }, fit: 'all', page: 'cover', step: 'start', stk: 0 }, DOC = null, COVER = null, coverKey = '';
const KEY = 'tailored-year-fit';
try { const q = location.hash.length > 20 ? JSON.parse(decodeURIComponent(escape(atob(location.hash.slice(1).replace(/-/g, '+').replace(/_/g, '/'))))) : JSON.parse(localStorage.getItem(KEY) || 'null'); if (q && q.cfg) { S.cfg = { ...DEFAULT, ...q.cfg, ics: q.cfg.ics || [] }; S.cover = { ...COVER0, ...q.cover }; S.fit = q.fit; S.touched = q.touched; } } catch (e) { }
if (S.cfg.cover) delete S.cfg.cover;
if (location.hash.length > 20) history.replaceState(null, '', location.pathname + location.search);
let saveT; const save = () => { clearTimeout(saveT); saveT = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify({ cfg: S.cfg, cover: S.cover, fit: S.fit, touched: S.touched })); } catch (e) { try { localStorage.setItem(KEY, JSON.stringify({ cfg: S.cfg, cover: { ...S.cover, photo: '' }, fit: S.fit })); } catch (e) { } } }, 400); };
const yearText = () => { const c = S.cfg, e = c.m0 + c.nm - 1, y2 = c.y0 + Math.floor(e / 12); return y2 === c.y0 ? String(c.y0) : c.y0 + '–' + String(y2).slice(2); };

/* ---- controls ---- */
const seg = (k, o, v) => `<div class="seg" data-k="${k}">${Object.entries(o).map(([a, b]) => `<button data-v="${a}" aria-pressed="${String(v) === a}">${b}</button>`).join('')}</div>`;
const F = (t, s, h, k) => `<div class="f"${k ? ` id="f-${k}"` : ''}><b>${t}</b>${s ? `<small>${s}</small>` : ''}${h}</div>`;
const sel = (k, o, v) => `<select data-s="${k}" aria-label="${k}">${Object.entries(o).map(([a, b]) => `<option value="${a}"${String(v) === a ? ' selected' : ''}>${b}</option>`).join('')}</select>`;
const STEPS = {
  start: ['Fit', c => `<h2>Find your fit</h2><p class="lead">Pick the one closest to your life. You can change every page, color and cover after this.</p>
    <div class="f"><div class="fits">${Object.entries(FITS).map(([k, f]) => `<button class="fit" data-fit="${k}" aria-pressed="${S.fit === k}"><b>${f[0]}</b><span>${f[1]}</span></button>`).join('')}</div></div>
    ${F('Shape', 'You can download both, one after the other.', seg('o', { P: 'Portrait', L: 'Landscape' }, c.o))}
    ${F('Your screen', 'The page fills it edge to edge.', seg('dev', { '43': 'iPad, reMarkable, Boox', '1610': 'Samsung and Android' }, c.dev))}
    ${F('Writing hand', 'Left-handed puts the tabs on the left, away from your sleeve.', seg('hand', { r: 'Right', l: 'Left' }, c.hand))}
    ${F('Language of the planner', '', seg('lang', LANGS, c.lang))}`],
  color: ['Color', c => `<h2>Color and letters</h2><p class="lead">Tabs, boxes, cover and stickers all follow these two colors.</p>
    <div class="f"><div class="pal">${PALETTES.map((p, i) => `<button data-pal="${i}" title="${p.n}" aria-label="${p.n}" aria-pressed="${c.main === p.a && c.second === p.b}"><i style="--x:${p.a};--y:${p.b}"></i></button>`).join('')}</div></div>
    ${F('Or mix your own', '', `<div class="row"><label class="col"><input type="color" data-c="main" value="${c.main}">Main</label><label class="col"><input type="color" data-c="second" value="${c.second}">Second</label></div>`)}
    ${F('Tabs', '', seg('tabs', { solid: 'One color', duo: 'Two colors', fade: 'Fade', rainbow: 'Rainbow' }, c.tabs))}
    ${F('Paper', '', seg('paper', Object.fromEntries(Object.entries(PAPERS).map(([k, v]) => [k, v[0]])), c.paper))}
    ${F('Letters', '', `<div class="seg" data-k="font">${Object.entries(FSETS).map(([k, f]) => `<button data-v="${k}" aria-pressed="${c.font === k}" style="font-family:ty-${f.d};font-size:17px">${f.n}</button>`).join('')}</div>`)}
    ${F('Boxes', '', seg('style', { lines: 'Fine lines', soft: 'Soft color', box: 'Outlined' }, c.style))}
    ${F('Room to write', 'For small, normal or large handwriting.', seg('size', { s: 'Small', m: 'Normal', l: 'Large' }, c.size))}`],
  pages: ['Pages', c => `<h2>Pages</h2><p class="lead">Choose a layout and the preview shows it with your dates.</p>
    ${F('First month', 'Twelve months from any month you like, up to fifteen.', `<div class="row"><div style="flex:1 1 170px">${sel('m0', Object.fromEntries([...Array(25)].map((_, i) => { const m = (11 + i) % 12, y = 2026 + Math.floor((11 + i) / 12); return [y + '-' + m, names('en').mon[m] + ' ' + y]; })), c.y0 + '-' + c.m0)}</div><div style="flex:0 1 150px">${sel('nm', { 12: '12 months', 13: '13 months', 14: '14 months', 15: '15 months' }, c.nm)}</div></div>`)}
    ${F('Week starts on', '', seg('start', { 1: 'Monday', 0: 'Sunday', 6: 'Saturday' }, c.start))}
    ${F('Weekdays', `${Object.keys(DAILY).length} layouts`, `<div class="grid" data-th="daily"></div>`)}
    ${F('Weekends', 'Same as weekdays, or something slower.', sel('dailyWE', { '': 'Same as weekdays', ...Object.fromEntries(Object.entries(DAILY).map(([k, v]) => [k, v[0]])) }, c.dailyWE))}
    ${F('Second page for each day', '', sel('page2', { '': 'No second page', ...Object.fromEntries(Object.entries(DAILY).map(([k, v]) => [k, v[0]])) }, c.page2))}
    ${F('Hours', '', `<div class="row"><div style="flex:1 1 110px">${sel('from', Object.fromEntries([4, 5, 6, 7, 8, 9, 10].map(h => [h, 'From ' + (c.h24 ? h + ':00' : h + ' am')])), c.from)}</div><div style="flex:1 1 110px">${sel('to', Object.fromEntries([17, 18, 19, 20, 21, 22, 23].map(h => [h, 'To ' + (c.h24 ? h + ':00' : h - 12 + ' pm')])), c.to)}</div>${seg('h24', { false: '12 h', true: '24 h' }, c.h24)}</div>`)}
    ${F('Tap an hour to add it to my calendar', 'Opens a new event at that time. It goes one way, from planner to calendar.', seg('cal', { none: 'Off', google: 'Google', outlook: 'Outlook', apple: 'Apple' }, c.cal))}
    ${F('Weeks', `${Object.keys(WEEKLY).length} layouts`, `<div class="grid" data-th="weekly"></div><label class="ck"><input type="checkbox" data-b="weekRev"${c.weekRev ? ' checked' : ''}>Add a review page to each week</label><label class="ck"><input type="checkbox" data-noweek${c.weekly ? '' : ' checked'}>No weekly pages</label>`)}
    ${F('With every month', 'The calendar is always there.', Object.entries(MONP).map(([k, v]) => `<label class="ck"><input type="checkbox" data-mon="${k}"${c.mon.includes(k) ? ' checked' : ''}>${v}</label>`).join(''))}`],
  life: ['Life', c => `<h2>Life pages</h2><p class="lead">Choose up to ten sections and call them what you like. Each one gets its own icon at the top of every page.</p>
    <div class="f"><div class="life">${Object.entries(SECTIONS).map(([k, v]) => `<div class="${c.secs.includes(k) ? 'on' : ''}"><input type="checkbox" data-sec="${k}" aria-label="${v[0]}"${c.secs.includes(k) ? ' checked' : ''}><input type="text" data-secn="${k}" aria-label="Name of ${v[0]}" maxlength="18" value="${esc(c.secN[k] || v[0])}"></div>`).join('')}</div></div>
    ${F('Notebooks', 'Type a name for each, one per line. Up to eight.', `<textarea data-nb rows="4" style="width:100%;border:1px solid #c5cbd8;border-radius:9px;padding:10px 12px;font:16px/1.5 inherit;font-family:inherit">${esc(c.nb.join('\n'))}</textarea>`)}
    ${F('Notebook paper', '', seg('nbPaper', { line: 'Lined', dot: 'Dotted', grid: 'Grid', blank: 'Blank', corn: 'Key words' }, c.nbPaper))}
    ${F('Pages in each notebook', '', seg('nbPages', { 10: '10', 20: '20', 30: '30' }, c.nbPages))}
    ${F('Copies of recipes, projects, trips and other repeat pages', '', seg('copies', { 1: 'Standard', 2: 'Twice as many', 3: 'Three times' }, c.copies))}`],
  dates: ['Dates', c => `<h2>Your dates, already written in</h2><p class="lead">They appear in the year, the month, the week and on the day itself.</p>
    ${F('Holidays', '', sel('hol', HOL, c.hol))}
    ${F('Birthdays and other yearly dates', 'Add the year of birth and the planner writes the age.', `<div class="dl" id="dl"></div><button class="btn" id="adddate" style="margin-top:10px">Add a date</button>`)}
    ${F('Bring your calendar', 'Export it from Google, Apple or Outlook as an .ics file and choose it here. It is read on your device and sent nowhere.', `<input type="file" id="ics" accept=".ics,text/calendar" hidden><div class="row"><button class="btn" id="icsb">Choose .ics file</button><span id="icsn">${c.ics.length ? c.ics.length + ' events added' : ''}</span>${c.ics.length ? '<button class="link" id="icsx">Remove them</button>' : ''}</div>`)}`],
  cover: ['Cover', c => { const v = S.cover; return `<h2>Cover</h2><p class="lead">Start from a ready-made one, or choose the cloth, the label and the thread.</p>
    ${F('Your name', '', `<input type="text" data-cv="name" maxlength="16" placeholder="Leave empty to show the year" value="${esc(v.name)}">`)}
    <div class="f"><div class="grid" style="--w:84px" id="gal">${GALLERY.map((g, i) => `<button class="tile" data-gal="${i}" aria-pressed="${S.gal === i}" aria-label="${g[0]}"><span class="pic" style="background:url(${window.TY_GAL || 'gallery.jpg'}) ${(i % 9) * 100 / 8}% ${Math.floor(i / 9) * 100 / 3}%/900% 400%"></span></button>`).join('')}</div></div>
    ${F('Cloth', '', `<div class="grid" style="--w:84px;--ar:1/1" id="fab">${Object.entries(FABRICS).map(([k, n], i) => `<button class="tile" data-fab="${k}" aria-pressed="${v.fab === k}"><span class="pic" style="background:url(${window.TY_FAB || 'fabrics.jpg'}) ${i * 100 / 11}% 0/1200% 100%, ${v.c1 || c.main};background-blend-mode:multiply"></span><span class="n">${n}</span></button>`).join('')}</div>`)}
    ${F('Print', '', seg('cv.pat', PATTERNS, v.pat))}
    ${F('Cover colors', '', `<div class="row"><label class="col"><input type="color" data-cc="c1" value="${v.c1 || c.main}">Cloth</label><label class="col"><input type="color" data-cc="c2" value="${v.c2 || c.second}">Print and trim</label><label class="col"><input type="color" data-cc="lc" value="${v.lc}">Label</label><button class="link" id="ccmatch">Match my planner</button></div>`)}
    ${F('Label', '', seg('cv.label', LABELS, v.label))}
    ${F('Lettering', '', `<div class="seg" data-k="cv.font">${Object.entries(COVER_FONTS).map(([k, n]) => `<button data-v="${k}" aria-pressed="${v.font === k}" style="font-family:ty-${k};font-size:18px">${n}</button>`).join('')}</div>`)}
    ${F('Small line', '', `<input type="text" data-cv="line" maxlength="22" value="${esc(v.line)}">`)}
    ${F('Edge', '', seg('cv.edge', EDGES, v.edge))}
    ${F('Sewn on', '', seg('cv.charm', CHARMS, v.charm || ''))}
    ${F('Use a photo instead', 'It stays on your device.', `<input type="file" id="ph" accept="image/*" hidden><div class="row"><button class="btn" id="phb">Choose a photo</button>${v.photo ? '<button class="link" id="phx">Back to cloth</button>' : ''}</div>`)}`; }],
  stickers: ['Stickers', c => `<h2>Stickers</h2><p class="lead">${stickerCount()} designs in your two colors, with see-through edges. Change the colors, come back, and take another set.</p><p><button class="btn main" data-stk="all">Save all stickers</button></p>
    ${Object.entries(STK).map(([k, s]) => `<div class="setrow"><div><b>${s[0]}</b><button class="link" data-stk="${k}">Save this set (${s[1](names('en')).length})</button></div><div class="stk" data-stp="${k}"></div></div>`).join('')}`],
  get: ['Download', c => `<h2>Take it home</h2><p class="lead">Check the name on the cover, turn a few pages, then make your file.</p>
    <p class="note" id="sum"></p><p><button class="btn main" id="mk">Make my planner</button></p>
    ${F('Then, on your tablet', '', `<ol style="margin:0;padding-left:20px"><li>Open the PDF in Goodnotes, Notability, Noteshelf, Xodo or another app that writes on PDFs.</li><li>Goodnotes asks where to put it. Choose New document.</li><li>Tap the crossed-out pen to use the links. Tap it again to write.</li></ol>`)}
    ${F('Keep your fit', 'This device remembers it. For another device, copy the link.', `<div class="row"><button class="btn" id="cp">Copy my link</button><button class="link" id="rs">Start over</button></div>`)}`],
};
const stickerCount = () => stickerList(names('en')).length;

function theme() {
  const t = makeTheme(S.cfg), r = document.documentElement.style, ai = contrast(S.cfg.main, '#ffffff') < 4.5 ? (() => { let k = 0, m = S.cfg.main; while (contrast(m, '#ffffff') < 4.5 && k < 1) { k += .05; m = mix(S.cfg.main, '#1b1820', k); } return m; })() : S.cfg.main;
  r.setProperty('--a', S.cfg.main); r.setProperty('--b', S.cfg.second); r.setProperty('--on', onC(S.cfg.main)); r.setProperty('--ai', ai); r.setProperty('--ab', mix(ai, '#ffffff', .45)); r.setProperty('--tint', mix(S.cfg.second, '#ffffff', lum(S.cfg.second) > .6 ? .55 : .8)); return t;
}
function draw(step) { const el = $('#s-' + step), y = $('.steps').scrollTop; el.innerHTML = STEPS[step][1](S.cfg); if (step === S.step) $('.steps').scrollTop = y; if (step === 'pages') thumbs(); if (step === 'dates') dates(); if (step === 'stickers') stickPrev(); if (step === 'get') sum(); }
function go(step) { S.step = step; $$('nav button').forEach(b => { const on = b.dataset.step === step; b.setAttribute('aria-selected', on); if (on) b.scrollIntoView({ block: 'nearest', inline: 'center' }); }); $$('.steps section').forEach(s => s.classList.toggle('on', s.id === 's-' + step)); draw(step); if (innerWidth > 899) $('.steps').scrollTop = 0; const p = { start: 'cover', color: 'm1-cal', pages: dayId(), life: 's-' + (S.cfg.secs[0] || 'home'), dates: 'y-dates', cover: 'cover', get: 'cover' }[step]; if (p) show(p); }
const dayId = () => { const c = S.cfg, m = (c.m0 + 1) % 12, y = c.y0 + Math.floor((c.m0 + 1) / 12); return 'd' + isoOf(y, m, 16); };

/* ---- live preview ---- */
let mkT; function change(o) { o = o || {}; theme(); save(); DOC = buildPlanner(S.cfg); if (DOC.index[S.page] === undefined) S.page = S.page[0] === 'd' ? dayId() : S.page[0] === 'w' ? 'w' + DOC.A.weeks[6] : 'home'; if (DOC.index[S.page] === undefined) S.page = 'home'; paintPage(); foot(); clearTimeout(mkT); if (o.redraw !== false) mkT = setTimeout(() => { if (S.step === 'pages' && o.th !== 0) thumbs(); if (S.step === 'stickers') stickPrev(); if (S.step === 'get') sum(); }, 120); }
const est = () => { let n = 0; const ps = DOC.pages; const smp = {}; ps.forEach(p => { const k = p.id.replace(/[\d-]+/g, '#'); (smp[k] = smp[k] || { n: 0, id: p.id }).n++; }); for (const k in smp) { n += smp[k].n * DOC.render(smp[k].id).links.length; } return n; };
let linkN = 0, estT; function foot() { $('#cnt').innerHTML = `<b>${DOC.pages.length.toLocaleString('en')} pages</b><br>${yearText()}, ${S.cfg.o === 'P' ? 'portrait' : 'landscape'}`; clearTimeout(estT); estT = setTimeout(() => { linkN = est(); $('#cnt').innerHTML = `<b>${DOC.pages.length.toLocaleString('en')} pages</b>, about ${(Math.round(linkN / 100) * 100).toLocaleString('en')} links<br>${yearText()}, ${S.cfg.o === 'P' ? 'portrait' : 'landscape'}`; if (S.step === 'get') sum(); }, 500); }
async function coverCanvas(w, h) { return renderCover({ ...S.cover, c1: S.cover.c1 || S.cfg.main, c2: S.cover.c2 || S.cfg.second }, w, h, { main: S.cfg.main, second: S.cfg.second, year: yearText() }); }
let seq = 0; async function paintPage() {
  const id = S.page, my = ++seq, v = $('.view'), c = $('#cv'), pad = innerWidth < 900 ? 14 : 30, W = v.clientWidth - pad - (innerWidth < 900 ? 100 : 110), H = v.clientHeight - pad, k = Math.max(.1, Math.min(W / DOC.w, H / DOC.h)), dpr = Math.min(3, devicePixelRatio || 1); c.style.width = DOC.w * k + 'px'; c.style.height = DOC.h * k + 'px';
  $$('.jump button').forEach(b => b.setAttribute('aria-pressed', b.dataset.j === kind(id)));
  if (id === 'cover') { const key = JSON.stringify([S.cover, S.cfg.main, S.cfg.second, S.cfg.o, S.cfg.dev, yearText()]); if (key !== coverKey) { const q = await coverCanvas(DOC.w * 1.25, DOC.h * 1.25); if (my !== seq) return; COVER = q; coverKey = key; } c.width = COVER.width; c.height = COVER.height; c.getContext('2d').drawImage(COVER, 0, 0); S.links = [[0, 0, DOC.w, DOC.h, 'home']]; return; }
  await loadFonts(); if (my !== seq) return; const q = DOC.render(id); c.width = Math.round(DOC.w * k * dpr); c.height = Math.round(DOC.h * k * dpr); const x = c.getContext('2d'); x.scale(k * dpr, k * dpr); paintOps(x, q.ops, DOC.forms, {}); S.links = q.links; if (DEMO) { x.save(); x.globalAlpha = .1; x.fillStyle = DOC.A.th.ink; x.translate(DOC.w / 2, DOC.h / 2); x.rotate(-.5); x.textAlign = 'center'; x.font = DOC.w * .2 + 'px ty-rufina'; x.fillText('Preview', 0, 0); x.restore(); }
}
const kind = id => id === 'cover' ? 'cover' : id === 'home' || id === 'guide' ? 'home' : /^y-/.test(id) ? 'year' : /^m\d/.test(id) ? 'month' : /^w\d/.test(id) ? 'week' : /^d\d/.test(id) ? 'day' : /^s-/.test(id) ? 'life' : 'notes';
function show(id) { if (!DOC || DOC.index[id] === undefined) return; S.page = id; paintPage(); }
function hit(e) { const r = $('#cv').getBoundingClientRect(), x = (e.clientX - r.left) * DOC.w / r.width, y = (e.clientY - r.top) * DOC.h / r.height; for (let i = (S.links || []).length - 1; i >= 0; i--) { const l = S.links[i]; if (x >= l[0] && x <= l[0] + l[2] && y >= l[1] && y <= l[1] + l[3]) return l[4]; } }

/* ---- thumbnails ---- */
async function thumbs() {
  await loadFonts(); for (const kd of ['daily', 'weekly']) {
    const box = $(`[data-th=${kd}]`), src = kd === 'daily' ? DAILY : WEEKLY; if (!box) continue; const w0 = 112, dpr = Math.min(2, devicePixelRatio || 1), land = S.cfg.o === 'L'; box.style.setProperty('--w', land ? '136px' : '104px'); box.style.setProperty('--ar', DOC.w + '/' + DOC.h);
    if (box.children.length !== Object.keys(src).length) box.innerHTML = Object.entries(src).map(([k, v]) => `<button class="tile" data-lay="${kd}" data-v="${k}" title="${v[1]}"><span class="pic"><canvas></canvas></span><span class="n">${v[0]}</span></button>`).join('');
    for (const b of $$('.tile', box)) { const k = b.dataset.v; b.setAttribute('aria-pressed', S.cfg[kd] === k); const d = buildPlanner({ ...S.cfg, [kd]: k, dailyWE: '', page2: '', nm: 3, secs: S.cfg.secs, ics: [], hol: 'none', dates: [] }), id = kd === 'daily' ? dayId() : 'w' + d.A.weeks[6], q = d.render(id), c = $('canvas', b), z = (land ? 150 : w0) * dpr / d.w; c.width = d.w * z; c.height = d.h * z; const x = c.getContext('2d'); x.scale(z, z); paintOps(x, q.ops, d.forms, {}); await new Promise(r => setTimeout(r)); }
  }
}
function dates() { const l = S.cfg.dates, mo = names('en').mon; $('#dl').innerHTML = l.map((d, i) => `<div class="d" data-i="${i}"><input type="number" min="1" max="31" data-dd="d" value="${d.d || ''}" placeholder="Day" aria-label="Day"><select data-dd="m" aria-label="Month">${mo.map((m, k) => `<option value="${k + 1}"${+d.m === k + 1 ? ' selected' : ''}>${m}</option>`).join('')}</select><input type="text" data-dd="t" value="${esc(d.t || '')}" placeholder="Name" maxlength="40" aria-label="Name"><button class="x" data-del="${i}" aria-label="Remove">×</button><span></span><input type="number" min="1900" max="2030" data-dd="y" value="${d.y || ''}" placeholder="Birth year" aria-label="Birth year" style="grid-column:2"></div>`).join(''); }
let spT; async function stickPrev() { await loadFonts(); const th = makeTheme(S.cfg), my = ++S.stk, A = names(S.cfg.lang), tr = s => S.cfg.lang === 'en' ? s : ((window.TY_I18N || {})[S.cfg.lang] || {})[s] || s; for (const b of $$('[data-stp]')) { const l = STK[b.dataset.stp][1](A); b.innerHTML = ''; for (const s of l.slice(0, 9)) { const c = await drawSticker(s, th, tr, th.f); if (my !== S.stk) return; b.append(c); } await new Promise(r => setTimeout(r)); } }
function sum() { const c = S.cfg; $('#sum').innerHTML = `<b>${DOC.pages.length.toLocaleString('en')} pages</b> and about ${(Math.round(linkN / 100) * 100).toLocaleString('en')} links. ${yearText()}, ${c.o === 'P' ? 'portrait' : 'landscape'}, ${LANGS[c.lang]}. Weekdays: ${DAILY[c.daily][0]}. ${c.weekly ? 'Weeks: ' + WEEKLY[c.weekly][0] + '. ' : ''}${c.secs.length} life sections, ${(n => n + (n === 1 ? ' notebook' : ' notebooks'))(c.nb.filter(Boolean).length)}.`; }

/* ---- making the file ---- */
const sheet = h => { $('.sheet .in').innerHTML = h; $('.sheet').classList.add('on'); const b = $('.sheet button,.sheet a'); b && b.focus(); }, close = () => $('.sheet').classList.remove('on');
async function makeFile(over, prog) {
  await loadFonts(); let cfg = { ...S.cfg, ...over }; if (DEMO) cfg = { ...cfg, nm: 1, secs: cfg.secs.slice(0, 2), nb: cfg.nb.slice(0, 1), nbPages: 3, page2: '' };
  const d = buildPlanner(cfg), k = 2, c = await coverCanvas(d.w * k, d.h * k), sv = S.cfg; if (DEMO) { const x = c.getContext('2d'); x.fillStyle = 'rgba(255,255,255,.92)'; x.fillRect(0, c.height - 92, c.width, 92); x.fillStyle = '#231d24'; x.font = '40px ty-hankenb'; x.textAlign = 'center'; x.fillText('Free sample: one month of The Tailored Year', c.width / 2, c.height - 33); }
  const b = await new Promise(r => c.toBlob(r, 'image/jpeg', .87)); d.images.cover = { jpeg: new Uint8Array(await b.arrayBuffer()), w: c.width, h: c.height }; return writePDF(d, prog);
}
const slug = s => s.normalize('NFD').replace(/[^\w ]/g, '').trim().replace(/ +/g, '-');
async function make(over) {
  over = over || {}; const o = over.o || S.cfg.o; sheet(`<h2>Cutting and sewing</h2><p style="margin:0;color:var(--sub)">Your planner is made here, on your device. Keep this page open.</p><div class="bar"><i></i></div><p id="pc" style="margin:0">0%</p>`);
  try {
    const r = await makeFile(over, p => { const q = Math.round(p * 100); $('.bar i').style.width = q + '%'; $('#pc').textContent = q + '%'; });
    const nm = `Tailored-Year-${yearText().replace('–', '-')}${S.cover.name ? '-' + slug(S.cover.name) : ''}-${o === 'P' ? 'portrait' : 'landscape'}${DEMO ? '-sample' : ''}.pdf`, f = new File([r.blob], nm, { type: 'application/pdf' }), u = URL.createObjectURL(r.blob), can = navigator.canShare && navigator.canShare({ files: [f] });
    window.TY_LAST = r; sheet(`<h2>${DEMO ? 'Your sample is ready' : 'Your planner is ready'}</h2><p style="margin:0">${r.pages.toLocaleString('en')} pages, ${r.links.toLocaleString('en')} links, ${(r.blob.size / 1048576).toFixed(1)} MB</p><div class="row">${can ? '<button class="btn main" id="shr">Open in my notes app</button>' : ''}<a class="btn${can ? '' : ' main'}" id="dl1" href="${u}" download="${nm}">Save the PDF</a></div>${DEMO ? `<p>The sample holds one month. The full planner has the whole year, all layouts and the stickers.</p><a class="btn main" href="${BUY}">Get the full planner</a>` : `<div class="row"><button class="btn" id="oth">Make it in ${o === 'P' ? 'landscape' : 'portrait'} too</button><button class="btn" id="gost">Stickers</button></div>`}<p style="margin:18px 0 0"><button class="link" id="cl">Back to the fitting room</button></p>`);
    can && ($('#shr').onclick = () => navigator.share({ files: [f], title: nm }).catch(() => { })); const ot = $('#oth'); ot && (ot.onclick = () => make({ o: o === 'P' ? 'L' : 'P' })); const gs = $('#gost'); gs && (gs.onclick = () => { close(); go('stickers'); });
  } catch (e) { console.error(e); sheet(`<h2>That did not work</h2><p>The file could not be made. Close other tabs, reload this page and try again. Your choices are saved.</p><p><button class="btn main" id="cl">Close</button></p>`); }
}
async function stickers(k) {
  const l = stickerList(names(S.cfg.lang), k === 'all' ? null : [k]), list = DEMO ? l.filter((_, i) => i % Math.ceil(l.length / 12) === 0) : l, th = makeTheme(S.cfg), tr = s => S.cfg.lang === 'en' ? s : ((window.TY_I18N || {})[S.cfg.lang] || {})[s] || s, files = {}, cnt = {};
  sheet(`<h2>Sewing your stickers</h2><div class="bar"><i></i></div><p id="pc" style="margin:0">0%</p>`); await loadFonts();
  for (let i = 0; i < list.length; i++) { const [set, s] = list[i], c = await drawSticker(s, th, tr, th.f), b = await new Promise(r => c.toBlob(r, 'image/png')); cnt[set] = (cnt[set] || 0) + 1; files[`${STK[set][0]}/${String(cnt[set]).padStart(2, '0')}-${slug(String(s[1]).replace(/^e-/, '')).toLowerCase() || 'sticker'}.png`] = [new Uint8Array(await b.arrayBuffer()), { level: 0 }]; if (i % 4 === 0) { const q = Math.round(i / list.length * 100); $('.bar i').style.width = q + '%'; $('#pc').textContent = q + '%'; } }
  const z = new Blob([fflate.zipSync(files)], { type: 'application/zip' }), u = URL.createObjectURL(z); window.TY_STK = { n: list.length, size: z.size, files }; sheet(`<h2>${list.length} stickers ready</h2><p style="margin:0">PNG files with see-through edges, ${(z.size / 1048576).toFixed(1)} MB.</p><div class="row"><a class="btn main" id="dl1" href="${u}" download="Tailored-stickers${DEMO ? '-sample' : ''}.zip">Save the stickers</a></div><p>On iPad, tap the zip in Files to open it, then drag a sticker onto your page.</p>${DEMO ? `<a class="btn" href="${BUY}">Get all ${l.length}</a>` : ''}<p style="margin:14px 0 0"><button class="link" id="cl">Back to the fitting room</button></p>`);
}

/* ---- events ---- */
function setK(k, v) {
  if (k.startsWith('cv.')) { S.cover[k.slice(3)] = v; S.gal = -1; S.page = 'cover'; S.touched = 1; change({ redraw: false }); return; }
  if (k === 'h24') v = v === 'true'; if (['start', 'nm', 'from', 'to', 'nbPages', 'copies'].includes(k)) v = +v; if (k === 'm0') { const [y, m] = v.split('-'); S.cfg.y0 = +y; S.cfg.m0 = +m; } else S.cfg[k] = v;
  if (k === 'lang') { const PL = { en: 'Planner', de: 'Planer', fr: 'Agenda', es: 'Agenda' }; const NB = { en: ['My notebook', 'Projects', 'Ideas'], de: ['Mein Notizbuch', 'Projekte', 'Ideen'], fr: ['Mon carnet', 'Projets', 'Idées'], es: ['Mi cuaderno', 'Proyectos', 'Ideas'] }; for (const q of Object.values(NB)) if (q.some(x => S.cfg.nb.includes(x))) { S.cfg.nb = S.cfg.nb.map(x => q.includes(x) ? NB[v][q.indexOf(x)] : x); break; } if (!S.cover.line || Object.values(PL).includes(S.cover.line)) S.cover.line = PL[v]; } if (k === 'o' || k === 'dev') coverKey = ''; if (['dailyWE', 'from', 'to', 'h24', 'cal', 'page2'].includes(k)) { S.page = dayId(); if (k === 'dailyWE') { const d = S.page.slice(1); S.page = 'd' + isoAdd(d, (6 - dow(d) + 7) % 7); } } if (k === 'weekly') S.page = 'w' + DOC.A.weeks[6]; if (k === 'daily') S.page = dayId(); if (k === 'hol') S.page = 'y-dates'; if (['start', 'm0', 'nm'].includes(k)) S.page = 'y-cal'; if (['tabs', 'paper', 'font', 'style', 'size'].includes(k) && S.page === 'cover') S.page = 'm1-cal'; if (['nbPaper', 'nbPages'].includes(k)) S.page = S.cfg.nb.length ? 'nb0-0' : 'nb'; change(); if (k === 'page2' && v) show(S.page + 'b');
}
document.addEventListener('click', e => {
  const t = e.target.closest('button,a,.tile'); if (!t) { if (e.target.id === 'cv') { const h = hit(e); if (h) { if (/^(https?|calshow)/.test(h)) { if (/^https/.test(h)) window.open(h, '_blank', 'noopener'); } else show(h); } } return; } const d = t.dataset;
  if (d.step) return go(d.step); if (d.j) { const m = { cover: 'cover', home: 'home', year: 'y-cal', month: 'm1-cal', week: 'w' + DOC.A.weeks[6], day: dayId(), life: 's-' + S.cfg.secs[0], notes: 'nb' }; return show(m[d.j]); }
  if (d.fit) { const f = FITS[d.fit]; S.fit = d.fit; Object.assign(S.cfg, { from: 6, to: 21, nbPages: 10 }, JSON.parse(JSON.stringify(f[2]))); if (!S.touched) { const p = PALETTES[f[3]]; S.cfg.main = p.a; S.cfg.second = p.b; S.cover = { ...galleryCover(GALLERY[f[4]]), name: S.cover.name }; } $$('.fit').forEach(b => b.setAttribute('aria-pressed', b === t)); S.page = 'cover'; change(); setTimeout(() => S.page === 'cover' && S.step === 'start' && show(dayId()), 1500); return; }
  if (d.pal) { const p = PALETTES[d.pal]; S.cfg.main = p.a; S.cfg.second = p.b; S.touched = 1; if (S.cover.c1) { S.cover.c1 = ''; S.cover.c2 = ''; S.cover.tc = ''; } if (S.page === 'cover') S.page = 'm1-cal'; change(); draw('color'); return; }
  if (d.lay) { setK(d.lay, d.v); return; } if (d.gal) { S.cover = { ...galleryCover(GALLERY[d.gal]), name: S.cover.name, line: S.cover.line }; S.gal = +d.gal; S.touched = 1; S.page = 'cover'; change({ redraw: false }); draw('cover'); return; }
  if (d.fab) { S.cover.fab = d.fab; S.cover.photo = ''; S.gal = -1; S.page = 'cover'; change({ redraw: false }); $$('[data-fab]').forEach(b => b.setAttribute('aria-pressed', b === t)); return; }
  if (d.v !== undefined && t.parentElement.dataset.k) { $$('button', t.parentElement).forEach(b => b.setAttribute('aria-pressed', b === t)); return setK(t.parentElement.dataset.k, d.v); }
  if (d.del) { S.cfg.dates.splice(+d.del, 1); dates(); return change(); } if (d.stk) return stickers(d.stk);
  switch (t.id) {
    case 'mk': case 'mk2': return make(); case 'cl': return close(); case 'adddate': S.cfg.dates.push({ d: '', m: 1, t: '', y: '', k: 'b' }); dates(); return $('#dl .d:last-child input').focus();
    case 'icsb': return $('#ics').click(); case 'icsx': S.cfg.ics = []; change(); return draw('dates'); case 'phb': return $('#ph').click(); case 'phx': S.cover.photo = ''; change({ redraw: false }); return draw('cover');
    case 'ccmatch': S.cover.c1 = ''; S.cover.c2 = ''; S.cover.tc = ''; S.page = 'cover'; change({ redraw: false }); return draw('cover');
    case 'cp': { const q = btoa(unescape(encodeURIComponent(JSON.stringify({ cfg: { ...S.cfg, ics: [] }, cover: { ...S.cover, photo: '' }, fit: S.fit, touched: 1 })))).replace(/\+/g, '-').replace(/\//g, '_'), u = location.href.split('#')[0] + '#' + q; (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(() => { t.textContent = 'Copied'; setTimeout(() => t.textContent = 'Copy my link', 1600); }).catch(() => sheet(`<h2>Copy this link</h2><textarea style="width:100%;height:120px" readonly>${u}</textarea><p><button class="btn main" id="cl">Done</button></p>`)); return; }
    case 'rs': sheet('<h2>Start over?</h2><p>This clears your colors, dates and cover on this device.</p><div class="row"><button class="btn main" id="rsy">Clear everything</button><button class="btn" id="cl">Keep my fit</button></div>'); return; case 'rsy': localStorage.removeItem(KEY); return location.reload();
    case 'pv': return turn(-1); case 'nx': return turn(1);
  }
});
const turn = n => { const i = DOC.index[S.page] + n; if (DOC.pages[i]) show(DOC.pages[i].id); };
document.addEventListener('input', e => {
  const t = e.target, d = t.dataset; if (d.s) return setK(d.s, t.value); if (d.c) { S.cfg[d.c] = t.value; S.touched = 1; if (S.page === 'cover') S.page = 'm1-cal'; return change(); } if (d.cc) { S.cover[d.cc] = t.value; if (d.cc !== 'lc') S.cover.tc = ''; S.gal = -1; S.page = 'cover'; return change({ redraw: false }); }
  if (d.cv) { S.cover[d.cv] = t.value; S.page = 'cover'; return change({ redraw: false }); } if (d.b) { S.cfg[d.b] = t.checked; S.page = 'w' + DOC.A.weeks[6]; return change({ th: 0 }); } if ('noweek' in d) { S.cfg.weekly = t.checked ? '' : 'classic'; return change(); }
  if (d.mon) { S.cfg.mon = Object.keys(MONP).filter(k => $(`[data-mon=${k}]`).checked); S.page = t.checked ? 'm1-' + d.mon : 'm1-cal'; return change({ th: 0 }); }
  if (d.sec) { let l = S.cfg.secs.filter(k => k !== d.sec); if (t.checked) { if (l.length >= 10) { t.checked = false; return sheet('<h2>Ten is the limit</h2><p>Untick one section to make room for this one.</p><p><button class="btn main" id="cl">Okay</button></p>'); } l.push(d.sec); } S.cfg.secs = Object.keys(SECTIONS).filter(k => l.includes(k)); t.parentElement.classList.toggle('on', t.checked); S.page = t.checked ? 's-' + d.sec : 'home'; return change(); }
  if (d.secn) { const v = t.value.trim(); if (v && v !== SECTIONS[d.secn][0]) S.cfg.secN[d.secn] = v; else delete S.cfg.secN[d.secn]; if (S.cfg.secs.includes(d.secn)) S.page = 's-' + d.secn; return change(); }
  if ('nb' in d) { S.cfg.nb = t.value.split('\n').slice(0, 8).map(s => s.slice(0, 28)); S.page = 'nb'; return change(); }
  if (d.dd) { const q = S.cfg.dates[+t.closest('.d').dataset.i]; q[d.dd] = t.value; if (q.d && q.t) { S.page = 'y-dates'; change(); } return; }
  if (t.id === 'ics' && t.files[0]) { t.files[0].text().then(x => { const c = S.cfg, a = isoOf(c.y0, c.m0, 1), b = isoAdd(isoOf(c.y0 + Math.floor((c.m0 + c.nm) / 12), (c.m0 + c.nm) % 12, 1), -1); c.ics = parseICS(x, a, b); S.page = 'm0-cal'; change(); draw('dates'); if (!c.ics.length) $('#icsn').textContent = 'No events between those months in this file.'; }); return; }
  if (t.id === 'ph' && t.files[0]) { const r = new FileReader(); r.onload = async () => { const im = await loadImg(r.result), k = Math.min(1, 1800 / Math.max(im.width, im.height)), c = cv(im.width * k, im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); S.cover.photo = c.toDataURL('image/jpeg', .86); S.page = 'cover'; change({ redraw: false }); draw('cover'); }; r.readAsDataURL(t.files[0]); }
});
document.addEventListener('mousemove', e => { if (e.target.id === 'cv') e.target.style.cursor = hit(e) ? 'pointer' : 'default'; });
document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); if (/input|textarea|select/i.test(e.target.tagName)) return; if (e.key === 'ArrowRight') turn(1); if (e.key === 'ArrowLeft') turn(-1); });
addEventListener('resize', () => DOC && paintPage());
$('nav').innerHTML = Object.entries(STEPS).map(([k, v]) => `<button data-step="${k}" role="tab">${v[0]}</button>`).join(''); $('.steps').innerHTML = Object.keys(STEPS).map(k => `<section id="s-${k}"></section>`).join('');
if (DEMO) $('.side').insertAdjacentHTML('afterbegin', `<div class="demo"><span>Free demo. Try everything, take home one month.</span><a href="${BUY}">Get the full planner</a></div>`);
if (window.TY_DEMO) { $('#mk2').textContent = 'Make a free sample'; }
loadFonts().then(() => { theme(); change(); go('start'); });

window.TYS={S,makeFile,show,change,go,get doc(){return DOC}};})();