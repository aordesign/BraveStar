/*
  HELPERS used everywhere: making page elements, chance, saving, and the settings.
*/
/* ===================== helpers and state ===================== */
const $ = s => document.querySelector(s);
// builds an element: make('button', {c: 'css classes', on: whenTapped, html: '<svg...>'}, ...children)
function make(tag, a, ...kids) {
  const e = document.createElement(tag);
  for (const k in a || {}) {
    if (a[k] == null || a[k] === false) continue;
    if (k === 'on') e.onclick = a[k];
    else if (k === 'html') e.innerHTML = a[k];
    else e.setAttribute(k === 'c' ? 'class' : k, a[k]);
  }
  kids.flat(9).forEach(x => {
    if (x != null && x !== false) e.append(x);
  });
  return e;
}
// emoji are hidden from screen readers, because the words next to them say the same
const emoji = (e, c) => make('span', { c: 'emo ' + (c || ''), 'aria-hidden': 'true' }, e);
// chance: a number, a whole number, or one thing from a list
const random = (a, b) => a + Math.random() * (b - a);
const randomInt = (a, b) => Math.floor(random(a, b + 1));
const pickOne = a => a[Math.floor(Math.random() * a.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function shuffle(a) {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = randomInt(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
// the k-th thing of a list, starting again at the end
const cycle = (a, k) => a[((k % a.length) + a.length) % a.length];
// everything is saved on this device only, with names that start with "bst_"
const store = {
  get(k, d) {
    try {
      const v = localStorage.getItem('bst_' + k);
      return v == null ? d : JSON.parse(v);
    } catch (e) {
      return d;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem('bst_' + k, JSON.stringify(v));
    } catch (e) {}
  }
};
const today = () => {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
};
// always 1 for children; the automatic tests set window.__spd to run faster
const speed = () => window.__spd || 1; // tests run faster than real time
// all saved children, and the one who is playing now
let players = store.get('players', []);
let me = null;
let newChildLang = store.get('dui', 'en');
let settings = Object.assign(
  { voice: true, music: true, sfx: true, mic: false, micAsked: false, roman: true },
  store.get('set', {})
);
const save = () => store.set('players', players);
const saveSettings = () => store.set('set', settings);
