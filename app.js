/* Deutschtraum — statik uygulama. İçerik data.js içindeki window.DA nesnesinden gelir. */
{
const DA = window.DA;
const LEVELS = ['A1', 'A2', 'B1'];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const view = $('#view');

/* ---------- kalıcı durum ---------- */
const KEY = 'deutschakademie:v2';
const DEF = { level: 'A1', done: {}, xp: 0, streak: 0, last: '', srs: {}, best: {}, rate: 0.9 };
let S;
try { S = Object.assign({}, DEF, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = Object.assign({}, DEF); }
if (!LEVELS.includes(S.level)) S.level = 'A1';
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const today = () => new Date().toISOString().slice(0, 10);
function touchStreak() {
  const t = today();
  if (S.last === t) return;
  const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
  S.streak = S.last === y ? S.streak + 1 : 1;
  S.last = t;
}
let xpFired = false, sfxLock = false;
function addXP(n, msg) {
  xpFired = true; if (n >= 20) { SFX.play('win'); confetti(); } else if (!sfxLock) SFX.play('correct');
  touchStreak();
  S.xp += n; save(); hud();
  toast((msg ? msg + ' · ' : '') + '+' + n + ' XP');
}
let toastT;
function toast(t) {
  const el = $('#toast'); el.textContent = t; el.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2200);
}
function hud() {
  const lastOk = S.last === today() || S.last === new Date(Date.now() - 864e5).toISOString().slice(0, 10);
  $('#hStreak').textContent = lastOk ? S.streak : 0;
  $('#hXp').textContent = S.xp;
  const i = LEVELS.indexOf(S.level);
  const bw = ($('#lvl button') || {}).offsetWidth || 52; $('#lvl i').style.width = bw + 'px'; $('#lvl i').style.transform = 'translateX(' + i * bw + 'px)';
  $$('#lvl button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === S.level));
}

/* ---------- ses efektleri (Web Audio, dosya yok) ---------- */
const SFX = (() => {
  let ac = null, on = true;
  try { on = localStorage.getItem('dt-sfx') !== '0'; } catch (e) {}
  const ctx = () => { if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } } if (ac.state === 'suspended') ac.resume().catch(() => {}); return ac; };
  const tone = (f, t, d, type, g, f2) => { const a = ctx(); if (!a) return; const o = a.createOscillator(), v = a.createGain(), t0 = a.currentTime + t; o.type = type || 'sine'; o.frequency.setValueAtTime(f, t0); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + d); v.gain.setValueAtTime(0.0001, t0); v.gain.exponentialRampToValueAtTime(g, t0 + 0.012); v.gain.exponentialRampToValueAtTime(0.0001, t0 + d); o.connect(v).connect(a.destination); o.start(t0); o.stop(t0 + d + 0.05); };
  const noise = (t, d, g, f1, f2, q) => { const a = ctx(); if (!a) return; const n = Math.floor(a.sampleRate * d), b = a.createBuffer(1, n, a.sampleRate), ch = b.getChannelData(0); for (let i = 0; i < n; i++) ch[i] = Math.random() * 2 - 1; const s = a.createBufferSource(); s.buffer = b; const fl = a.createBiquadFilter(); fl.type = 'bandpass'; fl.Q.value = q || 1.2; const t0 = a.currentTime + t; fl.frequency.setValueAtTime(f1, t0); fl.frequency.exponentialRampToValueAtTime(f2, t0 + d); const v = a.createGain(); v.gain.setValueAtTime(0.0001, t0); v.gain.exponentialRampToValueAtTime(g, t0 + d * 0.35); v.gain.exponentialRampToValueAtTime(0.0001, t0 + d); s.connect(fl).connect(v).connect(a.destination); s.start(t0); s.stop(t0 + d + 0.05); };
  const P = {
    whoosh: () => { noise(0, 0.42, 0.09, 380, 2600, 0.9); tone(523, 0.16, 0.5, 'sine', 0.025); tone(784, 0.22, 0.6, 'sine', 0.02); },
    back: () => { noise(0, 0.38, 0.08, 2400, 420, 0.9); tone(659, 0.14, 0.45, 'sine', 0.022); },
    correct: () => { tone(880, 0, 0.25, 'sine', 0.07); tone(1318.5, 0.09, 0.45, 'sine', 0.06); tone(1760, 0.09, 0.3, 'triangle', 0.012); },
    wrong: () => { tone(233, 0, 0.26, 'triangle', 0.07, 174); tone(185, 0.07, 0.3, 'sine', 0.04, 150); },
    flip: () => { noise(0, 0.11, 0.07, 1800, 5200, 0.7); },
    tick: () => { tone(1250, 0, 0.05, 'sine', 0.03); },
    win: () => { [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.09, 0.7, 'sine', 0.06)); tone(1567.98, 0.36, 0.9, 'triangle', 0.018); noise(0.3, 0.6, 0.02, 4000, 9000, 0.6); }
  };
  return {
    play(k) { if (!on || document.hidden || !P[k]) return; try { P[k](); } catch (e) {} },
    get on() { return on; },
    set(v) { on = v; try { localStorage.setItem('dt-sfx', v ? '1' : '0'); } catch (e) {} }
  };
})();
function sfxUI() { const b = $('#sfxBtn'); if (!b) return; b.setAttribute('aria-pressed', SFX.on); b.title = SFX.on ? 'Ses efektleri açık' : 'Ses efektleri kapalı'; b.classList.toggle('off', !SFX.on); }
function confetti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = document.createElement('div'); box.className = 'confetti'; box.setAttribute('aria-hidden', 'true');
  const C = ['#EBD3AE', '#D9B58C', '#C9A27A', '#B23B4F', '#F6ECDF', '#7FD8A6'];
  for (let i = 0; i < 42; i++) { const p = document.createElement('i'); p.style.cssText = '--x:' + (Math.random() * 100) + 'vw;--dx:' + (Math.random() * 160 - 80) + 'px;--r:' + (Math.random() * 720 - 360) + 'deg;--d:' + (Math.random() * 0.35) + 's;--t:' + (1.4 + Math.random() * 0.9) + 's;background:' + C[i % C.length] + ';width:' + (6 + Math.random() * 6) + 'px;height:' + (8 + Math.random() * 8) + 'px'; box.appendChild(p); }
  document.body.appendChild(box); setTimeout(() => box.remove(), 2600);
}

/* ---------- ses ---------- */
let voice = null;
function pickVoice() {
  try {
    const vs = speechSynthesis.getVoices().filter(v => /^de/i.test(v.lang));
    voice = vs.find(v => /Google|Anna|Helena|Katja|Hedda|Markus/i.test(v.name)) || vs[0] || null;
  } catch (e) {}
}
try { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; } catch (e) {}
let speakingBtn = null;
const SPK = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/></svg>';
const WAVE = '<span class="wave" aria-hidden="true"><i></i><i></i><i></i></span>';
function stopBtn() { if (speakingBtn) { speakingBtn.classList.remove('on'); speakingBtn.innerHTML = SPK; speakingBtn = null; } }
function speak(text, btn) {
  if (!('speechSynthesis' in window)) { toast('Tarayıcınız sesli okumayı desteklemiyor'); return; }
  try {
    speechSynthesis.cancel(); stopBtn();
    const u = new SpeechSynthesisUtterance(String(text).replace(/[·/]/g, ', '));
    u.lang = 'de-DE'; u.rate = S.rate; if (voice) u.voice = voice;
    if (btn) { speakingBtn = btn; btn.classList.add('on'); btn.innerHTML = WAVE; }
    u.onend = u.onerror = () => { if (speakingBtn === btn) stopBtn(); };
    speechSynthesis.speak(u);
  } catch (e) { stopBtn(); }
}
const sayBtn = (text, cls = '') => '<button class="icon ' + cls + '" data-say="' + esc(text) + '" aria-label="Dinle: ' + esc(text) + '">' + SPK + '</button>';

/* ---------- yardımcılar ---------- */
const L = () => DA.levels[S.level];
const ukey = (lv, u) => lv.toLowerCase() + '-' + u.num;
const unitsOf = lv => DA.levels[lv].units;
const doneCount = lv => unitsOf(lv).filter(u => S.done[ukey(lv, u)]).length;
const nextUnit = lv => unitsOf(lv).find(u => !S.done[ukey(lv, u)]) || unitsOf(lv)[unitsOf(lv).length - 1];
const artCls = a => (a === 'der' || a === 'die' || a === 'das') ? a : '';
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const stageName = s => s.replace(/^\d+\.\s*/, '').replace(/\s*\(.*\)$/, '');
const groupBy = (arr, f) => arr.reduce((m, x) => { const k = f(x); (m[k] = m[k] || []).push(x); return m; }, {});
const DXU = window.DXU || {}, DXG = window.DXG || { start: null, grammar: [] };
/* ünite kelimelerini kelime kartı biçimine çevir */
function unitVocab(lv) {
  const out = [];
  unitsOf(lv).forEach(u => {
    const x = DXU[ukey(lv, u)]; if (!x || !x.v) return;
    x.v.forEach((w, i) => out.push({ id: 'u-' + ukey(lv, u) + '-' + i, article: w[0], word: w[1], plural: w[2] && w[2] !== '—' ? w[2] : '', tr: w[3], exampleDe: '', exampleTr: '', category: 'Ünite ' + u.num, clue: '' }));
  });
  return out;
}
const allVocab = lv => DA.levels[lv].vocab.concat(unitVocab(lv));
const TOTALS = {
  units: LEVELS.reduce((n, l) => n + unitsOf(l).length, 0),
  vocab: LEVELS.reduce((n, l) => n + allVocab(l).length, 0),
  quiz: LEVELS.reduce((n, l) => n + DA.levels[l].quiz.length, 0),
  videos: LEVELS.reduce((n, l) => n + DA.levels[l].videos.length, 0),
  dialogues: LEVELS.reduce((n, l) => n + DA.levels[l].dialogues.length, 0),
  phrases: LEVELS.reduce((n, l) => n + DA.levels[l].phrases.length, 0),
  practice: LEVELS.reduce((n, l) => n + DA.levels[l].quiz.length + DA.levels[l].satzbau.length + DA.levels[l].listening.length, 0)
};
const LV_INFO = {
  A1: { tag: 'Başlangıç', desc: 'Alfabeden Perfekt’e: kendinizi tanıtın, alışveriş yapın, yol ve saat sorun.' },
  A2: { tag: 'Temel', desc: 'Yan cümleler, sıfat çekimi ve Konjunktiv II ile daha uzun ve daha kibar konuşun.' },
  B1: { tag: 'Orta', desc: 'İş hayatı, resmi işlemler ve sınav: Almanya’da günlük hayatı kendi dilinizle yönetin.' }
};
const NAV = [
  ['baslangic', 'Başlangıç'], ['a1-rehber.html', 'A1 Rehberi'], ['mufredat', 'Müfredat'], ['temeller', 'Temeller'], ['kelimeler', 'Kelimeler'], ['alistirma', 'Alıştırma'],
  ['diyalog', 'Konuşma'], ['dilbilgisi', 'Dilbilgisi'], ['videolar', 'Videolar'], ['sinav', 'Sınav']
];

function head(eyebrow, title, lead, right = '') {
  return '<section class="wrap" style="padding-top:clamp(48px,7vw,96px)"><div style="display:flex;flex-wrap:wrap;gap:28px;align-items:flex-end;justify-content:space-between">' +
    '<div style="max-width:780px"><div class="eyebrow u">' + eyebrow + '</div><h1 class="h2 u" style="margin-top:16px;animation-delay:.08s">' + title + '</h1>' +
    (lead ? '<p class="lead u" style="margin:20px 0 0;animation-delay:.16s">' + lead + '</p>' : '') + '</div>' + right + '</div></section>';
}
const tabs = (items, cur, act) => '<div class="tabs" role="tablist">' + items.map(([k, t]) => '<button role="tab" aria-selected="' + (k === cur) + '" data-a="' + act + '" data-v="' + k + '">' + t + '</button>').join('') + '</div>';
const quizOpt = (text, i, cls, dis) => '<button class="opt ' + (cls || '') + '" data-a="pick" data-i="' + i + '"' + (dis ? ' disabled' : '') + '><b>' + 'ABCD'[i] + '</b><span>' + esc(text) + '</span></button>';

/* ---------- reveal & spotlight ---------- */
let io = null;
function reveal() {
  if (io) io.disconnect();
  if (!('IntersectionObserver' in window)) { $$('.rv').forEach(e => e.classList.add('in')); return; }
  io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.grid', view).forEach(g => [...g.children].forEach((c, i) => { if (c.classList.contains('rv') && !c.style.getPropertyValue('--d')) c.style.setProperty('--d', (i % 6 * 0.07) + 's'); }));
  $$('.rv', view).forEach(e => io.observe(e));
  countUp();
}
/* sayı sayacı: .cnt[data-n] ilk göründüğünde 0'dan değerine */
let cio = null;
function countUp() {
  if (cio) cio.disconnect();
  const els = $$('.cnt[data-n]', view); if (!els.length) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const run = el => { const n = +el.dataset.n; if (reduce || !n) { el.textContent = n.toLocaleString('tr-TR'); return; } const t0 = performance.now(); const step = t => { const k = Math.min(1, (t - t0) / 800), v = Math.round(n * (1 - Math.pow(1 - k, 3))); el.textContent = v.toLocaleString('tr-TR'); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); };
  if (!('IntersectionObserver' in window)) { els.forEach(run); return; }
  cio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { run(e.target); cio.unobserve(e.target); } }), { threshold: .4 });
  els.forEach(e => cio.observe(e));
}
document.addEventListener('pointermove', e => {
  const c = e.target.closest && e.target.closest('.spot'); if (!c) return;
  const r = c.getBoundingClientRect();
  c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px');
});
const topBar = $('header.top');
const onScroll = () => { const h = document.documentElement; const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight); $('#bar').style.transform = 'scaleX(' + p.toFixed(4) + ')'; if (topBar) topBar.classList.toggle('scrolled', h.scrollTop > 8); };
addEventListener('scroll', onScroll, { passive: true });

/* ---------- yönlendirme ---------- */
let H = {}; // aktif sayfanın eylemleri
let current = '';
function go(name) { if (location.hash.slice(1) === name) route(); else location.hash = name; }
function route() {
  const h = (location.hash || '#ana-sayfa').slice(1) || 'ana-sayfa';
  let fn = PAGES[h], arg = null;
  const m = h.match(/^unite-(a1|a2|b1)-(\d\d)$/);
  if (m) { fn = PAGES.unite; arg = { lv: m[1].toUpperCase(), num: m[2] }; }
  if (!fn) fn = PAGES['ana-sayfa'];
  try { speechSynthesis.cancel(); } catch (e) {}
  stopBtn();
  $$('.modal').forEach(m => m.remove());
  const swap = () => {
    H = {};
    view.classList.remove('out');
    view.style.animation = 'none'; void view.offsetWidth; view.style.animation = '';
    fn(arg);
    $$('#nav a, #sheetNav a').forEach(a => a.classList.toggle('on', h === a.getAttribute('href').slice(1) || (h.startsWith('unite-') && a.getAttribute('href') === '#mufredat')));
    window.scrollTo({ top: 0, behavior: 'instant' });
    reveal(); onScroll();
    document.title = (TITLES[fn.name] || 'Deutschtraum');
  };
  const reduceM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const uIdx = k => { const mm = (k || '').match(/^unite-(a1|a2|b1)-(\d\d)$/); return mm ? LEVELS.indexOf(mm[1].toUpperCase()) * 100 + +mm[2] : -1; };
  const fromU = uIdx(current), toU = uIdx(h), de0 = document.documentElement;
  de0.classList.remove('ut-next', 'ut-prev');
  if (current && toU >= 0) { if (fromU >= 0 && toU !== fromU) { de0.classList.add(toU > fromU ? 'ut-next' : 'ut-prev'); SFX.play(toU > fromU ? 'whoosh' : 'back'); } else if (fromU < 0) { de0.classList.add('ut-next'); SFX.play('whoosh'); } }
  if (current && document.startViewTransition && !reduceM) { try { const de = document.documentElement; de.classList.add('vt'); const vt = document.startViewTransition(swap); vt.finished.finally(() => de.classList.remove('vt', 'ut-next', 'ut-prev')); } catch (e) { document.documentElement.classList.remove('vt'); swap(); } }
  else if (current && !reduceM) { view.classList.add('out'); setTimeout(() => { swap(); setTimeout(() => de0.classList.remove('ut-next', 'ut-prev'), 700); }, 220); } else swap();
  current = h;
}
const TITLES = {};
function render(html) { view.innerHTML = html; }

/* ---------- genel tıklama yönetimi ---------- */
document.addEventListener('click', e => {
  const s = e.target.closest('[data-say]');
  if (s) { e.preventDefault(); if (s.classList.contains('on')) { speechSynthesis.cancel(); stopBtn(); } else speak(s.dataset.say, s.classList.contains('icon') ? s : null); return; }
  const lv = e.target.closest('#lvl button');
  if (lv) { setLevel(lv.dataset.l); return; }
  if (e.target.closest('#sfxBtn')) { SFX.set(!SFX.on); sfxUI(); if (SFX.on) SFX.play('tick'); return; }
  const a = e.target.closest('[data-a]');
  if (a && H[a.dataset.a]) {
    e.preventDefault(); const act = a.dataset.a, di = a.dataset.i;
    xpFired = false; sfxLock = act === 'pick';
    H[act](a.dataset, a, e);
    sfxLock = false;
    if (act === 'pick') { const el = document.querySelector('.opt[data-i="' + di + '"]'); if (el && el.classList.contains('ok')) SFX.play('correct'); else if (el && el.classList.contains('bad')) SFX.play('wrong'); }
    else if (act === 'gpick' || act === 'scheck') { if (!xpFired) SFX.play('wrong'); }
    else if (act === 'cflip' || act === 'deck') SFX.play('flip');
    else if (/^(qnext|tnext|gnext|snext|lnext|enext|eprev|rate|deckstep)$/.test(act)) SFX.play('tick');
  }
});
function setLevel(l) {
  if (l === S.level) return;
  S.level = l; save(); hud();
  const h = location.hash.slice(1);
  if (h.startsWith('unite-')) go('mufredat'); else route();
  toast(l + ' seviyesine geçildi');
}
const navHref = k => k.includes('.') ? k : '#' + k;
const navHtml = NAV.map(([k, t]) => '<a href="' + navHref(k) + '">' + t + '</a>').join('');
$('#nav').innerHTML = navHtml;
sfxUI();
$('#sheetNav').innerHTML = '<a href="#ana-sayfa">Ana sayfa</a>' + NAV.map(([k, t], i) => '<a href="' + navHref(k) + '" style="transition-delay:' + (0.05 * (i + 1)) + 's">' + t + '</a>').join('') + '<a href="#seviye-tespiti" style="transition-delay:.45s">Seviye tespiti</a>';
const sheet = $('#sheet');
const openSheet = o => { sheet.classList.toggle('open', o); sheet.setAttribute('aria-hidden', !o); document.body.style.overflow = o ? 'hidden' : ''; };
$('#burger').onclick = () => openSheet(true);
$('#sheetClose').onclick = () => openSheet(false);
$('#sheetNav').addEventListener('click', e => { if (e.target.closest('a')) openSheet(false); });
addEventListener('keydown', e => { if (e.key === 'Escape') { openSheet(false); const m = $('.modal'); if (m) m.remove(); } });

/* =====================================================================
   SAYFALAR
   ===================================================================== */
const PAGES = {};

/* ---------- ana sayfa ---------- */
PAGES['ana-sayfa'] = function home() {
  const lv = S.level;
  const nouns = DA.levels.A1.vocab.filter(v => artCls(v.article));
  const card = nouns[(new Date().getDate()) % nouns.length];
  const back = nouns[(new Date().getDate() + 7) % nouns.length], back2 = nouns[(new Date().getDate() + 13) % nouns.length];
  /* vizyon / misyon / hedef kaydırıcısı */
  const VM = [
    ['Vizyonumuz', 'Türkçe konuşan herkesin Almancayı bir engel olarak değil, yeni bir hayatın anahtarı olarak görmesi.'],
    ['Misyonumuz', 'Sıfırdan B1’e uzanan yolu ücretsiz, Türkçe ve adım adım sunmak: kuralı anlatmak, sesi duyurmak, pratiği her gün mümkün kılmak.'],
    ['A1 hedefi', 'Kendinizi tanıtmak, alışveriş yapmak, yol ve saat sormak; Almancayla ilk gerçek sohbetinizi kurmak.'],
    ['A2 hedefi', 'Geçmişi anlatmak, iş, sağlık ve günlük işler hakkında rahatça konuşup kısa mesajlar yazmak.'],
    ['B1 hedefi', 'Goethe B1 sınavına hazır olmak; işte, okulda ve resmi dairede kendi sesinizle var olmak.']
  ];
  const vmHtml = '<div class="vm u" id="vm" role="region" aria-roledescription="kaydırıcı" aria-label="Vizyon, misyon ve hedefler" style="margin-top:34px;animation-delay:.55s">' +
    '<div class="vm-track">' + VM.map((v, i) => '<div class="vm-slide' + (i ? '' : ' on') + '" aria-hidden="' + (i ? 'true' : 'false') + '"><div class="vm-label"><span class="vm-dot"></span>' + v[0] + '</div><p>' + v[1] + '</p></div>').join('') + '</div>' +
    '<div class="vm-nav">' + VM.map((v, i) => '<button data-a="vmgo" data-i="' + i + '" aria-label="' + v[0] + '"' + (i ? '' : ' class="on"') + '><i></i></button>').join('') + '</div></div>';
  /* kart destesi: her kart çevrilebilir, yandakiler öne gelir */
  const deck = [card, back, back2];
  const order = [0, 1, 2];
  const faces = (c, label) => {
    const big = c.word.length > 7 ? 'clamp(36px,4.2vw,52px)' : 'clamp(46px,5.6vw,66px)';
    return '<div class="flip"><div class="face front"><div style="display:flex;justify-content:space-between;font-size:12px;color:var(--mute)"><span class="' + c.article + '">' + c.article.toUpperCase() + '</span><span>' + label + '</span></div>' +
      '<div class="serif" style="margin-top:auto;font-weight:300;font-size:' + big + ';line-height:1;letter-spacing:-.03em;overflow-wrap:anywhere"><span class="it ' + c.article + '">' + c.article + '</span><br>' + esc(c.word) + '</div>' +
      '<div style="margin-top:14px;font-size:15px;color:#D2BCAE">Çoğul: ' + esc(c.plural || '—') + '</div><div style="margin-top:22px;padding-top:14px;border-top:1px solid var(--line);font-size:13px;color:var(--mute)">Çevirmek için dokunun ↻</div></div>' +
      '<div class="face back"><div style="font-size:12px;letter-spacing:.1em;opacity:.7">TÜRKÇESİ</div><div class="serif" style="margin-top:auto;font-size:clamp(40px,5vw,60px);line-height:1">' + esc(c.tr.toLowerCase()) + '</div>' +
      (c.exampleDe ? '<div class="serif it" style="margin-top:18px;font-size:19px;line-height:1.4">„' + esc(c.exampleDe) + '“</div><div style="margin-top:6px;font-size:15px;opacity:.8">' + esc(c.exampleTr) + '</div>' : '') + '</div></div>';
  };
  const deckHtml = () => '<div class="u" style="flex:1 1 400px;animation-delay:.45s"><div class="deck" id="deck">' +
    deck.map((c, i) => '<button class="dk p' + order.indexOf(i) + '" data-a="deck" data-i="' + i + '" aria-label="Kart: ' + esc(c.article + ' ' + c.word) + '"><div class="flipbox fl" style="animation-delay:' + (i * 1.3) + 's">' + faces(c, i ? 'Kelime kartı · A1' : 'Günün kelimesi · A1') + '</div></button>').join('') +
    '</div><div class="deck-ctl"><button class="icon sm" data-a="deckstep" data-v="-1" aria-label="Önceki kart">←</button><span>Öne getirmek için yandaki kartlara, çevirmek için öndekine dokunun</span><button class="icon sm" data-a="deckstep" data-v="1" aria-label="Sonraki kart">→</button></div></div>';
  const marqueeWords = nouns.slice(0, 14).map(v => '<span style="display:inline-flex;align-items:baseline;gap:10px;padding:0 30px;font:300 30px var(--serif);white-space:nowrap"><span class="it ' + v.article + '">' + v.article + '</span>' + esc(v.word) + '<span style="font:14px var(--sans);color:var(--mute)">' + esc(v.tr.toLowerCase()) + '</span><span class="gl" style="margin-left:30px;font-size:16px">✦</span></span>').join('');
  const started = LEVELS.some(l => doneCount(l) > 0);
  const nu = nextUnit(lv);
  const hl = { sel: lv };
  const lvlPanel = l => {
    const us = unitsOf(l), groups = groupBy(us, u => u.stage);
    return '<div class="lvpanel" style="margin-top:56px;display:flex;flex-wrap:wrap;gap:56px;animation:fade .8s var(--ease) both">' +
      '<div style="flex:1 1 340px"><div class="serif" style="font-weight:300;font-size:clamp(140px,18vw,220px);line-height:.8;letter-spacing:-.05em"><span class="gold">' + l + '</span></div>' +
      '<div style="margin-top:26px;font-size:14px;color:var(--mute)">' + LV_INFO[l].tag + ' · ' + us.length + ' ünite · ' + DA.levels[l].vocab.length + ' kelime · ' + DA.levels[l].videos.length + ' video</div>' +
      '<p style="margin:12px 0 0;max-width:420px;font-size:19px;line-height:1.6;color:var(--ink2)">' + LV_INFO[l].desc + '</p>' +
      '<div style="margin-top:30px;display:flex;flex-wrap:wrap;gap:12px"><button class="btn" data-a="openlv" data-v="' + l + '">' + l + ' müfredatını aç <span class="ar">→</span></button></div></div>' +
      '<ol style="flex:1.4 1 520px;margin:0;padding:0;list-style:none;border-top:1px solid var(--line)">' +
      Object.keys(groups).map((g, gi) => '<li style="padding:22px 6px;border-bottom:1px solid var(--line);display:flex;gap:24px;animation:fade .7s ' + (0.1 + gi * 0.08) + 's var(--ease) both"><span class="serif it gl" style="font-size:22px;width:34px;flex:none">' + (gi + 1) + '</span><div><div style="font-size:18px">' + esc(stageName(g)) + '</div><div style="margin-top:4px;font-size:14px;color:var(--mute)">' + groups[g].map(u => esc(u.title.split(/[:(&—]/)[0].trim())).join(' · ') + '</div></div></li>').join('') + '</ol></div>';
  };
  render(
    '<div aria-hidden="true" style="position:absolute;top:-200px;right:-200px;width:820px;height:820px;border-radius:50%;background:radial-gradient(circle,rgba(201,162,122,.16),rgba(201,162,122,0) 65%);pointer-events:none"></div>' +
    '<section class="wrap" style="position:relative;padding-block:clamp(56px,8vw,96px) clamp(64px,9vw,120px);display:flex;flex-wrap:wrap;gap:clamp(40px,6vw,72px);align-items:center">' +
    '<div style="flex:1 1 520px">' +
    '<div class="u" style="display:inline-flex;align-items:center;gap:12px;padding:8px 16px 8px 12px;border-radius:999px;border:1px solid var(--line2);background:rgba(255,255,255,.03);font-size:13px;color:var(--ink2)"><span style="width:8px;height:8px;border-radius:50%;background:var(--gold);animation:pulse 2s infinite"></span>Türkçe konuşanlar için A1 → B1 Almanca akademisi</div>' +
    '<h1 class="h1" style="margin-top:32px"><span class="ln"><span style="animation-delay:.12s">Almancayı</span></span><span class="ln"><span style="animation-delay:.24s">sıfırdan</span></span><span class="ln"><span style="animation-delay:.36s" class="it"><span class="gold">B1’e</span> taşıyın.</span></span></h1>' +
    vmHtml +
    '<div class="u" style="margin-top:40px;display:flex;flex-wrap:wrap;gap:12px;animation-delay:.7s">' +
    (started ? '<a class="btn pri" href="#unite-' + ukey(lv, nu) + '">Kaldığın yerden devam et · ' + lv + ' ' + nu.num + ' <span class="ar">→</span></a>' : '<a class="btn pri" href="#unite-a1-01">Ünite 01 ile başla <span class="ar">→</span></a>') +
    '<a class="btn" href="#baslangic">Sıfırdan başlangıç rehberi</a><a class="btn" href="#seviye-tespiti" style="border-color:transparent">Seviye tespiti →</a></div>' +
    '<div class="u" style="margin-top:56px;display:flex;flex-wrap:wrap;gap:clamp(24px,4vw,48px);animation-delay:.85s">' +
    [[TOTALS.units, 'ünite'], [TOTALS.vocab, 'kelime kartı'], [TOTALS.practice, 'alıştırma'], [TOTALS.videos, 'video ders']].map(([n, t]) => '<div><div class="serif cnt" data-n="' + (+n || 0) + '" style="font-size:42px;font-weight:300;line-height:1">' + n + '</div><div style="margin-top:8px;font-size:13px;color:var(--mute)">' + t + '</div></div>').join('') + '</div></div>' +
    deckHtml() + '</section>' +
    '<div aria-label="Örnek kelimeler" style="border-block:1px solid var(--line);padding:24px 0;overflow:hidden"><div style="display:flex;width:max-content;animation:marq 52s linear infinite">' + marqueeWords + marqueeWords + '</div></div>' +
    '<section class="band wrap" id="seviyeler"><div class="rv" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:28px"><div><div class="eyebrow">Seviyeler</div><h2 class="h2" style="margin-top:16px">Üç seviye.<br><span class="it mute">Tek kesintisiz yol.</span></h2></div>' +
    '<div class="lvl" role="group" aria-label="Seviye önizle" id="homeLvl" style="padding:6px"><i style="top:6px;left:6px;width:76px;height:48px;transform:translateX(' + LEVELS.indexOf(lv) * 76 + 'px)"></i>' + LEVELS.map(l => '<button data-a="hl" data-v="' + l + '" aria-pressed="' + (l === lv) + '" style="width:76px;height:48px;font-size:20px">' + l + '</button>').join('') + '</div></div>' +
    '<div id="lvHost">' + lvlPanel(lv) + '</div></section>' +
    '<section style="background:var(--bg2);border-block:1px solid var(--line)"><div class="wrap band"><div class="eyebrow rv">Yöntem</div><h2 class="h2 rv" style="margin-top:16px;max-width:860px">Her ünite aynı ritimle akar: <span class="it mute">oku, dinle, uygula, kalıcılaştır.</span></h2>' +
    '<div class="grid g4" style="margin-top:64px">' + [['Kuralı Türkçe oku', 'Her konu, Türk öğrencinin tam takıldığı noktalara göre sade Türkçeyle anlatılır.'], ['Almanca dinle', 'Tablodaki her cümleyi dinleyin, durdurun ve yüksek sesle tekrar edin.'], ['Alıştırmayı çöz', 'Ünite sonu sorular anında, açıklamalı geri bildirim verir.'], ['Kartlarla kalıcılaştır', 'Aralıklı tekrar, kelimeyi unutmak üzereyken yeniden karşınıza çıkarır.']].map(([t, d], i) =>
      '<div class="rv" style="--d:' + (i * 0.1) + 's;border-top:1px solid rgba(235,211,174,.5);padding-top:28px"><div class="serif it" style="font-size:48px;font-weight:300;color:#5A3540;line-height:1">' + (i + 1) + '</div><h3 style="margin:14px 0 8px;font:500 20px var(--sans);letter-spacing:0">' + t + '</h3><p style="margin:0;font-size:15px;line-height:1.7;color:#D2BCAE">' + d + '</p></div>').join('') + '</div></div></section>' +
    '<section class="band wrap"><div class="eyebrow rv">Platform</div><h2 class="h2 rv" style="margin:16px 0 56px">Bir dil okulunun her köşesi,<br><span class="it mute">tek bir yerde.</span></h2><div class="grid g3">' +
    [['baslangic', 'Sıfırdan başlangıç', 'Almancaya hiç bilmeden başlayanlar için: ilk kelimeler, 8 haftalık A1 planı ve günlük çalışma rutini.'], ['a1-rehber.html', 'A1 Rehberi: A’dan Z’ye', 'Gündelik hayatın bütün soru-cevap kalıpları: 971 cümle ve kelime, Türkçe okunuşu ve sesli dinlemesiyle; kartlar ve test.'], ['dilbilgisi', 'Dilbilgisi rehberi', 'Artikel, zamir, fiil çekimi, edat, sıfat çekimi ve zaman tabloları; düzensiz fiil listesi. Hepsi tek sayfada.'], ['kelimeler', 'Kelime kartları', TOTALS.vocab + ' kelime; artikeli, çoğulu ve örnek cümlesiyle. Aralıklı tekrar ve artikel oyunu.'], ['alistirma', 'Alıştırma', 'Çoktan seçmeli test, cümle kurma ve dinleme: her seviyede yüzlerce soru.'], ['diyalog', 'Konuşma & Yaşam', TOTALS.dialogues + ' diyalog, ' + TOTALS.phrases + ' günlük kalıp, mektup şablonları ve Almanya’da yaşam rehberleri.'], ['temeller', 'Temeller', 'Alfabe, ses birleşimleri, sayılar, günler, aylar ve seviyeye göre telaffuz kuralları.'], ['videolar', 'Video dersler', TOTALS.videos + ' video, ünitelerle eşleşmiş ve kategorilere ayrılmış.'], ['sinav', 'Goethe sınav provası', 'Süreli Lesen ve Hören, Schreiben ve Sprechen görevleri, puan getiren kalıplar.']].map(([h, t, d], i) =>
      '<a class="card spot rv" style="--d:' + (i % 3 * 0.08) + 's" href="' + navHref(h) + '"><h3 class="h3" style="font-weight:400">' + t + '</h3><p style="margin:12px 0 28px;font-size:15px;line-height:1.7;color:#D2BCAE">' + d + '</p><span class="gl" style="font-size:14px">Aç →</span></a>').join('') + '</div></section>' +
    '<section style="position:relative;border-top:1px solid var(--line);overflow:hidden"><div aria-hidden="true" style="position:absolute;left:50%;top:50%;width:900px;height:500px;transform:translate(-50%,-50%);background:radial-gradient(ellipse,rgba(201,162,122,.18),rgba(201,162,122,0) 65%)"></div>' +
    '<div class="rv wrap" style="position:relative;max-width:1000px;padding-block:clamp(90px,12vw,150px);text-align:center"><div class="serif it mute" style="font-size:22px">Heute fängst du an.</div><h2 class="serif" style="margin-top:16px;font-weight:300;font-size:clamp(52px,8vw,92px);line-height:.98;letter-spacing:-.035em">Bugün <span class="gold it">başlıyorsunuz.</span></h2>' +
    '<a class="btn pri" style="margin-top:44px;min-height:58px;padding-inline:34px;font-size:17px" href="#unite-' + ukey(lv, nu) + '">İlk derse geç <span class="ar">→</span></a></div></section>'
  );
  const applyDeck = () => $$('#deck .dk').forEach(b => { const p = order.indexOf(+b.dataset.i); b.className = 'dk p' + p; if (p) b.querySelector('.flip').classList.remove('on'); });
  H.deck = d => { const i = +d.i; if (order[0] === i) { $('#deck .dk[data-i="' + i + '"] .flip').classList.toggle('on'); return; } while (order[0] !== i) order.push(order.shift()); applyDeck(); };
  H.deckstep = d => { if (+d.v > 0) order.push(order.shift()); else order.unshift(order.pop()); applyDeck(); };
  let vi = 0;
  const vmShow = n => { vi = (n + VM.length) % VM.length; $$('#vm .vm-slide').forEach((el, k) => { el.classList.toggle('on', k === vi); el.classList.toggle('past', k < vi); el.setAttribute('aria-hidden', k !== vi); }); $$('#vm .vm-nav button').forEach((b, k) => { b.classList.toggle('on', k === vi); }); };
  H.vmgo = d => { vmShow(+d.i); restartVm(); };
  let vmTimer = null;
  const restartVm = () => { clearInterval(vmTimer); if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; vmTimer = setInterval(() => { if (!$('#vm')) { clearInterval(vmTimer); return; } if (!$('#vm').matches(':hover')) vmShow(vi + 1); }, 5000); };
  restartVm();
  H.openlv = d => { S.level = d.v; save(); hud(); go('mufredat'); };
  H.hl = d => {
    if (hl.sel === d.v) return; hl.sel = d.v;
    $('#homeLvl i').style.transform = 'translateX(' + LEVELS.indexOf(d.v) * 76 + 'px)';
    $$('#homeLvl button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === d.v));
    $('#lvHost').innerHTML = lvlPanel(d.v);
  };
};
TITLES.home = 'Deutschtraum — Sıfırdan B1’e Almanca';

/* ---------- müfredat ---------- */
PAGES.mufredat = function curriculum() {
  const lv = S.level, us = unitsOf(lv), dc = doneCount(lv), groups = groupBy(us, u => u.stage);
  const nu = nextUnit(lv);
  render(
    head(lv + ' · ' + LV_INFO[lv].tag + ' müfredatı', 'Adım adım <span class="it gold">' + lv + '</span>', LV_INFO[lv].desc,
      '<div class="card u" style="flex:0 1 360px;animation-delay:.2s"><div style="display:flex;justify-content:space-between;font-size:14px;color:var(--mute)"><span>İlerleme</span><span>' + dc + ' / ' + us.length + ' ünite</span></div><div class="bar" style="margin:14px 0 20px"><i style="width:0" data-w="' + Math.round(dc / us.length * 100) + '%"></i></div><a class="btn pri" style="width:100%" href="#unite-' + ukey(lv, nu) + '">' + (dc ? 'Devam et' : 'Başla') + ' · Ünite ' + nu.num + ' <span class="ar">→</span></a></div>') +
    '<section class="wrap" style="padding-block:56px 110px">' +
    Object.keys(groups).map((g, gi) => '<div style="margin-top:' + (gi ? 64 : 24) + 'px"><div class="rv" style="display:flex;align-items:baseline;gap:16px;padding-bottom:18px;border-bottom:1px solid var(--line)"><span class="serif it gl" style="font-size:26px">' + (gi + 1) + '</span><h2 class="h3">' + esc(stageName(g)) + '</h2><span class="mute" style="font-size:14px;margin-left:auto">' + groups[g].length + ' ünite</span></div>' +
      '<div class="grid g3" style="margin-top:22px">' + groups[g].map((u, i) => {
        const d = S.done[ukey(lv, u)];
        return '<a class="card spot rv" style="--d:' + (i % 3 * 0.07) + 's;display:flex;flex-direction:column;gap:12px;min-height:210px' + (d ? ';border-color:rgba(127,216,166,.35)' : '') + '" href="#unite-' + ukey(lv, u) + '"><div style="display:flex;justify-content:space-between;align-items:center"><span class="serif it gl" style="font-size:30px;font-weight:300">' + u.num + '</span>' +
          (d ? '<span class="chip" style="border-color:rgba(127,216,166,.5);color:var(--ok)">✓ Tamamlandı</span>' : (u === nu ? '<span class="chip" style="border-color:rgba(235,211,174,.5);color:var(--gold)">Sıradaki</span>' : '')) + '</div>' +
          '<h3 style="font:500 19px/1.35 var(--sans);letter-spacing:0">' + esc(u.title) + '</h3><p style="margin:0;font-size:14px;line-height:1.6;color:var(--mute)">' + esc(u.subtitle) + '</p></a>';
      }).join('') + '</div></div>').join('') + '</section>'
  );
  requestAnimationFrame(() => setTimeout(() => $$('.bar i[data-w]').forEach(b => b.style.width = b.dataset.w), 300));
};
TITLES.curriculum = 'Müfredat — Deutschtraum';

/* ---------- ünite ---------- */
/* ---------- kademeli alıştırma motoru ----------
   Aşamalar kolaydan zora gider; her aşamada yardım azalır.
   type: 'mc' (çoktan seçmeli soru), 'pick' (seçmeli boşluk), 'bank' (kelime bankalı boşluk), 'type' (serbest yazım) */
const KS_META = {
  mc: { name: 'Isınma', sub: 'Çoktan seçmeli', help: 3, helpTxt: 'Bol yardım: 50/50 ve açıklama' },
  pick: { name: 'Seçmeli boşluk', sub: 'Üç seçenekten biri', help: 2, helpTxt: 'Türkçesi görünür, ipucu ve 50/50 var' },
  bank: { name: 'Kelime bankası', sub: 'Kelimeyi bankadan seç', help: 1, helpTxt: 'Türkçesi görünür, ipucu sorarsan puan azalır' },
  type: { name: 'Serbest yazım', sub: 'Kendin yaz', help: 0, helpTxt: 'Yardım yok; Türkçesini açarsan puan azalır' }
};
const ksNorm = x => String(x || '').trim().replace(/\s+/g, ' ').toLowerCase().replace(/ß/g, 'ss').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/[.!?,]+$/, '');
function clozeStages(cloze, mcQs) {
  const st = [];
  if (mcQs && mcQs.length) st.push({ type: 'mc', items: mcQs });
  if (cloze && cloze.length) {
    const sorted = cloze.slice().sort((a, b) => a[5] - b[5]);
    st.push({ type: 'pick', items: sorted.filter(c => c[5] <= 2) });
    st.push({ type: 'bank', items: sorted.filter(c => c[5] >= 2) });
    st.push({ type: 'type', items: sorted });
  }
  return st;
}
function stagedPractice(sel, stages, opts) {
  opts = opts || {};
  const key = opts.key || 'genel';
  const host = () => $(sel);
  if (!host() || !stages.length) return;
  const st = { s: 0, i: 0, res: [], used: {}, helped: false, fifty: null, showTr: false, hint: false, typed: '' };
  const bestKey = n => 'ks-' + key + '-' + n;
  const prep = () => {
    const g = stages[st.s];
    g.opts = g.items.map(it => g.type === 'mc' ? null : shuffle([it[1]].concat(it[2])));
    if (g.type === 'bank') g.bank = shuffle(g.items.map(it => it[1]).concat(g.items.slice(0, 3).map(it => it[2][0])));
  };
  const resetItem = () => { st.helped = false; st.fifty = null; st.showTr = false; st.hint = false; st.typed = ''; };
  const meter = n => '<span class="ks-meter" aria-label="Yardım düzeyi ' + n + '/3">' + [0, 1, 2].map(k => '<i class="' + (k < n ? 'on' : '') + '"></i>').join('') + '</span>';
  const tabsHtml = () => '<div class="ks-tabs" role="tablist" aria-label="Alıştırma aşamaları">' + stages.map((g, n) => {
    const m = KS_META[g.type], b = S.best[bestKey(n)];
    return '<button role="tab" aria-selected="' + (n === st.s) + '" data-a="ksgo" data-v="' + n + '" class="' + (n === st.s ? 'on' : '') + (b !== undefined ? ' done' : '') + '"><span class="n">' + (n + 1) + '</span><span class="t"><b>' + m.name + '</b><small>' + (b !== undefined ? '%' + Math.round(b * 100) + ' · ' : '') + m.sub + '</small></span>' + meter(m.help) + '</button>';
  }).join('') + '</div>';
  const sentence = (it, fill, state) => {
    const parts = esc(it[0]).split('___');
    return '<p class="ks-sent serif">' + parts[0] + (stages[st.s].type === 'type' && !state ? '<input class="ks-in" id="ksIn" autocomplete="off" autocapitalize="off" spellcheck="false" lang="de" aria-label="Boşluğa gelecek kelime" value="' + esc(st.typed) + '">' : '<span class="ks-blank ' + (state || '') + '">' + (fill ? esc(fill) : '&nbsp;') + '</span>') + (parts[1] || '') + '</p>';
  };
  const summary = () => {
    const g = stages[st.s], m = KS_META[g.type];
    const ok = st.res.filter(r => r.ok).length, pct = ok / g.items.length;
    const stars = pct >= .9 ? 3 : pct >= .7 ? 2 : pct > 0 ? 1 : 0;
    const prevBest = S.best[bestKey(st.s)];
    if (prevBest === undefined || pct > prevBest) { S.best[bestKey(st.s)] = pct; save(); }
    const last = st.s === stages.length - 1;
    if (last && pct >= .7 && opts.onMastered) opts.onMastered();
    return '<div class="ks-sum"><div class="ks-stars" aria-label="' + stars + ' yıldız">' + [0, 1, 2].map(k => '<span class="' + (k < stars ? 'on' : '') + '" style="animation-delay:' + (k * .15) + 's">★</span>').join('') + '</div>' +
      '<div class="serif" style="font-size:56px;font-weight:300;line-height:1"><span class="gold">' + ok + '</span> / ' + g.items.length + '</div>' +
      '<p class="lead" style="margin:12px auto 0;text-align:center">' + m.name + ' aşaması bitti. ' + (pct >= .9 ? 'Mükemmel, bir sonraki aşamaya hazırsın.' : pct >= .7 ? 'Güzel! Bir sonraki aşamada yardım azalacak.' : 'Bu aşamayı bir kez daha çözmek kalıcılığı artırır.') + '</p>' +
      (st.res.some(r => !r.ok) ? '<div class="ks-wrong"><div class="eyebrow" style="color:var(--mute)">Tekrar bakmaya değer</div>' + st.res.map((r, k) => r.ok ? '' : '<div class="ks-wl"><span class="serif">' + esc(r.full) + '</span>' + (r.tr ? '<small>' + esc(r.tr) + '</small>' : '') + '</div>').join('') + '</div>' : '') +
      '<div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin-top:24px"><button class="btn" data-a="ksredo">Bu aşamayı tekrar çöz</button>' +
      (!last ? '<button class="btn pri" data-a="ksgo" data-v="' + (st.s + 1) + '">' + (st.s + 2) + '. aşama: ' + KS_META[stages[st.s + 1].type].name + ' <span class="ar">→</span></button>' : (opts.finalBtn || '')) + '</div></div>';
  };
  const draw = () => {
    const g = stages[st.s], m = KS_META[g.type];
    st.type = g.type;
    let body;
    if (st.i >= g.items.length) body = summary();
    else {
      const it = g.items[st.i], r = st.res[st.i], answered = !!r;
      const head = '<div class="ks-head"><span class="mute" style="font-size:14px">' + (st.s + 1) + '. aşama · ' + m.name + ' · Soru ' + (st.i + 1) + ' / ' + g.items.length + '</span><div class="dots">' + g.items.map((x, k) => '<i class="' + (k < st.i ? (st.res[k] && st.res[k].ok ? 'ok' : 'bad') : k === st.i ? 'on' : '') + '"></i>').join('') + '</div></div>' +
        '<div class="ks-help mute">' + meter(m.help) + '<span>' + m.helpTxt + '</span></div>';
      if (g.type === 'mc') {
        const opt = it.options.map((o, k) => {
          const hidden = st.fifty !== null && st.fifty.includes(k);
          return hidden ? '' : quizOpt(o, k, answered ? (k === it.correctIndex ? 'ok' : k === r.pick ? 'bad' : '') : '', answered);
        }).join('');
        body = head + '<p style="margin:20px 0 18px;font-size:20px;line-height:1.5">' + esc(it.question) + '</p><div style="display:flex;flex-direction:column;gap:10px">' + opt + '</div>' +
          (!answered ? '<div class="ks-tools"><button class="btn sm" data-a="ksfifty"' + (st.fifty !== null || it.options.length < 3 ? ' disabled' : '') + '>50/50</button></div>' : '') +
          (answered ? '<div class="explain"><strong style="color:' + (r.ok ? 'var(--ok)' : 'var(--bad)') + '">' + (r.ok ? 'Doğru! ' : 'Tam olarak değil. ') + '</strong>' + esc(it.explanation || '') + '</div>' : '');
      } else {
        const opts2 = g.opts[st.i];
        const fill = answered ? (r.ok ? it[1] : r.given || '') : '';
        const sent = sentence(it, answered ? it[1] : '', answered ? (r.ok ? 'ok' : 'bad') : '');
        const trLine = (g.type !== 'type' || st.showTr || answered) ? '<div class="ks-tr">' + esc(it[4]) + '</div>' : '';
        let ctrl = '';
        if (!answered) {
          if (g.type === 'pick') ctrl = '<div class="ks-opts">' + opts2.map((o, k) => st.fifty !== null && st.fifty.includes(o) ? '' : '<button class="ks-chip" data-a="ksans" data-v="' + esc(o) + '">' + esc(o) + '</button>').join('') + '</div>';
          if (g.type === 'bank') ctrl = '<div class="ks-bank">' + g.bank.map((o, k) => '<button class="ks-chip' + (st.used[k] ? ' used' : '') + '" data-a="ksans" data-v="' + esc(o) + '" data-k="' + k + '"' + (st.used[k] ? ' disabled' : '') + '>' + esc(o) + '</button>').join('') + '</div>';
          if (g.type === 'type') ctrl = '<div class="ks-type"><div class="ks-umls">' + ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'].map(c => '<button class="ks-chip sm" data-a="ksuml" data-v="' + c + '" aria-label="' + c + ' ekle">' + c + '</button>').join('') + '</div><button class="btn pri sm" data-a="kscheck">Kontrol et</button></div>';
          const tools = [];
          if (g.type === 'pick') tools.push('<button class="btn sm" data-a="ksfifty"' + (st.fifty !== null ? ' disabled' : '') + '>50/50</button>');
          if (g.type === 'pick' || g.type === 'bank') tools.push('<button class="btn sm" data-a="kshint"' + (st.hint ? ' disabled' : '') + '>' + (g.type === 'bank' ? 'İpucu (puan azalır)' : 'İpucu') + '</button>');
          if (g.type === 'type' && !st.showTr) tools.push('<button class="btn sm" data-a="kstr">Türkçesini göster (puan azalır)</button>');
          ctrl += tools.length ? '<div class="ks-tools">' + tools.join('') + '</div>' : '';
          if (st.hint) ctrl += '<div class="ks-hint"><span class="gl">İpucu:</span> ' + esc(it[3]) + (g.type === 'bank' ? ' · İlk harf: <b>' + esc(it[1].charAt(0)) + '</b>' : '') + '</div>';
        }
        const fb = answered ? '<div class="explain"><strong style="color:' + (r.ok ? 'var(--ok)' : 'var(--bad)') + '">' + (r.ok ? (r.note ? 'Doğru, ama yazımı: ' : 'Doğru! ') : 'Doğrusu: ') + '</strong>' + (r.ok && !r.note ? esc(it[3]) : '<span class="serif" style="font-size:18px;color:var(--ink)">' + esc(it[1]) + '</span> · ' + esc(it[3])) + (r.given && !r.ok ? '<div class="mute" style="margin-top:6px;font-size:14px">Senin cevabın: ' + esc(r.given) + '</div>' : '') + '</div>' : '';
        body = head + sent + trLine + ctrl + fb;
      }
      if (answered) body += '<div style="margin-top:18px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">' + (g.type !== 'mc' ? sayBtn(it[0].replace('___', it[1]), 'sm') : '<span></span>') + '<button class="btn pri sm" data-a="ksnext">' + (st.i + 1 < g.items.length ? 'Sonraki' : 'Aşama sonucu') + ' <span class="ar">→</span></button></div>';
    }
    const h = host(); if (!h) return;
    h.innerHTML = tabsHtml() + '<div class="ks-card" id="ksCard">' + body + '</div>';
    const inp = $('#ksIn');
    if (inp) {
      inp.focus({ preventScroll: true });
      inp.addEventListener('input', e => { st.typed = e.target.value; });
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); H.kscheck(); } });
    }
  };
  const record = (ok, extra) => {
    const g = stages[st.s], it = g.items[st.i];
    const full = g.type === 'mc' ? it.question + ' → ' + it.options[it.correctIndex] : it[0].replace('___', it[1]);
    st.res[st.i] = Object.assign({ ok: ok, full: full, tr: g.type === 'mc' ? '' : it[4] }, extra || {});
    if (ok) {
      const base = [3, 4, 5, 6][['mc', 'pick', 'bank', 'type'].indexOf(g.type)];
      addXP(st.helped ? Math.max(1, Math.floor(base / 2)) : base);
    } else if (window.navigator.vibrate) { try { navigator.vibrate(40); } catch (e) {} }
    draw();
  };
  H.ksgo = d => { const n = +d.v; if (n < 0 || n >= stages.length) return; st.s = n; st.i = 0; st.res = []; st.used = {}; resetItem(); prep(); draw(); host().scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  H.ksredo = () => H.ksgo({ v: st.s });
  H.ksnext = () => { st.i++; resetItem(); draw(); };
  H.ksfifty = () => {
    const g = stages[st.s], it = g.items[st.i];
    if (g.type === 'mc') { const wrong = it.options.map((o, k) => k).filter(k => k !== it.correctIndex); st.fifty = shuffle(wrong).slice(0, Math.max(1, wrong.length - 1)); }
    else st.fifty = [shuffle(it[2])[0]];
    st.helped = true; draw();
  };
  H.kshint = () => { st.hint = true; if (stages[st.s].type === 'bank') st.helped = true; draw(); };
  H.kstr = () => { st.showTr = true; st.helped = true; draw(); };
  H.ksuml = d => { const inp = $('#ksIn'); if (!inp) return; const p = inp.selectionStart ?? inp.value.length; inp.value = inp.value.slice(0, p) + d.v + inp.value.slice(inp.selectionEnd ?? p); st.typed = inp.value; inp.focus(); inp.setSelectionRange(p + 1, p + 1); };
  H.pick = d => {
    const g = stages[st.s]; if (g.type !== 'mc' || st.res[st.i]) return;
    const k = +d.i; record(k === g.items[st.i].correctIndex, { pick: k });
  };
  H.ksans = d => {
    const g = stages[st.s], it = g.items[st.i]; if (st.res[st.i]) return;
    const ok = d.v === it[1];
    if (g.type === 'bank' && ok && d.k !== undefined) st.used[d.k] = true;
    record(ok, { given: d.v });
  };
  H.kscheck = () => {
    const g = stages[st.s], it = g.items[st.i]; if (st.res[st.i] || g.type !== 'type') return;
    const v = ($('#ksIn') || {}).value || st.typed;
    if (!v.trim()) { const c = $('#ksCard'); if (c) { c.classList.remove('shake'); void c.offsetWidth; c.classList.add('shake'); } return; }
    const exact = v.trim().replace(/[.!?]+$/, '') === it[1];
    const close = !exact && ksNorm(v) === ksNorm(it[1]);
    record(exact || close, { given: v.trim(), note: close });
  };
  prep(); draw();
}

PAGES.unite = function unit(arg) {
  const lv = arg.lv, us = unitsOf(lv), idx = us.findIndex(u => u.num === arg.num);
  if (idx < 0) { go('mufredat'); return; }
  if (S.level !== lv) { S.level = lv; save(); hud(); }
  const u = us[idx], key = ukey(lv, u), prev = us[idx - 1], next = us[idx + 1];
  const vids = DA.levels[lv].videos.filter(v => (u.linkedVideoNos || []).includes(v.no));
  const X = DXU[key] || null, XX = (window.DXX || {})[key] || null;
  const extraQs = X && X.q ? X.q.map(q => ({ question: q[0], options: q[1], correctIndex: q[2], explanation: q[3] })) : [];
  const Q = { i: 0, picks: [], qs: u.questions.concat(extraQs) };
  const lessonHtml = X && X.l ? '<div class="card u" style="animation-delay:.22s;background:var(--bg2)"><div class="eyebrow">Adım adım konu anlatımı</div><ol style="margin:18px 0 0;padding:0;list-style:none;display:flex;flex-direction:column;gap:26px">' +
    X.l.map((p, i) => '<li style="display:flex;gap:18px"><span class="serif it gl" style="font-size:30px;font-weight:300;line-height:1;width:28px;flex:none">' + (i + 1) + '</span><div><h3 style="font:500 19px/1.35 var(--sans);letter-spacing:0">' + esc(p[0]) + '</h3><p style="margin:8px 0 0;font-size:16.5px;line-height:1.75;color:var(--ink2)">' + esc(p[1]) + '</p></div></li>').join('') + '</ol></div>' : '';
  const examplesHtml = X && X.e ? '<div class="rv"><h2 class="h3" style="margin:20px 0 16px">Daha fazla <span class="it gl">örnek</span></h2><div class="grid g2" style="gap:12px">' +
    X.e.map(e => '<div style="display:flex;gap:14px;align-items:center;padding:16px 18px;border-radius:18px;border:1px solid var(--line);background:var(--card)">' + sayBtn(e[0], 'sm') + '<div><div class="serif" style="font-size:18px;line-height:1.4">' + esc(e[0]) + '</div>' + (e[2] ? '<div class="it gl" style="font-size:13.5px;margin-top:2px">[' + esc(e[2]) + ']</div>' : '') + '<div class="mute" style="font-size:14px">' + esc(e[1]) + '</div></div></div>').join('') + '</div></div>' : '';
  const mistakesHtml = X && X.m ? '<div class="rv"><h2 class="h3" style="margin:20px 0 16px">Türklerin sık yaptığı <span class="it gl">hatalar</span></h2><div style="display:flex;flex-direction:column;gap:12px">' +
    X.m.map(m => '<div class="card" style="padding:20px 24px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:14px 24px;align-items:start"><div><div style="font-size:12px;color:var(--bad)">✗ Yanlış</div><div class="serif" style="margin-top:4px;font-size:18px;text-decoration:line-through;text-decoration-color:rgba(255,138,128,.6);color:var(--mute)">' + esc(m[0]) + '</div></div><div><div style="font-size:12px;color:var(--ok)">✓ Doğru</div><div class="serif" style="margin-top:4px;font-size:18px">' + esc(m[1]) + '</div></div><div style="font-size:14.5px;line-height:1.6;color:var(--ink2)">' + esc(m[2]) + '</div></div>').join('') + '</div></div>' : '';
  const vocabHtml = X && X.v ? '<div class="rv"><div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:12px;margin:20px 0 16px"><h2 class="h3">Bu ünitenin <span class="it gl">kelimeleri</span></h2><a class="gl" href="#kelimeler" style="font-size:14px">Kelime kartlarında çalış →</a></div><div class="tbl"><table class="stack"><thead><tr><th>Kelime</th><th>Çoğul</th><th>Türkçe</th><th style="width:70px">Dinle</th></tr></thead><tbody>' +
    X.v.map(w => { const a = artCls(w[0]); return '<tr><td>' + (w[0] ? '<span class="it ' + a + '">' + esc(w[0]) + '</span> ' : '') + esc(w[1]) + '</td><td class="mute" style="font-size:15px">' + esc(w[2] || '') + '</td><td>' + esc(w[3]) + '</td><td class="act">' + sayBtn((w[0] ? w[0] + ' ' : '') + w[1].replace(/\s*\(.*?\)/g, '')) + '</td></tr>'; }).join('') + '</tbody></table></div></div>' : '';
  const extraHtml = XX ? (
    '<div class="grid g2 xg">' +
    (XX.c ? '<div class="card rv xcan"><div class="eyebrow">Bu ünitenin sonunda</div><ul>' + XX.c.map(c => '<li><span class="ck" aria-hidden="true">✓</span>' + esc(c) + '</li>').join('') + '</ul></div>' : '') +
    '<div style="display:flex;flex-direction:column;gap:24px">' +
    (XX.t ? '<div class="card rv xtip" style="--d:.06s"><div class="eyebrow"><span class="xi" aria-hidden="true">✦</span> Ezber hilesi</div><p>' + esc(XX.t) + '</p></div>' : '') +
    (XX.f ? '<div class="card rv xfact" style="--d:.12s"><div class="eyebrow"><span class="xi" aria-hidden="true">?</span> Biliyor muydun?</div><p>' + esc(XX.f) + '</p></div>' : '') +
    '</div></div>' +
    (XX.d ? '<div class="rv"><h2 class="h3" style="margin:20px 0 16px">Gerçek <span class="it gl">hayatta</span></h2><div class="card xdlg">' + XX.d.map((l, i) => '<div class="xl ' + (i % 2 ? 'r' : '') + '" style="--d:' + (i * 0.08) + 's"><span class="who">' + esc(l[0]) + '</span><div class="xb"><div class="xde">' + esc(l[1]) + ' ' + sayBtn(l[1], 'sm') + '</div><div class="it gl xok">' + esc(l[2]) + '</div><div class="mute xtr">' + esc(l[3]) + '</div></div></div>').join('') + '</div></div>' : '')
  ) : '';
  const railHtml = '<div class="urail u" style="animation-delay:.04s" aria-label="' + lv + ' ünite ilerlemesi">' + us.map((x, i) => '<a href="#unite-' + ukey(lv, x) + '" class="' + (i === idx ? 'on' : S.done[ukey(lv, x)] ? 'done' : '') + '" title="Ünite ' + x.num + ': ' + esc(x.title) + '" style="--i:' + i + '"></a>').join('') + '<span>' + u.num + ' / ' + us.length + '</span></div>';
  const quizHtml = () => {
    if (Q.i >= Q.qs.length) {
      const sc = Q.picks.filter((p, i) => p === Q.qs[i].correctIndex).length;
      return '<div style="text-align:center;padding:20px 0;animation:fade .6s var(--ease) both"><div class="serif" style="font-size:72px;font-weight:300;line-height:1;animation:pop .7s var(--ease) both"><span class="gold">' + sc + '</span> / ' + Q.qs.length + '</div><p class="lead" style="margin:16px auto 28px;text-align:center">' + (sc === Q.qs.length ? 'Kusursuz! Bu üniteyi tamamladınız.' : sc >= Q.qs.length / 2 ? 'İyi iş. Yanlışların açıklamalarına göz atıp üniteyi tamamlayabilirsiniz.' : 'Kural tablosunu bir kez daha okuyup tekrar deneyin.') + '</p><div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center"><button class="btn" data-a="qreset">Tekrar çöz</button>' + (S.done[key] ? '' : '<button class="btn pri" data-a="complete">Üniteyi tamamla</button>') + '</div></div>';
    }
    const q = Q.qs[Q.i], p = Q.picks[Q.i], answered = p !== undefined;
    return '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><span class="mute" style="font-size:14px">Soru ' + (Q.i + 1) + ' / ' + Q.qs.length + '</span><div class="dots">' + Q.qs.map((x, i) => '<i class="' + (i < Q.i ? (Q.picks[i] === x.correctIndex ? 'ok' : 'bad') : i === Q.i ? 'on' : '') + '"></i>').join('') + '</div></div>' +
      '<p style="margin:22px 0 20px;font-size:20px;line-height:1.5">' + esc(q.question) + '</p><div style="display:flex;flex-direction:column;gap:10px">' +
      q.options.map((o, i) => quizOpt(o, i, answered ? (i === q.correctIndex ? 'ok' : i === p ? 'bad' : '') : '', answered)).join('') + '</div>' +
      (answered ? '<div class="explain"><strong style="color:' + (p === q.correctIndex ? 'var(--ok)' : 'var(--bad)') + '">' + (p === q.correctIndex ? 'Doğru! ' : 'Tam olarak değil. ') + '</strong>' + esc(q.explanation) + '</div><div style="margin-top:18px;text-align:right"><button class="btn pri sm" data-a="qnext">' + (Q.i + 1 < Q.qs.length ? 'Sonraki soru' : 'Sonucu gör') + ' <span class="ar">→</span></button></div>' : '');
  };
  const drawQuiz = () => { $('#quizBox').innerHTML = quizHtml(); };
  render(
    '<div class="wrap uhead" style="padding-top:clamp(40px,6vw,72px)"><span class="ughost" aria-hidden="true">' + u.num + '</span>' + railHtml + '<nav aria-label="Konum" class="u" style="font-size:14px;color:var(--mute)"><a href="#mufredat">Müfredat</a> &nbsp;/&nbsp; ' + lv + ' &nbsp;/&nbsp; <span class="gl">Ünite ' + u.num + '</span> &nbsp;·&nbsp; ' + esc(stageName(u.stage)) + '</nav>' +
    '<h1 class="h2 u" style="margin-top:20px;max-width:1000px;animation-delay:.08s">' + esc(u.title) + '</h1><p class="lead u" style="margin:20px 0 0;max-width:760px;animation-delay:.16s">' + esc(u.subtitle) + '</p>' +
    (S.done[key] ? '<div class="u" style="margin-top:20px;animation-delay:.2s"><span class="chip" style="border-color:rgba(127,216,166,.5);color:var(--ok)">✓ Bu üniteyi tamamladınız</span></div>' : '') + '</div>' +
    '<section class="wrap" style="padding-block:40px 110px"><div style="max-width:1080px;display:flex;flex-direction:column;gap:24px">' +
    lessonHtml + '<div class="card goldc u" style="animation-delay:.24s"><div class="eyebrow">Kural · özet</div><p style="margin:12px 0 0;font-size:18px;line-height:1.75;color:#EFE2D4">' + esc(u.rule) + '</p></div>' +
    '<div class="tbl rv"><table class="stack"><thead><tr>' + u.headers.map(h => '<th>' + esc(h) + '</th>').join('') + '<th style="width:70px">Dinle</th></tr></thead><tbody>' +
    u.rows.map(r => '<tr>' + r.cells.map(c => '<td>' + esc(c) + '</td>').join('') + '<td class="act">' + (r.speakText ? sayBtn(r.speakText, 'sm') : '') + '</td></tr>').join('') + '</tbody></table></div>' +
    '<div class="grid g2"><div class="card rv"><div style="display:flex;justify-content:space-between;align-items:flex-start;gap:14px"><div class="eyebrow" style="color:var(--mute)">Örnek cümle</div>' + sayBtn(u.exampleDe) + '</div><p class="serif" style="margin:10px 0 8px;font-weight:300;font-size:25px;line-height:1.4">„' + esc(u.exampleDe) + '“</p><p style="margin:0;color:var(--mute)">' + esc(u.exampleTr) + '</p></div>' +
    '<div class="card rv" style="--d:.08s;background:linear-gradient(160deg,var(--gold),var(--gold2));border:0;color:var(--goldink)"><div style="font-size:13px;opacity:.75">Aklında kalsın</div><p style="margin:12px 0 0;font-size:17px;line-height:1.7">' + esc(u.remember) + '</p></div></div>' +
    extraHtml + examplesHtml + mistakesHtml + vocabHtml +
    (vids.length ? '<div class="rv"><h2 class="h3" style="margin:20px 0 16px">Bu üniteyle ilgili <span class="it gl">videolar</span></h2><div class="grid g3">' + vids.map(videoCard).join('') + '</div></div>' : '') +
    '<div class="card rv" id="ksWrap" style="background:var(--bg2);margin-top:20px"><div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:10px"><h2 class="h3">Kademeli <span class="it gl">alıştırma</span></h2><span class="mute" style="font-size:14px">Kolaydan zora · yardım her aşamada azalır</span></div><div id="ksBox" style="margin-top:20px"></div></div>' +
    '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;margin-top:12px">' + (prev ? '<a class="btn" href="#unite-' + ukey(lv, prev) + '">← Ünite ' + prev.num + '</a>' : '<span></span>') +
    (next ? '<a class="btn pri" href="#unite-' + ukey(lv, next) + '">Ünite ' + next.num + ' · ' + esc(next.title.split(/[:(&—]/)[0].trim()) + ' <span class="ar">→</span></a>' : (lv !== 'B1' ? '<button class="btn pri" data-a="nextlv">' + LEVELS[LEVELS.indexOf(lv) + 1] + ' seviyesine geç <span class="ar">→</span></button>' : '<a class="btn pri" href="#sinav">Goethe B1 provasına gir <span class="ar">→</span></a>')) + '</div></div></section>'
  );
  const finalBtn = next ? '<a class="btn pri" href="#unite-' + ukey(lv, next) + '">Ünite ' + next.num + '’e geç <span class="ar">→</span></a>' : '<a class="btn pri" href="#mufredat">Müfredata dön <span class="ar">→</span></a>';
  stagedPractice('#ksBox', clozeStages((window.DXC || {})[key], Q.qs), { key: key, finalBtn: finalBtn, onMastered: () => { if (!S.done[key]) { S.done[key] = true; save(); addXP(20, 'Ünite ' + u.num + ' tamamlandı'); } } });
  H.complete = () => { S.done[key] = true; save(); addXP(20, 'Ünite ' + u.num + ' tamamlandı'); };
  H.nextlv = () => { const n = LEVELS[LEVELS.indexOf(lv) + 1]; S.level = n; save(); hud(); go('unite-' + n.toLowerCase() + '-01'); };
  bindVideos();
};
TITLES.unit = 'Ünite — Deutschtraum';

/* ---------- videolar ---------- */
function videoCard(v) {
  return '<button class="card spot lift" data-a="video" data-vid="' + esc(v.vid) + '" data-t="' + esc(v.title) + '" style="text-align:left;cursor:pointer;display:flex;flex-direction:column;gap:14px;min-height:170px"><div style="display:flex;justify-content:space-between;align-items:center;width:100%"><span class="serif it gl" style="font-size:24px">' + String(v.no).padStart(2, '0') + '</span><span style="width:44px;height:44px;border-radius:50%;border:1px solid rgba(235,211,174,.5);display:grid;place-items:center;color:var(--gold)"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span></div><span style="font-size:16px;line-height:1.45">' + esc(v.title) + '</span><span class="mute" style="font-size:13px;margin-top:auto">' + esc(v.category) + '</span></button>';
}
const framed = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();
function bindVideos() {
  H.video = d => {
    const url = 'https://www.youtube.com/watch?v=' + encodeURIComponent(d.vid);
    const m = document.createElement('div'); m.className = 'modal'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-label', d.t);
    m.innerHTML = '<div class="box">' + (framed ? '<div style="padding:36px"><div class="eyebrow">Video</div><h3 class="h3" style="margin:12px 0 14px">' + esc(d.t) + '</h3><p class="mute" style="margin:0 0 24px">Bu önizlemede video gömülü oynatılamıyor; YouTube’da açın.</p>' : '<div class="ratio"><iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(d.vid) + '?autoplay=1&rel=0" title="' + esc(d.t) + '" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div><div style="padding:20px 24px;display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;align-items:center"><span style="font-size:16px">' + esc(d.t) + '</span>') +
      '<div style="display:flex;gap:10px"><a class="btn sm" href="' + url + '" target="_blank" rel="noopener">YouTube’da aç</a><button class="btn pri sm" data-close>Kapat</button></div></div></div>';
    m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-close]')) m.remove(); });
    document.body.appendChild(m);
  };
}
PAGES.videolar = function videos() {
  const lv = S.level, vs = DA.levels[lv].videos, cats = ['Tümü', ...new Set(vs.map(v => v.category))];
  let cat = 'Tümü';
  const list = () => vs.filter(v => cat === 'Tümü' || v.category === cat).map(videoCard).join('');
  render(head(lv + ' · ' + vs.length + ' video', 'Video <span class="it gold">dersler</span>', 'Her video bir üniteyle eşleşir. Konuyu önce videodan dinleyin, sonra ünite sayfasında pekiştirin.') +
    '<section class="wrap" style="padding-block:36px 110px"><div class="chips u" style="animation-delay:.2s" id="vcats">' + cats.map(c => '<button class="chip" data-a="vcat" data-v="' + esc(c) + '" aria-pressed="' + (c === cat) + '">' + esc(c) + '</button>').join('') + '</div><div class="grid g3" id="vlist" style="margin-top:28px">' + list() + '</div></section>');
  H.vcat = d => { cat = d.v; $$('#vcats button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === cat)); const l = $('#vlist'); l.style.animation = 'none'; void l.offsetWidth; l.style.animation = 'fade .6s var(--ease) both'; l.innerHTML = list(); };
  bindVideos();
};
TITLES.videos = 'Videolar — Deutschtraum';

/* ---------- temeller ---------- */
PAGES.temeller = function basics() {
  const B = DA.basics, lv = S.level;
  const cell = (big, small, say, sub) => '<button class="card spot lift" data-say="' + esc(say) + '" style="text-align:left;cursor:pointer;padding:20px 22px;border-radius:20px;display:flex;flex-direction:column;gap:6px"><span class="serif" style="font-size:30px;font-weight:300;line-height:1.1">' + big + '</span><span style="font-size:14px;color:var(--gold)">' + esc(small) + '</span>' + (sub ? '<span class="mute" style="font-size:13px">' + esc(sub) + '</span>' : '') + '</button>';
  const sec = (t, sub, body, i) => '<div class="rv" style="--d:' + (i || 0) * 0.05 + 's;margin-top:64px"><div style="display:flex;flex-wrap:wrap;align-items:baseline;gap:14px;padding-bottom:16px;border-bottom:1px solid var(--line);margin-bottom:22px"><h2 class="h3">' + t + '</h2><span class="mute" style="font-size:14px">' + sub + '</span></div>' + body + '</div>';
  const ruleTbl = rows => '<div class="tbl"><table class="stack"><thead><tr><th>Kalıp</th><th>Kural</th><th>Örnek</th><th>Okunuş</th><th style="width:70px">Dinle</th></tr></thead><tbody>' + rows.map(r => '<tr><td>' + esc(r.pattern) + '</td><td style="font-size:15px;color:var(--ink2)">' + esc(r.ruleTr) + '</td><td>' + esc(r.exampleDe) + '<div class="mute" style="font-size:13px">' + esc(r.exampleTr) + '</div></td><td class="gl it">' + esc(r.exampleReading) + '</td><td class="act">' + sayBtn(r.exampleDe, 'sm') + '</td></tr>').join('') + '</tbody></table></div>';
  const bodies = {
    A1: sec('Alfabe', 'Harfe dokunun, okunuşunu dinleyin', '<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px">' + B.GERMAN_ALPHABET.map(a => cell(esc(a.upper) + ' <span class="mute">' + esc(a.lower) + '</span>', a.phoneticTr, a.upper + '. ' + a.exampleWord, a.exampleWord + ' · ' + a.exampleTr)).join('') + '</div>') +
      sec('Ses birleşimleri', 'Türkçeden farklı okunan harf grupları', '<div class="grid g4">' + B.SOUND_COMBOS.map(s => cell(esc(s.combo), '→ ' + s.soundTr, s.exampleDe, s.exampleDe + ' [' + s.exampleReading + '] · ' + s.exampleTr)).join('') + '</div>', 1) +
      sec('Sayılar', '0’dan başlayarak', '<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px">' + B.CORE_NUMBERS.map(n => cell(String(n.num), n.de, n.de, '[' + n.phoneticTr + ']')).join('') + '</div>', 2) +
      sec('Günler', 'Haftanın günleri', '<div class="grid g4">' + B.WEEKDAYS.map(w => cell(esc(w.de), w.tr, w.de, '[' + w.phoneticTr + ']')).join('') + '</div>', 3) +
      sec('Aylar', 'Yılın ayları', '<div class="grid g4">' + B.MONTHS_SEASONS.map(w => cell(esc(w.de), w.tr, w.de, '[' + w.phoneticTr + ']')).join('') + '</div>', 4),
    A2: sec('A2 telaffuz kuralları', 'Vurgu ve son ekler', ruleTbl(B.A2_PRONUNCIATION_RULES)) +
      sec('Sıra sayıları', 'Tarih söylerken: am ersten…', '<div class="grid g4">' + B.ORDINAL_NUMBERS.map(o => cell(o.num + '.', o.withAm, o.withAm, o.base + ' · [' + o.phoneticTr + ']' + (o.note ? ' · ' + o.note : ''))).join('') + '</div>', 1) +
      sec('Büyük sayılar & kesirler', '', '<div class="grid g4">' + B.LARGE_NUMBERS_AND_FRACTIONS.map(o => cell(esc(o.label), o.de, o.de, o.tr + ' · [' + o.phoneticTr + ']')).join('') + '</div>', 2) +
      sec('Zaman ifadeleri', '', '<div class="grid g3">' + B.A2_TIME_EXPRESSIONS.map(o => cell(esc(o.de), o.tr, o.example, '„' + o.example + '“')).join('') + '</div>', 3),
    B1: sec('B1 telaffuz kuralları', 'Ön ek vurguları ve ses olayları', ruleTbl(B.B1_PRONUNCIATION_RULES)) +
      sec('Modal parçacıklar', 'doch, mal, ja… konuşmayı doğal yapan küçük kelimeler', '<div class="grid g2">' + B.B1_MODAL_PARTICLES.map(m => '<div class="card"><div style="display:flex;justify-content:space-between;gap:12px"><span class="serif it gl" style="font-size:34px;font-weight:300">' + esc(m.particle) + '</span>' + sayBtn(m.exampleDe) + '</div><div style="margin-top:8px;font-weight:500">' + esc(m.meaningTr) + '</div><p class="mute" style="margin:6px 0 14px;font-size:15px">' + esc(m.usage) + '</p><div class="serif" style="font-size:19px">„' + esc(m.exampleDe) + '“</div><div class="mute" style="font-size:14px">' + esc(m.exampleTr) + '</div></div>').join('') + '</div>', 1) +
      sec('İstatistik ifadeleri', 'Grafik anlatırken', '<div class="grid g3">' + B.B1_STAT_EXPRESSIONS.map(o => cell(esc(o.label), o.de, o.de, o.tr)).join('') + '</div>', 2)
  };
  render(head('Temeller', 'Sağlam <span class="it gold">temeller</span>', 'Her karta dokunun ve Almanca okunuşunu dinleyin. Seviye değiştirdikçe o seviyenin telaffuz ve sayı konuları açılır.', tabs(LEVELS.map(l => [l, l + ' temelleri']), lv, 'blv')) +
    '<section class="wrap" id="bHost" style="padding-bottom:110px">' + bodies[lv] + '</section>');
  H.blv = d => { S.level = d.v; save(); hud(); route(); };
};
TITLES.basics = 'Temeller — Deutschtraum';

/* ---------- kelimeler ---------- */
const DAY = 864e5;
function srsDue(lv) {
  const now = Date.now(), vs = allVocab(lv);
  const due = vs.filter(v => S.srs[v.id] && S.srs[v.id].n <= now);
  const fresh = vs.filter(v => !S.srs[v.id]).slice(0, Math.max(0, 10 - due.length));
  return due.concat(fresh);
}
function srsRate(id, r) {
  const c = S.srs[id] || { reps: 0, iv: 0, ef: 2.5, n: 0 };
  if (r === 0) { c.reps = 0; c.iv = 0; c.ef = Math.max(1.3, c.ef - 0.2); c.n = Date.now() + 10 * 60e3; }
  else {
    c.reps++;
    c.iv = c.reps === 1 ? (r === 1 ? 1 : r === 2 ? 1 : 3) : c.reps === 2 ? (r === 1 ? 3 : r === 2 ? 6 : 8) : Math.round(c.iv * (r === 1 ? 1.2 : r === 2 ? c.ef : c.ef * 1.3));
    c.ef = Math.max(1.3, c.ef + (r === 1 ? -0.15 : r === 3 ? 0.15 : 0));
    c.n = Date.now() + c.iv * DAY;
  }
  S.srs[id] = c; save();
}
PAGES.kelimeler = function vocab() {
  const lv = S.level, V = allVocab(lv);
  let tab = 'kart';
  const learned = V.filter(v => S.srs[v.id] && S.srs[v.id].reps > 0).length;
  render(head(lv + ' · ' + V.length + ' kelime', 'Kelime <span class="it gold">kartları</span>', 'Kartı çevirin, ne kadar iyi bildiğinizi işaretleyin. Aralıklı tekrar, her kelimeyi unutmak üzereyken yeniden karşınıza çıkarır.',
    '<div class="u" style="animation-delay:.2s;min-width:240px"><div style="display:flex;justify-content:space-between;font-size:14px;color:var(--mute)"><span>Öğrenilen</span><span>' + learned + ' / ' + V.length + '</span></div><div class="bar" style="margin-top:10px"><i style="width:' + Math.round(learned / V.length * 100) + '%"></i></div></div>') +
    '<section class="wrap" style="padding-block:36px 110px"><div class="u" style="animation-delay:.25s">' + tabs([['kart', 'Kartlar'], ['oyun', 'Artikel oyunu'], ['liste', 'Kelime listesi']], tab, 'vtab') + '</div><div id="vHost" style="margin-top:36px"></div></section>');
  const host = () => $('#vHost');
  /* kartlar */
  let deck = srsDue(lv), ci = 0, flipped = false;
  const ivText = (id, r) => { const c = S.srs[id] || { reps: 0, iv: 0, ef: 2.5 }; if (r === 0) return '10 dk'; const reps = c.reps + 1; const iv = reps === 1 ? (r === 3 ? 3 : 1) : reps === 2 ? (r === 1 ? 3 : r === 2 ? 6 : 8) : Math.round(c.iv * (r === 1 ? 1.2 : r === 2 ? c.ef : c.ef * 1.3)); return iv + ' gün'; };
  const drawCards = () => {
    if (ci >= deck.length) { host().innerHTML = '<div class="card goldc" style="text-align:center;padding:64px 24px;animation:fade .6s var(--ease) both"><div class="serif" style="font-size:56px;font-weight:300;animation:pop .7s var(--ease) both"><span class="gold it">Bravo!</span></div><p class="lead" style="margin:14px auto 28px;text-align:center">Bugünkü tekrarlarınız bitti. Yeni kartlar yarın yine burada olacak.</p><button class="btn" data-a="vtab" data-v="oyun">Artikel oyununa geç <span class="ar">→</span></button></div>'; return; }
    const v = deck[ci], a = artCls(v.article);
    host().innerHTML = '<div style="display:flex;flex-wrap:wrap;gap:40px;align-items:center;justify-content:center">' +
      '<div style="flex:0 1 420px;width:100%"><div class="mute" style="font-size:14px;margin-bottom:14px;display:flex;justify-content:space-between"><span>Kart ' + (ci + 1) + ' / ' + deck.length + '</span><span>' + esc(v.category) + '</span></div>' +
      '<button class="flipbox" data-a="cflip" aria-label="Kartı çevir" style="width:100%;height:440px;padding:0;border:0;background:none;cursor:pointer;display:block;animation:fade .6s var(--ease) both"><div class="flip' + (flipped ? ' on' : '') + '" id="cflip"><div class="face front">' +
      '<div style="display:flex;justify-content:space-between;font-size:12px;letter-spacing:.1em;color:var(--mute)"><span class="' + a + '">' + (a ? a.toUpperCase() : 'KELİME') + '</span><span>' + lv + '</span></div>' +
      '<div class="serif" style="margin-top:auto;font-weight:300;font-size:' + (v.word.length > 9 ? 'clamp(34px,6vw,48px)' : 'clamp(44px,8vw,64px)') + ';line-height:1.02;letter-spacing:-.03em;overflow-wrap:anywhere">' + (a ? '<span class="it ' + a + '">' + a + '</span><br>' : '') + esc(v.word) + '</div>' +
      '<div style="margin-top:14px;color:#D2BCAE">' + (v.plural ? 'Çoğul: ' + esc(v.plural) : '&nbsp;') + '</div><div style="margin-top:22px;padding-top:16px;border-top:1px solid var(--line);font-size:13px;color:var(--mute)">Anlamını düşünün, sonra çevirin ↻</div></div>' +
      '<div class="face back"><div style="font-size:12px;letter-spacing:.1em;opacity:.7">TÜRKÇESİ</div><div class="serif" style="margin-top:auto;font-size:clamp(40px,7vw,58px);line-height:1.05">' + esc(v.tr) + '</div>' + (v.exampleDe ? '<div class="serif it" style="margin-top:18px;font-size:19px;line-height:1.4">„' + esc(v.exampleDe) + '“</div><div style="margin-top:6px;font-size:15px;opacity:.8">' + esc(v.exampleTr) + '</div>' : '<div style="margin-top:14px;font-size:14px;opacity:.75">' + esc(v.category) + '</div>') + (v.clue ? '<div style="margin-top:16px;padding-top:14px;border-top:1px solid rgba(58,15,24,.2);font-size:14px">' + esc(v.clue) + '</div>' : '') + '</div></div></button></div>' +
      '<div style="flex:0 1 360px;width:100%;display:flex;flex-direction:column;gap:12px"><div style="display:flex;gap:10px;align-items:center">' + sayBtn((a ? a + ' ' : '') + v.word.replace(/\s*\(.*?\)/g, '')) + '<span class="mute" style="font-size:14px">Kelimeyi dinle</span></div>' + (v.exampleDe ? '<div style="display:flex;gap:10px;align-items:center">' + sayBtn(v.exampleDe) + '<span class="mute" style="font-size:14px">Örnek cümleyi dinle</span></div>' : '') +
      (flipped ? '<div class="mute" style="font-size:14px;margin-top:10px">Ne kadar iyi bildiniz?</div><div class="grid" style="grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;animation:fade .5s var(--ease) both">' +
        [['Tekrar', 0, 'var(--bad)'], ['Zor', 1, '#D9B58C'], ['İyi', 2, 'var(--ink)'], ['Kolay', 3, 'var(--ok)']].map(([t, r, c]) => '<button class="btn" data-a="rate" data-r="' + r + '" style="flex-direction:column;gap:2px;min-height:64px;border-radius:18px"><span style="color:' + c + ';font-weight:600">' + t + '</span><span class="mute" style="font-size:12px">' + ivText(v.id, r) + '</span></button>').join('') + '</div>'
        : '<button class="btn pri" data-a="cflip" style="margin-top:10px">Cevabı göster</button>') + '</div></div>';
  };
  /* artikel oyunu */
  const pool = shuffle(DA.levels[lv].artikel.filter(x => artCls(x.article)).concat(unitVocab(lv).filter(w => artCls(w.article) && !w.word.includes('/')).map(w => ({ article: w.article, word: w.word, tr: w.tr, hint: w.plural ? 'Çoğulu: ' + w.plural : '' }))));
  let gi = 0, gs = 0, gstreak = 0, gans = null;
  const drawGame = () => {
    const w = pool[gi % pool.length];
    host().innerHTML = '<div style="max-width:720px;margin:0 auto;text-align:center"><div style="display:flex;justify-content:center;gap:28px;color:var(--mute);font-size:14px"><span>Puan <strong style="color:var(--ink)">' + gs + '</strong></span><span>Seri <strong class="gl">' + gstreak + '</strong></span><span>' + (gi + 1) + '. kelime</span></div>' +
      '<div id="gWord" class="serif" style="margin-top:44px;font-weight:300;font-size:clamp(56px,10vw,104px);line-height:1;letter-spacing:-.03em;animation:fade .6s var(--ease) both">' + (gans ? '<span class="it ' + w.article + '" style="animation:pop .6s var(--ease) both;display:inline-block">' + w.article + '</span> ' : '<span class="mute">___</span> ') + esc(w.word) + '</div><div class="mute" style="margin-top:14px;font-size:17px">' + esc(w.tr) + '</div>' +
      '<div style="margin-top:44px;display:flex;justify-content:center;gap:14px;flex-wrap:wrap">' + ['der', 'die', 'das'].map(a => '<button class="btn" data-a="gpick" data-v="' + a + '" ' + (gans ? 'disabled' : '') + ' style="min-width:130px;min-height:64px;font:italic 300 28px var(--serif);border-radius:20px;' + (gans && a === w.article ? 'border-color:var(--ok);background:rgba(127,216,166,.1);opacity:1;' : gans === a ? 'border-color:var(--bad);background:rgba(255,138,128,.1);opacity:1;' : '') + '"><span class="' + a + '">' + a + '</span></button>').join('') + '</div>' +
      (gans ? '<div class="explain" style="text-align:left;margin-top:28px"><strong style="color:' + (gans === w.article ? 'var(--ok)' : 'var(--bad)') + '">' + (gans === w.article ? 'Doğru! ' : 'Doğrusu: ' + w.article + ' ' + esc(w.word) + '. ') + '</strong>' + esc(w.hint || '') + '</div><button class="btn pri" data-a="gnext" style="margin-top:20px">Sonraki kelime <span class="ar">→</span></button>' : '') + '</div>';
  };
  /* liste */
  let q = '', cat = 'Tümü';
  const cats = ['Tümü', ...new Set(V.map(v => v.category))];
  const drawListBody = () => {
    const f = V.filter(v => (cat === 'Tümü' || v.category === cat) && (!q || (v.word + ' ' + v.tr + ' ' + (v.plural || '')).toLocaleLowerCase('tr').includes(q)));
    $('#lBody').innerHTML = f.length ? f.map(v => '<tr><td><span class="it ' + artCls(v.article) + '">' + (artCls(v.article) ? v.article : '') + '</span> ' + esc(v.word) + '</td><td>' + esc(v.tr) + '</td><td class="mute">' + esc(v.plural || '—') + '</td><td style="font-size:14px;color:var(--ink2)">' + esc(v.exampleDe) + '</td><td class="act">' + sayBtn((artCls(v.article) ? v.article + ' ' : '') + v.word.replace(/\s*\(.*?\)/g, '') + (v.exampleDe ? '. ' + v.exampleDe : ''), 'sm') + '</td></tr>').join('') : '<tr><td colspan="5" class="mute" style="padding:40px;text-align:center;font-family:var(--sans);font-size:15px">Aramanızla eşleşen kelime yok.</td></tr>';
    $('#lCount').textContent = f.length + ' kelime';
  };
  const drawList = () => {
    host().innerHTML = '<div style="display:flex;flex-wrap:wrap;gap:14px;align-items:center"><label style="flex:1 1 280px"><span class="mute" style="font-size:13px;display:block;margin-bottom:6px">Kelime ara (Almanca veya Türkçe)</span><input class="field" id="lq" type="search" placeholder="örn. Haus, ev" value="' + esc(q) + '"></label><span id="lCount" class="mute" style="font-size:14px;align-self:flex-end;padding-bottom:14px"></span></div>' +
      '<div class="chips" style="margin:18px 0 22px" id="lcats">' + cats.map(c => '<button class="chip" data-a="lcat" data-v="' + esc(c) + '" aria-pressed="' + (c === cat) + '">' + esc(c) + '</button>').join('') + '</div>' +
      '<div class="tbl"><table class="stack"><thead><tr><th>Kelime</th><th>Türkçe</th><th>Çoğul</th><th>Örnek</th><th style="width:70px">Dinle</th></tr></thead><tbody id="lBody"></tbody></table></div>';
    $('#lq').addEventListener('input', e => { q = e.target.value.trim().toLocaleLowerCase('tr'); drawListBody(); });
    drawListBody();
  };
  const draw = () => { const h = host(); h.style.animation = 'none'; void h.offsetWidth; h.style.animation = 'fade .6s var(--ease) both'; (tab === 'kart' ? drawCards : tab === 'oyun' ? drawGame : drawList)(); };
  H.vtab = d => { tab = d.v; $$('.tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.v === tab)); draw(); };
  H.cflip = () => { if (flipped) { $('#cflip').classList.toggle('on'); return; } flipped = true; drawCards(); };
  H.rate = d => { const v = deck[ci]; srsRate(v.id, +d.r); if (+d.r > 0) addXP(+d.r === 3 ? 4 : 3); ci++; flipped = false; drawCards(); };
  H.gpick = d => { const w = pool[gi % pool.length]; gans = d.v; if (d.v === w.article) { gs += 10; gstreak++; addXP(2); } else { gstreak = 0; } drawGame(); if (d.v !== w.article) $('#gWord').classList.add('shake'); };
  H.gnext = () => { gi++; gans = null; drawGame(); };
  H.lcat = d => { cat = d.v; $$('#lcats button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === cat)); drawListBody(); };
  draw();
};
TITLES.vocab = 'Kelimeler — Deutschtraum';

/* ---------- alıştırma ---------- */
PAGES.alistirma = function practice() {
  const lv = S.level, D = DA.levels[lv];
  let tab = 'bosluk';
  render(head(lv + ' · alıştırma merkezi', 'Pratik, <span class="it gold">pratik, pratik</span>', 'Çoktan seçmeli test, cümle kurma ve dinleme. Her doğru cevap XP kazandırır.') +
    '<section class="wrap" style="padding-block:36px 110px"><div class="u" style="animation-delay:.2s">' + tabs([['bosluk', 'Kademeli boşluk doldurma'], ['test', 'Test (' + D.quiz.length + ')'], ['cumle', 'Cümle kurma (' + D.satzbau.length + ')'], ['dinle', 'Dinleme (' + D.listening.length + ')']], tab, 'ptab') + '</div><div id="pHost" class="card" style="margin-top:32px;background:var(--bg2);max-width:900px"></div></section>');
  const host = () => $('#pHost');
  /* test */
  const topics = ['Karışık', ...new Set(D.quiz.map(q => q.topic))];
  let topic = 'Karışık', set = [], qi = 0, picks = [];
  const newSet = () => { const pool = topic === 'Karışık' ? D.quiz : D.quiz.filter(q => q.topic === topic); set = shuffle(pool).slice(0, 10); qi = 0; picks = []; };
  newSet();
  const drawTest = () => {
    if (qi >= set.length) {
      const sc = picks.filter((p, i) => p === set[i].correctIndex).length, bk = 'quiz-' + lv;
      if (!S.best[bk] || sc / set.length > S.best[bk]) { S.best[bk] = sc / set.length; save(); }
      host().innerHTML = '<div style="text-align:center;padding:24px 0;animation:fade .6s var(--ease) both"><div class="serif" style="font-size:80px;font-weight:300;line-height:1;animation:pop .7s var(--ease) both"><span class="gold">' + sc + '</span> / ' + set.length + '</div><p class="lead" style="margin:16px auto 28px;text-align:center">' + (sc >= set.length * .8 ? 'Harika bir sonuç.' : sc >= set.length * .5 ? 'İyi gidiyorsunuz; yanlış yaptığınız konuları üniteden tekrar edin.' : 'Bu konulara ünite sayfalarından bir kez daha bakın.') + '</p><button class="btn pri" data-a="tnew">Yeni 10 soru <span class="ar">→</span></button></div>';
      return;
    }
    const q = set[qi], p = picks[qi], ans = p !== undefined;
    host().innerHTML = '<div style="display:flex;flex-wrap:wrap;gap:14px;justify-content:space-between;align-items:center"><label style="display:flex;align-items:center;gap:10px;font-size:14px;color:var(--mute)">Konu <select class="field" id="tsel" style="width:auto;min-height:40px;padding:6px 12px;font-size:14px">' + topics.map(t => '<option' + (t === topic ? ' selected' : '') + '>' + esc(t) + '</option>').join('') + '</select></label><div class="dots">' + set.map((x, i) => '<i class="' + (i < qi ? (picks[i] === x.correctIndex ? 'ok' : 'bad') : i === qi ? 'on' : '') + '"></i>').join('') + '</div></div>' +
      '<div class="chip" style="margin-top:24px">' + esc(q.topic) + '</div><p class="serif" style="margin:16px 0 22px;font-size:clamp(22px,3vw,28px);font-weight:300;line-height:1.35;animation:fade .5s var(--ease) both">' + esc(q.prompt) + '</p><div style="display:flex;flex-direction:column;gap:10px">' + q.options.map((o, i) => quizOpt(o, i, ans ? (i === q.correctIndex ? 'ok' : i === p ? 'bad' : '') : '', ans)).join('') + '</div>' +
      (ans ? '<div class="explain"><strong style="color:' + (p === q.correctIndex ? 'var(--ok)' : 'var(--bad)') + '">' + (p === q.correctIndex ? 'Doğru! ' : 'Tam olarak değil. ') + '</strong>' + esc(q.explanation) + '</div><div style="margin-top:18px;text-align:right"><button class="btn pri sm" data-a="tnext">' + (qi + 1 < set.length ? 'Sonraki' : 'Sonuç') + ' <span class="ar">→</span></button></div>' : '');
    $('#tsel').onchange = e => { topic = e.target.value; newSet(); drawTest(); };
  };
  /* cümle kurma */
  let si = 0, built = [], sres = null;
  const sitems = shuffle(D.satzbau);
  let tiles = [];
  const norm = s => s.replace(/\s+/g, ' ').replace(/\s([,.!?])/g, '$1').trim();
  const initS = () => { tiles = shuffle(sitems[si % sitems.length].words.map((w, i) => ({ w, i }))); built = []; sres = null; };
  initS();
  const drawS = () => {
    const it = sitems[si % sitems.length];
    const used = new Set(built.map(b => b.i));
    host().innerHTML = '<div class="mute" style="font-size:14px">Cümle ' + (si + 1) + ' / ' + sitems.length + '</div><p class="serif" style="margin:14px 0 6px;font-size:clamp(22px,3vw,28px);font-weight:300;line-height:1.35">' + esc(it.tr) + '</p><p class="mute" style="margin:0 0 24px;font-size:14px">İpucu: ' + esc(it.hint) + '</p>' +
      '<div style="min-height:76px;padding:14px;border-radius:18px;border:1px dashed ' + (sres === true ? 'var(--ok)' : sres === false ? 'var(--bad)' : 'var(--line2)') + ';display:flex;flex-wrap:wrap;gap:8px;align-items:center' + (sres === false ? ';animation:shake .4s' : '') + '">' + (built.length ? built.map((b, k) => '<button class="chip" data-a="sback" data-k="' + k + '" style="background:var(--card2);font-size:16px;min-height:44px;color:var(--ink);animation:pop .35s var(--ease) both">' + esc(b.w) + '</button>').join('') : '<span class="mute" style="font-size:14px;padding-left:6px">Kelimelere sırayla dokunun…</span>') + '</div>' +
      '<div style="margin-top:16px;display:flex;flex-wrap:wrap;gap:8px">' + tiles.map(t => '<button class="chip" data-a="spick" data-i="' + t.i + '" style="font-size:16px;min-height:44px;' + (used.has(t.i) ? 'opacity:.2;pointer-events:none' : '') + '">' + esc(t.w) + '</button>').join('') + '</div>' +
      (sres !== null ? '<div class="explain"><strong style="color:' + (sres ? 'var(--ok)' : 'var(--bad)') + '">' + (sres ? 'Mükemmel! ' : 'Doğru dizilim: ') + '</strong><span class="serif" style="font-size:18px">' + esc(it.solution) + '</span> ' + sayBtn(it.solution, 'sm') + '</div>' : '') +
      '<div style="margin-top:22px;display:flex;flex-wrap:wrap;gap:10px;justify-content:flex-end"><button class="btn sm" data-a="sclear">Temizle</button>' + (sres === null ? '<button class="btn pri sm" data-a="scheck"' + (built.length === tiles.length ? '' : ' disabled') + '>Kontrol et</button>' : '<button class="btn pri sm" data-a="snext">Sonraki cümle <span class="ar">→</span></button>') + '</div>';
  };
  /* dinleme */
  let li = 0, lp = null, lscript = false;
  const drawL = () => {
    const it = D.listening[li % D.listening.length];
    host().innerHTML = '<div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap"><span class="chip">' + esc(it.category) + '</span><span class="mute" style="font-size:14px">' + (li % D.listening.length + 1) + ' / ' + D.listening.length + '</span></div>' +
      '<div style="margin:28px 0;display:flex;align-items:center;gap:20px"><button class="icon" data-say="' + esc(it.spokenText) + '" aria-label="Kaydı dinle" style="width:76px;height:76px">' + SPK + '</button><div><div class="serif" style="font-size:24px;font-weight:300">Kaydı dinleyin</div><div class="mute" style="font-size:14px">İstediğiniz kadar tekrar dinleyebilirsiniz.</div></div></div>' +
      '<p style="font-size:19px;margin:0 0 18px">' + esc(it.question) + '</p><div style="display:flex;flex-direction:column;gap:10px">' + it.options.map((o, i) => quizOpt(o, i, lp !== null ? (i === it.correctIndex ? 'ok' : i === lp ? 'bad' : '') : '', lp !== null)).join('') + '</div>' +
      (lp !== null ? '<div class="explain"><strong style="color:' + (lp === it.correctIndex ? 'var(--ok)' : 'var(--bad)') + '">' + (lp === it.correctIndex ? 'Doğru! ' : 'Tam olarak değil. ') + '</strong>' + esc(it.explanation) + '<div class="serif it" style="margin-top:12px;font-size:17px;color:var(--ink)">„' + esc(it.spokenText) + '“</div></div><div style="margin-top:18px;text-align:right"><button class="btn pri sm" data-a="lnext">Sonraki kayıt <span class="ar">→</span></button></div>' : '');
  };
  const draw = () => { const h = host(); h.style.animation = 'none'; void h.offsetWidth; h.style.animation = 'fade .6s var(--ease) both'; (tab === 'bosluk' ? (() => drawB()) : tab === 'test' ? drawTest : tab === 'cumle' ? drawS : drawL)(); };
  let pPick = null;
  const lvCloze = unitsOf(lv).flatMap(x => ((window.DXC || {})[ukey(lv, x)] || []));
  const drawB = () => {
    const by = n => shuffle(lvCloze.filter(c => c[5] === n));
    const stg = [{ type: 'pick', items: by(1).slice(0, 8) }, { type: 'bank', items: by(2).slice(0, 8) }, { type: 'type', items: by(3).slice(0, 8) }].filter(g => g.items.length);
    host().innerHTML = '<p class="mute" style="margin:0 0 18px;font-size:15px">' + lv + ' ünitelerindeki ' + lvCloze.length + ' cümleden her seferinde yeni bir tur: önce seçmeli (kolay), sonra kelime bankalı (orta), en son serbest yazım (zor).</p><div id="pKs"></div><div style="margin-top:18px;text-align:right"><button class="btn sm" data-a="pbnew">Yeni tur ↻</button></div>';
    stagedPractice('#pKs', stg, { key: 'pratik-' + lv, finalBtn: '<button class="btn pri" data-a="pbnew">Yeni tur ↻</button>' });
  };
  H.pbnew = () => drawB();
  H.ptab = d => { tab = d.v; $$('.tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.v === tab)); if (tab !== 'bosluk') H.pick = pPick; draw(); };
  H.pick = d => {
    if (tab === 'test') { if (picks[qi] !== undefined) return; picks[qi] = +d.i; if (+d.i === set[qi].correctIndex) addXP(3); drawTest(); }
    else if (tab === 'dinle') { if (lp !== null) return; lp = +d.i; if (lp === D.listening[li % D.listening.length].correctIndex) addXP(4); drawL(); }
  };
  pPick = H.pick;
  H.tnext = () => { qi++; drawTest(); };
  H.tnew = () => { newSet(); draw(); };
  H.spick = d => { if (sres !== null) return; const t = tiles.find(x => x.i === +d.i); built.push(t); drawS(); };
  H.sback = d => { if (sres !== null) return; built.splice(+d.k, 1); drawS(); };
  H.sclear = () => { built = []; sres = null; drawS(); };
  H.scheck = () => { const it = sitems[si % sitems.length]; sres = norm(built.map(b => b.w).join(' ')) === norm(it.solution); if (sres) addXP(5); drawS(); };
  H.snext = () => { si++; initS(); drawS(); };
  H.lnext = () => { li++; lp = null; drawL(); };
  draw();
};
TITLES.practice = 'Alıştırma — Deutschtraum';

/* ---------- konuşma & yaşam ---------- */
PAGES.diyalog = function life() {
  const lv = S.level, D = DA.levels[lv];
  let tab = 'diyalog', di = 0, showTr = true, pq = '', pcat = 'Tümü';
  render(head(lv + ' · konuşma ve günlük yaşam', 'Gerçek hayatta <span class="it gold">Almanca</span>', 'Kafede, iş görüşmesinde, Bürgeramt’ta: her diyaloğu satır satır dinleyin, günlük kalıpları ve mektup şablonlarını öğrenin.') +
    '<section class="wrap" style="padding-block:36px 110px"><div class="u" style="animation-delay:.2s">' + tabs([['diyalog', 'Diyaloglar'], ['kalip', 'Günlük kalıplar'], ['yazma', 'Mektup şablonları'], ['rehber', 'Yaşam rehberi']], tab, 'ltab') + '</div><div id="lHost" style="margin-top:32px"></div></section>');
  const host = () => $('#lHost');
  const drawD = () => {
    const s = D.dialogues[di];
    host().innerHTML = '<div style="display:flex;flex-wrap:wrap;gap:28px;align-items:flex-start"><div style="flex:1 1 260px;max-width:340px;display:flex;flex-direction:column;gap:6px">' + D.dialogues.map((x, i) => '<button data-a="dsel" data-i="' + i + '" style="text-align:left;padding:14px 16px;border-radius:14px;border:1px solid ' + (i === di ? 'rgba(235,211,174,.4)' : 'transparent') + ';background:' + (i === di ? 'rgba(235,211,174,.08)' : 'transparent') + ';cursor:pointer;font-size:15px;color:' + (i === di ? 'var(--ink)' : 'var(--mute)') + ';transition:all .35s">' + esc(x.title) + '</button>').join('') + '</div>' +
      '<div class="card" style="flex:999 1 520px;background:var(--bg2);animation:fade .6s var(--ease) both"><h2 class="h3">' + esc(s.title.replace(/^\d+\.\s*/, '')) + '</h2><p class="mute" style="margin:8px 0 4px">' + esc(s.context) + '</p><div class="chip" style="margin-top:8px;white-space:normal">' + esc(s.levelNote) + '</div>' +
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin:26px 0 16px;flex-wrap:wrap"><button class="btn sm" data-a="dall">▶ Tümünü dinle</button><label style="display:flex;align-items:center;gap:8px;font-size:14px;color:var(--mute);cursor:pointer"><input type="checkbox" id="trT" ' + (showTr ? 'checked' : '') + ' style="width:18px;height:18px;accent-color:#EBD3AE"> Türkçesini göster</label></div>' +
      '<div style="display:flex;flex-direction:column;gap:10px">' + s.lines.map((l, i) => { const me = i % 2 === 1; return '<div style="align-self:' + (me ? 'flex-end' : 'flex-start') + ';max-width:86%;display:flex;gap:10px;align-items:flex-end;flex-direction:' + (me ? 'row-reverse' : 'row') + ';animation:fade .5s ' + (i * 0.06) + 's var(--ease) both">' + sayBtn(l.de, 'sm') + '<div style="padding:14px 18px;border-radius:' + (me ? '18px 18px 6px 18px' : '18px 18px 18px 6px') + ';background:' + (me ? 'rgba(235,211,174,.12);border:1px solid rgba(235,211,174,.28)' : 'var(--card2)') + '"><div style="font-size:12px;color:var(--mute);margin-bottom:4px">' + esc(l.speaker) + '</div><div class="serif" style="font-size:18px;line-height:1.45">' + esc(l.de) + '</div>' + (showTr ? '<div style="margin-top:4px;font-size:14px;color:var(--mute)">' + esc(l.tr) + '</div>' : '') + '</div></div>'; }).join('') + '</div>' +
      '<div style="margin-top:30px;padding-top:22px;border-top:1px solid var(--line)"><div class="eyebrow">Anahtar kalıplar</div><div class="grid g2" style="margin-top:14px;gap:10px">' + s.keyPhrases.map(k => '<div style="display:flex;gap:12px;align-items:center;padding:12px 14px;border-radius:14px;border:1px solid var(--line)">' + sayBtn(k.de, 'sm') + '<div><div class="serif" style="font-size:17px">' + esc(k.de) + '</div><div class="mute" style="font-size:13px">' + esc(k.tr) + '</div></div></div>').join('') + '</div></div></div></div>';
    $('#trT').onchange = e => { showTr = e.target.checked; drawD(); };
  };
  const cats = ['Tümü', ...new Set(D.phrases.map(p => p.category))];
  const drawPBody = () => {
    const f = D.phrases.filter(p => (pcat === 'Tümü' || p.category === pcat) && (!pq || (p.de + ' ' + p.tr).toLocaleLowerCase('tr').includes(pq)));
    $('#pBody').innerHTML = f.length ? f.map((p, i) => '<div class="card" style="padding:22px 24px;display:flex;gap:16px;align-items:flex-start;animation:fade .5s ' + Math.min(i, 12) * 0.03 + 's var(--ease) both">' + sayBtn(p.de) + '<div><div class="serif" style="font-size:19px;line-height:1.4">' + esc(p.de) + '</div><div style="margin-top:4px">' + esc(p.tr) + '</div><div class="gl it" style="margin-top:6px;font-size:14px">[' + esc(p.pronunciation) + ']</div>' + (p.note ? '<div class="mute" style="margin-top:8px;font-size:13px">' + esc(p.note) + '</div>' : '') + '</div></div>').join('') : '<p class="mute">Aramanızla eşleşen kalıp yok.</p>';
  };
  const drawP = () => {
    host().innerHTML = '<label style="display:block;max-width:520px"><span class="mute" style="font-size:13px;display:block;margin-bottom:6px">Kalıp ara</span><input class="field" id="pq" type="search" placeholder="örn. Termin, randevu" value="' + esc(pq) + '"></label><div class="chips" id="pcats" style="margin:18px 0 24px">' + cats.map(c => '<button class="chip" data-a="pcat" data-v="' + esc(c) + '" aria-pressed="' + (c === pcat) + '">' + esc(c) + '</button>').join('') + '</div><div class="grid g2" id="pBody"></div>';
    $('#pq').addEventListener('input', e => { pq = e.target.value.trim().toLocaleLowerCase('tr'); drawPBody(); });
    drawPBody();
  };
  const drawW = () => {
    host().innerHTML = '<div class="grid g2">' + D.writing.map((w, i) => '<div class="card ' + (i % 2 ? '' : 'goldc') + '" style="animation:fade .6s ' + i * 0.08 + 's var(--ease) both"><div class="chip">' + esc(w.type) + '</div><h3 class="h3" style="margin:16px 0 20px;font-size:26px">' + esc(w.title) + '</h3>' +
      '<div style="padding:22px;border-radius:16px;background:var(--bg);border:1px solid var(--line);font:300 18px/1.7 var(--serif);white-space:pre-line">' + esc(w.salutation) + '\n' + esc(w.opening) + '\n\n' + esc(w.bodyExample) + '\n\n' + esc(w.closing) + '</div>' +
      '<div style="margin-top:16px;display:flex;gap:10px;align-items:flex-start">' + sayBtn(w.opening + ' ' + w.bodyExample, 'sm') + '<p class="mute" style="margin:0;font-size:14px;line-height:1.6"><strong class="gl" style="font-weight:500">İpucu:</strong> ' + esc(w.tip) + '</p></div></div>').join('') + '</div>';
  };
  const drawG = () => {
    host().innerHTML = '<p class="mute" style="margin:0 0 24px;max-width:700px">Almanya’da ilk aylarda karşınıza çıkacak resmi işlemler için kontrol listeleri, form sözlükleri ve kalıplar. Tüm seviyeler için ortaktır.</p><div class="grid g2">' + DA.LIFE_GUIDES.map((g, i) => '<div class="card" style="animation:fade .6s ' + i * 0.08 + 's var(--ease) both"><h3 class="h3" style="font-size:26px">' + esc(g.title) + '</h3><p class="mute" style="margin:8px 0 20px">' + esc(g.subtitle) + '</p>' +
      '<ol style="margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:10px">' + g.checklist.map((c, k) => '<li style="display:flex;gap:12px;font-size:15px;line-height:1.55"><span class="serif it gl" style="font-size:18px;flex:none;width:20px">' + (k + 1) + '</span>' + esc(c) + '</li>').join('') + '</ol>' +
      ((g.formGlossary || []).length ? '<div style="margin-top:22px"><div class="eyebrow">Form sözlüğü</div><div style="margin-top:10px;display:flex;flex-direction:column">' + g.formGlossary.map(f => '<div style="display:flex;justify-content:space-between;gap:16px;padding:9px 0;border-bottom:1px solid var(--line);font-size:14px"><span class="serif" style="font-size:16px">' + esc(f.de) + '</span><span class="mute" style="text-align:right">' + esc(f.tr) + '</span></div>').join('') + '</div></div>' : '') +
      ((g.keyPhrases || []).length ? '<div style="margin-top:22px;display:flex;flex-direction:column;gap:8px">' + g.keyPhrases.map(k => '<div style="display:flex;gap:12px;align-items:center">' + sayBtn(k.de, 'sm') + '<div><div class="serif" style="font-size:16px">' + esc(k.de) + '</div><div class="mute" style="font-size:13px">' + esc(k.tr) + '</div></div></div>').join('') + '</div>' : '') + '</div>').join('') + '</div>';
  };
  const draw = () => (tab === 'diyalog' ? drawD : tab === 'kalip' ? drawP : tab === 'yazma' ? drawW : drawG)();
  H.ltab = d => { tab = d.v; $$('.tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.v === tab)); draw(); };
  H.dsel = d => { di = +d.i; drawD(); };
  H.dall = () => {
    const ls = D.dialogues[di].lines; let k = 0;
    try { speechSynthesis.cancel(); } catch (e) { return; }
    const next = () => { if (k >= ls.length) return; const u = new SpeechSynthesisUtterance(ls[k++].de); u.lang = 'de-DE'; u.rate = S.rate; if (voice) u.voice = voice; u.onend = next; speechSynthesis.speak(u); };
    next();
  };
  H.pcat = d => { pcat = d.v; $$('#pcats button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === pcat)); drawPBody(); };
  draw();
};
TITLES.life = 'Konuşma & Yaşam — Deutschtraum';

/* ---------- goethe sınavı ---------- */
PAGES.sinav = function exam() {
  const lv = S.level, P = DA.levels[lv].exam;
  const tasks = P.lesen.map(t => Object.assign({ kind: 'Lesen' }, t)).concat(P.hoeren.map(t => Object.assign({ kind: 'Hören' }, t)));
  let mode = 'intro', ti = 0, ans = {}, left = P.totalMinutes * 60, timer = null, wtext = '';
  const tips = DA.GOLDEN_TIPS.filter(g => g.level === lv), rms = DA.REDEMITTEL_VAULT.filter(r => r.level === lv);
  const best = S.best['exam-' + lv];
  render(head('Goethe-Zertifikat ' + lv, 'Sınav <span class="it gold">provası</span>', esc(P.title) + '. Okuma ve dinleme bölümleri süreli ve otomatik puanlanır; yazma ve konuşma için görev, örnek kalıplar ve kontrol listesi bulunur.',
    best !== undefined ? '<div class="card goldc u" style="animation-delay:.2s;min-width:220px"><div class="mute" style="font-size:14px">En iyi sonucunuz</div><div class="serif gold" style="font-size:52px;font-weight:300;line-height:1.1">%' + Math.round(best * 100) + '</div></div>' : '') +
    '<section class="wrap" style="padding-block:36px 110px"><div id="eHost"></div>' +
    '<div class="grid g2" style="margin-top:28px"><div class="card rv"><div class="eyebrow">Schreiben · Yazma</div><h3 class="h3" style="margin:12px 0 10px;font-size:26px">' + esc(P.schreibenPrompt.title) + '</h3><p class="mute" style="margin:0 0 16px">' + esc(P.schreibenPrompt.instructionsTr) + '</p><ul style="margin:0 0 18px;padding-left:20px;display:flex;flex-direction:column;gap:6px">' + P.schreibenPrompt.bulletsDe.map(b => '<li class="serif" style="font-size:17px">' + esc(b) + '</li>').join('') + '</ul>' +
    '<label><span class="mute" style="font-size:13px;display:block;margin-bottom:6px">Metninizi yazın (en az ' + P.schreibenPrompt.minWords + ' kelime)</span><textarea class="field" id="wta" lang="de" placeholder="Liebe… / Sehr geehrte…"></textarea></label><div style="margin-top:10px;display:flex;justify-content:space-between;font-size:14px"><span id="wcount" class="mute">0 kelime</span><span class="mute">Taslağınız bu tarayıcıda saklanır</span></div></div>' +
    '<div class="card rv" style="--d:.08s"><div class="eyebrow">Sprechen · Konuşma</div><h3 class="h3" style="margin:12px 0 10px;font-size:26px">' + esc(P.sprechenPrompt.title) + '</h3><p class="mute" style="margin:0 0 16px">' + esc(P.sprechenPrompt.instructionsTr.replace(/Mikrofona basarak /, '')) + '</p><div style="display:flex;gap:12px;align-items:flex-start;padding:18px;border-radius:16px;border:1px solid var(--line)">' + sayBtn(P.sprechenPrompt.taskDe, 'sm') + '<div class="serif it" style="font-size:18px;line-height:1.5">„' + esc(P.sprechenPrompt.taskDe) + '“</div></div><p class="mute" style="margin:16px 0 0;font-size:14px">Görevi yüksek sesle, 1–2 dakika içinde cevaplayın. Aşağıdaki kalıplardan en az üçünü kullanmaya çalışın.</p></div></div>' +
    (rms.length ? '<div class="rv" style="margin-top:64px"><h2 class="h3">Puan getiren <span class="it gl">kalıplar</span></h2><div class="grid g2" style="margin-top:20px">' + rms.map(r => '<div class="card"><div class="chip">' + esc(r.section) + '</div><h3 style="margin:14px 0 8px;font:500 19px var(--sans);letter-spacing:0">' + esc(r.title) + '</h3><p class="mute" style="margin:0 0 16px;font-size:14px">' + esc(r.tacticTr) + '</p>' + r.phrases.map(p => '<div style="display:flex;gap:12px;align-items:center;padding:9px 0;border-top:1px solid var(--line)">' + sayBtn(p.de, 'sm') + '<div style="flex:1"><div class="serif" style="font-size:16px">' + esc(p.de) + '</div><div class="mute" style="font-size:13px">' + esc(p.tr) + (p.when ? ' · ' + esc(p.when) : '') + '</div></div></div>').join('') + '</div>').join('') + '</div></div>' : '') +
    (tips.length ? '<div class="rv" style="margin-top:64px"><h2 class="h3">Altın <span class="it gl">ipuçları</span></h2><div class="grid g2" style="margin-top:20px">' + tips.map(t => '<div class="card goldc"><div class="chip">' + esc(t.category) + '</div><h3 style="margin:14px 0 8px;font:500 19px var(--sans);letter-spacing:0">' + esc(t.title) + '</h3><p style="margin:0;color:var(--ink2);font-size:15px">' + esc(t.ruleTr) + '</p>' + (t.formula ? '<div class="serif gl" style="margin-top:14px;font-size:18px">' + esc(t.formula) + '</div>' : '') + (t.examples || []).map(x => '<div style="margin-top:10px;font-size:14px"><span class="serif" style="font-size:16px">' + esc(x.de) + '</span><span class="mute"> — ' + esc(x.tr) + '</span></div>').join('') + (t.trapNote ? '<p style="margin:14px 0 0;font-size:14px;color:var(--die)">' + esc(t.trapNote) + '</p>' : '') + '</div>').join('') + '</div></div>' : '') +
    '</section>');
  try { wtext = localStorage.getItem('deutschakademie:w:' + lv) || ''; } catch (e) {}
  const wta = $('#wta'); wta.value = wtext;
  const wc = () => { const n = (wta.value.trim().match(/\S+/g) || []).length; $('#wcount').textContent = n + ' kelime' + (n >= P.schreibenPrompt.minWords ? ' ✓' : ''); $('#wcount').style.color = n >= P.schreibenPrompt.minWords ? 'var(--ok)' : ''; };
  wta.addEventListener('input', () => { try { localStorage.setItem('deutschakademie:w:' + lv, wta.value); } catch (e) {} wc(); }); wc();
  const host = () => $('#eHost');
  const fmt = s => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  const tick = () => { if (!$('#eHost')) { clearInterval(timer); return; } left--; const t = $('#etime'); if (t) t.textContent = fmt(Math.max(0, left)); if (left <= 0) { finish(); } };
  const finish = () => { clearInterval(timer); timer = null; mode = 'result'; const sc = tasks.filter(t => ans[t.id] === t.correctIndex).length / tasks.length; if (best === undefined || sc > (S.best['exam-' + lv] || 0)) { S.best['exam-' + lv] = sc; save(); } addXP(Math.round(sc * 40), 'Sınav bitti'); draw(); };
  const draw = () => {
    const h = host(); h.style.animation = 'none'; void h.offsetWidth; h.style.animation = 'fade .6s var(--ease) both';
    if (mode === 'intro') {
      h.innerHTML = '<div class="card goldc" style="display:flex;flex-wrap:wrap;gap:32px;align-items:center;justify-content:space-between"><div><div class="serif" style="font-size:clamp(40px,5vw,56px);font-weight:300;line-height:1">' + P.totalMinutes + ' <span class="it mute" style="font-size:.5em">dakika</span></div><p class="mute" style="margin:10px 0 0">' + P.lesen.length + ' okuma ve ' + P.hoeren.length + ' dinleme görevi · geçme sınırı %60</p></div><button class="btn pri" data-a="estart" style="min-height:58px;padding-inline:32px">Sınavı başlat <span class="ar">→</span></button></div>';
    } else if (mode === 'run') {
      const t = tasks[ti], a = ans[t.id];
      h.innerHTML = '<div class="card" style="background:var(--bg2)"><div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px"><div style="display:flex;gap:10px;align-items:center"><span class="chip" style="border-color:rgba(235,211,174,.5);color:var(--gold)">' + t.kind + '</span><span class="mute" style="font-size:14px">Görev ' + (ti + 1) + ' / ' + tasks.length + '</span></div><div class="serif" style="font-size:28px;font-weight:300" aria-label="Kalan süre"><span id="etime">' + fmt(left) + '</span></div></div>' +
        '<div class="dots" style="margin-top:14px">' + tasks.map((x, i) => '<i class="' + (i === ti ? 'on' : ans[x.id] !== undefined ? 'ok' : '') + '"></i>').join('') + '</div>' +
        (t.kind === 'Lesen' ? '<div style="margin-top:26px;padding:24px;border-radius:18px;background:var(--bg);border:1px solid var(--line)"><div class="eyebrow">' + esc(t.passageTitle) + '</div><p class="serif" style="margin:12px 0 0;font-size:19px;font-weight:300;line-height:1.65">' + esc(t.passage) + '</p></div>'
          : '<div style="margin-top:26px;display:flex;align-items:center;gap:18px;padding:22px;border-radius:18px;background:var(--bg);border:1px solid var(--line)"><button class="icon" data-say="' + esc(t.audioScript) + '" aria-label="Kaydı dinle" style="width:68px;height:68px">' + SPK + '</button><div><div class="serif" style="font-size:22px">' + esc(t.title) + '</div><div class="mute" style="font-size:14px">Kaydı dinleyin. Metin sınavdan sonra gösterilir.</div></div></div>') +
        '<p style="margin:24px 0 16px;font-size:19px">' + esc(t.question) + '</p><div style="display:flex;flex-direction:column;gap:10px">' + t.options.map((o, i) => '<button class="opt" data-a="eans" data-i="' + i + '" style="' + (a === i ? 'border-color:var(--gold);background:rgba(235,211,174,.08)' : '') + '"><b style="' + (a === i ? 'background:var(--gold);color:var(--goldink)' : '') + '">' + 'ABCD'[i] + '</b><span>' + esc(o) + '</span></button>').join('') + '</div>' +
        '<div style="margin-top:22px;display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><button class="btn sm" data-a="eprev"' + (ti ? '' : ' disabled') + '>← Önceki</button>' + (ti + 1 < tasks.length ? '<button class="btn pri sm" data-a="enext">Sonraki →</button>' : '<button class="btn pri sm" data-a="efinish">Sınavı bitir</button>') + '</div></div>';
    } else {
      const ok = tasks.filter(t => ans[t.id] === t.correctIndex).length, pc = Math.round(ok / tasks.length * 100), pass = pc >= 60;
      h.innerHTML = '<div class="card ' + (pass ? 'goldc' : '') + '" style="text-align:center;padding-block:48px"><div class="serif" style="font-size:clamp(64px,10vw,110px);font-weight:300;line-height:1;animation:pop .8s var(--ease) both"><span class="gold">%' + pc + '</span></div><div class="h3" style="margin-top:14px">' + (pass ? 'Geçtiniz! <span class="it gl">Glückwunsch.</span>' : 'Biraz daha çalışma gerekiyor.') + '</div><p class="mute" style="margin:10px 0 26px">' + ok + ' / ' + tasks.length + ' doğru · geçme sınırı %60</p><button class="btn" data-a="estart">Yeniden çöz</button></div>' +
        '<div style="margin-top:24px;display:flex;flex-direction:column;gap:14px">' + tasks.map((t, i) => { const good = ans[t.id] === t.correctIndex; return '<div class="card" style="padding:22px 26px;border-color:' + (good ? 'rgba(127,216,166,.35)' : 'rgba(255,138,128,.35)') + ';animation:fade .5s ' + i * 0.05 + 's var(--ease) both"><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><span class="chip">' + t.kind + '</span><strong style="color:' + (good ? 'var(--ok)' : 'var(--bad)') + '">' + (good ? 'Doğru' : 'Yanlış') + '</strong></div><p style="margin:12px 0 6px">' + esc(t.question) + '</p><p style="margin:0;font-size:15px"><span class="mute">Doğru cevap:</span> ' + esc(t.options[t.correctIndex]) + '</p><p class="mute" style="margin:8px 0 0;font-size:14px">' + esc(t.explanation || '') + '</p>' + (t.audioScript ? '<p class="serif it" style="margin:10px 0 0;font-size:16px">„' + esc(t.audioScript) + '“</p>' : '') + '</div>'; }).join('') + '</div>';
    }
  };
  H.estart = () => { mode = 'run'; ti = 0; ans = {}; left = P.totalMinutes * 60; clearInterval(timer); timer = setInterval(tick, 1000); draw(); host().scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  H.eans = d => { ans[tasks[ti].id] = +d.i; draw(); };
  H.enext = () => { ti++; draw(); };
  H.eprev = () => { ti--; draw(); };
  H.efinish = finish;
  const stop = () => { clearInterval(timer); removeEventListener('hashchange', stop); };
  addEventListener('hashchange', stop);
  draw();
};
TITLES.exam = 'Goethe Sınavı — Deutschtraum';

/* ---------- seviye tespiti ---------- */
PAGES['seviye-tespiti'] = function placement() {
  const Q = DA.PLACEMENT_QUESTIONS; let i = 0; const picks = [];
  render(head('5 dakika · ' + Q.length + ' soru', 'Seviye <span class="it gold">tespiti</span>', 'Kısa bir testle nereden başlamanız gerektiğini bulalım. Bilmediğiniz soruda tahmin yapmayın, “Bilmiyorum” seçeneğini kullanın.') +
    '<section class="wrap" style="padding-block:36px 110px"><div id="plHost" class="card" style="max-width:820px;background:var(--bg2)"></div></section>');
  const draw = () => {
    const h = $('#plHost'); h.style.animation = 'none'; void h.offsetWidth; h.style.animation = 'fade .6s var(--ease) both';
    if (i >= Q.length) {
      const sc = t => Q.filter((q, k) => q.tier === t && picks[k] === q.correctIndex).length;
      const rec = sc('A1') < 3 ? 'A1' : sc('A2') < 3 ? 'A2' : 'B1';
      h.innerHTML = '<div style="text-align:center;padding:20px 0"><div class="mute">Önerilen başlangıç seviyeniz</div><div class="serif" style="font-size:clamp(110px,18vw,180px);font-weight:300;line-height:.9;margin-top:14px;animation:pop .9s var(--ease) both"><span class="gold">' + rec + '</span></div><div style="margin:24px auto 0;display:flex;justify-content:center;gap:28px;flex-wrap:wrap">' + LEVELS.map(t => '<div><div class="serif" style="font-size:28px">' + sc(t) + ' / ' + Q.filter(q => q.tier === t).length + '</div><div class="mute" style="font-size:13px">' + t + ' soruları</div></div>').join('') + '</div><button class="btn pri" data-a="plgo" data-v="' + rec + '" style="margin-top:36px">' + rec + ' müfredatıyla başla <span class="ar">→</span></button></div>';
      return;
    }
    const q = Q[i];
    h.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><span class="mute" style="font-size:14px">Soru ' + (i + 1) + ' / ' + Q.length + '</span><div class="dots">' + Q.map((x, k) => '<i class="' + (k < i ? 'ok' : k === i ? 'on' : '') + '"></i>').join('') + '</div></div><p class="serif" style="margin:26px 0 22px;font-size:clamp(24px,3vw,30px);font-weight:300">' + esc(q.prompt) + '</p><div style="display:flex;flex-direction:column;gap:10px">' + q.options.map((o, k) => quizOpt(o, k)).join('') + '<button class="opt" data-a="pick" data-i="-1" style="color:var(--mute)"><b>?</b><span>Bilmiyorum</span></button></div>';
  };
  H.pick = d => { picks[i] = +d.i; i++; draw(); };
  H.plgo = d => { S.level = d.v; save(); hud(); go('mufredat'); };
  draw();
};
TITLES.placement = 'Seviye tespiti — Deutschtraum';

/* ---------- sıfırdan başlangıç ---------- */
PAGES.baslangic = function start() {
  const G = DXG.start; if (!G) { go('ana-sayfa'); return; }
  render(
    '<section class="wrap" style="position:relative;padding-top:clamp(56px,8vw,110px)"><div aria-hidden="true" style="position:absolute;top:-160px;right:-160px;width:640px;height:640px;border-radius:50%;background:radial-gradient(circle,rgba(201,162,122,.14),rgba(201,162,122,0) 65%);pointer-events:none"></div>' +
    '<div class="eyebrow u">Hiç Almanca bilmiyorsanız buradan başlayın</div><h1 class="h1" style="margin-top:22px;max-width:980px"><span class="ln"><span style="animation-delay:.1s">İlk günden</span></span><span class="ln"><span style="animation-delay:.22s" class="it"><span class="gold">ilk cümleye.</span></span></span></h1>' +
    '<p class="lead u" style="margin:28px 0 0;animation-delay:.4s">Bu sayfa Almancaya sıfırdan başlayan biri için yol haritasıdır: dil hakkında bilmeniz gereken temel gerçekler, ilk gün öğreneceğiniz ifadeler, 8 haftalık A1 planı ve her gün yapacağınız 30 dakikalık rutin.</p>' +
    '<div class="u" style="margin-top:36px;display:flex;flex-wrap:wrap;gap:12px;animation-delay:.5s"><a class="btn pri" href="#unite-a1-01">Ünite 01’e başla <span class="ar">→</span></a><a class="btn" href="#plan">8 haftalık planı gör</a></div></section>' +
    '<section class="band wrap"><div class="eyebrow rv">Önce bunları bilin</div><h2 class="h2 rv" style="margin-top:14px">Almanca hakkında <span class="it mute">7 temel gerçek</span></h2><div class="grid g3" style="margin-top:44px">' +
    G.facts.map((f, i) => '<div class="card spot rv" style="--d:' + (i % 3 * .07) + 's"><div class="serif it gl" style="font-size:34px;font-weight:300;line-height:1">' + (i + 1) + '</div><h3 style="margin:14px 0 8px;font:500 19px var(--sans);letter-spacing:0">' + esc(f[0]) + '</h3><p style="margin:0;font-size:15px;line-height:1.7;color:#D2BCAE">' + esc(f[1]) + '</p></div>').join('') + '</div></section>' +
    '<section style="background:var(--bg2);border-block:1px solid var(--line)"><div class="wrap band"><div class="eyebrow rv">İlk gün</div><h2 class="h2 rv" style="margin-top:14px">İlk 36 ifade: <span class="it mute">dokunun, dinleyin, tekrar edin.</span></h2><div class="grid g3" style="margin-top:44px">' +
    G.firstWords.map((g, i) => '<div class="card rv" style="--d:' + (i % 3 * .07) + 's"><h3 class="h3" style="font-size:24px;font-weight:400">' + esc(g[0]) + '</h3><div style="margin-top:14px;display:flex;flex-direction:column">' + g[1].map(w => '<div style="display:flex;gap:12px;align-items:center;padding:9px 0;border-top:1px solid var(--line)">' + sayBtn(w[0], 'sm') + '<div><div class="serif" style="font-size:17px">' + esc(w[0]) + '</div><div class="mute" style="font-size:13px">' + esc(w[1]) + '</div></div></div>').join('') + '</div></div>').join('') + '</div></div></section>' +
    '<section class="band wrap" id="plan"><div class="eyebrow rv">Yol haritası</div><h2 class="h2 rv" style="margin-top:14px">8 haftada <span class="it gold">A1</span></h2><p class="lead rv" style="margin:18px 0 0">Haftada 5 gün, günde yaklaşık 30 dakika çalıştığınızı varsayar. Daha hızlı ya da yavaş gitmekte özgürsünüz; önemli olan düzen.</p>' +
    '<ol style="margin:44px 0 0;padding:0;list-style:none;border-top:1px solid var(--line)">' + G.plan.map((p, i) => '<li class="rv" style="--d:' + (i * .04) + 's;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:12px 32px;padding:26px 4px;border-bottom:1px solid var(--line);align-items:start"><div><div class="serif it gl" style="font-size:26px;font-weight:300">' + esc(p[0]) + '</div><div style="margin-top:4px;font-size:18px">' + esc(p[1]) + '</div></div><div class="chips">' + p[2].map(n => { const u = unitsOf('A1').find(x => x.num === n); return '<a class="chip" href="#unite-a1-' + n + '" style="white-space:normal">' + n + ' · ' + esc(u ? u.title.split(/[:(&]/)[0].trim() : '') + (S.done['a1-' + n] ? ' ✓' : '') + '</a>'; }).join('') + '</div><p style="margin:0;font-size:15px;color:var(--ink2)">' + esc(p[3]) + '</p></li>').join('') + '</ol></section>' +
    '<section style="background:var(--bg2);border-block:1px solid var(--line)"><div class="wrap band"><div class="eyebrow rv">Her gün</div><h2 class="h2 rv" style="margin-top:14px">30 dakikalık <span class="it mute">çalışma rutini</span></h2><div class="grid g4" style="margin-top:44px">' +
    G.routine.map((r, i) => '<div class="rv" style="--d:' + (i * .08) + 's;border-top:1px solid rgba(235,211,174,.5);padding-top:24px"><div class="serif gold" style="font-size:40px;font-weight:300;line-height:1">' + esc(r[0]) + '</div><h3 style="margin:14px 0 6px;font:500 19px var(--sans);letter-spacing:0">' + esc(r[1]) + '</h3><p style="margin:0;font-size:15px;line-height:1.7;color:#D2BCAE">' + esc(r[2]) + '</p></div>').join('') + '</div></div></section>' +
    '<section class="band wrap"><div class="eyebrow rv">Hedefler</div><h2 class="h2 rv" style="margin-top:14px">A1, A2, B1 <span class="it mute">ne anlama geliyor?</span></h2><div class="grid g3" style="margin-top:44px">' +
    G.levels.map((l, i) => '<div class="card rv ' + (i === 2 ? 'goldc' : '') + '" style="--d:' + (i * .08) + 's"><div class="serif" style="font-size:72px;font-weight:300;line-height:.9"><span class="gold">' + l[0] + '</span></div><div class="mute" style="margin-top:12px;font-size:14px">' + esc(l[1]) + '</div><p style="margin:10px 0 0;font-size:15.5px;line-height:1.7;color:var(--ink2)">' + esc(l[2]) + '</p></div>').join('') + '</div>' +
    '<div class="rv" style="margin-top:56px;display:flex;flex-wrap:wrap;gap:12px"><a class="btn pri" href="#unite-a1-01">Hazırım, Ünite 01 <span class="ar">→</span></a><a class="btn" href="#seviye-tespiti">Biraz biliyorum: seviye tespiti</a><a class="btn" href="#dilbilgisi">Dilbilgisi rehberi</a></div></section>'
  );
};
TITLES.start = 'Sıfırdan başlangıç — Deutschtraum';

/* ---------- dilbilgisi rehberi ---------- */
PAGES.dilbilgisi = function grammar() {
  const G = DXG.grammar || [];
  render(head('Başvuru rehberi', 'Dilbilgisi, <span class="it gold">tek sayfada</span>', 'Takıldığınızda dönüp bakacağınız bütün tablolar: zamirler, artikeller, fiil çekimleri, edatlar, sıfat çekimi, zamanlar, cümle yapısı ve düzensiz fiiller.') +
    '<div class="wrap" style="position:sticky;top:72px;z-index:20;background:rgba(30,10,16,.85);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-bottom:1px solid var(--line);margin-top:36px"><nav aria-label="Bölümler" style="display:flex;gap:6px;overflow-x:auto;padding:12px 0;scrollbar-width:none">' +
    G.map(g => '<a class="chip" href="#dilbilgisi" data-a="gjump" data-v="' + g.id + '" style="flex:none">' + esc(g.t) + '</a>').join('') + '</nav></div>' +
    '<section class="wrap" style="padding-block:24px 110px">' +
    G.map((g, gi) => '<div id="g-' + g.id + '" class="rv" style="scroll-margin-top:150px;margin-top:64px"><div style="display:flex;flex-wrap:wrap;align-items:baseline;gap:14px"><span class="serif it gl" style="font-size:26px;font-weight:300">' + (gi + 1) + '</span><h2 class="h3">' + esc(g.t) + '</h2></div><p style="margin:10px 0 22px;max-width:760px;color:var(--ink2)">' + esc(g.d) + '</p>' +
      '<div class="tbl"><table class="stack"><thead><tr>' + g.h.map(h => '<th>' + esc(h) + '</th>').join('') + '</tr></thead><tbody>' + g.r.map(r => '<tr>' + r.map(c => '<td>' + esc(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>' +
      (g.n ? '<p class="mute" style="margin:12px 0 0;font-size:14px">' + esc(g.n) + '</p>' : '') +
      (g.x && g.x.length ? '<div class="grid g2" style="margin-top:14px;gap:12px">' + g.x.map(e => '<div style="display:flex;gap:14px;align-items:center;padding:14px 18px;border-radius:16px;border:1px solid var(--line);background:var(--card)">' + sayBtn(e[0], 'sm') + '<div><div class="serif" style="font-size:17px">' + esc(e[0]) + '</div><div class="mute" style="font-size:14px">' + esc(e[1]) + '</div></div></div>').join('') + '</div>' : '') + '</div>').join('') + '</section>');
  H.gjump = d => { const el = $('#g-' + d.v); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
};
TITLES.grammar = 'Dilbilgisi rehberi — Deutschtraum';

/* ---------- gizlilik ve veriler ---------- */
PAGES.gizlilik = function privacy() {
  const keys = (() => { try { return Object.keys(localStorage).filter(k => k.startsWith('deutschakademie')); } catch (e) { return []; } })();
  const size = keys.reduce((n, k) => { try { return n + (localStorage.getItem(k) || '').length; } catch (e) { return n; } }, 0);
  const item = (t, d) => '<div class="card rv"><h3 style="font:500 19px var(--sans);letter-spacing:0">' + t + '</h3><p style="margin:10px 0 0;font-size:15.5px;line-height:1.75;color:var(--ink2)">' + d + '</p></div>';
  render(head('Gizlilik ve veriler', 'Verileriniz <span class="it gold">sizde kalır</span>', 'Deutschtraum’da hesap, sunucu ya da takip yok. Bu sayfa hangi bilginin nerede durduğunu ve onu nasıl sileceğinizi açıklar.') +
    '<section class="wrap" style="padding-block:40px 110px"><div class="grid g2">' +
    item('Çerez kullanmıyoruz', 'Site hiçbir çerez yazmaz; reklam, analiz veya takip aracı yoktur. Bu yüzden çerez onay penceresi de göstermiyoruz.') +
    item('İlerlemeniz yalnızca bu tarayıcıda', 'Tamamlanan üniteler, XP, seri, kelime tekrar zamanları ve sınav yazma taslaklarınız tarayıcınızın yerel depolamasında (localStorage) tutulur. Bu bilgiler hiçbir sunucuya gönderilmez; başka cihazda görünmez.') +
    item('Dış bağlantılar', 'Yazı tipleri sitenin kendi dosyalarından yüklenir, Google’a istek gitmez. Bir videoyu açtığınızda video, YouTube’un çerezsiz alan adı (youtube-nocookie.com) üzerinden ve yalnızca siz tıkladığınızda yüklenir.') +
    item('Sesli okuma', 'Almanca okunuşlar tarayıcınızın kendi ses motoruyla, cihazınızda üretilir. Ses kaydı alınmaz, mikrofon kullanılmaz.') +
    item('Güvenlik', 'Site GitHub Pages üzerinde, her zaman şifreli bağlantıyla (HTTPS) yayınlanır. Sayfa yalnızca kendi dosyalarını çalıştırmaya izin veren katı bir içerik güvenlik politikası (CSP) kullanır; form gönderimi ve gömülü üçüncü taraf kodu yoktur.') +
    '<div class="card goldc rv"><h3 style="font:500 19px var(--sans);letter-spacing:0">Verilerimi sil</h3><p style="margin:10px 0 18px;font-size:15.5px;line-height:1.75;color:var(--ink2)">Bu tarayıcıda kayıtlı ' + keys.length + ' kayıt var (' + Math.max(1, Math.round(size / 1024)) + ' KB). Silerseniz bütün ilerlemeniz sıfırlanır; bu işlem geri alınamaz.</p><div id="delBox"><button class="btn" data-a="del1">Tüm ilerlememi sil</button></div></div>' +
    '</div></section>');
  H.del1 = () => { $('#delBox').innerHTML = '<p style="margin:0 0 12px;color:var(--bad)">Emin misiniz? Bütün ilerlemeniz silinecek.</p><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn pri" data-a="del2">Evet, sil</button><button class="btn" data-a="del0">Vazgeç</button></div>'; };
  H.del0 = () => { $('#delBox').innerHTML = '<button class="btn" data-a="del1">Tüm ilerlememi sil</button>'; };
  H.del2 = () => { try { keys.forEach(k => localStorage.removeItem(k)); } catch (e) {} S = Object.assign({}, DEF); hud(); toast('İlerlemeniz silindi'); route(); };
};
TITLES.privacy = 'Gizlilik ve veriler — Deutschtraum';

/* ---------- başlat ---------- */
try { if (navigator.serviceWorker) navigator.serviceWorker.getRegistrations().then(rs => rs.forEach(r => r.unregister())).catch(() => {}); if (window.caches) caches.keys().then(ks => ks.forEach(k => caches.delete(k))); } catch (e) {}
hud();
addEventListener('resize', hud);
addEventListener('hashchange', route);
route();
}
