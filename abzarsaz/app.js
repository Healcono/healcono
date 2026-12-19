{
const KEY = 'abzarsaz-v1';
const BOX_DAYS = [0, 0, 1, 3, 7, 16]; // فاصله مرور هر جعبه لایتنر (روز)
const DAILY = 60;
const TITLES = ['دانشجوی تازه‌کار','گویه‌نویس','ارزیاب محتوا','تحلیلگر عاملی','روان‌سنج','داور ابزار','استاد ابزارسازی'];
const fa = (n, d = 0) => (+(+n).toFixed(d)).toLocaleString('fa-IR', {maximumFractionDigits: d});
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ic = n => `<svg><use href="#i-${n}"/></svg>`;
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const today = () => { const d = new Date(); return Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5); };
const $app = document.getElementById('app');

let S = {xp:0, days:{}, streak:0, last:0, stars:{}, box:{}, stat:{}, boss:0, lessons:{}};
let view = 'home', run = null;

function load(d) {
 try { const j = JSON.parse(localStorage.getItem(KEY)); if (j) Object.assign(S, j); } catch (e) {}
 if (d && d.S && (d.S.xp || 0) >= S.xp) Object.assign(S, d.S);
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
window.claude?.hot?.snapshot?.(() => ({S}));

const level = xp => { let l = 1; while (xp >= 40 * l * (l + 1) / 2 * 2.5) l++; return l; };
const lvlStart = l => 40 * (l - 1) * l / 2 * 2.5;
const title = l => TITLES[Math.min(TITLES.length - 1, l - 1)];
const todayXp = () => S.days[today()] || 0;
const stageIdx = id => STAGES.findIndex(s => s.id === id);
const unlocked = i => i === 0 || (S.stars[STAGES[i - 1].id] || 0) > 0;
const due = () => Object.entries(S.box).filter(([id, b]) => b.d <= today() && byId[id]).map(([id]) => id);
const byId = Object.fromEntries(Q.map(q => [q.id, q]));
const gensOf = s => Object.keys(GEN).filter(k => GEN[k].s === s);

function addXp(n) {
 S.xp += n; const t = today(); S.days[t] = (S.days[t] || 0) + n;
 if (S.last !== t) { S.streak = S.last === t - 1 ? S.streak + 1 : 1; S.last = t; }
}
function mark(id, ok) {
 const b = S.box[id] || {b:0, d:0};
 b.b = ok ? Math.min(5, b.b + 1) : 1;
 b.d = today() + (ok ? BOX_DAYS[b.b] : 0);
 S.box[id] = b;
}
function statAdd(s, ok) { const x = S.stat[s] || {c:0, t:0}; x.t++; if (ok) x.c++; S.stat[s] = x; }

// ساختن سؤال قابل نمایش از بانک یا مولد
function fromBank(q) {
 const o = q.t === 'order' ? q.o.slice() : q.o.map((t, i) => ({t, i}));
 const opts = (q.t === 'mc') ? shuffle(o) : o;
 return {...q, opts, order: q.t === 'order' ? shuffle(q.o.map((t, i) => ({t, i}))) : null, key:q.id};
}
function fromGen(k) {
 const g = GEN[k].make();
 return {...g, s:GEN[k].s, id:'g:' + k, key:'g:' + k, gen:k, opts: g.o ? g.o.map((t, i) => ({t, i})) : null};
}

function pickStage(sid) {
 const pool = Q.filter(q => q.s === sid);
 const t = today();
 const score = q => { const b = S.box[q.id]; if (!b) return 1 + Math.random(); if (b.d <= t) return 2 + (5 - b.b) + Math.random(); return b.b * -1 + Math.random(); };
 const chosen = pool.sort((a, b) => score(b) - score(a)).slice(0, 8);
 const gens = shuffle(gensOf(sid)).slice(0, 3);
 const items = chosen.map(fromBank).concat(gens.map(fromGen));
 return shuffle(items).slice(0, 10);
}

function start(mode, arg) {
 let items = [], name = '', hearts = 0;
 if (mode === 'stage') { items = pickStage(arg); name = STAGES[stageIdx(arg)].n; }
 else if (mode === 'review') {
  const d = shuffle(due()).slice(0, 12);
  items = d.map(id => byId[id] ? fromBank(byId[id]) : null).filter(Boolean);
  const gd = Object.keys(S.box).filter(id => id.startsWith('g:') && S.box[id].d <= today()).map(id => id.slice(2)).filter(k => GEN[k]);
  items = items.concat(shuffle(gd).slice(0, 4).map(fromGen));
  if (!items.length) { const open = STAGES.filter((s, i) => unlocked(i)).map(s => s.id); items = shuffle(Q.filter(q => open.includes(q.s))).slice(0, 10).map(fromBank); }
  items = shuffle(items); name = 'مرور هوشمند';
 }
 else if (mode === 'calc') { const ks = arg ? [arg] : Object.keys(GEN); items = Array.from({length:8}, () => fromGen(arg || ks[Math.floor(Math.random() * ks.length)])); name = arg ? GEN[arg].n : 'تمرین محاسبه'; }
 else if (mode === 'boss') {
  items = shuffle(STAGES.flatMap(s => shuffle(Q.filter(q => q.s === s.id)).slice(0, 1).map(fromBank).concat(gensOf(s.id).length && Math.random() < .5 ? [fromGen(shuffle(gensOf(s.id))[0])] : [])));
  items = items.slice(0, 15); name = 'جلسه دفاع'; hearts = 3;
 }
 run = {mode, arg, name, items, i:0, first:{}, ok:0, total:items.length, combo:0, best:0, xp:0, hearts, wrong:[], answered:false, pick:[], requeued:{}};
 view = 'quiz'; render();
}

function answer(ok, given) {
 const q = run.items[run.i]; run.answered = true; run.lastOk = ok; run.given = given;
 if (!q.again) { mark(q.key, ok); statAdd(q.s, ok); }
 if (ok) {
  if (!q.again) run.ok++;
  run.combo++; run.best = Math.max(run.best, run.combo);
  let gain = q.again ? 3 : (q.gen && q.t === 'num' ? 15 : 10);
  if (run.combo % 5 === 0) gain += 10;
  run.gain = gain; run.xp += gain; addXp(gain);
 } else {
  run.combo = 0; run.gain = 0;
  if (!q.again) run.wrong.push(q);
  if (run.mode === 'boss') run.hearts--;
  // تکرار: سؤال اشتباه یک بار دیگر آخر همین جلسه می‌آید
  else if (!q.again && !run.requeued[q.key + run.i]) { run.requeued[q.key + run.i] = 1; run.items.push({...(q.gen ? fromGen(q.gen) : fromBank(byId[q.id])), again:1}); }
 }
 save(); render();
}

function next() {
 run.i++; run.answered = false; run.pick = [];
 if (run.i >= run.items.length || (run.mode === 'boss' && run.hearts <= 0)) finish(); else render();
}

function finish() {
 const acc = run.total ? run.ok / run.total : 0;
 run.acc = acc; run.stars = acc >= 1 ? 3 : acc >= .8 ? 2 : acc >= .6 ? 1 : 0;
 if (run.mode === 'boss' && run.hearts <= 0) run.stars = 0;
 if (run.mode === 'stage') { S.stars[run.arg] = Math.max(S.stars[run.arg] || 0, run.stars); if (run.stars === 3) addXp(20); }
 if (run.mode === 'boss') { const sc = Math.round(acc * 100); if (run.hearts > 0) S.boss = Math.max(S.boss || 0, sc); }
 save(); view = 'result'; render();
}

// ── نمایش
function hdr() {
 document.getElementById('c-streak').textContent = fa(S.streak && (S.last >= today() - 1) ? S.streak : 0);
 document.getElementById('c-xp').textContent = fa(S.xp);
 document.querySelectorAll('#tabs button').forEach(b => b.setAttribute('aria-current', b.dataset.v === view));
}

function home() {
 const l = level(S.xp), a = lvlStart(l), b = lvlStart(l + 1), p = (S.xp - a) / (b - a) * 100;
 const nextI = STAGES.findIndex((s, i) => unlocked(i) && !(S.stars[s.id] > 0));
 const ni = nextI < 0 ? STAGES.findIndex(s => (S.stars[s.id] || 0) < 3) : nextI;
 const nd = due().length, tx = todayXp();
 return `<section class="hero"><div class="wrap">
  <h1>هر روز ده دقیقه، تا جلسه دفاع</h1>
  <p>اصول علمی ساخت پرسشنامه را مرحله به مرحله تمرین کنید. هر اشتباه یک بار دیگر در همان جلسه و بعد در روزهای بعد برمی‌گردد تا ماندگار شود.</p>
  <div class="lvl"><div><div class="bar"><i style="width:${p}%"></i></div></div><b>سطح ${fa(l)}: ${title(l)}</b>
  <small>${fa(S.xp - a)} از ${fa(b - a)} امتیاز تا سطح بعد</small><small>هدف امروز: ${fa(Math.min(tx, DAILY))} از ${fa(DAILY)}</small></div>
  <div class="acts">
   <button class="act main" data-act="lesson" data-v="${STAGES[Math.max(0, ni)].id}">${ic('play')}<div><b>${nextI < 0 && ni < 0 ? 'تمرین آزاد' : 'ادامه مسیر'}</b><span>${esc(STAGES[Math.max(0, ni)].n)}</span></div></button>
   <button class="act" data-act="start" data-v="review">${ic('repeat')}<div><b>مرور هوشمند</b><span>${nd ? fa(nd) + ' سؤال آماده مرور' : 'سؤال‌های قبلی، با ترتیب تازه'}</span></div></button>
   <button class="act" data-act="go" data-v="calc">${ic('calc')}<div><b>تمرین محاسبه</b><span>CVR، CVI، آلفا، AVE و…</span></div></button>
   <button class="act" data-act="start" data-v="boss">${ic('shield')}<div><b>جلسه دفاع</b><span>۱۵ سؤال، ۳ جان${S.boss ? '، بهترین: ' + fa(S.boss) + '٪' : ''}</span></div></button>
  </div></div></section>
  <main><div class="wrap"><h2>مسیر ساخت ابزار</h2><div class="map">${STAGES.map((s, i) => {
   const st = S.stars[s.id] || 0, lk = !unlocked(i);
   return `<button class="node ${st ? 'done' : ''} ${i === ni ? 'next' : ''} ${lk ? 'lock' : ''}" data-act="lesson" data-v="${s.id}" ${lk ? 'aria-disabled="true"' : ''}>
    <span class="ic">${ic(lk ? 'lock' : s.ic)}</span><span><span class="num">مرحله ${fa(i + 1)}</span><b>${esc(s.n)}</b><span class="st" aria-label="${fa(st)} ستاره">${'★'.repeat(st)}${'☆'.repeat(3 - st)}</span></span></button>`;
  }).join('')}</div>
  <p class="soft">هر مرحله با کسب دست‌کم یک ستاره (۶۰٪ پاسخ درست در اولین تلاش) مرحله بعد را باز می‌کند. ۸۰٪ دو ستاره و ۱۰۰٪ سه ستاره.</p></div></main>`;
}

function lesson(id) {
 const i = stageIdx(id), s = STAGES[i];
 if (!unlocked(i)) return `<main><div class="wrap"><div class="card"><h2>${esc(s.n)}</h2><p>این مرحله هنوز قفل است. اول مرحله «${esc(STAGES[i - 1].n)}» را با دست‌کم یک ستاره تمام کنید.</p><div class="row"><button class="btn" data-act="lesson" data-v="${STAGES[i - 1].id}">رفتن به مرحله قبل</button><button class="btn ghost" data-act="go" data-v="home">بازگشت</button></div></div></div></main>`;
 const nQ = Q.filter(q => q.s === id).length, g = gensOf(id).length;
 return `<main><div class="wrap"><div class="card lesson"><span class="tag">مرحله ${fa(i + 1)} از ${fa(STAGES.length)} · ${fa(nQ)} سؤال${g ? ' + ' + fa(g) + ' نوع مسئله محاسباتی' : ''}</span>
  <h2>${esc(s.n)}</h2><ol>${s.pts.map(p => `<li>${esc(p)}</li>`).join('')}</ol>
  <p class="soft" style="font-size:14px">منابع: ${s.src.map(k => esc(SRC[k][0].split('(')[0].trim())).join('؛ ')}</p>
  <div class="row"><button class="btn" data-act="start" data-v="stage" data-a="${id}">${ic('play')} شروع تمرین</button><button class="btn ghost" data-act="go" data-v="home">بازگشت به مسیر</button></div></div></div></main>`;
}

function quiz() {
 const q = run.items[run.i], done = run.answered;
 const prog = run.i / run.items.length * 100;
 let body = '';
 const optBtn = (o, k, extra = '') => {
  let cls = '';
  if (done) { if (o.i === q.a) cls = 'ok'; else if (o.i === run.given) cls = 'bad'; }
  return `<button class="opt ${cls}" data-act="opt" data-v="${o.i}" ${done ? 'disabled' : ''}>${k < 9 ? `<kbd>${fa(k + 1)}</kbd>` : ''}<span>${esc(o.t)}</span></button>`;
 };
 if (q.t === 'mc' || q.t === 'tf') body = `<p class="q">${esc(q.q)}</p><div class="opts ${q.t === 'tf' ? 'grid' : ''}">${(q.opts || q.o.map((t, i) => ({t, i}))).map(optBtn).join('')}</div>`;
 else if (q.t === 'flaw') body = `<p class="q">ایراد اصلی این گویه چیست؟</p><div class="item">${esc(q.q)}</div><div class="opts grid">${q.opts.map(optBtn).join('')}</div>`;
 else if (q.t === 'num') body = `<p class="q">${esc(q.q)}</p><form class="numin" data-form="num"><input id="numin" inputmode="decimal" autocomplete="off" placeholder="پاسخ (مثلاً ۰٫۸۲)" ${done ? 'disabled' : ''} value="${done ? esc(run.givenText || '') : ''}" aria-label="پاسخ عددی"><button class="btn" ${done ? 'disabled' : ''}>بررسی</button></form><p class="soft" style="font-size:14px;margin:6px 0 0">تا دو رقم اعشار کافی است. ارقام فارسی یا انگلیسی هر دو پذیرفته می‌شوند.</p>`;
 else if (q.t === 'order') {
  const left = q.order.filter(o => !run.pick.includes(o.i));
  body = `<p class="q">${esc(q.q)}</p><div class="ord">${run.pick.map((i, k) => `<button class="opt ${done ? (i === k ? 'ok' : 'bad') : ''}" data-act="unpick" data-v="${i}" ${done ? 'disabled' : ''}><kbd>${fa(k + 1)}</kbd><span>${esc(q.o[i])}</span></button>`).join('')}</div>
   <div class="opts">${left.map(o => `<button class="opt" data-act="pick" data-v="${o.i}">${esc(o.t)}</button>`).join('')}</div>`;
 }
 let fb = '';
 if (done) {
  const right = q.t === 'num' ? `پاسخ درست: ${fa(q.ans, 2)}. ` : (q.t === 'order' ? `ترتیب درست: ${q.o.map(esc).join(' ← ')}. ` : '');
  fb = `<div class="fb ${run.lastOk ? 'ok' : 'bad'} pop"><h3>${run.lastOk ? 'آفرین! درست است' + (run.gain ? ` · +${fa(run.gain)} امتیاز` : '') : 'نه دقیقاً'}${run.lastOk && run.combo >= 3 ? ` <span class="combo">· ${fa(run.combo)} پاسخ پیاپی</span>` : ''}</h3>
   <p>${run.lastOk ? '' : right}${esc(q.e)}</p>${!run.lastOk && run.mode !== 'boss' ? '<p class="soft" style="font-size:14px;margin-top:6px">این سؤال یک بار دیگر آخر همین جلسه برمی‌گردد.</p>' : ''}</div>
   <div class="row"><button class="btn" data-act="next" id="nextbtn">ادامه</button></div>`;
 }
 const st = STAGES[stageIdx(q.s)];
 return `<main><div class="wrap"><div class="qtop"><button class="x" data-act="quit" aria-label="خروج از تمرین">${ic('x')}</button><div class="bar"><i style="width:${prog}%"></i></div>
  ${run.mode === 'boss' ? `<div class="hearts" aria-label="${fa(run.hearts)} جان">${[0, 1, 2].map(k => `<svg class="${k < run.hearts ? '' : 'off'}"><use href="#i-heart"/></svg>`).join('')}</div>` : `<span class="soft">${fa(run.i + 1)}/${fa(run.items.length)}</span>`}</div>
  <div class="card"><span class="tag">${esc(run.name)}${st && run.mode !== 'stage' ? ' · ' + esc(st.n) : ''}${q.again ? ' · تکرار' : ''}</span>${body}${fb}</div></div></main>`;
}

function result() {
 const r = run, pass = r.mode === 'boss' ? r.hearts > 0 : r.stars > 0;
 const msg = r.mode === 'boss' ? (r.hearts > 0 ? (r.acc >= .8 ? 'از پس جلسه دفاع برآمدید.' : 'دفاع کردید، ولی چند جا لرزید. مرور کنید و دوباره بیایید.') : 'جان‌ها تمام شد. اشکالی ندارد؛ همین اشتباه‌ها مرور فردای شماست.')
  : r.stars === 3 ? 'بی‌نقص!' : r.stars ? 'خوب بود. اشتباه‌ها در مرور هوشمند برمی‌گردند.' : 'برای باز شدن مرحله بعد ۶۰٪ لازم است. یک بار دیگر.';
 return `<main><div class="wrap"><div class="card"><span class="tag">${esc(r.name)}</span><h2>${msg}</h2>
  ${r.mode !== 'calc' && r.mode !== 'review' ? `<div class="big" aria-label="${fa(r.stars)} ستاره">${'★'.repeat(r.stars)}${'☆'.repeat(3 - r.stars)}</div>` : ''}
  <div class="stats"><div class="stat"><b>${fa(r.acc * 100)}٪</b><span>درست در اولین تلاش</span></div><div class="stat"><b>+${fa(r.xp)}</b><span>امتیاز این جلسه</span></div><div class="stat"><b>${fa(r.best)}</b><span>بیشترین پاسخ پیاپی</span></div><div class="stat"><b>${fa(S.streak)}</b><span>روز پیاپی تمرین</span></div></div>
  ${r.wrong.length ? `<h3>مرور اشتباه‌ها</h3>${r.wrong.map(q => `<div class="mist"><p><b>${esc(q.t === 'flaw' ? q.q + ' → ' + q.o[q.a] : q.q)}</b></p>${q.t === 'mc' || q.t === 'tf' ? `<p>پاسخ: ${esc(q.o[q.a])}</p>` : q.t === 'num' ? `<p>پاسخ: ${fa(q.ans, 2)}</p>` : q.t === 'order' ? `<p>${q.o.map(esc).join(' ← ')}</p>` : ''}<p class="soft">${esc(q.e)}</p></div>`).join('')}` : ''}
  <div class="row">${r.mode === 'stage' && pass && stageIdx(r.arg) < STAGES.length - 1 ? `<button class="btn" data-act="lesson" data-v="${STAGES[stageIdx(r.arg) + 1].id}">مرحله بعد</button>` : ''}
  <button class="btn ${pass && r.mode === 'stage' ? 'ghost' : ''}" data-act="again">دوباره</button><button class="btn ghost" data-act="go" data-v="home">مسیر</button></div></div></div></main>`;
}

function calcView() {
 return `<main><div class="wrap"><h2>تمرین محاسبه</h2><p class="soft">هر بار اعداد تازه ساخته می‌شوند. ۸ مسئله در هر جلسه.</p>
  <div class="row" style="margin-bottom:16px"><button class="btn" data-act="start" data-v="calc">${ic('bolt')} ترکیبی از همه</button></div>
  <div class="gens">${Object.entries(GEN).map(([k, g]) => `<button data-act="start" data-v="calc" data-a="${k}"><b>${esc(g.n)}</b><br><span class="soft" style="font-size:13px">${esc(STAGES[stageIdx(g.s)].n)}</span></button>`).join('')}</div></div></main>`;
}

function sheet() {
 const rows = [
  ['خزانه اولیه گویه','دست‌کم ۲ برابر ابزار نهایی (دولیس: ۳ تا ۴ برابر)','بوآتنگ ۲۰۱۸'],
  ['نمره تأثیر (روایی صوری)','≥ ۱٫۵؛ = فراوانی نمره ۴ و ۵ × میانگین اهمیت','جونیپر ۱۹۹۷؛ رایج در منابع فارسی'],
  ['CVR','≥ مقدار جدول لاوشه بر حسب تعداد متخصص','لاوشه ۱۹۷۵'],
  ['I-CVI','۳ تا ۵ متخصص: ۱؛ ۶ نفر یا بیشتر: ≥ ۰٫۷۸','پولیت ۲۰۰۷'],
  ['S-CVI/Ave','≥ ۰٫۹۰','پولیت و بک ۲۰۰۶'],
  ['کاپای اصلاح‌شده','> ۰٫۷۴ عالی؛ ۰٫۶۰ تا ۰٫۷۴ خوب؛ ۰٫۴۰ تا ۰٫۵۹ متوسط','پولیت ۲۰۰۷'],
  ['حجم نمونه EFA','۵ تا ۱۰ نفر به ازای هر گویه؛ ۲۰۰ متوسط، ۳۰۰ خوب، ۵۰۰ خیلی خوب','کامری و لی ۱۹۹۲'],
  ['همبستگی اصلاح‌شده گویه-کل','≥ ۰٫۳','دولیس'],
  ['KMO','≥ ۰٫۶ (۰٫۸ ستودنی، ۰٫۹ شگفت‌انگیز)','کایزر ۱۹۷۴'],
  ['آزمون بارتلت','p < ۰٫۰۵','—'],
  ['تعداد عوامل','تحلیل موازی هورن (کایزر > ۱ بیش‌برآورد می‌کند)','هورن ۱۹۶۵؛ کاستلو ۲۰۰۵'],
  ['بار عاملی','≥ ۰٫۴ (حداقل ۰٫۳۲)؛ هر عامل ≥ ۳ گویه','تاباچنیک و فیدل'],
  ['CFI / TLI','≥ ۰٫۹۵ خوب؛ ≥ ۰٫۹۰ قابل قبول','هو و بنتلر ۱۹۹۹'],
  ['RMSEA','≤ ۰٫۰۶ خوب؛ ≤ ۰٫۰۸ قابل قبول','هو و بنتلر ۱۹۹۹'],
  ['SRMR','≤ ۰٫۰۸','هو و بنتلر ۱۹۹۹'],
  ['χ²/df','< ۳','کلاین ۲۰۱۶'],
  ['ناوردایی','ΔCFI ≤ ۰٫۰۱','چونگ و رنسولد ۲۰۰۲'],
  ['AVE','≥ ۰٫۵','فورنل و لارکر ۱۹۸۱'],
  ['CR','≥ ۰٫۷','فورنل و لارکر؛ هیر'],
  ['HTMT','< ۰٫۸۵ (سخت‌گیرانه) یا < ۰٫۹۰','هنسلر ۲۰۱۵'],
  ['آزمون فرضیه روایی سازه','≥ ۷۵٪ فرضیه‌ها تأیید','ترویی ۲۰۰۷'],
  ['آلفای کرونباخ','۰٫۷۰ تا ۰٫۹۵','ترویی ۲۰۰۷'],
  ['ICC بازآزمون','≥ ۰٫۷۰؛ <۰٫۵ ضعیف، ۰٫۵–۰٫۷۵ متوسط، ۰٫۷۵–۰٫۹ خوب، >۰٫۹ عالی','ترویی ۲۰۰۷؛ کو و لی ۲۰۱۶'],
  ['نمونه مطالعه پایایی','≥ ۵۰ نفر؛ فاصله بازآزمون معمولاً حدود ۲ هفته','ترویی ۲۰۰۷'],
  ['پیش‌آزمون نسخه ترجمه','۳۰ تا ۴۰ نفر','بیتون ۲۰۰۰'],
  ['اثر کف و سقف','> ۱۵٪ در کمترین یا بیشترین نمره = مشکل','ترویی ۲۰۰۷'],
  ['SEM و SDC','SEM = SD×√(1−ICC)؛ SDC = ۱٫۹۶×√2×SEM','—']];
 return `<main><div class="wrap"><h2>برگه آستانه‌ها</h2><p class="soft">همه معیارها یک جا، برای مرور پیش از جلسه.</p>
  <div class="card scroll"><table><thead><tr><th>شاخص</th><th>معیار</th><th>منبع</th></tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
  <h2 style="margin-top:24px">جدول مقادیر بحرانی CVR (لاوشه ۱۹۷۵)</h2>
  <div class="law">${Object.entries(LAWSHE).map(([n, v]) => `<div>${fa(n)} نفر<b>${fa(v, 2)}</b></div>`).join('')}</div>
  <p class="soft" style="font-size:14px">جدول اصلی در N = ۸ ناهنجاری دارد. ویلسون و همکاران (۲۰۱۲) و آیر و اسکالی (۲۰۱۴) مقادیر دقیق‌تری محاسبه کرده‌اند؛ اگر داور شما سخت‌گیر است، به آن‌ها ارجاع دهید.</p>
  <h2 style="margin-top:24px">منابع</h2><ol class="src">${Object.values(SRC).map(([t, u]) => `<li>${esc(t)}${u ? ` <a href="${esc(u)}" target="_blank" rel="noopener">پیوند</a>` : ''}</li>`).join('')}</ol></div></main>`;
}

function me() {
 const l = level(S.xp), seen = Object.keys(S.box).filter(k => byId[k]).length, mastered = Object.entries(S.box).filter(([k, b]) => byId[k] && b.b >= 4).length;
 const days = Array.from({length:14}, (_, i) => today() - 13 + i);
 const mx = Math.max(DAILY, ...days.map(d => S.days[d] || 0));
 return `<main><div class="wrap"><h2>پیشرفت من</h2>
  <div class="stats"><div class="stat"><b>${fa(l)}</b><span>${title(l)}</span></div><div class="stat"><b>${fa(S.xp)}</b><span>کل امتیاز</span></div><div class="stat"><b>${fa(seen)} از ${fa(Q.length)}</b><span>سؤال دیده‌شده</span></div><div class="stat"><b>${fa(mastered)}</b><span>سؤال تثبیت‌شده (جعبه ۴ و ۵)</span></div><div class="stat"><b>${S.boss ? fa(S.boss) + '٪' : '—'}</b><span>بهترین جلسه دفاع</span></div></div>
  <div class="card"><h3 style="margin-top:0">دقت در هر مرحله</h3><div class="weak">${STAGES.map(s => { const x = S.stat[s.id]; const p = x && x.t ? x.c / x.t * 100 : 0; return `<div><span>${esc(s.n)}</span><div class="bar"><i style="width:${p}%;background:${p >= 80 ? 'var(--ok)' : p >= 60 ? 'var(--car)' : 'var(--bad)'}"></i></div><span>${x ? fa(p) + '٪' : '—'}</span></div>`; }).join('')}</div></div>
  <div class="card" style="margin-top:12px"><h3 style="margin-top:0">امتیاز ۱۴ روز اخیر</h3><div style="display:flex;align-items:flex-end;gap:4px;height:110px">${days.map(d => `<div title="${fa(S.days[d] || 0)}" style="flex:1;background:${(S.days[d] || 0) >= DAILY ? 'var(--car)' : 'var(--car2)'};height:${Math.max(4, (S.days[d] || 0) / mx * 100)}%;border-radius:6px 6px 0 0"></div>`).join('')}</div><p class="soft" style="font-size:14px;margin-bottom:0">ستون پررنگ یعنی هدف روزانه (${fa(DAILY)} امتیاز) کامل شده است.</p></div>
  <div class="row"><button class="btn ghost" data-act="reset">شروع دوباره از صفر</button><span id="resetq" class="soft"></span></div></div></main>`;
}

function render() {
 hdr();
 $app.innerHTML = view === 'home' ? home() : view === 'lesson' ? lesson(run && run.lesson || STAGES[0].id) : view === 'quiz' ? quiz() : view === 'result' ? result() : view === 'calc' ? calcView() : view === 'sheet' ? sheet() : me();
 if (view === 'quiz') { const n = document.getElementById(run.answered ? 'nextbtn' : 'numin'); if (n) n.focus({preventScroll:true}); }
}

const toNum = s => { s = String(s).trim().replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[٫,\/]/g, '.').replace(/[٪%\s]/g, ''); return s === '' ? NaN : +s; };

let resetArm = 0;
document.addEventListener('click', e => {
 const b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
 const act = b.dataset.act, v = b.dataset.v;
 if (act === 'go') { view = v; window.scrollTo(0, 0); render(); }
 else if (act === 'lesson') { run = {lesson:v}; view = 'lesson'; window.scrollTo(0, 0); render(); }
 else if (act === 'start') { start(v, b.dataset.a); window.scrollTo(0, 0); }
 else if (act === 'opt' && !run.answered) { const q = run.items[run.i]; answer(+v === q.a, +v); }
 else if (act === 'pick' && !run.answered) { const q = run.items[run.i]; run.pick.push(+v); if (run.pick.length === q.o.length) answer(run.pick.every((x, k) => x === k), null); else render(); }
 else if (act === 'unpick' && !run.answered) { run.pick = run.pick.filter(x => x !== +v); render(); }
 else if (act === 'next') { next(); window.scrollTo(0, 0); }
 else if (act === 'quit') { view = 'home'; run = null; render(); }
 else if (act === 'again') { start(run.mode, run.arg); window.scrollTo(0, 0); }
 else if (act === 'reset') {
  if (resetArm && Date.now() - resetArm < 5000) { S = {xp:0, days:{}, streak:0, last:0, stars:{}, box:{}, stat:{}, boss:0, lessons:{}}; save(); resetArm = 0; render(); }
  else { resetArm = Date.now(); document.getElementById('resetq').textContent = 'برای پاک کردن همه پیشرفت، دوباره بزنید.'; }
 }
});
document.addEventListener('submit', e => {
 if (e.target.dataset.form !== 'num') return; e.preventDefault();
 if (run.answered) return;
 const inp = document.getElementById('numin'), x = toNum(inp.value), q = run.items[run.i];
 if (isNaN(x)) { inp.focus(); inp.placeholder = 'یک عدد وارد کنید'; return; }
 run.givenText = inp.value;
 answer(Math.abs(x - q.ans) <= q.tol + 1e-9, null);
});
document.addEventListener('keydown', e => {
 if (view !== 'quiz' || !run) return;
 if (e.target.tagName === 'INPUT') return;
 if (run.answered && (e.key === 'Enter' || e.key === ' ')) { if (e.target.id !== 'nextbtn') { e.preventDefault(); next(); } return; }
 const d = '۱۲۳۴۵۶۷۸۹'.indexOf(e.key) + 1 || parseInt(e.key);
 if (!run.answered && d >= 1 && d <= 9) { const btns = document.querySelectorAll('.opts .opt'); if (btns[d - 1]) btns[d - 1].click(); }
});

const boot = d => { load(d); render(); };
window.claude?.hot?.ready ? window.claude.hot.ready(boot) : boot(window.claude?.hot?.data ?? {});
}
