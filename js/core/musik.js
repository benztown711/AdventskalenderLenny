// Hintergrundmusik: Das Feuerbach-Lied läuft überall durch (Startseite, Türöffner, Türchen), die Effekte der Spiele
// kommen dazu. Nur in Türchen mit eigener Musik (Pixel-Hüpfer, Glocken-Beat, Finale) macht es Pause.
// Die sanfte "Stille Nacht"-Schleife der Stufe "Weihnachts-Melodie" bleibt auf die Startseite beschränkt.
// Das Lied liegt als Datei im Kalender, es wird nichts von fremden Servern geladen.
// Handys erlauben Ton erst nach einer Berührung: die Musik startet beim ersten Tipp, egal wohin.
import { audio } from './audio.js';
import { store } from './store.js';

const SRC = new URL('../../audio/tuerchen-auf-herzen-weit.mp3', import.meta.url).href;
const VOLUME = 0.28;   // leiser Hintergrund (Effekte der Spiele sind lauter)
const FADE = 1.2;      // Sekunden ein- und ausblenden

let el = null, gain = null, stopTimer = null;

// Startseite = kein Türchen und kein Türöffner offen, Tab sichtbar
const startseite = () => !document.hidden
  && !document.body.classList.contains('in-game') && !document.body.classList.contains('in-opener');
// Türchen, deren eigene Musik zum Spiel gehört: dort schweigt das Lied und läuft danach an gleicher Stelle weiter
const EIGENE_MUSIK = [17, 21, 24];
const eigeneMusik = () => document.body.classList.contains('in-game')
  && EIGENE_MUSIK.includes(+(location.hash.match(/^#\/(\d{1,2})$/)?.[1] || 0));
const wanted = () => !document.hidden && store.klang === 'lied' && !eigeneMusik();
const wantedMelodie = () => startseite() && store.klang === 'melodie';

// "Stille Nacht" (gemeinfrei) als sanfte Schleife für die Stufe "Weihnachts-Melodie", Note für Note geplant,
// damit sie beim Wechsel sofort verstummt. [MIDI-Note, Schläge (Achtel = 0.5)]
const TUNE = [[67, 1.5], [69, .5], [67, 1], [64, 3], [67, 1.5], [69, .5], [67, 1], [64, 3], [74, 2], [74, 1], [71, 3], [72, 2], [72, 1], [67, 3],
  [69, 2], [69, 1], [72, 1.5], [71, .5], [69, 1], [67, 1.5], [69, .5], [67, 1], [64, 3], [69, 2], [69, 1], [72, 1.5], [71, .5], [69, 1], [67, 1.5], [69, .5], [67, 1], [64, 3],
  [74, 2], [74, 1], [77, 1.5], [74, .5], [71, 1], [72, 3], [76, 3], [72, 1.5], [67, .5], [64, 1], [67, 1.5], [65, .5], [62, 1], [60, 3], [0, 3]];
const BEAT = 60 / 84;
let melTimer = null, melIdx = 0;
function melodie(on) {
  if (!on) { clearTimeout(melTimer); melTimer = null; return; }
  if (melTimer || !audio.node()) return;
  const step = () => {
    const [n, b] = TUNE[melIdx]; melIdx = (melIdx + 1) % TUNE.length;
    if (n) audio.tone(audio.midi(n), b * BEAT * 0.95, 'sine', 0.07);
    melTimer = setTimeout(step, b * BEAT * 1000);
  };
  step();
}

function build() {
  const n = audio.node();
  if (!n) return false;                       // Audio-Kontext erst nach unlock()
  if (el) return true;
  el = new Audio(SRC);
  el.loop = true; el.preload = 'auto';
  try {
    gain = n.ctx.createGain(); gain.gain.value = 0;
    n.ctx.createMediaElementSource(el).connect(gain); gain.connect(n.out);   // Lautstärke gilt auch auf iPhones
  } catch { gain = null; el.volume = VOLUME; }
  return true;
}

function ramp(to) {
  if (!gain) { el.volume = to; return; }
  const t = gain.context.currentTime;
  gain.gain.cancelScheduledValues(t);
  gain.gain.setValueAtTime(gain.gain.value, t);
  gain.gain.linearRampToValueAtTime(to, t + FADE);
}

function sync() {
  clearTimeout(stopTimer);
  melodie(wantedMelodie());
  if (wanted()) {
    if (!build()) return;
    audio.node().ctx.resume?.();
    const p = el.play();
    if (p?.then) p.then(() => { if (wanted()) ramp(VOLUME); }).catch(() => {});   // abgelehnt: nächster Tipp versucht es erneut
    else ramp(VOLUME);
  } else if (el && !el.paused) {
    ramp(0);
    stopTimer = setTimeout(() => { if (!wanted()) el.pause(); }, FADE * 1000 + 80);
  }
}

export function startMusik() {
  // Erster Tipp (oder Taste) startet die Musik, später auch das Wiederaufnehmen
  const gesture = () => { if (wanted() || wantedMelodie()) { audio.unlock(); sync(); } };
  addEventListener('pointerdown', gesture, true);
  addEventListener('keydown', gesture, true);
  document.addEventListener('visibilitychange', sync);
  addEventListener('hashchange', () => setTimeout(sync, 0));   // direkter Wechsel zwischen zwei Türchen
  audio.onMute(() => sync());
  new MutationObserver(sync).observe(document.body, { attributes: true, attributeFilter: ['class'] });
}
