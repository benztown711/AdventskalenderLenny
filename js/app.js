import { DAYS } from './days.js';
import { store } from './core/store.js';
import { audio } from './core/audio.js';
import { fx } from './core/fx.js';
import { syncTime, unlockedDay, secondsToNext, isPreview } from './core/time.js';
import { openDay, closeDay } from './core/shell.js';
import { runOpener, closeOpener } from './opener/opener.js';
import { startMusik } from './core/musik.js';
import { openKnobelEcke, closeKnobelEcke } from './core/knobel-ecke.js';

const view = document.getElementById('view');
const ORDER = [7, 18, 3, 22, 11, 1, 15, 24, 9, 5, 20, 13, 2, 17, 8, 23, 12, 6, 19, 4, 21, 10, 16, 14];
let tickId = null;

// Ton: genau eine Wahl (Effekte der Spiele bleiben bei Melodie und Lied an)
const KLANG = [['aus', '🔇', 'Aus'], ['melodie', '🎄', 'Weihnachts-Melodie'], ['lied', '⚽', 'Feuerbach-Lied']];
const JINGLE = [[64, 1], [64, 1], [64, 2], [64, 1], [64, 1], [64, 2], [64, 1], [67, 1], [60, 1.5], [62, 0.5], [64, 4]];
const goHome = () => { location.hash = ''; };
let toastTimer = null;
function calToast(text) {
  let t = document.querySelector('.cal-toast');
  if (!t) { t = document.createElement('div'); t.className = 'cal-toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.textContent = text; t.classList.remove('show'); void t.offsetWidth; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 3200);
}
const fmt = s => {
  const d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), x = s % 60;
  const p = v => String(v).padStart(2, '0');
  return (d ? `${d} ${d === 1 ? 'Tag' : 'Tage'} ` : '') + `${p(h)}:${p(m)}:${p(x)}`;
};

function renderCalendar() {
  closeDay();
  const u = unlockedDay();
  view.innerHTML = `
    <div class="cal">
      <header class="cal-head">
        <h1><span>Advents</span><span>kalender</span></h1>
        <p class="sub">24 Türchen · 24 Überraschungen</p>
        <div class="cal-stats">
          <span class="chip big">⭐ <b>${store.totalStars()}</b> / 72</span>
          ${store.totalKeys() ? `<span class="chip big" title="Ohne Tipp gefundene Türchen">🗝️ <b>${store.totalKeys()}</b></span>` : ''}
          <div class="chip big seg" id="klang" role="radiogroup" aria-label="Ton">
            ${KLANG.map(([k, icon, name]) => `<button type="button" role="radio" data-k="${k}" aria-checked="${store.klang === k}"><span aria-hidden="true">${icon}</span><span>${name}</span></button>`).join('')}
            <a id="dl" href="audio/tuerchen-auf-herzen-weit-download.mp3" download="Tuerchen-auf-Herzen-weit.mp3" title="Feuerbach-Lied herunterladen" aria-label="Feuerbach-Lied „Türchen auf, Herzen weit“ herunterladen">⬇️</a>
          </div>
          <button class="chip big streber${store.streber ? ' on' : ''}" id="streber" role="switch" aria-checked="${store.streber}" title="Rätsel statt Suchspiele vor neuen Türchen">🎓 Streber-Modus: <b>${store.streber ? 'an' : 'aus'}</b></button>
        </div>
        ${store.streber ? '<button class="knobel-btn" id="knobel">🧩 Knobel-Ecke <span>Rätsel zum Üben</span></button>' : ''}
      </header>
      <div class="grid">${ORDER.map(n => {
        const m = DAYS[n - 1], d = store.day(n);
        const state = n > u ? 'locked' : (store.isPlayed(n) ? 'opened' : 'ready');
        const isToday = n === u && u < 24 || (n === 24 && u === 24 && !store.isPlayed(24));
        const label = `Türchen ${n}, ${state === 'locked' ? 'noch gesperrt' : state === 'opened' ? `gespielt, ${d.stars || 0} von 3 Sternen` : isToday ? 'heute, neu' : 'neu'}`;
        return `<button class="door ${state}${isToday ? ' today' : ''}" data-n="${n}" style="--i:${n}" aria-label="${label}"${state === 'locked' ? ' aria-disabled="true"' : ''}>
          <span class="door-num">${n}</span>
          ${state === 'opened' ? `<span class="door-emoji">${m.emoji}</span><span class="door-stars">${'★'.repeat(d.stars || 0)}<i>${'★'.repeat(3 - (d.stars || 0))}</i></span>` : ''}
          ${state === 'locked' ? '<span class="door-lock">🔒</span>' : ''}
          ${state === 'ready' ? `<span class="door-new${isToday ? ' heute' : ''}">${isToday ? 'HEUTE' : 'NEU!'}</span>` : ''}
        </button>`;
      }).join('')}</div>
      <footer class="cal-foot"><div id="count"></div><div class="foot-note">Neue Türchen musst du erst finden. Schaffst du es ohne Tipp, gibt es einen Schlüssel 🗝️.<br>Streber-Modus: Statt der Suchspiele löst du Rätsel aus Rechnen, Deutsch und Wissen.<br>Jedes Türchen bringt bis zu 3 Sterne. Sie bleiben auf diesem Gerät gespeichert.</div>${isPreview() ? '<div class="preview">Vorschau-Modus</div>' : ''}</footer>
    </div>`;
  const count = view.querySelector('#count');
  const tick = () => {
    const s = secondsToNext();
    if (s === null) {
      if (unlockedDay() >= 24) {
        const t = store.totalStars(), open = ORDER.filter(n => !store.isPlayed(n)).length;
        count.innerHTML = `🎄 Frohe Weihnachten! Alle 24 Türchen sind offen.<br>Du hast <b>${t}</b> von 72 Sternen` + (t >= 72 ? ' – alle geschafft, du bist Kalender-Champion! 🏆' : open ? `. ${open} Türchen warten noch auf dich.` : '. Schaffst du alle 72?');
      } else count.textContent = '';
      return;
    }
    if (unlockedDay() !== u) { renderCalendar(); return; }
    count.innerHTML = (u === 0 ? 'Das erste Türchen öffnet in ' : 'Nächstes Türchen in ') + `<b>${fmt(s)}</b>`;
  };
  clearInterval(tickId); tickId = setInterval(tick, 1000); tick();
  view.querySelector('#klang').onclick = e => {
    const b = e.target.closest('button[data-k]'); if (!b) return;
    audio.unlock(); audio.setKlang(b.dataset.k);
    view.querySelectorAll('#klang button').forEach(x => x.setAttribute('aria-checked', x === b));
    if (b.dataset.k === 'melodie') audio.melody(JINGLE, { bpm: 150, type: 'triangle', vol: 0.1 });   // Hörprobe
    else if (b.dataset.k === 'lied') audio.sfx('click');
  };
  view.querySelector('#streber').onclick = () => {
    audio.unlock(); audio.sfx(store.streber ? 'click' : 'power'); store.streber = !store.streber;
    renderCalendar(); view.querySelector('#streber')?.focus({ preventScroll: true });
  };
  const knobelBtn = view.querySelector('#knobel');
  if (knobelBtn) knobelBtn.onclick = () => { audio.unlock(); audio.sfx('click'); openKnobelEcke(); };
  view.querySelector('.grid').onclick = e => {
    const door = e.target.closest('.door'); if (!door) return;
    const n = +door.dataset.n; audio.unlock();
    if (n > unlockedDay()) {
      audio.sfx('bad'); fx.shake(door);
      const days = n - unlockedDay();
      calToast(unlockedDay() === 0 ? `🔒 Geduld! Türchen ${n} öffnet am ${n}. Dezember.` : `🔒 Türchen ${n}: noch ${days} mal schlafen!`);
      return;
    }
    if (needsOpener(n)) { audio.sfx('click'); startOpener(n); return; }
    audio.sfx(door.classList.contains('ready') ? 'power' : 'click');
    door.classList.add('opening');
    setTimeout(() => { location.hash = '#/' + n; }, door.classList.contains('ready') ? 650 : 250);
  };
}

// Neue Türchen (noch nicht gefunden, nicht gespielt) müssen erst über einen Türöffner gefunden werden.
const needsOpener = n => !store.isPlayed(n) && !store.isFound(n);
function startOpener(n) {
  runOpener(n, { onSuccess: () => { location.hash = '#/' + n; }, onCancel: () => {} });
}

function route() {
  clearInterval(tickId);
  closeOpener(); closeKnobelEcke();
  const m = location.hash.match(/^#\/(\d{1,2})$/);
  const n = m ? +m[1] : 0;
  // Direktlink auf ein neues Türchen: erst finden (in der Eltern-Vorschau nicht, damit Tests direkt starten können)
  if (n >= 1 && n <= 24 && n <= unlockedDay() && needsOpener(n) && !isPreview()) {
    document.body.classList.remove('in-game'); history.replaceState(null, '', location.pathname + location.search);
    renderCalendar(); startOpener(n); return;
  }
  if (n >= 1 && n <= 24 && n <= unlockedDay()) { document.body.classList.add('in-game'); openDay(n, view, goHome); }
  else { document.body.classList.remove('in-game'); if (m) history.replaceState(null, '', location.pathname + location.search); renderCalendar(); }
}

// Schneefall im Hintergrund
(function snow() {
  const cv = document.getElementById('snow'), g = cv.getContext('2d');
  let flakes = [];
  const fit = () => { cv.width = innerWidth; cv.height = innerHeight; flakes = Array.from({ length: Math.min(110, innerWidth / 9) }, () => ({ x: Math.random() * cv.width, y: Math.random() * cv.height, r: 1 + Math.random() * 2.6, v: 14 + Math.random() * 34, p: Math.random() * 6 })); };
  fit(); addEventListener('resize', fit);
  let last = performance.now();
  (function step(t) {
    const dt = Math.min(0.05, (t - last) / 1000); last = t;
    if (!document.body.classList.contains('in-game') && !document.hidden && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      g.clearRect(0, 0, cv.width, cv.height); g.fillStyle = 'rgba(255,255,255,.85)';
      for (const f of flakes) {
        f.y += f.v * dt; f.x += Math.sin(t / 1300 + f.p) * 12 * dt;
        if (f.y > cv.height + 4) { f.y = -4; f.x = Math.random() * cv.width; }
        g.beginPath(); g.arc(f.x, f.y, f.r, 0, 6.3); g.fill();
      }
    }
    requestAnimationFrame(step);
  })(last);
})();

startMusik();
addEventListener('hashchange', route);
syncTime().finally(route);
