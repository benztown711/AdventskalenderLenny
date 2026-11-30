// Hintergrundmusik nur auf der Startseite des Kalenders (nicht in Türchen und Türöffnern).
// Das Lied liegt als Datei im Kalender, es wird nichts von fremden Servern geladen.
// Handys erlauben Ton erst nach einer Berührung: die Musik startet beim ersten Tipp auf der Startseite.
import { audio } from './audio.js';
import { store } from './store.js';

const SRC = new URL('../../audio/tuerchen-auf-herzen-weit.mp3', import.meta.url).href;
const VOLUME = 0.28;   // leiser Hintergrund (Effekte der Spiele sind lauter)
const FADE = 1.2;      // Sekunden ein- und ausblenden

let el = null, gain = null, stopTimer = null;

// Startseite = kein Türchen und kein Türöffner offen, Tab sichtbar, Ton an
const wanted = () => !document.hidden && !audio.muted && store.musik
  && !document.body.classList.contains('in-game') && !document.body.classList.contains('in-opener');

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

// Musik-Schalter auf der Startseite (unabhängig vom Ton-Knopf für Effekte)
export function setMusik(on) { store.musik = on; audio.unlock(); sync(); }

export function startMusik() {
  // Erster Tipp (oder Taste) auf der Startseite startet die Musik, später auch das Wiederaufnehmen
  const gesture = () => { if (wanted()) { audio.unlock(); sync(); } };
  addEventListener('pointerdown', gesture, true);
  addEventListener('keydown', gesture, true);
  document.addEventListener('visibilitychange', sync);
  audio.onMute(() => sync());
  new MutationObserver(sync).observe(document.body, { attributes: true, attributeFilter: ['class'] });
}
