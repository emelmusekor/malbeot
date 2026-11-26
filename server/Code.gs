/**
 * 말벗 서버 (구글 시트 + Apps Script)
 * - 회원가입은 '대기'로 들어오고, 시트 주인이 '승인'으로 바꿔야 로그인됩니다.
 * - 승인 방법: ① admin.html(관리자 비밀번호) ② 시트 '회원' 탭의 '상태' 칸을 승인으로 바꾸기
 * - 처음 한 번: 편집기에서 setup 실행 → 시트 메뉴 「말벗」→ 관리자 비밀번호 정하기
 */
var SHEET_USERS = '회원', SHEET_CREWS = '크루', SHEET_FEED = '소식';
var U = ['아이디', '이름', '상태', '신청일', '승인일', '가입 한마디', '크루', '아바타', '총XP', '주간XP', '주', '오늘XP', '오늘', '연속', '불씨', '마지막접속', '비번해시', '소금', '표', '진행'];
var C = ['코드', '이름', '만든이', '만든날', '주', '보스피해'];
var F = ['시간', '크루', '아이디', '이름', '종류', '내용'];
var ST = { WAIT: '대기', OK: '승인', NO: '거절' };
var MAX_USERS = 2000, MAX_CREW = 8, MAX_FEED = 20000;
var BOSSES = [
  { name: '깜빡 슬라임', icon: '🫠' }, { name: '미루기 드래곤', icon: '🐉' }, { name: '대충 고블린', icon: '👺' },
  { name: '졸음 골렘', icon: '🗿' }, { name: '헷갈림 문어', icon: '🐙' }, { name: '포기 유령', icon: '👻' }
];

function ss_() { return SpreadsheetApp.getActiveSpreadsheet(); }
function sh_(name, head) {
  var s = ss_().getSheetByName(name);
  if (!s) { s = ss_().insertSheet(name); s.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold'); s.setFrozenRows(1); }
  return s;
}
function col_(head, name) { return head.indexOf(name); }

function setup() {
  var u = sh_(SHEET_USERS, U); sh_(SHEET_CREWS, C); sh_(SHEET_FEED, F);
  try {
    var rule = SpreadsheetApp.newDataValidation().requireValueInList([ST.WAIT, ST.OK, ST.NO], true).build();
    u.getRange(2, 3, u.getMaxRows() - 1, 1).setDataValidation(rule);
    u.hideColumns(17, 4);
    ss_().rename('말벗 · 회원과 기록 (지우지 마세요)');
  } catch (e) {}
  return 'ok';
}

function onOpen() {
  try {
    SpreadsheetApp.getUi().createMenu('말벗')
      .addItem('가입 신청 보기', 'menuPending_')
      .addItem('관리자 비밀번호 정하기', 'menuAdminPw_')
      .addItem('시트 준비(처음 한 번)', 'setup')
      .addToUi();
  } catch (e) {}
}
function menuPending_() {
  var rows = readAll_(SHEET_USERS, U).filter(function (r) { return r.o['상태'] === ST.WAIT; });
  var msg = rows.length ? rows.map(function (r) { return '· ' + r.o['아이디'] + ' (' + r.o['이름'] + ') ' + (r.o['가입 한마디'] || ''); }).join('\n') + '\n\n「회원」 탭에서 상태 칸을 승인으로 바꾸면 됩니다.' : '기다리는 신청이 없습니다.';
  SpreadsheetApp.getUi().alert('가입 신청 ' + rows.length + '명', msg, SpreadsheetApp.getUi().ButtonSet.OK);
}
function menuAdminPw_() {
  var ui = SpreadsheetApp.getUi();
  var r = ui.prompt('관리자 비밀번호', 'admin.html 에서 쓸 비밀번호(6자 이상)를 적어 주세요.', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  var pw = String(r.getResponseText() || '');
  if (pw.length < 6) { ui.alert('6자 이상으로 적어 주세요.'); return; }
  PropertiesService.getScriptProperties().setProperty('ADMIN_PW', hash_(pw, 'admin'));
  ui.alert('저장했습니다.');
}

// ---------- 공통 ----------
function hash_(pw, salt) {
  var b = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, salt + ':' + pw, Utilities.Charset.UTF_8);
  return b.map(function (x) { return ('0' + ((x + 256) % 256).toString(16)).slice(-2); }).join('');
}
function now_() { return new Date().toISOString(); }
function today_() { return Utilities.formatDate ? Utilities.formatDate(new Date(), 'Asia/Seoul', 'yyyy-MM-dd') : new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10); }
function week_() { // 월요일 기준 주 이름 (서울 시간)
  var d = new Date(Date.now() + 9 * 3600e3); var day = (d.getUTCDay() + 6) % 7;
  d.setUTCDate(d.getUTCDate() - day); return d.toISOString().slice(0, 10);
}
function readAll_(name, head) {
  var s = sh_(name, head), n = s.getLastRow(); if (n < 2) return [];
  var v = s.getRange(2, 1, n - 1, head.length).getValues();
  return v.map(function (row, i) { var o = {}; head.forEach(function (h, j) { o[h] = row[j]; }); return { row: i + 2, o: o }; });
}
function writeRow_(name, head, row, o) {
  sh_(name, head).getRange(row, 1, 1, head.length).setValues([head.map(function (h) { return o[h] === undefined ? '' : o[h]; })]);
}
function appendRow_(name, head, o) { sh_(name, head).appendRow(head.map(function (h) { return o[h] === undefined ? '' : o[h]; })); }
function findUser_(key, val) {
  var all = readAll_(SHEET_USERS, U);
  for (var i = 0; i < all.length; i++) if (String(all[i].o[key]) === String(val)) return all[i];
  return null;
}
function byToken_(tok) {
  if (!tok || String(tok).length < 20) return null;
  var u = findUser_('표', tok);
  if (!u || u.o['상태'] !== ST.OK) return null;
  return u;
}
function pub_(o) {
  return { id: String(o['아이디']), name: String(o['이름']), avatar: String(o['아바타'] || '🦊'), xp: +o['총XP'] || 0,
    weekXp: o['주'] === week_() ? (+o['주간XP'] || 0) : 0, todayXp: o['오늘'] === today_() ? (+o['오늘XP'] || 0) : 0,
    streak: +o['연속'] || 0, crew: String(o['크루'] || ''), last: String(o['마지막접속'] || '') };
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function doGet() { return out_({ ok: true, app: 'malbeot' }); }

function doPost(e) {
  var req; try { req = JSON.parse(e.postData.contents); } catch (x) { return out_({ ok: false, code: 'bad' }); }
  var fn = API[req.a]; if (!fn) return out_({ ok: false, code: 'noapi' });
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return out_({ ok: false, code: 'busy' });
  try { return out_(fn(req)); }
  catch (x) { return out_({ ok: false, code: 'err', msg: String(x && x.message || x) }); }
  finally { lock.releaseLock(); }
}

var API = {};

// ---------- 가입·로그인 ----------
API.signup = function (q) {
  var id = String(q.id || '').trim().toLowerCase(), pw = String(q.pw || ''), name = String(q.name || '').trim().slice(0, 12);
  if (!/^[a-z0-9_]{3,16}$/.test(id)) return { ok: false, code: 'id' };
  if (pw.length < 4 || pw.length > 64) return { ok: false, code: 'pw' };
  if (!name) return { ok: false, code: 'name' };
  if (findUser_('아이디', id)) return { ok: false, code: 'dup' };
  if (readAll_(SHEET_USERS, U).length >= MAX_USERS) return { ok: false, code: 'full' };
  var salt = Utilities.getUuid().slice(0, 8);
  appendRow_(SHEET_USERS, U, { '아이디': id, '이름': name, '상태': ST.WAIT, '신청일': now_(), '가입 한마디': String(q.note || '').slice(0, 60),
    '아바타': String(q.avatar || '🦊').slice(0, 4), '총XP': 0, '연속': 0, '불씨': 0, '비번해시': hash_(pw, salt), '소금': salt });
  notify_(id, name, q.note);
  return { ok: true, status: 'pending' };
};
function notify_(id, name, note) {
  try {
    var to = Session.getEffectiveUser().getEmail(); if (!to) return;
    MailApp.sendEmail(to, '[말벗] 새 가입 신청: ' + name + ' (' + id + ')',
      name + ' (' + id + ') 님이 가입을 신청했습니다.\n한마디: ' + (note || '-') + '\n\n승인: admin.html 또는 시트 「회원」 탭 상태 칸\n' + ss_().getUrl());
  } catch (e) {}
}
API.login = function (q) {
  var id = String(q.id || '').trim().toLowerCase(), u = findUser_('아이디', id);
  if (!u || hash_(String(q.pw || ''), u.o['소금']) !== u.o['비번해시']) return { ok: false, code: 'wrong' };
  if (u.o['상태'] === ST.WAIT) return { ok: false, code: 'pending' };
  if (u.o['상태'] !== ST.OK) return { ok: false, code: 'rejected' };
  var tok = u.o['표'] && String(u.o['표']).length >= 20 ? u.o['표'] : Utilities.getUuid() + Utilities.getUuid().slice(0, 8);
  u.o['표'] = tok; u.o['마지막접속'] = now_(); writeRow_(SHEET_USERS, U, u.row, u.o);
  return { ok: true, tok: tok, me: pub_(u.o), prog: parse_(u.o['진행']), freeze: +u.o['불씨'] || 0 };
};
API.logout = function (q) { var u = byToken_(q.tok); if (u) { u.o['표'] = ''; writeRow_(SHEET_USERS, U, u.row, u.o); } return { ok: true }; };
function parse_(s) { try { return s ? JSON.parse(s) : null; } catch (e) { return null; } }

// ---------- 진행 저장 ----------
API.sync = function (q) {
  var u = byToken_(q.tok); if (!u) return { ok: false, code: 'auth' };
  var srv = parse_(u.o['진행']) || {}, cli = q.prog || {};
  var m = mergeProg_(srv, cli);
  var s = JSON.stringify(m); if (s.length > 45000) return { ok: false, code: 'big' };
  u.o['진행'] = s; u.o['총XP'] = Math.max(+u.o['총XP'] || 0, +m.xp || 0); u.o['연속'] = +m.streak || 0;
  if (q.avatar) u.o['아바타'] = String(q.avatar).slice(0, 4);
  if (q.useFreeze && (+u.o['불씨'] || 0) > 0) u.o['불씨'] = (+u.o['불씨']) - 1;
  u.o['마지막접속'] = now_(); writeRow_(SHEET_USERS, U, u.row, u.o);
  return { ok: true, prog: m, me: pub_(u.o), freeze: +u.o['불씨'] || 0 };
};
function mergeProg_(a, b) {
  var newer = (+b.t || 0) >= (+a.t || 0) ? b : a, m = JSON.parse(JSON.stringify(newer));
  m.xp = Math.max(+a.xp || 0, +b.xp || 0);
  m.stages = {}; [a.stages || {}, b.stages || {}].forEach(function (S) {
    Object.keys(S).forEach(function (k) { var x = S[k], y = m.stages[k]; if (!y || (+x.stars || 0) > (+y.stars || 0) || ((+x.stars || 0) === (+y.stars || 0) && (+x.score || 0) > (+y.score || 0))) m.stages[k] = x; });
  });
  return m;
}

// 스테이지를 끝냈을 때: XP·보스 피해·소식
API.gain = function (q) {
  var u = byToken_(q.tok); if (!u) return { ok: false, code: 'auth' };
  var xp = Math.max(0, Math.min(800, +q.xp || 0)), dmg = Math.max(0, Math.min(800, +q.dmg || 0));
  var wk = week_(), td = today_();
  if (u.o['주'] !== wk) { u.o['주'] = wk; u.o['주간XP'] = 0; }
  if (u.o['오늘'] !== td) { u.o['오늘'] = td; u.o['오늘XP'] = 0; }
  u.o['주간XP'] = (+u.o['주간XP'] || 0) + xp; u.o['오늘XP'] = (+u.o['오늘XP'] || 0) + xp;
  u.o['총XP'] = (+u.o['총XP'] || 0) + xp; u.o['마지막접속'] = now_();
  writeRow_(SHEET_USERS, U, u.row, u.o);
  var code = String(u.o['크루'] || ''), defeated = false;
  if (code) {
    var c = findCrew_(code);
    if (c) {
      var before = bossOf_(c);
      if (c.o['주'] !== wk) { c.o['주'] = wk; c.o['보스피해'] = 0; }
      c.o['보스피해'] = (+c.o['보스피해'] || 0) + dmg; writeRow_(SHEET_CREWS, C, c.row, c.o);
      var after = bossOf_(c); defeated = !before.dead && after.dead;
      feed_(code, u.o, 'clear', { lang: q.lang, day: q.day, stage: q.stage, stars: q.stars, xp: xp, dmg: dmg });
      if (defeated) feed_(code, u.o, 'boss', { boss: after.name });
    }
  }
  return { ok: true, me: pub_(u.o), defeated: defeated };
};

// ---------- 크루 ----------
var CODE_ABC = 'ACDEFGHJKMNPQRTUVWXY34679';
function findCrew_(code) {
  var all = readAll_(SHEET_CREWS, C);
  for (var i = 0; i < all.length; i++) if (String(all[i].o['코드']) === String(code)) return all[i];
  return null;
}
function members_(code) { return readAll_(SHEET_USERS, U).filter(function (r) { return String(r.o['크루']) === String(code) && r.o['상태'] === ST.OK; }); }
function bossOf_(c) {
  var wk = week_(), n = Math.max(1, members_(c.o['코드']).length);
  var idx = Math.floor(new Date(wk).getTime() / (7 * 864e5)) % BOSSES.length;
  var max = 1000 + n * 2000, dmg = c.o['주'] === wk ? (+c.o['보스피해'] || 0) : 0;
  return { name: BOSSES[idx].name, icon: BOSSES[idx].icon, max: max, hp: Math.max(0, max - dmg), dead: dmg >= max, week: wk };
}
function feed_(code, uo, type, data) {
  var s = sh_(SHEET_FEED, F);
  if (s.getLastRow() > MAX_FEED) s.deleteRows(2, 5000);
  appendRow_(SHEET_FEED, F, { '시간': now_(), '크루': code, '아이디': uo['아이디'], '이름': uo['이름'], '종류': type, '내용': JSON.stringify(data || {}) });
}
API.crewCreate = function (q) {
  var u = byToken_(q.tok); if (!u) return { ok: false, code: 'auth' };
  var name = String(q.name || '').trim().slice(0, 16); if (!name) return { ok: false, code: 'name' };
  var code; do { code = ''; for (var i = 0; i < 5; i++) code += CODE_ABC.charAt(Math.floor(Math.random() * CODE_ABC.length)); } while (findCrew_(code));
  appendRow_(SHEET_CREWS, C, { '코드': code, '이름': name, '만든이': u.o['아이디'], '만든날': now_(), '주': week_(), '보스피해': 0 });
  u.o['크루'] = code; writeRow_(SHEET_USERS, U, u.row, u.o);
  feed_(code, u.o, 'join', {});
  return API.crew(q);
};
API.crewJoin = function (q) {
  var u = byToken_(q.tok); if (!u) return { ok: false, code: 'auth' };
  var code = String(q.code || '').trim().toUpperCase(), c = findCrew_(code);
  if (!c) return { ok: false, code: 'nocrew' };
  if (members_(code).length >= MAX_CREW) return { ok: false, code: 'crewfull' };
  u.o['크루'] = code; writeRow_(SHEET_USERS, U, u.row, u.o);
  feed_(code, u.o, 'join', {});
  return API.crew(q);
};
API.crewLeave = function (q) {
  var u = byToken_(q.tok); if (!u) return { ok: false, code: 'auth' };
  var code = u.o['크루']; if (code) feed_(code, u.o, 'leave', {});
  u.o['크루'] = ''; writeRow_(SHEET_USERS, U, u.row, u.o);
  return { ok: true };
};
API.crew = function (q) {
  var u = byToken_(q.tok); if (!u) return { ok: false, code: 'auth' };
  if (q.ping) { u.o['마지막접속'] = now_(); writeRow_(SHEET_USERS, U, u.row, u.o); }
  var code = String(u.o['크루'] || ''); if (!code) return { ok: true, crew: null, me: pub_(u.o), freeze: +u.o['불씨'] || 0 };
  var c = findCrew_(code); if (!c) return { ok: true, crew: null, me: pub_(u.o) };
  var feed = readAll_(SHEET_FEED, F).filter(function (r) { return String(r.o['크루']) === code; }).slice(-40).reverse()
    .map(function (r) { return { t: r.o['시간'], id: String(r.o['아이디']), name: r.o['이름'], type: r.o['종류'], d: parse_(r.o['내용']) || {} }; });
  return { ok: true, me: pub_(u.o), freeze: +u.o['불씨'] || 0,
    crew: { code: code, name: c.o['이름'], owner: c.o['만든이'], boss: bossOf_(c), members: members_(code).map(function (r) { return pub_(r.o); }), feed: feed } };
};
// 응원 / 불씨 나눠 주기 / 도전장
API.poke = function (q) {
  var u = byToken_(q.tok); if (!u) return { ok: false, code: 'auth' };
  var to = findUser_('아이디', String(q.to || '').toLowerCase());
  if (!to || !u.o['크루'] || String(to.o['크루']) !== String(u.o['크루']) || to.row === u.row) return { ok: false, code: 'nouser' };
  var kind = q.kind, code = String(u.o['크루']);
  if (kind === 'cheer') feed_(code, u.o, 'cheer', { to: to.o['아이디'], toName: to.o['이름'], emo: String(q.emo || '👏').slice(0, 4) });
  else if (kind === 'ember') {
    var td = today_(), sent = readAll_(SHEET_FEED, F).some(function (r) { return r.o['종류'] === 'ember' && String(r.o['아이디']) === String(u.o['아이디']) && String(r.o['시간']).slice(0, 10) === td; });
    if (sent) return { ok: false, code: 'once' };
    to.o['불씨'] = Math.min(3, (+to.o['불씨'] || 0) + 1); writeRow_(SHEET_USERS, U, to.row, to.o);
    feed_(code, u.o, 'ember', { to: to.o['아이디'], toName: to.o['이름'] });
  } else if (kind === 'duel') {
    feed_(code, u.o, 'duel', { to: to.o['아이디'], toName: to.o['이름'], lang: q.lang, day: q.day, stage: q.stage, score: +q.score || 0, seed: +q.seed || 1 });
  } else if (kind === 'duelResult') {
    feed_(code, u.o, 'duelResult', { to: to.o['아이디'], toName: to.o['이름'], score: +q.score || 0, their: +q.their || 0, win: !!q.win });
  } else return { ok: false, code: 'kind' };
  return { ok: true };
};

// ---------- 관리자 ----------
function admin_(q) {
  var h = PropertiesService.getScriptProperties().getProperty('ADMIN_PW');
  return h && hash_(String(q.apw || ''), 'admin') === h;
}
API.adminList = function (q) {
  if (!PropertiesService.getScriptProperties().getProperty('ADMIN_PW')) return { ok: false, code: 'nosetup' };
  if (!admin_(q)) return { ok: false, code: 'admin' };
  return { ok: true, users: readAll_(SHEET_USERS, U).map(function (r) {
    return { id: String(r.o['아이디']), name: r.o['이름'], status: r.o['상태'], applied: r.o['신청일'], approved: r.o['승인일'], note: r.o['가입 한마디'], crew: r.o['크루'], xp: +r.o['총XP'] || 0, last: r.o['마지막접속'] };
  }) };
};
API.adminSet = function (q) {
  if (!admin_(q)) return { ok: false, code: 'admin' };
  var u = findUser_('아이디', q.id); if (!u) return { ok: false, code: 'nouser' };
  var st = { approve: ST.OK, reject: ST.NO, wait: ST.WAIT }[q.status]; if (!st) return { ok: false, code: 'status' };
  u.o['상태'] = st; if (st === ST.OK && !u.o['승인일']) u.o['승인일'] = now_();
  if (st !== ST.OK) u.o['표'] = '';
  writeRow_(SHEET_USERS, U, u.row, u.o);
  return API.adminList(q);
};
API.adminResetPw = function (q) {
  if (!admin_(q)) return { ok: false, code: 'admin' };
  var u = findUser_('아이디', q.id); if (!u) return { ok: false, code: 'nouser' };
  var pw = String(q.pw || ''); if (pw.length < 4) return { ok: false, code: 'pw' };
  u.o['소금'] = Utilities.getUuid().slice(0, 8); u.o['비번해시'] = hash_(pw, u.o['소금']); u.o['표'] = '';
  writeRow_(SHEET_USERS, U, u.row, u.o);
  return { ok: true };
};
