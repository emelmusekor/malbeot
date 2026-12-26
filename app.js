'use strict';
/* 말벗 — 같이 배우는 외국어 */
const $ = (s, r = document) => r.querySelector(s);
function h(tag, a, ...kids) {
  const e = document.createElement(tag);
  for (const k in (a || {})) {
    const v = a[k]; if (v == null || v === false) continue;
    if (k === 'class') e.className = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'html') e.innerHTML = v;
    else if (k === 'style') e.style.cssText = v;
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (const c of kids.flat(3)) { if (c == null || c === false) continue; e.append(c.nodeType ? c : document.createTextNode(String(c))); }
  return e;
}
const qs = new URLSearchParams(location.search);
const EP = qs.get('ep') || (window.MALBEOT_CFG || {}).endpoint || '';
const DEMO = !EP;
const LANGS = ['en', 'ja', 'zh'];
const STAGE = [{ n: '낱말', i: '🔤' }, { n: '문장', i: '🧩' }, { n: '대화', i: '💬' }, { n: '보스', i: '⚔️' }];
const DAY_MON = ['🐌', '🦇', '🦂', '🐺', '🦖', '🐲', '👾'];
const AVATARS = [['🦊', 0], ['🐻', 0], ['🐼', 0], ['🐯', 0], ['🐸', 0], ['🐧', 0], ['🐨', 20], ['🦁', 20], ['🐙', 30], ['🦉', 30], ['🦄', 50], ['🐲', 80]];
const C = l => window.COURSE[l];
const TAG = { en: 'EN', ja: 'あ', zh: '中' };
const tag = l => h('span', { class: 'ltag ' + l }, TAG[l]);

/* ---------- 상태 ---------- */
const S = { tok: null, me: null, prog: null, freeze: 0, crew: null, view: 'home', poll: null };
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const dayDiff = (a, b) => Math.round((new Date(b) - new Date(a)) / 864e5);
function blankProg() {
  return { t: 0, xp: 0, gems: 20, streak: 0, lastDay: '', stages: {}, wrong: {}, owned: [], avatar: '🦊', buyFreeze: 0, lang: 'en',
    set: { reading: true, speak: true, sound: true }, daily: { d: '', n: 0, chest: false }, bossClaim: {}, duels: {} };
}
function fixProg(p) { const b = blankProg(); p = Object.assign(b, p || {}); p.set = Object.assign(blankProg().set, p.set || {}); return p; }
const LKEY = () => 'malbeot:' + (S.me ? S.me.id : 'demo');
function saveLocal() { S.prog.t = Date.now(); localStorage.setItem(LKEY(), JSON.stringify(S.prog)); syncSoon(); }
let syncT = 0;
function syncSoon(extra) { clearTimeout(syncT); syncT = setTimeout(() => sync(extra), 1500); }
async function sync(extra) {
  if (DEMO || !S.tok) return;
  const r = await api('sync', Object.assign({ prog: S.prog, avatar: S.prog.avatar }, extra || {}));
  if (r.ok) { S.freeze = r.freeze; S.me = r.me; const p = fixProg(r.prog); p.t = S.prog.t; S.prog = p; localStorage.setItem(LKEY(), JSON.stringify(S.prog)); }
  else if (r.code === 'auth') logout(true);
}
async function api(a, o) {
  if (DEMO) return { ok: false, code: 'demo' };
  try {
    const r = await fetch(EP, { method: 'POST', body: JSON.stringify(Object.assign({ a, tok: S.tok }, o || {})) });
    return await r.json();
  } catch (e) { return { ok: false, code: 'net' }; }
}
function toast(t, ms) { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove('on'), ms || 2200); }
const lang = () => S.prog.lang;
function setLang(l) { S.prog.lang = l; document.body.dataset.lang = l; saveLocal(); }

/* ---------- 소리 ---------- */
let AC = null;
function beep(kind) {
  if (!S.prog || !S.prog.set.sound) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const seq = { ok: [[660, .08], [990, .12]], bad: [[220, .16], [180, .18]], combo: [[784, .06], [988, .06], [1318, .14]],
      hit: [[140, .08], [90, .12]], win: [[523, .1], [659, .1], [784, .1], [1046, .25]], tap: [[520, .03]] }[kind] || [];
    let t = AC.currentTime;
    seq.forEach(([f, d]) => {
      const o = AC.createOscillator(), g = AC.createGain(); o.type = kind === 'bad' || kind === 'hit' ? 'square' : 'triangle';
      o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.14, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + d);
      o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d + .02); t += d * .9;
    });
  } catch (e) {}
}
/* ---------- 읽어 주기 ---------- */
let VOICES = [];
function loadVoices() { try { VOICES = speechSynthesis.getVoices(); } catch (e) {} }
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
function say(text, slow) {
  if (!('speechSynthesis' in window) || !text) return;
  const c = C(lang()); speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text); u.lang = c.tts; u.rate = slow ? .6 : (lang() === 'en' ? .95 : .9);
  const pre = c.tts.slice(0, 2), vs = VOICES.filter(v => v.lang.replace('_', '-').startsWith(pre));
  const v = vs.find(v => v.lang.replace('_', '-') === c.tts && /Google|Natural|Online/.test(v.name)) || vs.find(v => v.lang.replace('_', '-') === c.tts) || vs[0];
  if (v) u.voice = v;
  speechSynthesis.speak(u);
}
function hasVoice() {
  if (!('speechSynthesis' in window)) return false;
  if (!VOICES.length) return true;
  const pre = C(lang()).tts.slice(0, 2);
  return VOICES.some(v => v.lang.replace('_', '-').startsWith(pre));
}
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

/* ---------- 효과 ---------- */
function confetti(n) {
  const cv = $('#fx'), x = cv.getContext('2d'); cv.width = innerWidth; cv.height = innerHeight;
  const cols = ['#ff6b4a', '#ffb627', '#13a89e', '#3d7bfd', '#e8457a', '#7c5cff'];
  const P = Array.from({ length: n || 120 }, () => ({ x: innerWidth / 2 + (Math.random() - .5) * 120, y: innerHeight * .35, vx: (Math.random() - .5) * 13, vy: -Math.random() * 13 - 4, s: 5 + Math.random() * 6, c: cols[Math.random() * 6 | 0], r: Math.random() * 6, vr: (Math.random() - .5) * .4 }));
  let f = 0;
  (function loop() {
    x.clearRect(0, 0, cv.width, cv.height);
    P.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .35; p.vx *= .99; p.r += p.vr; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * .66); x.restore(); });
    if (++f < 150) requestAnimationFrame(loop); else x.clearRect(0, 0, cv.width, cv.height);
  })();
}

/* ---------- 무작위(도전장은 같은 씨앗) ---------- */
let R = Math.random;
function seeded(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function shuf(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

/* ---------- 문제 만들기 ---------- */
const W = (l, d) => C(l).days[d - 1].words.map((w, i) => Object.assign({}, w, { _d: d, _i: i, _k: 'w' }));
const SN = (l, d) => C(l).days[d - 1].sentences.map((s, i) => Object.assign({}, s, { _d: d, _i: i, _k: 's' }));
const wordsUpTo = (l, d) => { let a = []; for (let i = 1; i <= d; i++) a = a.concat(W(l, i)); return a; };
const sentsUpTo = (l, d) => { let a = []; for (let i = 1; i <= d; i++) a = a.concat(SN(l, i)); return a; };
// 뜻이나 소리가 같아서 함께 맞는 답이 되는 보기는 뺀다 (いち/ひとつ, 是/试, "네, 여기 있어요" 두 문장)
const sense = m => String(m || '').replace(/\(.*?\)/g, '').split(/[,·]/).map(x => x.replace(/[\s.!?~]/g, '').replace(/(습니다|입니다|이에요|예요|어요|아요)$/, '')).filter(Boolean);
function clash(a, b) {
  if (a.r && a.r === b.r) return true;
  const x = sense(a.m), y = sense(b.m);
  return a.tiles || a.who ? x.join() === y.join() : x.some(v => y.includes(v));
}
function distract(right, pool, key, n) {
  const out = [];
  for (const o of shuf(pool)) { if (o[key] === right[key] || clash(right, o) || out.some(u => u[key] === o[key])) continue; out.push(o); if (out.length >= n) break; }
  return shuf([right].concat(out));
}
const src = o => ({ k: o._k, d: o._d, i: o._i });
function pickWord(mode, w, l) {
  const pool = wordsUpTo(l, Math.max(w._d, 2));
  if (mode === 'tm') return { k: 'pick', q: '무슨 뜻일까요?', show: { t: w }, opts: distract(w, pool, 'm', 3).map(o => ({ a: o.m, e: o.e, ok: o.m === w.m })), audio: w.t, ans: w.m, src: src(w) };
  if (mode === 'mt') return { k: 'pick', q: '어떻게 말할까요?', show: { emo: w.e, m: w.m }, opts: distract(w, pool, 't', 3).map(o => ({ a: o.t, r: o.r, ok: o.t === w.t, say: o.t })), ans: w.t, src: src(w) };
  return { k: 'pick', q: '들리는 말을 고르세요', show: { listen: w.t }, opts: distract(w, pool, 't', 3).map(o => ({ a: o.t, ok: o.t === w.t })), audio: w.t, ans: w.t + ' · ' + w.m, src: src(w) };
}
function pickSent(s, l) {
  const pool = sentsUpTo(l, Math.max(s._d, 2));
  return { k: 'pick', q: '이 문장의 뜻은?', show: { t: s }, opts: distract(s, pool, 'm', 2).map(o => ({ a: o.m, ok: o.m === s.m })), audio: s.t, ans: s.m, src: src(s) };
}
function buildItem(s, l, mode) {
  const own = new Set(s.tiles), extra = [];
  for (const o of shuf(sentsUpTo(l, Math.max(s._d, 2)))) for (const t of o.tiles) { if (!own.has(t) && !extra.includes(t) && extra.length < 3 && R() < .4) extra.push(t); }
  return { k: 'build', q: mode === 'listen' ? '들은 문장을 만들어 보세요' : '이 뜻이 되게 문장을 만들어 보세요', mode, s, bank: shuf(s.tiles.concat(extra)), audio: s.t, src: src(s) };
}
function speakItem(s, l) { return { k: 'speak', s, audio: s.t, alt: s.tiles ? buildItem(s, l, 'listen') : null, src: s._k ? src(s) : null }; }
function stageQueue(l, d, st) {
  const D = C(l).days[d - 1], q = [];
  if (st === 0) {
    const ws = W(l, d);
    for (let g = 0; g < 3; g++) {
      const grp = ws.slice(g * 4, g * 4 + 4), qq = [];
      grp.forEach(w => q.push({ k: 'learn', w }));
      grp.forEach(w => shuf(['tm', 'mt', 'lt']).slice(0, 2).forEach(m => qq.push(pickWord(m, w, l))));
      q.push(...shuf(qq));
      if (g > 0) q.push({ k: 'match', pairs: shuf(ws.slice(0, g * 4 + 4)).slice(0, 5) });
    }
  } else if (st === 1) {
    q.push({ k: 'tip', tip: D.tip });
    SN(l, d).forEach((s, i) => { if (i % 2 === 0) q.push(pickSent(s, l)); q.push(buildItem(s, l, i % 2 ? 'listen' : 'meaning')); });
    shuf(SN(l, d)).slice(0, 3).forEach((s, i) => q.push(l === 'en' && i === 0 ? { k: 'type', s, audio: s.t, src: src(s) } : speakItem(s, l)));
  } else if (st === 2) {
    const g = D.dialogue; q.push({ k: 'read', g });
    const others = []; for (let i = 1; i <= d; i++) others.push(...C(l).days[i - 1].dialogue.lines);
    shuf(g.lines.map((_, i) => i).filter(i => i > 0)).slice(0, 3).sort((a, b) => a - b).forEach(i => {
      const alt = distract(g.lines[i], others.concat(C(l).days[Math.min(6, d)].dialogue.lines), 't', 2);
      q.push({ k: 'fill', g, i, opts: alt.map(o => ({ a: o.t, r: o.r, ok: o.t === g.lines[i].t, say: o.t })), ans: g.lines[i].t });
    });
    g.quiz.forEach(z => q.push({ k: 'pick', q: z.q, show: { scene: g.scene }, opts: z.c.map((c, i) => ({ a: c, ok: i === z.a })), ans: z.c[z.a] }));
    shuf(g.lines.filter(x => x.who === 'B')).slice(0, 2).forEach(x => q.push(Object.assign(speakItem(Object.assign({}, x), l), { role: g.cast.B })));
    shuf(W(l, d)).slice(0, 4).forEach(w => q.push(pickWord('lt', w, l)));
  } else {
    const ws = shuf(W(l, d)), ss = shuf(SN(l, d)), pool = [];
    ws.slice(0, 6).forEach((w, i) => pool.push(pickWord(i % 2 ? 'mt' : 'lt', w, l)));
    ss.slice(0, 4).forEach((s, i) => pool.push(i % 2 ? pickSent(s, l) : buildItem(s, l, 'meaning')));
    if (d > 1) shuf(wordsUpTo(l, d - 1)).slice(0, 3).forEach(w => pool.push(pickWord('tm', w, l)));
    wrongItems(l, 2).forEach(it => pool.push(it));
    ws.slice(6).forEach(w => pool.length < 15 && pool.push(pickWord('tm', w, l)));
    return shuf(pool).slice(0, 15).map(x => Object.assign(x, { timed: true }));
  }
  return q;
}
function itemFromSrc(l, s) {
  try {
    if (s.k === 'w') { const w = W(l, s.d)[s.i]; return pickWord(['tm', 'mt', 'lt'][Math.floor(R() * 3)], w, l); }
    const x = SN(l, s.d)[s.i]; return R() < .5 ? pickSent(x, l) : buildItem(x, l, 'meaning');
  } catch (e) { return null; }
}
function wrongItems(l, n) { return shuf(S.prog.wrong[l] || []).slice(0, n).map(s => itemFromSrc(l, s)).filter(Boolean); }
function addWrong(s) { if (!s) return; const a = S.prog.wrong[lang()] = S.prog.wrong[lang()] || []; if (!a.some(x => x.k === s.k && x.d === s.d && x.i === s.i)) a.push(s); if (a.length > 60) a.shift(); }
function delWrong(s) { if (!s) return; const a = S.prog.wrong[lang()] || []; const i = a.findIndex(x => x.k === s.k && x.d === s.d && x.i === s.i); if (i >= 0) a.splice(i, 1); }

/* ---------- 진행 규칙 ---------- */
const key = (l, d, st) => l + '-' + d + '-' + st;
const stars = (l, d, st) => (S.prog.stages[key(l, d, st)] || {}).stars || 0;
function unlocked(l, d, st) { if (d === 1 && st === 0) return true; return st > 0 ? stars(l, d, st - 1) > 0 : stars(l, d - 1, 3) > 0; }
function nextStage(l) { for (let d = 1; d <= 7; d++) for (let st = 0; st < 4; st++) if (!stars(l, d, st)) return [d, st]; return null; }
function todayN() { return S.prog.daily.d === today() ? S.prog.daily.n : 0; }

/* ---------- 화면: 로그인 ---------- */
function render() {
  clearInterval(S.poll); S.poll = null;
  const app = $('#app'); app.innerHTML = ''; document.body.classList.toggle('hiderd', !!(S.prog && !S.prog.set.reading));
  if (!S.prog) return app.append(authView());
  document.body.dataset.lang = lang();
  const v = { home: homeView, crew: crewView, me: meView }[S.view] || homeView;
  app.append(topBar(), v(), navBar());
}
function authView() {
  let mode = 'login';
  const box = h('div', { class: 'auth' });
  // 혼자 쓰는 화면: 언어 단추를 누르면 그 언어로 바로 시작
  const solo = l => { S.me = { id: 'demo', name: '나', avatar: '🦊' }; S.prog = fixProg(JSON.parse(localStorage.getItem(LKEY()) || 'null')); if (l) setLang(l); else saveLocal(); render(); };
  const draw = () => {
    box.innerHTML = '';
    box.append(
      h('div', { class: 'logo' }, h('i', null, '💬'), '말벗'),
      h('p', { class: 'tagline' }, DEMO ? '하루 20분씩 일주일, 첫걸음 외국어.' : '친구와 같이, 하루 20분씩 일주일.'),
      h('div', { class: 'flags' }, LANGS.map(l => DEMO ? h('button', { onclick: () => solo(l) }, h('b', null, tag(l)), C(l).name) : h('span', null, h('b', null, tag(l)), C(l).name))));
    if (DEMO) {
      box.append(h('div', { class: 'notice' }, '기록은 이 기기에 저장돼요.'),
        h('button', { class: 'btn', onclick: () => solo() }, '시작하기'));
      return;
    }
    const msg = h('div', { class: 'msg' });
    const f = {};
    const inp = (k, label, type, ph) => h('label', { class: 'field' }, h('span', null, label), f[k] = h('input', { type: type || 'text', placeholder: ph || '', autocomplete: k === 'pw' ? (mode === 'login' ? 'current-password' : 'new-password') : 'off', autocapitalize: 'off' }));
    box.append(h('div', { class: 'tabs' },
      h('button', { class: mode === 'login' ? 'on' : '', onclick: () => { mode = 'login'; draw(); } }, '로그인'),
      h('button', { class: mode === 'join' ? 'on' : '', onclick: () => { mode = 'join'; draw(); } }, '가입 신청')));
    box.append(inp('id', '아이디', 'text', '영문 소문자·숫자 3~16자'), inp('pw', '비밀번호', 'password', '4자 이상'));
    if (mode === 'join') box.append(inp('name', '이름(친구들에게 보이는 이름)', 'text', '12자까지'), inp('note', '한마디(누구인지 알려 주세요)', 'text', '예: 3반 김OO, 동아리 친구'));
    const go = h('button', { class: 'btn' }, mode === 'login' ? '시작하기' : '가입 신청하기');
    box.append(msg, go);
    if (mode === 'join') box.append(h('p', { class: 'small muted', style: 'text-align:center;margin-top:14px' }, '신청하면 관리자가 확인한 뒤 들어올 수 있어요.'));
    const submit = async () => {
      const id = f.id.value.trim().toLowerCase(), pw = f.pw.value;
      msg.className = 'msg'; go.disabled = true;
      if (mode === 'join') {
        const r = await api('signup', { id, pw, name: f.name.value.trim(), note: f.note.value.trim() });
        go.disabled = false;
        if (r.ok) { mode = 'login'; draw(); const m = $('.msg', box); m.className = 'msg good'; m.textContent = '신청했어요. 승인되면 이 아이디로 로그인할 수 있어요.'; $('input', box).value = id; return; }
        msg.textContent = { id: '아이디는 영문 소문자·숫자·_ 3~16자로 적어 주세요.', pw: '비밀번호는 4자 이상이에요.', name: '이름을 적어 주세요.', dup: '이미 있는 아이디예요.', full: '가입 인원이 가득 찼어요.', net: '연결이 안 돼요. 잠시 뒤 다시 해 주세요.' }[r.code] || '잠시 뒤 다시 해 주세요.';
        return;
      }
      const r = await api('login', { id, pw });
      go.disabled = false;
      if (!r.ok) { msg.textContent = { wrong: '아이디나 비밀번호가 맞지 않아요.', pending: '아직 승인 전이에요. 조금만 기다려 주세요.', rejected: '가입이 승인되지 않았어요.', net: '연결이 안 돼요. 잠시 뒤 다시 해 주세요.' }[r.code] || '잠시 뒤 다시 해 주세요.'; return; }
      startSession(r);
    };
    go.onclick = submit;
    box.querySelectorAll('input').forEach(i => i.addEventListener('keydown', e => { if (e.key === 'Enter') submit(); }));
  };
  draw();
  return box;
}
function startSession(r) {
  S.tok = r.tok; S.me = r.me; S.freeze = r.freeze || 0;
  localStorage.setItem('malbeot:sess', JSON.stringify({ tok: r.tok, me: r.me }));
  const local = JSON.parse(localStorage.getItem(LKEY()) || 'null');
  S.prog = fixProg(local && (!r.prog || (local.t || 0) >= (r.prog.t || 0)) ? local : r.prog);
  if (r.prog && local) { S.prog.xp = Math.max(r.prog.xp || 0, local.xp || 0); }
  saveLocal(); S.view = 'home';
  const join = localStorage.getItem('malbeot:join');
  if (join && !r.me.crew) { S.view = 'crew'; }
  render(); refreshCrew();
}
function logout(expired) {
  if (!DEMO && S.tok && !expired) api('logout');
  localStorage.removeItem('malbeot:sess'); S.tok = null; S.me = null; S.prog = null; S.crew = null;
  render(); if (expired) toast('다시 로그인해 주세요.');
}

/* ---------- 위·아래 띠 ---------- */
function topBar() {
  const p = S.prog, alive = p.lastDay === today();
  return h('div', { class: 'top' },
    h('div', { class: 'langsel' }, LANGS.map(l => h('button', { class: l === lang() ? 'on' : '', title: C(l).name, onclick: () => { setLang(l); render(); } }, tag(l)))),
    h('div', { class: 'grow' }),
    h('span', { class: 'stat fire' + (alive ? '' : ' off'), title: '연속 공부한 날' }, '🔥', p.streak),
    h('span', { class: 'stat gem', title: '보석' }, '💎', p.gems),
    h('span', { class: 'stat xp', title: '경험치' }, '⚡', p.xp));
}
function navBar() {
  const duel = myDuels().length > 0;
  const b = (v, i, t) => h('button', { class: S.view === v ? 'on' : '', onclick: () => { S.view = v; render(); if (v === 'crew') refreshCrew(); } }, h('b', null, i), t, v === 'crew' && duel ? h('i', { class: 'dot' }) : null);
  return h('nav', { class: 'nav' }, b('home', '📚', '배우기'), DEMO ? null : b('crew', '🛡️', '크루'), b('me', S.prog.avatar, '나'));
}

/* ---------- 홈 ---------- */
function homeView() {
  const l = lang(), c = C(l), n = todayN(), nx = nextStage(l);
  const wrap = h('div', { class: 'home' });
  const chestReady = n >= 4 && !(S.prog.daily.d === today() && S.prog.daily.chest);
  wrap.append(h('div', { class: 'goal' },
    h('div', { class: 'ring', style: '--p:' + Math.min(100, n * 25) }, h('b', null, Math.min(n, 4) + '/4')),
    h('div', { class: 'grow' }, h('h3', null, n >= 4 ? '오늘 목표 완료' : '오늘 20분'), h('p', null, n >= 4 ? '상자를 열어 보세요.' : '스테이지 4개를 깨면 상자가 열려요.')),
    h('button', { class: 'chest' + (chestReady ? ' ready' : ''), onclick: openChest, title: '오늘의 상자' }, (S.prog.daily.d === today() && S.prog.daily.chest) ? '📭' : '🎁')));
  if (!DEMO) wrap.append(crewStrip());
  for (let d = 1; d <= 7; d++) {
    const D = c.days[d - 1], open = unlocked(l, d, 0);
    wrap.append(h('section', { class: 'day' + (open ? '' : ' lock'), id: 'day' + d },
      h('div', { class: 'dayhead' }, h('span', { class: 'n' }, 'DAY ' + d), h('h3', null, D.title)),
      h('p', { class: 'g' }, D.goal),
      h('div', { class: 'stages' }, STAGE.map((s, st) => {
        const ok = unlocked(l, d, st), sc = stars(l, d, st), isNext = nx && nx[0] === d && nx[1] === st;
        return h('button', { class: 'stg' + (ok ? '' : ' locked') + (sc ? ' done' : '') + (isNext ? ' next' : ''),
          onclick: () => ok ? startLesson({ l, d, st }) : toast('앞 스테이지를 먼저 깨 주세요.') },
          h('span', { class: 'i' }, st === 3 ? DAY_MON[d - 1] : s.i), h('span', { class: 't' }, s.n), h('span', { class: 's' }, sc ? '★'.repeat(sc) : ''));
      }))));
  }
  setTimeout(() => { if (nx && nx[0] > 1) { const e = $('#day' + nx[0]); e && e.scrollIntoView({ block: 'center' }); } }, 30);
  return wrap;
}
function crewStrip() {
  const cr = S.crew;
  if (DEMO) return h('div', { class: 'crewbar' }, h('span', { class: 'ico' }, '🛡️'), h('div', { class: 'grow' }, h('b', null, '크루'), h('br'), h('small', null, '서버를 연결하면 친구와 함께 보스를 잡을 수 있어요.')));
  if (!cr) return h('button', { class: 'crewbar', onclick: () => { S.view = 'crew'; render(); } }, h('span', { class: 'ico' }, '🛡️'), h('div', { class: 'grow' }, h('b', null, '크루 만들기'), h('br'), h('small', null, '친구와 한 팀이 되어 이번 주 보스를 같이 잡아요.')), '›');
  const b = cr.boss, on = cr.members.filter(m => m.todayXp > 0).length;
  return h('button', { class: 'crewbar', onclick: () => { S.view = 'crew'; render(); refreshCrew(); } },
    h('span', { class: 'ico' }, b.dead ? '🏆' : b.icon),
    h('div', { class: 'grow' }, h('b', null, cr.name), ' ', h('small', null, '오늘 ' + on + '/' + cr.members.length + '명 공부'),
      h('div', { class: 'hp' }, h('i', { style: 'width:' + (100 * b.hp / b.max) + '%' })), h('small', null, b.dead ? '이번 주 보스를 물리쳤어요' : b.name + ' ' + b.hp + ' / ' + b.max)), '›');
}
function openChest() {
  const p = S.prog;
  if (todayN() < 4) return toast('오늘 스테이지 4개를 깨면 열 수 있어요.');
  if (p.daily.chest) return toast('오늘 상자는 이미 열었어요.');
  const g = 10 + Math.floor(Math.random() * 11); p.gems += g; p.daily.chest = true; saveLocal();
  beep('win'); confetti(90); toast('💎 ' + g + '개를 얻었어요.'); render();
}

/* ---------- 수업 ---------- */
let L = null;
function startLesson(o) {
  const seed = o.seed || (Math.random() * 1e9) | 0;
  R = seeded(seed);
  let queue = o.review ? wrongItems(o.l, 12) : stageQueue(o.l, o.d, o.st);
  R = Math.random;
  if (!queue.length) return toast('복습할 문제가 없어요.');
  L = Object.assign({ seed, queue, pos: 0, total: queue.filter(scored).length, correct: 0, scoredN: 0, combo: 0, maxCombo: 0, fever: 0, pts: 0, dmg: 0, shields: 3, boss: o.st === 3, t0: Date.now() }, o);
  if (L.boss) { L.bossMax = queue.length * 20; L.bossHp = L.bossMax; }
  clearInterval(S.poll);
  const app = $('#app'); app.innerHTML = '';
  app.append(h('div', { class: 'lesson' + (L.boss ? ' boss' : ''), id: 'lesson' },
    h('div', { class: 'lhead' }, h('button', { class: 'x', onclick: quitLesson, title: '그만하기' }, '✕'), h('div', { class: 'prog' }, h('i', { id: 'pbar', style: 'width:0' })), h('span', { class: 'combo', id: 'combo' })),
    h('div', { class: 'qarea', id: 'qarea' }),
    h('div', { class: 'foot', id: 'foot' }, h('div', { class: 'verdict' }, h('h4', { id: 'vh' }), h('p', { id: 'vp' })), h('button', { class: 'btn', id: 'go', disabled: true }, '확인'), h('div', { id: 'footx' }))),
    h('div', { class: 'feverbar' }));
  showItem();
}
function quitLesson() {
  const leave = () => { stopTimer(); if (L) clearTimeout(L.auto); L = null; render(); };
  if (!L || L.pos <= 2) return leave();
  const left = TM ? L.timeLeft : null, wait = L.boss && !TM && $('#go') && !$('#go').disabled; stopTimer(); clearTimeout(L.auto);
  confirmSheet('그만할까요?', '지금 그만두면 이 스테이지 기록은 남지 않아요.', leave, () => { if (left) startTimer(left); else if (wait) next(); });
}
function confirmSheet(title, body, yes, no) {
  const stay = () => { m.remove(); no && no(); };
  const m = h('div', { class: 'modal', onclick: e => { if (e.target === m) stay(); } },
    h('div', { class: 'sheet' }, h('h3', null, title), h('p', { class: 'muted' }, body),
      h('div', { class: 'row', style: 'margin-top:16px' }, h('button', { class: 'btn ghost', onclick: stay }, '계속하기'), h('button', { class: 'btn red', onclick: () => { m.remove(); yes(); } }, '그만하기'))));
  document.body.append(m); return false;
}
const scored = it => !['learn', 'tip', 'read'].includes(it.k);
function setGo(label, enabled, fn) { const g = $('#go'); g.textContent = label; g.disabled = !enabled; g.onclick = fn; }
function footState(c, title, text) { const f = $('#foot'); f.className = 'foot' + (c ? ' ' + c : ''); $('#vh').textContent = title || ''; $('#vp').textContent = text || ''; }
function updHead() {
  const done = L.queue.slice(0, L.pos).filter(x => scored(x) && !x.retry).length;
  $('#pbar').style.width = (100 * Math.min(1, L.pos / L.queue.length)) + '%';
  const cb = $('#combo'); cb.className = 'combo' + (L.combo >= 3 ? ' hot' : '');
  cb.innerHTML = ''; if (L.combo >= 2) cb.append(L.combo + ' 콤보'); if (L.fever > 0) cb.append(h('span', { class: 'feverTag' }, 'x2'));
  $('#lesson').classList.toggle('fever', L.fever > 0); document.querySelector('.feverbar').style.boxShadow = L.fever > 0 ? 'inset 0 0 40px 6px rgba(255,140,60,.45)' : '';
  void done;
}
function txt(o, big) {
  const kids = [];
  if (o.k && o.k !== o.t) kids.push(h('span', { class: 'kana' }, o.k));
  kids.push(h('span', { style: big ? 'font-size:' + big + 'px' : '' }, o.t));
  if (o.r) kids.push(h('span', { class: 'rd' }, o.r));
  return kids;
}
function spkBtns(text) {
  return [h('button', { class: 'spk', onclick: () => say(text), title: '듣기' }, '🔊'), h('button', { class: 'spk slow', onclick: () => say(text, true), title: '천천히' }, '🐢')];
}
function showItem() {
  stopTimer();
  if (L.pos >= L.queue.length) return finish();
  const it = L.queue[L.pos], A = $('#qarea'); A.innerHTML = ''; footState(''); $('#footx').innerHTML = '';
  updHead();
  if (L.boss) A.append(bossBox());
  let item = it;
  if (it.k === 'speak' && (!SR || !S.prog.set.speak)) item = it.alt || listenPickFromLine(it);
  item = noSound(item);
  L.cur = item; scrollTo(0, 0);
  RENDER[item.k](A, item);
  if (item.timed) startTimer();
}
// 읽어 주는 소리가 없는 기기에서는 듣기 문제를 뜻 고르기, 뜻 보고 만들기로 바꾼다
function noSound(it) {
  if (hasVoice()) return it;
  const l = lang(); let o = null;
  if (it.k === 'type' || (it.k === 'build' && it.mode === 'listen')) o = buildItem(it.s, l, 'meaning');
  else if (it.k === 'pick' && it.show.listen && it.src && it.src.k === 'w') o = pickWord('tm', W(l, it.src.d)[it.src.i], l);
  else if (it.k === 'pick' && it.show.listen && it.line) o = { k: 'pick', q: '이 문장의 뜻은?', show: { t: it.line }, opts: distract(it.line, C(l).days[(L.d || 1) - 1].dialogue.lines, 'm', 2).map(x => ({ a: x.m, ok: x.m === it.line.m })), ans: it.line.m };
  return o ? Object.assign(o, { timed: it.timed, retry: it.retry }) : it;
}
function listenPickFromLine(it) {
  const l = lang(), d = L.d || 1, pool = C(l).days[d - 1].dialogue.lines;
  const right = it.s; return { k: 'pick', q: '들리는 문장을 고르세요', show: { listen: right.t }, opts: distract(right, pool, 't', 2).map(o => ({ a: o.t, ok: o.t === right.t })), audio: right.t, ans: right.t, line: right };
}
const RENDER = {
  learn(A, it) {
    const w = it.w;
    A.append(h('div', { class: 'qt' }, '새 낱말'),
      h('div', { class: 'card' }, h('span', { class: 'new' }, 'NEW'), h('div', { class: 'bigemo', style: 'margin-top:10px' }, w.e),
        h('div', { class: 'tw' }, txt(w)), h('div', { class: 'tm' }, w.m),
        h('div', { class: 'row', style: 'justify-content:center;margin-top:16px' }, spkBtns(w.t))));
    say(w.t); setGo('알겠어요', true, next);
  },
  tip(A, it) {
    const t = it.tip;
    A.append(h('div', { class: 'qt' }, '오늘의 한 가지'),
      h('div', { class: 'tip' }, h('h3', null, '💡 ' + t.title), h('p', null, t.body),
        t.ex.map(e => h('div', { class: 'ex', onclick: () => say(e.t) }, h('b', null, txt(e)), h('span', { class: 'muted small' }, '🔊 ' + e.m)))));
    setGo('시작하기', true, next);
  },
  read(A, it) {
    const g = it.g, box = h('div', { class: 'dlg' }, h('div', { class: 'scene' }, '🎬 ' + g.scene));
    A.append(h('div', { class: 'qt' }, '대화를 들어 보세요'), box);
    let i = 0;
    const add = () => {
      const x = g.lines[i++];
      box.append(h('div', { class: 'ln ' + x.who, onclick: () => say(x.t) }, h('div', { class: 'av' }, g.cast[x.who].slice(0, 2)),
        h('div', { class: 'bb' }, h('span', { class: 'who' }, g.cast[x.who]), txt(x), h('span', { class: 'm' }, x.m))));
      say(x.t); A.scrollTop = 1e6; window.scrollTo(0, document.body.scrollHeight);
      if (i >= g.lines.length) setGo('다 들었어요', true, next); else setGo('다음 대사 (' + i + '/' + g.lines.length + ')', true, add);
    };
    add();
  },
  pick(A, it) {
    if (it.q) A.append(h('div', { class: 'qt' }, it.q));
    const sh = it.show;
    if (sh.t) A.append(h('div', { class: 'prompt' }, h('button', { class: 'spk', onclick: () => say(sh.t.t) }, '🔊'), h('div', { class: 'bubble' }, txt(sh.t))));
    if (sh.emo) A.append(h('div', { class: 'bigemo' }, sh.emo), h('div', { class: 'mean' }, sh.m));
    if (sh.listen) {
      A.append(h('div', { class: 'row', style: 'justify-content:center;gap:14px;margin-bottom:18px' }, h('button', { class: 'spk big', onclick: () => say(sh.listen) }, '🔊'), h('button', { class: 'spk slow', onclick: () => say(sh.listen, true) }, '🐢')));
      if (!hasVoice()) A.append(h('div', { class: 'novoice' }, '이 기기엔 ' + C(lang()).name + ' 음성이 없어요 · ', h('b', null, sh.listen)));
    }
    if (sh.scene) A.append(h('p', { class: 'muted small', style: 'margin-top:-8px' }, '🎬 ' + sh.scene));
    const box = h('div', { class: 'opts' + (it.opts.length === 4 && !sh.listen && !it.opts[0].r && it.opts.every(o => o.a.length < 9) ? ' two' : '') });
    let done = false;
    it.opts.forEach((o, i) => box.append(h('button', { class: 'opt', 'data-i': i, onclick: e => {
      if (done) return; if (o.say && !L.boss) say(o.say);
      done = true; const ok = o.ok;
      box.querySelectorAll('.opt').forEach((b, j) => { if (it.opts[j].ok) b.classList.add('good'); else if (j === i) b.classList.add('bad'); else b.classList.add('dim'); });
      judge(it, ok, it.ans);
    } }, h('span', { class: 'no' }, i + 1), o.e ? h('span', null, o.e) : null, h('span', null, o.a, o.r ? h('span', { class: 'rd' }, o.r) : null))));
    A.append(box);
    if (it.audio && (sh.listen || sh.t)) setTimeout(() => say(it.audio), 250);
    setGo('골라 주세요', false);
  },
  fill(A, it) {
    const g = it.g, box = h('div', { class: 'dlg', style: 'margin-bottom:18px' });
    A.append(h('div', { class: 'qt' }, '빈칸에 들어갈 말은?'));
    g.lines.slice(Math.max(0, it.i - 2), it.i + 1).forEach((x, j, arr) => {
      const blank = j === arr.length - 1;
      box.append(h('div', { class: 'ln ' + x.who }, h('div', { class: 'av' }, g.cast[x.who].slice(0, 2)),
        h('div', { class: 'bb' + (blank ? ' blank' : '') }, h('span', { class: 'who' }, g.cast[x.who]), blank ? h('span', null, '? ', h('span', { class: 'm' }, x.m)) : [txt(x), h('span', { class: 'm' }, x.m)])));
    });
    A.append(box);
    RENDER.pick(A, Object.assign({}, it, { q: '', show: {}, audio: null }));
  },
  build(A, it) {
    const s = it.s, joiner = lang() === 'en' ? ' ' : '';
    A.append(h('div', { class: 'qt' }, it.q));
    if (it.mode === 'listen') { A.append(h('div', { class: 'row', style: 'justify-content:center;gap:14px;margin-bottom:10px' }, h('button', { class: 'spk big', style: 'width:76px;height:76px;font-size:32px', onclick: () => say(s.t) }, '🔊'), h('button', { class: 'spk slow', onclick: () => say(s.t, true) }, '🐢')));
      if (!hasVoice()) A.append(h('div', { class: 'novoice' }, '이 기기엔 ' + C(lang()).name + ' 음성이 없어요 · ', h('b', null, s.t))); }
    else A.append(h('div', { class: 'prompt' }, h('div', { class: 'bubble', style: 'font-size:18px' }, s.m)));
    const slot = h('div', { class: 'slot' }), bank = h('div', { class: 'bank' }), picked = [];
    const upd = () => setGo('확인', picked.length > 0, check);
    it.bank.forEach((t, i) => {
      const b = h('button', { class: 'tile', onclick: () => {
        if (b.classList.contains('used') || L.locked) return; b.classList.add('used'); beep('tap');
        const c = h('button', { class: 'tile', onclick: () => { if (L.locked) return; c.remove(); b.classList.remove('used'); picked.splice(picked.indexOf(c._t), 1); upd(); } }, t);
        c._t = { t, i }; picked.push(c._t); slot.append(c); upd();
      } }, t);
      bank.append(b);
    });
    A.append(slot, bank);
    if (it.mode === 'listen') setTimeout(() => say(s.t), 250);
    const check = () => {
      const order = [...slot.children].map(c => c._t.t), ans = order.join(joiner);
      const ok = norm(ans) === norm(s.t) || (it.mode !== 'listen' && (s.alts || []).some(a => norm(ans) === norm(a)));
      L.locked = true; judge(it, ok, s.t + '  ·  ' + s.m);
    };
    upd(); setGo('확인', false, check);
  },
  type(A, it) {
    const s = it.s;
    A.append(h('div', { class: 'qt' }, '들은 문장을 영어로 써 보세요'),
      h('div', { class: 'row', style: 'justify-content:center;gap:14px;margin-bottom:14px' }, h('button', { class: 'spk big', style: 'width:76px;height:76px;font-size:32px', onclick: () => say(s.t) }, '🔊'), h('button', { class: 'spk slow', onclick: () => say(s.t, true) }, '🐢')));
    const ta = h('textarea', { class: 'ta', placeholder: '여기에 쓰기', autocapitalize: 'off', spellcheck: 'false' });
    A.append(ta); setTimeout(() => { say(s.t); ta.focus(); }, 250);
    const check = () => { const sim = similar(norm(ta.value), norm(s.t)); judge(it, sim >= .92, s.t + '  ·  ' + s.m); };
    ta.addEventListener('input', () => setGo('확인', ta.value.trim().length > 0, check));
    ta.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); if (ta.value.trim()) check(); } });
    setGo('확인', false, check);
  },
  speak(A, it) {
    const s = it.s;
    A.append(h('div', { class: 'qt' }, it.role ? it.role + ' 역할로 말해 보세요' : '소리 내어 말해 보세요'),
      h('div', { class: 'prompt' }, h('button', { class: 'spk', onclick: () => say(s.t) }, '🔊'), h('div', { class: 'bubble' }, txt(s), h('span', { class: 'rd', style: 'display:block' }, s.m))));
    const heard = h('div', { class: 'heard' }, '마이크를 누르고 말해요');
    const mic = h('button', { class: 'mic' }, '🎤');
    let rec = null, tries = 0;
    mic.onclick = () => {
      if (rec) { rec.stop(); return; }
      try { rec = new SR(); } catch (e) { judgeSkip(it); return; }
      rec.lang = C(lang()).tts; rec.interimResults = true; rec.maxAlternatives = 3;
      mic.classList.add('on'); heard.textContent = '듣고 있어요…';
      let best = 0, said = '';
      rec.onresult = e => {
        for (const res of e.results) for (const alt of res) { const sc = Math.max(similar(norm(alt.transcript), norm(s.t)), s.k ? similar(norm(alt.transcript), norm(s.k)) : 0); if (sc > best) { best = sc; said = alt.transcript; } }
        heard.textContent = '“' + (said || e.results[0][0].transcript) + '”';
      };
      let blocked = false;
      rec.onerror = e => { blocked = /not-allowed|service-not-allowed|audio-capture/.test(e.error); };
      rec.onend = () => {
        mic.classList.remove('on'); rec = null; tries++;
        if (best >= .6) judge(it, true, s.t + '  ·  ' + s.m);
        else if (blocked) heard.textContent = '마이크를 쓸 수 없어요. 아래 단추를 누르면 다음 문제로 넘어가요.';
        else heard.textContent = said ? '“' + said + '” — 한 번 더 해 볼까요?' : '잘 안 들렸어요. 한 번 더 눌러 말해 주세요.';
      };
      rec.start();
    };
    A.append(mic, heard);
    $('#footx').append(h('button', { class: 'skip', onclick: () => judgeSkip(it) }, '지금은 말하기 어려워요'));
    setGo('마이크를 눌러 말해요', false);
  },
  match(A, it) {
    A.append(h('div', { class: 'qt' }, '짝을 맞춰 보세요'));
    const L1 = shuf(it.pairs), L2 = shuf(it.pairs), box = h('div', { class: 'match' });
    let sel = null, miss = 0, left = it.pairs.length;
    const mk = (w, side) => h('button', { class: 'opt', onclick: e => {
      const b = e.currentTarget; if (b.classList.contains('gone')) return;
      if (side === 0) say(w.t);
      if (!sel || sel.side === side) { box.querySelectorAll('.sel').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = { b, w, side }; return; }
      if (sel.w.t === w.t) { beep('ok'); [sel.b, b].forEach(x => { x.classList.remove('sel'); x.classList.add('good', 'gone'); }); sel = null; if (--left === 0) judge(it, miss <= 1, ''); }
      else { beep('bad'); miss++; b.classList.add('bad'); setTimeout(() => b.classList.remove('bad'), 350); sel.b.classList.remove('sel'); sel = null; }
    } }, side === 0 ? w.t : w.e + ' ' + w.m);
    for (let i = 0; i < L1.length; i++) box.append(mk(L1[i], 0), mk(L2[i], 1));
    A.append(box); setGo('짝을 모두 찾아요', false);
  }
};
function norm(s) { return String(s || '').toLowerCase().replace(/[\s.,!?;:'"“”‘’。、，！？「」·~\-…]/g, ''); }
function similar(a, b) {
  if (!a || !b) return 0; if (a === b) return 1;
  const m = a.length, n = b.length, dp = Array(n + 1).fill(0);
  for (let i = 1; i <= m; i++) { let prev = 0; for (let j = 1; j <= n; j++) { const t = dp[j]; dp[j] = a[i - 1] === b[j - 1] ? prev + 1 : Math.max(dp[j], dp[j - 1]); prev = t; } }
  return 2 * dp[n] / (m + n);
}
function judgeSkip(it) { L.skipped = (L.skipped || 0) + 1; L.total--; footState('', ''); next(); }
function judge(it, ok, ans) {
  stopTimer();
  if (it.retry) { if (ok) delWrong(it.src); }
  else {
    L.scoredN++;
    if (ok) {
      L.correct++; L.combo++; L.maxCombo = Math.max(L.maxCombo, L.combo);
      if (L.combo === 5 || (L.combo > 5 && L.combo % 5 === 0)) { L.fever = 6; beep('combo'); toast('🔥 FEVER! 6문제 동안 점수 두 배'); }
      let p = 10; if (L.fever > 0) { p *= 2; L.fever--; }
      if (L.boss && L.timeLeft != null) p += Math.round(L.timeLeft * 10);
      L.pts += p; L.dmg += p;
      if (L.review) delWrong(it.src);
      if (L.boss) bossHit(p);
    } else {
      L.combo = 0; L.fever = 0; addWrong(it.src);
      if (L.boss) { bossStrike(); if (L.shields === 0) L.failed = true; }
      else if (it.k !== 'match') L.queue.push(Object.assign({}, it, { retry: true, timed: false }));
    }
  }
  if (ok) beep('ok'); else beep('bad');
  updHead();
  const praise = ['좋아요', '정확해요', '훌륭해요', '바로 그거예요', '잘했어요'];
  footState(ok ? 'good' : 'bad', ok ? (L.combo >= 3 ? L.combo + ' 콤보, ' : '') + praise[Math.floor(Math.random() * praise.length)] : (it.retry ? '다시 한 번 볼까요' : '아까워요. 뒤에 한 번 더 나와요'), ok ? (it.k === 'build' || it.k === 'speak' || it.k === 'type' ? ans : '') : '정답: ' + ans);
  if (L.boss) footState(ok ? 'good' : 'bad', ok ? '공격 성공' : L.failed ? '방패가 모두 깨졌어요' : '보스의 반격', ok ? '' : '정답: ' + ans);
  setGo('계속', true, next);
  if (L.boss) { clearTimeout(L.auto); L.auto = setTimeout(() => { if (L && $('#go') && !$('#go').disabled) next(); }, ok ? 650 : 2600); }
}
function next() { if (!L) return; clearTimeout(L.auto); L.locked = false; if (L.failed) return finish(); L.pos++; showItem(); }
/* 보스전 */
function bossBox() {
  const b = h('div', { class: 'bossbox', id: 'bossbox' },
    h('div', { class: 'nm' }, h('span', null, 'DAY ' + L.d + ' 보스'), h('span', { class: 'shields', id: 'shields' }, '🛡️'.repeat(L.shields) + '▫️'.repeat(3 - L.shields))),
    h('div', { class: 'mon', id: 'mon' }, DAY_MON[L.d - 1]),
    h('div', { class: 'hp' }, h('i', { id: 'bhp', style: 'width:' + (100 * L.bossHp / L.bossMax) + '%' })),
    h('div', { class: 'timer' }, h('i', { id: 'tbar' })));
  return b;
}
function bossHit(p) {
  L.bossHp = Math.max(0, L.bossHp - p);
  const m = $('#mon'); if (m) { m.classList.remove('hit'); void m.offsetWidth; m.classList.add('hit'); }
  const bb = $('#bossbox'); if (bb) bb.append(h('div', { class: 'dmgpop' + (p >= 25 ? ' crit' : '') }, '-' + p));
  const hp = $('#bhp'); if (hp) hp.style.width = (100 * L.bossHp / L.bossMax) + '%';
}
function bossStrike() {
  L.shields = Math.max(0, L.shields - 1); beep('hit');
  const a = $('#lesson'); a.classList.remove('shake'); void a.offsetWidth; a.classList.add('shake');
  const s = $('#shields'); if (s) s.textContent = '🛡️'.repeat(L.shields) + '▫️'.repeat(3 - L.shields);
}
let TM = null;
function startTimer(from) {
  const T = 20; L.timeLeft = from || 1; const t0 = Date.now() - (1 - L.timeLeft) * T * 1000;
  TM = setInterval(() => {
    const left = Math.max(0, 1 - (Date.now() - t0) / (T * 1000)); L.timeLeft = left;
    const b = $('#tbar'); if (b) { b.style.width = (left * 100) + '%'; b.style.background = left < .3 ? '#ff6b4a' : '#7ee0c8'; }
    if (left <= 0) { stopTimer(); const it = L.queue[L.pos]; L.locked = true; $('#qarea').querySelectorAll('.opt,.tile').forEach(x => x.disabled = true); judge(it, false, answerOf(it)); }
  }, 100);
}
function stopTimer() { clearInterval(TM); TM = null; if (L) L.timeLeft = null; }
function answerOf(it) { return it.ans || (it.s ? it.s.t + '  ·  ' + it.s.m : ''); }

/* ---------- 결과 ---------- */
async function finish() {
  stopTimer();
  const p = S.prog, l = L.l, acc = L.scoredN ? L.correct / L.scoredN : 1;
  let st = acc >= .9 ? 3 : acc >= .7 ? 2 : 1;
  const failed = !!L.failed; if (failed) st = 0;
  if (L.boss && L.shields === 0) st = Math.min(st, 1);
  const k = L.review || failed ? null : key(l, L.d, L.st), first = k && !p.stages[k];
  const score = L.pts;
  let xp = L.pts + 20, gems = L.review ? 3 : first ? 10 : 2;
  if (st === 3 && first) gems += 5;
  if (k) { const old = p.stages[k] || {}; if (st > (old.stars || 0) || (st === (old.stars || 0) && score > (old.score || 0))) p.stages[k] = { stars: st, score }; }
  p.xp += xp; p.gems += gems;
  // 연속 공부
  const td = today(); let useFreeze = false;
  L.streak0 = p.streak;
  if (p.lastDay !== td) {
    const gap = p.lastDay ? dayDiff(p.lastDay, td) : 1;
    if (gap === 1) p.streak++;
    else if (gap === 2 && (S.freeze > 0 || p.buyFreeze > 0)) { if (S.freeze > 0) { useFreeze = true; S.freeze--; } else p.buyFreeze--; p.streak++; toast('🔥 불씨 하나로 연속 기록을 지켰어요'); }
    else p.streak = 1;
    p.lastDay = td;
  }
  if (p.daily.d !== td) p.daily = { d: td, n: 0, chest: false };
  if (!L.review && !failed) p.daily.n++;
  saveLocal(); if (useFreeze) sync({ useFreeze: true });
  let defeated = false;
  if (!DEMO && S.tok && !failed) {
    const r = await api('gain', { xp, dmg: L.dmg * (L.boss ? 2 : 1), lang: l, day: L.d, stage: L.review ? -1 : L.st, stars: st });
    if (r.ok) { S.me = r.me; defeated = r.defeated; }
    if (L.duel) {
      const win = score > L.duel.score;
      api('poke', { to: L.duel.from, kind: 'duelResult', score, their: L.duel.score, win });
      p.duels[L.duel.key] = 1; saveLocal();
    }
  }
  const lv = L; L = null; $('#toast').classList.remove('on');
  const bossWin = lv.boss && lv.shields > 0 && acc >= .7, nx = lv.review || lv.duel || failed ? null : nextStage(l), again = !lv.review && !lv.duel && (st < 3 || (lv.boss && !bossWin) || failed);
  const streakNew = p.streak > 0 && lv.streak0 !== p.streak && p.lastDay === td;
  const app = $('#app'); app.innerHTML = '';
  const starEl = h('div', { class: 'stars' }, [0, 1, 2].map(() => h('span', null, '★')));
  const duelLine = lv.duel ? h('div', { class: 'notice', style: 'margin-top:12px' }, (score > lv.duel.score ? '⚔️ 이겼어요! ' : score === lv.duel.score ? '⚔️ 비겼어요. ' : '⚔️ 아깝게 졌어요. ') + '나 ' + score + ' : ' + lv.duel.score + ' ' + lv.duel.name) : null;
  app.append(h('div', { class: 'result' },
    h('div', { style: 'font-size:56px' }, lv.review ? '📒' : lv.boss ? (bossWin ? '🏆' : '⚔️') : ['🎉', '🎊', '🥳'][st - 1]),
    h('h2', null, lv.review ? '복습 완료' : lv.boss ? (bossWin ? 'DAY ' + lv.d + ' 보스 처치!' : '보스가 버텼어요') : 'DAY ' + lv.d + ' · ' + STAGE[lv.st].n + ' 완료'),
    lv.review || failed ? null : starEl,
    h('p', { class: 'muted' }, acc === 1 ? '하나도 안 틀렸어요.' : lv.boss && !bossWin ? '한 번 더 하면 쓰러뜨릴 수 있어요.' : '틀린 문제는 오답 노트에 모아 두었어요.'),
    streakNew ? h('div', { class: 'streakline' }, '🔥 ' + p.streak + '일 연속') : null,
    h('div', { class: 'kpis' },
      h('div', { class: 'kpi' }, h('small', null, '맞힌 문제'), h('b', null, lv.correct + '/' + lv.scoredN)),
      h('div', { class: 'kpi' }, h('small', null, '최고 콤보'), h('b', null, lv.maxCombo)),
      h('div', { class: 'kpi' }, h('small', null, '얻은 것'), h('b', { style: 'font-size:16px;line-height:1.9' }, '⚡' + xp + ' 💎' + gems))),
    S.crew ? h('div', { class: 'notice' }, '🛡️ 크루 보스에게 ' + (lv.dmg * (lv.boss ? 2 : 1)) + ' 피해' + (defeated ? ' — 보스를 쓰러뜨렸어요!' : '')) : null,
    duelLine,
    h('div', { class: 'acts' },
      S.crew && !lv.review && !lv.duel && S.crew.members.length > 1 ? h('button', { class: 'btn gold', onclick: () => duelSheet(lv, score) }, '⚔️ 크루원에게 도전장') : null,
      nx ? h('button', { class: 'btn', onclick: () => startLesson({ l, d: nx[0], st: nx[1] }) }, 'DAY ' + nx[0] + ' ' + STAGE[nx[1]].n + ' ▶') : null,
      again ? h('button', { class: failed ? 'btn' : 'btn ghost', onclick: () => startLesson({ l, d: lv.d, st: lv.st }) }, lv.boss && !bossWin ? '⚔️ 다시 도전' : '다시 하기') : null,
      h('button', { class: nx || again ? 'link' : 'btn', onclick: () => { S.view = 'home'; render(); } }, nx || again ? '홈으로' : '계속'))));
  [...starEl.children].forEach((s, i) => setTimeout(() => { if (i < st) { s.classList.add('on'); beep('tap'); } }, 300 + i * 280));
  setTimeout(() => { if (failed) return beep('bad'); beep('win'); confetti(st === 3 ? 160 : 80); }, 250);
  if (todayN() === 4 && !lv.review) setTimeout(() => toast('🎁 오늘 목표 완료! 홈에서 상자를 열어 보세요.', 3000), 1200);
  refreshCrew(true);
}
function duelSheet(lv, score) {
  const others = S.crew.members.filter(m => m.id !== S.me.id);
  const m = h('div', { class: 'modal', onclick: e => { if (e.target === m) m.remove(); } },
    h('div', { class: 'sheet' }, h('h3', null, '누구에게 도전할까요?'), h('p', { class: 'muted small' }, '같은 문제로 ' + score + '점을 넘으면 상대가 이겨요.'),
      h('div', { class: 'pickmem' }, others.map(o => h('button', { onclick: async () => {
        m.remove(); const r = await api('poke', { to: o.id, kind: 'duel', lang: lv.l, day: lv.d, stage: lv.st, score, seed: lv.seed });
        toast(r.ok ? o.name + '님에게 도전장을 보냈어요' : '보내지 못했어요');
      } }, h('span', { style: 'font-size:24px' }, o.avatar), o.name))),
      h('button', { class: 'btn ghost', onclick: () => m.remove() }, '닫기')));
  document.body.append(m);
}

/* ---------- 크루 ---------- */
async function refreshCrew(quiet) {
  if (DEMO || !S.tok) return;
  const r = await api('crew', { ping: true });
  if (!r.ok) { if (r.code === 'auth') logout(true); return; }
  S.crew = r.crew; S.freeze = r.freeze || 0; S.me = r.me;
  if (!quiet && S.prog && !L && (S.view === 'crew' || S.view === 'home') && $('#app .top')) { const y = scrollY; render(); scrollTo(0, y); }
}
function myDuels() {
  if (!S.crew || !S.me) return [];
  return S.crew.feed.filter(f => f.type === 'duel' && f.d.to === S.me.id && !S.prog.duels[f.t + f.id]);
}
function ago(t) { const s = (Date.now() - new Date(t)) / 1000; return s < 60 ? '방금' : s < 3600 ? Math.floor(s / 60) + '분 전' : s < 86400 ? Math.floor(s / 3600) + '시간 전' : Math.floor(s / 86400) + '일 전'; }
function crewView() {
  const w = h('div', { class: 'page' });
  if (DEMO) { w.append(h('h2', null, '크루'), h('div', { class: 'box' }, h('p', { class: 'muted' }, '서버를 연결하면 친구와 크루를 만들어 같이 공부할 수 있어요.'))); return w; }
  const cr = S.crew;
  if (!cr) {
    const nm = h('input', { placeholder: '크루 이름 (예: 수요일 일본어반)', maxlength: 16 }), cd = h('input', { placeholder: '참여 코드 5자리', maxlength: 5, style: 'text-transform:uppercase;letter-spacing:3px' });
    const pend = localStorage.getItem('malbeot:join'); if (pend) cd.value = pend;
    w.append(h('h2', null, '크루'),
      h('div', { class: 'box' }, h('h3', null, '🛡️ 크루가 하는 일'),
        h('p', { class: 'muted small', style: 'margin:0' }, '최대 8명이 한 팀이 되어 이번 주 보스를 같이 잡아요. 누가 오늘 공부했는지 보이고, 응원과 불씨를 나눠 줄 수 있어요. 같은 문제로 도전장도 보낼 수 있어요.')),
      h('div', { class: 'box' }, h('h3', null, '코드로 들어가기'), h('label', { class: 'field' }, cd),
        h('button', { class: 'btn', onclick: async () => { const r = await api('crewJoin', { code: cd.value }); if (r.ok) { localStorage.removeItem('malbeot:join'); S.crew = r.crew; beep('win'); render(); } else toast({ nocrew: '없는 코드예요.', crewfull: '크루가 가득 찼어요(8명).' }[r.code] || '들어가지 못했어요.'); } }, '들어가기')),
      h('div', { class: 'box' }, h('h3', null, '새로 만들기'), h('label', { class: 'field' }, nm),
        h('button', { class: 'btn teal', onclick: async () => { if (!nm.value.trim()) return toast('이름을 적어 주세요.'); const r = await api('crewCreate', { name: nm.value }); if (r.ok) { S.crew = r.crew; beep('win'); render(); } else toast('만들지 못했어요.'); } }, '크루 만들기')));
    w.querySelectorAll('input').forEach(i => i.parentNode.classList.add('field'));
    return w;
  }
  const b = cr.boss, week = b.week, claimed = S.prog.bossClaim[week];
  w.append(h('h2', { class: 'row' }, h('span', { class: 'grow' }, cr.name), h('span', { class: 'code', title: '참여 코드', onclick: () => copyInvite(cr.code) }, cr.code)));
  myDuels().forEach(f => w.append(h('div', { class: 'duel' }, h('span', { style: 'font-size:30px' }, '⚔️'),
    h('div', { class: 'grow' }, h('b', null, f.name + '님의 도전장'), h('br'), h('small', { style: 'opacity:.8' }, C(f.d.lang).name + ' DAY ' + f.d.day + ' ' + STAGE[f.d.stage].n + ' · ' + f.d.score + '점')),
    h('button', { class: 'btn gold sm', onclick: () => { setLang(f.d.lang); startLesson({ l: f.d.lang, d: f.d.day, st: f.d.stage, seed: f.d.seed, duel: { from: f.id, name: f.name, score: f.d.score, key: f.t + f.id } }); } }, '받기'))));
  w.append(h('div', { class: 'bigboss' + (b.dead ? ' dead' : '') },
    h('div', { class: 'mon' }, b.icon), h('h3', { style: 'margin:6px 0 2px' }, b.dead ? b.name + ' 퇴치!' : '이번 주 보스 · ' + b.name),
    h('div', { class: 'hp' }, h('i', { style: 'width:' + (100 * b.hp / b.max) + '%' })),
    h('p', { class: 'small', style: 'opacity:.75;margin:8px 0 0' }, b.dead ? '모두 수고했어요. 다음 주 월요일에 새 보스가 나와요.' : '남은 체력 ' + b.hp + ' / ' + b.max + ' · 맞힌 문제마다 피해를 줘요'),
    b.dead && !claimed ? h('button', { class: 'btn gold', style: 'margin-top:12px', onclick: () => { S.prog.bossClaim[week] = 1; S.prog.gems += 30; saveLocal(); confetti(150); beep('win'); toast('💎 30개를 받았어요'); render(); } }, '🎁 보상 받기 (💎30)') : null));
  const now = Date.now(), ms = cr.members.slice().sort((a, c) => c.weekXp - a.weekXp);
  const emberUsed = cr.feed.some(f => f.type === 'ember' && f.id === S.me.id && new Date(f.t).toDateString() === new Date().toDateString());
  w.append(h('div', { class: 'box' }, h('h3', null, '이번 주 순위'), ms.map((m, i) => {
    const me = m.id === S.me.id, online = m.last && now - new Date(m.last) < 180000;
    return h('div', { class: 'mem' }, h('span', { class: 'rank' }, i + 1), h('div', { class: 'av' + (online ? ' on' : '') }, m.avatar),
      h('div', { class: 'grow' }, h('div', { class: 'nm' }, m.name + (me ? ' (나)' : ''), m.todayXp > 0 ? h('span', { class: 'done' }, '오늘 ✓') : null),
        h('div', { class: 'sub' }, '⚡' + m.weekXp + ' · 🔥' + m.streak + '일')),
      me ? null : h('button', { class: 'ib', title: '응원하기', onclick: async () => { const r = await api('poke', { to: m.id, kind: 'cheer', emo: '👏' }); toast(r.ok ? m.name + '님을 응원했어요' : '보내지 못했어요'); refreshCrew(); } }, '👏'),
      me ? null : h('button', { class: 'ib', title: '불씨 나눠 주기(하루 한 번)', disabled: emberUsed, onclick: async () => { const r = await api('poke', { to: m.id, kind: 'ember' }); toast(r.ok ? m.name + '님에게 불씨를 줬어요. 하루를 쉬어도 연속 기록이 지켜져요.' : r.code === 'once' ? '불씨는 하루에 한 번만 줄 수 있어요.' : '보내지 못했어요', 3000); refreshCrew(); } }, '🔥'));
  })));
  w.append(h('div', { class: 'box' }, h('h3', null, '소식'), cr.feed.length ? h('ul', { class: 'feed' }, cr.feed.slice(0, 25).map(feedLine)) : h('p', { class: 'muted small' }, '아직 소식이 없어요.')));
  w.append(h('div', { class: 'row', style: 'justify-content:space-between' },
    h('button', { class: 'link', onclick: () => copyInvite(cr.code) }, '초대 링크 복사'),
    h('button', { class: 'link', onclick: () => confirmSheet('크루에서 나갈까요?', '다시 들어오려면 참여 코드가 필요해요.', async () => { await api('crewLeave'); S.crew = null; render(); }) }, '크루 나가기')));
  S.poll = setInterval(() => refreshCrew(), 20000);
  return w;
}
function feedLine(f) {
  const d = f.d, me = S.me.id;
  const nm = f.id === me ? '내가' : f.name + '님이';
  let ic = '•', t = '';
  if (f.type === 'clear') { ic = d.stage === 3 ? '⚔️' : d.stage < 0 ? '📒' : '⭐'; t = d.stage < 0 ? nm + ' 오답 복습을 했어요' : nm + ' ' + (C(d.lang) ? C(d.lang).name : '') + ' DAY ' + d.day + ' ' + STAGE[d.stage].n + ' 완료 ' + '★'.repeat(d.stars || 0); }
  else if (f.type === 'boss') { ic = '🏆'; t = '크루가 ' + d.boss + '을(를) 물리쳤어요'; }
  else if (f.type === 'join') { ic = '👋'; t = f.name + '님이 들어왔어요'; }
  else if (f.type === 'leave') { ic = '🚪'; t = f.name + '님이 나갔어요'; }
  else if (f.type === 'cheer') { ic = d.emo || '👏'; t = nm + ' ' + (d.to === me ? '나' : d.toName + '님') + '를 응원했어요'; }
  else if (f.type === 'ember') { ic = '🔥'; t = nm + ' ' + (d.to === me ? '나' : d.toName + '님') + '에게 불씨를 나눠 줬어요'; }
  else if (f.type === 'duel') { ic = '⚔️'; t = nm + ' ' + (d.to === me ? '나' : d.toName + '님') + '에게 도전장을 보냈어요 (' + d.score + '점)'; }
  else if (f.type === 'duelResult') { ic = d.win ? '🏅' : '🤝'; t = nm + ' ' + (d.to === me ? '나' : d.toName + '님') + '의 도전에 ' + (d.win ? '이겼어요' : '졌어요') + ' (' + d.score + ' : ' + d.their + ')'; }
  return h('li', null, h('span', null, ic), h('span', null, t), h('time', null, ago(f.t)));
}
function copyInvite(code) {
  const u = location.origin + location.pathname + '?join=' + code;
  (navigator.clipboard ? navigator.clipboard.writeText('말벗 크루에 같이 해요. 참여 코드 ' + code + '\n' + u) : Promise.reject()).then(() => toast('초대 링크를 복사했어요'), () => toast('참여 코드: ' + code));
}

/* ---------- 나 ---------- */
function meView() {
  const p = S.prog, w = h('div', { class: 'page' });
  const learned = LANGS.reduce((a, l) => a + Object.keys(p.stages).filter(k => k.startsWith(l + '-') && k.endsWith('-0')).length * 12, 0);
  const wrongN = (p.wrong[lang()] || []).length;
  w.append(h('h2', { class: 'row' }, h('span', { style: 'font-size:40px' }, p.avatar), h('span', null, S.me.name, h('br'), DEMO ? null : h('small', { class: 'muted', style: 'font-size:13px;font-weight:500' }, '@' + S.me.id))));
  w.append(h('div', { class: 'box' }, h('div', { class: 'grid3' },
    h('div', null, h('b', null, '🔥' + p.streak), h('small', null, '연속')), h('div', null, h('b', null, '⚡' + p.xp), h('small', null, '경험치')), h('div', null, h('b', null, learned), h('small', null, '익힌 낱말')))));
  w.append(h('div', { class: 'box' }, h('h3', null, '📒 오답 노트 · ' + C(lang()).name), h('p', { class: 'muted small', style: 'margin-top:0' }, wrongN ? '틀린 문제 ' + wrongN + '개가 모여 있어요. 맞히면 노트에서 빠져요.' : '모아 둔 문제가 없어요.'),
    h('button', { class: 'btn', disabled: !wrongN, onclick: () => startLesson({ l: lang(), d: 1, st: 0, review: true }) }, '복습하기')));
  const fz = (S.freeze || 0) + (p.buyFreeze || 0);
  w.append(h('div', { class: 'box' }, h('h3', null, '🔥 불씨 ' + fz + '개'), h('p', { class: 'muted small', style: 'margin-top:0' }, '하루를 쉬어도 연속 기록을 지켜 줘요. ' + (DEMO ? '보석으로 살 수 있어요.' : '크루 친구가 나눠 주거나 보석으로 살 수 있어요.')),
    h('button', { class: 'btn ghost', disabled: p.gems < 40 || p.buyFreeze >= 2, onclick: () => { p.gems -= 40; p.buyFreeze++; saveLocal(); beep('ok'); render(); } }, '💎40으로 사기')));
  w.append(h('div', { class: 'box' }, h('h3', null, '아바타'), h('div', { class: 'avs' }, AVATARS.map(([a, price]) => {
    const own = !price || p.owned.includes(a);
    return h('button', { class: a === p.avatar ? 'on' : '', onclick: () => {
      if (!own) { if (p.gems < price) return toast('보석이 ' + (price - p.gems) + '개 모자라요'); p.gems -= price; p.owned.push(a); beep('win'); }
      p.avatar = a; saveLocal(); render();
    } }, a, own ? null : h('span', { class: 'pr' }, '💎' + price));
  }))));
  const tg = (k, label, sub) => h('div', { class: 'sw' }, h('div', null, h('b', null, label), sub ? h('div', { class: 'small muted' }, sub) : null),
    h('button', { class: 'tg' + (p.set[k] ? ' on' : ''), role: 'switch', 'aria-checked': String(!!p.set[k]), 'aria-label': label, onclick: () => { p.set[k] = !p.set[k]; saveLocal(); render(); } }));
  w.append(h('div', { class: 'box' }, h('h3', null, '설정'), tg('reading', '발음 표기 보기', '로마자·병음'), tg('speak', '말하기 문제', SR ? '마이크로 말해 보기' : '이 브라우저는 음성 인식을 지원하지 않아요'), tg('sound', '효과음')));
  w.append(h('button', { class: 'btn ghost', onclick: () => logout() }, DEMO ? '처음 화면으로' : '로그아웃'));
  return w;
}

/* ---------- 시작 ---------- */
document.addEventListener('keydown', e => {
  if (!L || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') return;
  if (e.key === 'Enter') { const g = $('#go'); if (g && !g.disabled) { e.preventDefault(); g.click(); } }
  else if (/^[1-4]$/.test(e.key)) { const b = document.querySelector('.qarea .opts .opt[data-i="' + (e.key - 1) + '"]'); if (b) b.click(); }
});
(function boot() {
  const j = qs.get('join'); if (j) { localStorage.setItem('malbeot:join', j.toUpperCase()); history.replaceState(null, '', location.pathname + (qs.get('ep') ? '?ep=' + encodeURIComponent(qs.get('ep')) : '')); }
  const sess = JSON.parse(localStorage.getItem('malbeot:sess') || 'null');
  if (!DEMO && sess && sess.tok) {
    S.tok = sess.tok; S.me = sess.me; S.prog = fixProg(JSON.parse(localStorage.getItem(LKEY()) || 'null'));
    render(); sync().then(() => S.prog && !L && render()); refreshCrew();
  } else {
    // 전에 하던 기록이 있으면 바로 이어서
    const saved = DEMO && localStorage.getItem('malbeot:demo');
    if (saved) { S.me = { id: 'demo', name: '나', avatar: '🦊' }; S.prog = fixProg(JSON.parse(saved)); }
    render();
  }
  // 시험용: ?auto=en-1-0 이면 바로 그 스테이지를 열어 맞는 답을 고름
  if (qs.get('auto') && window.__AUTO) window.__AUTO(qs.get('auto'));
})();
