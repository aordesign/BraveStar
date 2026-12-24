/*
  THE STAGE AND ITS CHARACTERS.

  The world is 100 units wide on every screen, and at least 160 units high. One unit is --u in the styles.
  x runs from left to right and y from the bottom up, so (50, 46) is the middle, a little above the talk button.
*/
/* ===================== the stage: a phone-shaped world 100 units wide, whatever the screen ===================== */
let currentScene = null; // the scene on show; anything belonging to an old scene goes quiet by itself
const appRoot = () => $('#app');
// works out the size of one unit; runs again when the screen turns
function fitStage() {
  const W = innerWidth;
  const H = innerHeight;
  const u = Math.min(W / 100, H / 160);
  appRoot().style.setProperty('--u', u + 'px');
  appRoot().style.setProperty('--H', H / u);
  fitStage.u = u;
  fitStage.H = H / u;
}
// one character. x, y = where the feet are, w = width
class Actor {
  constructor(scene, html, cls, x, y, w) {
    this.c = scene;
    this.el = make('div', { c: 'ch ' + cls, 'data-m': 'smile', 'data-p': '', html });
    this.el.style.setProperty('--d', -random(0, 4) + 's');
    this.w = w;
    this.el.style.width = `calc(var(--u)*${w})`;
    this.at(x, y);
    scene.el.append(this.el);
  }
  // moves there, at once or in ms milliseconds. Whoever stands lower is nearer and covers the others
  at(x, y, ms) {
    this.x = x;
    if (y != null) this.y = y;
    const e = this.el;
    e.style.transition = ms ? `left ${ms}ms linear, bottom ${ms}ms cubic-bezier(.3,.5,.5,1)` : '';
    e.style.left = `calc(var(--u)*${x - this.w / 2})`;
    e.style.bottom = `calc(var(--u)*${this.y})`;
    e.style.zIndex = this.z != null ? this.z : Math.round(400 - this.y * 2);
    return this;
  }
  // change only the face, only the pose, or both
  mood(m) {
    this.el.dataset.m = m;
    return this;
  }
  pose(p) {
    this.el.dataset.p = p || '';
    return this;
  }
  do(m, p) {
    return this.mood(m).pose(p);
  }
  // walks there with moving legs; waits until it has arrived
  async walk(x, y, ms) {
    ms = (ms || Math.abs(x - this.x) * 26 + 200) / speed();
    this.el.classList.toggle('flip', x < this.x);
    const p = this.el.dataset.p;
    this.pose('walk').at(x, y, ms);
    await this.c.wait(ms * speed());
    this.el.classList.remove('flip');
    this.pose(p === 'walk' ? '' : p);
  }
  // speaks in the practice language, with a speech bubble; o fills in names, keep leaves the bubble open
  async say(p, o, keep) {
    const b = this.bub(p, o);
    this.el.classList.add('talk');
    await this.c.speak({ text: speechText(p, o, true), lang: me.sp, pitch: this.pitch || 1.25 });
    this.el.classList.remove('talk');
    if (!keep) b.remove();
  }
  // the speech bubble, always kept inside the screen
  bub(p, o) {
    this.c.el.querySelectorAll('.bub').forEach(x => x.remove());
    if ((fitStage.H < 172 || this.c.dy) && this.c.txt) this.c.txt.classList.add('fade');
    const b = make(
      'div',
      { c: 'bub' },
      make('b', {}, speechText(p, o)),
      romanText(p, o) ? make('small', {}, romanText(p, o)) : null
    );
    const hi = this.w * (this.ad ? 1.77 : 1.4) + this.y + 2 + (this.c.dy || 0);
    b.style.bottom = `calc(var(--u)*${Math.min(hi, fitStage.H - 46)})`;
    this.c.el.append(b);
    const u = fitStage.u;
    const bw = b.offsetWidth / u;
    const l = clamp(this.x - bw / 2, 2, 98 - bw);
    b.style.left = `calc(var(--u)*${l})`;
    b.style.setProperty('--tail', clamp(((this.x - l) / bw) * 100, 12, 88) + '%');
    return b;
  }
  hide() {
    this.el.style.visibility = 'hidden';
    return this;
  }
  show() {
    this.el.style.visibility = '';
    return this;
  }
  gone() {
    this.el.remove();
  }
}
