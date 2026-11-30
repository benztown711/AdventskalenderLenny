// Einstellungen (Zahnrad im Kalender-Kopf): Knobel-Modus, Kalender auf den Startbildschirm legen, Lied herunterladen.
import { store } from './store.js';
import { audio } from './audio.js';

let current = null;
export function closeEinstellungen() { current?.(); }

// Anleitung passend zum Gerät. Der Kalender öffnet danach weiter im normalen Browser,
// damit die Sterne dieselben bleiben (eine eigene App-Hülle hätte auf iPhones einen getrennten Speicher).
function homeHowto() {
  const ua = navigator.userAgent;
  const ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const apple = '<li>Tippe unten auf das <b>Teilen-Symbol</b> (Kästchen mit Pfeil nach oben).</li><li>Wähle <b>Zum Home-Bildschirm</b>.</li>';
  const android = '<li>Tippe oben rechts auf die <b>drei Punkte</b>.</li><li>Wähle <b>Zum Startbildschirm hinzufügen</b>.</li>';
  if (ios) return `<ol>${apple}</ol>`;
  if (/Android/.test(ua)) return `<ol>${android}</ol>`;
  return `<p>iPhone und iPad:</p><ol>${apple}</ol><p>Android:</p><ol>${android}</ol><p>Am Computer: Seite als Lesezeichen speichern.</p>`;
}

export function openEinstellungen({ onChange } = {}) {
  closeEinstellungen();
  const before = document.activeElement;
  const el = document.createElement('div');
  el.className = 'knobel-ov';
  el.innerHTML = `
    <div class="knobel-card set-card" role="dialog" aria-modal="true" aria-labelledby="set-title">
      <button class="knobel-x" type="button" data-x aria-label="Schließen">✕</button>
      <h2 id="set-title">⚙️ Einstellungen</h2>
      <div class="set-row">
        <h3>🧩 Knobel-Modus</h3>
        <p>Vor neuen Türchen löst du ein Rätsel aus Rechnen, Deutsch oder Wissen statt eines Suchspiels. Dazu gibt es die Knobel-Ecke zum Üben.</p>
        <button class="btn" type="button" id="set-knobel" role="switch"></button>
      </div>
      <div class="set-row">
        <h3>📱 Kalender auf den Startbildschirm</h3>
        <p>Deine Sterne sind nur auf diesem Gerät gespeichert. Spiel am besten immer auf demselben Gerät und leg dir den Kalender als Symbol ab:</p>
        ${homeHowto()}
      </div>
      <div class="set-row">
        <h3>🎵 Feuerbach-Lied</h3>
        <p>„Türchen auf, Herzen weit“ zum Mitnehmen.</p>
        <a class="btn" id="dl" href="audio/tuerchen-auf-herzen-weit-download.mp3" download="Tuerchen-auf-Herzen-weit.mp3">⬇️ Lied herunterladen</a>
      </div>
    </div>`;
  document.body.appendChild(el);
  const card = el.querySelector('.knobel-card'), sw = el.querySelector('#set-knobel');
  const paint = () => { sw.setAttribute('aria-checked', store.knobelModus); sw.innerHTML = `Knobel-Modus: <b>${store.knobelModus ? 'an' : 'aus'}</b>`; };
  paint();
  sw.onclick = () => { audio.sfx(store.knobelModus ? 'click' : 'power'); store.knobelModus = !store.knobelModus; paint(); onChange?.(); };

  const onKey = e => {
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    if (e.key === 'Tab') { // Fokus bleibt im Dialog
      const f = [...card.querySelectorAll('button, a[href]')];
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  };
  function close() {
    if (current !== close) return;
    current = null;
    document.removeEventListener('keydown', onKey);
    el.classList.add('closing');
    setTimeout(() => el.remove(), 180);
    // Nach einem Umschalten wurde der Kalender neu gezeichnet: dann zurück auf das neue Zahnrad
    try { (before?.isConnected ? before : document.querySelector('#gear'))?.focus({ preventScroll: true }); } catch {}
  }
  el.addEventListener('click', e => { audio.unlock(); if (e.target === el || e.target.closest('[data-x]')) close(); });
  document.addEventListener('keydown', onKey);
  current = close;
  requestAnimationFrame(() => el.classList.add('show'));
  sw.focus({ preventScroll: true });
}
