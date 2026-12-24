/*
  A SCENE: one game, one part of the story, or the home screen.

  Everything that waits or speaks belongs to a scene. When the child leaves, the scene is marked as ended and its
  waits simply never finish, so nothing from it can disturb the next one.

    scene.me / kid / adult / beast / star / prop   put someone or something on the stage
    scene.host(text, mood, names, pose)            Starry says a line
    scene.pick(list, good)                         big buttons; gives the place of the one that was tapped
    scene.talk(phrase)                             the child says something aloud
    scene.spark(x, y, n), scene.burst(...)         sparkles, the only score; it can only go up
*/
class Scene {
  constructor(o) {
    this.alive = true;
    this.ends = [];
    this.el = make('div', { c: 'world' });
    this.score = 0;
    this.miss = 0;
    this.talking = 0;
    this.lastC = Date.now();
    this.o = o || {};
    if (currentScene) currentScene.end();
    currentScene = this;
    Voice.stop();
  }
  end() {
    this.alive = false;
    this.ends.forEach(f => f());
    this.el.classList.add('old');
  }
  // a wait inside a scene that has been left simply never finishes, so nothing leaks into the next scene
  wait(ms) {
    return new Promise(r =>
      setTimeout(() => {
        if (this.alive) r();
      }, ms / speed())
    );
  }
  // runs f(seconds since last time, seconds in all) for every picture until it returns false
  loop(f) {
    let last = performance.now();
    let T = 0;
    let on = true;
    const g = now => {
      if (!on || !this.alive) return;
      const dt = Math.min(0.05, (now - last) / 1000) * speed();
      last = now;
      if (!document.hidden) {
        T += dt;
        if (f(dt, T) === false) {
          on = false;
          return;
        }
      }
      requestAnimationFrame(g);
    };
    requestAnimationFrame(g);
    return () => {
      on = false;
    };
  }
  speak(p) {
    this.talking++;
    return new Promise(r =>
      Voice.say(p, () => {
        this.talking--;
        if (this.alive) r();
      })
    );
  }
  bg(k) {
    const old = this.el.querySelector('.bg');
    this.el.insertAdjacentHTML('afterbegin', drawPlace(k));
    if (old) old.remove();
    return this;
  }
  actor(html, cls, x, y, w) {
    return new Actor(this, html, cls || '', x, y, w);
  }
  // classmate number i; the name tag appears once they are friends
  kid(i, x, y, w) {
    const a = this.actor(drawPerson(classmate(i).L), classmate(i).L.chair ? 'whl' : '', x, y, w || 24);
    a.name = friendName(i);
    a.real = realName(i);
    a.i = i;
    if ((w || 24) >= 18 && hasMet(i)) a.el.append(make('div', { c: 'tag' }, a.name[me.sp]));
    a.pitch = [1.45, 1.2, 1.55, 1.15, 1.4, 1.25, 1.5, 1.1, 1.6, 1.3, 1.35, 1.2][i % 12];
    return a;
  }
  me(x, y, w) {
    const a = this.actor(drawPerson(me.L), me.L.chair ? 'whl' : '', x, y, w || 24);
    a.me = 1;
    a.name = { en: me.name, hi: me.name, kn: me.name };
    return a;
  }
  // 't' = class teacher, 'shop' = shopkeeper, or the number of a teacher
  adult(k, x, y, w) {
    const i = k === 't' ? 0 : k;
    const man = k === 'shop' || (i ? TEACHERS[i].s === 'sir' : me.teacher === 'sir');
    const a = this.actor(
      drawPerson(
        k === 'shop'
          ? { adult: 'shop', hair: 'short', skin: 3, top: '#ff8a3d', cap: '#ff4d6d' }
          : Object.assign(
              {},
              TEACHERS[i].L,
              { adult: man ? 'sir' : 'maam' },
              !i && man ? { hair: 'side', top: '#dfeaff', rib: '#c0392b' } : null
            )
      ),
      '',
      x,
      y,
      w || 32
    );
    a.ad = 1;
    if (k !== 'shop') {
      a.name = teacherName(i);
      a.T = teacherTitle(i);
      if ((w || 32) >= 20 && hasMetTeacher(i)) a.el.append(make('div', { c: 'tag' }, a.name[me.sp]));
    }
    a.pitch = man ? 0.8 : [1, 1.15, 1, 1, 1.1, 1, 1.05, 0.92][i] || 1;
    return a;
  }
  beast(k, x, y, w, top) {
    const a = this.actor(drawPerson({ animal: k, top: top || '#ff4d6d' }), '', x, y, w || 26);
    a.pitch = { mouse: 1.9, lion: 0.6, bear: 0.6, elephant: 0.55 }[k] || 1.3;
    return a;
  }
  star(x, y, w) {
    const a = this.actor(drawStarry(me.acc), 'star', x, y, w || 30);
    a.pitch = 1.6;
    if ((w || 30) >= 28) a.el.append(make('div', { c: 'tag' }, STARRY[uiLang()]));
    return a;
  }
  // an emoji or a small drawing of size s that can be moved with .at(x, y, ms)
  prop(x, y, s, e, c) {
    const p = make('div', { c: 'prop ' + (c || '') });
    if (typeof e === 'string') e.startsWith('<') ? (p.innerHTML = e) : p.append(emoji(e));
    p.style.fontSize = `calc(var(--u)*${s})`;
    p.at = (X, Y, ms) => {
      p.x = X;
      p.y = Y;
      p.style.transition = ms ? `transform ${ms / speed()}ms cubic-bezier(.4,.6,.5,1)` : '';
      p.style.transform = `translate(calc(var(--u)*${X} - 50%),calc(var(--u)*${-Y}))`;
      return p;
    };
    p.at(x, y);
    this.el.append(p);
    return p;
  }
  // Starry hosts every game from the top corner
  hud() {
    this.dots = make('div', { c: 'spk' });
    this.face = make('div', { c: 'ch star host', 'data-m': 'smile', 'data-p': '', html: drawStarry(me.acc) });
    this.txt = make('div', { c: 'hb' });
    this.el.append(stopButton(), musicButton('in'), this.dots, this.face, this.txt);
    this.txt.style.visibility = 'hidden';
  }
  // the words stay on the screen a little after Starry has stopped speaking
  async host(x, m, o, p) {
    this.face.dataset.m = m || 'big';
    this.face.dataset.p = p || '';
    this.txt.style.visibility = '';
    this.txt.replaceChildren(uiText(x, o));
    this.hn = (this.hn || 0) + 1;
    this.txt.classList.remove('pop', 'fade');
    void this.txt.offsetWidth;
    this.txt.classList.add('pop');
    this.face.classList.add('talk');
    const id = this.hn;
    await this.speak({
      text: fillIn(x[uiLang()], uiLang(), inLanguage(o, uiLang()), true),
      lang: uiLang(),
      pitch: 1.6,
      rate: 0.95
    });
    if (this.hn !== id) return;
    this.face.classList.remove('talk');
    const my = (this.hn = id + 1);
    setTimeout(() => {
      if (this.hn === my) this.txt.classList.add('fade');
    }, 2600 / speed());
  }
  mood(m, p) {
    this.face.dataset.m = m;
    this.face.dataset.p = p || '';
  }
  // sparkles: the only score. They can only go up.
  spark(x, y, n) {
    n = n || 1;
    for (let i = 0; i < n; i++) {
      const s = make('div', { c: 'fly emo' }, '✨');
      s.style.left = `calc(var(--u)*${x})`;
      s.style.bottom = `calc(var(--u)*${y})`;
      this.el.append(s);
      const u = fitStage.u;
      s.animate(
        [
          { transform: 'scale(.3)' },
          { transform: `translate(${random(-9, 9) * u}px,${-random(4, 14) * u}px) scale(1.500)`, offset: 0.35 },
          { transform: `translate(${(50 - x) * u}px,${-(fitStage.H - 9 - y) * u}px) scale(.6)` }
        ],
        { duration: (700 + i * 90) / speed(), easing: 'ease-in-out' }
      ).onfinish = () => s.remove();
    }
    this.score += n;
    const k = this.score;
    setTimeout(() => {
      if (this.alive && this.dots) {
        this.dots.textContent = '✨ ' + k;
        this.dots.classList.remove('bump');
        void this.dots.offsetWidth;
        this.dots.classList.add('bump');
      }
    }, 650 / speed());
    Sound.ding(Math.min(7, this.score % 8));
    this.cheer();
  }
  // Starry cheers in the quiet moments of a game, never over someone who is talking
  cheer() {
    if (!this.face || this.talking || this.tb || Date.now() - this.lastC < 9000 / speed()) return;
    this.lastC = Date.now();
    setTimeout(() => {
      if (this.alive && !this.talking && !this.tb)
        this.host(
          pickOne(CHEER),
          pickOne(['joy', 'love', 'big', 'wink']),
          null,
          pickOne(['cheer', 'clap', 'jump', 'thumb'])
        );
    }, 350 / speed());
  }
  burst(x, y, set_, n) {
    const u = fitStage.u;
    for (let i = 0; i < (n || 14); i++) {
      const s = make(
        'div',
        { c: 'cf' + (Array.isArray(set_) ? ' emo' : '') },
        Array.isArray(set_) ? pickOne(set_) : ''
      );
      s.style.left = `calc(var(--u)*${x})`;
      s.style.bottom = `calc(var(--u)*${y})`;
      if (!Array.isArray(set_))
        s.style.background = pickOne(['#ff4d6d', '#ffb300', '#22a06b', '#4f8df7', '#8e5bd0', '#ff7ab6']);
      this.el.append(s);
      const a = random(0, 6.28);
      const d = random(14, 38);
      s.animate(
        [
          { transform: 'translate(0,0) scale(.4)', opacity: 1 },
          {
            transform: `translate(${Math.cos(a) * d * u}px,${(-Math.abs(Math.sin(a)) * d - 6) * u}px) rotate(${random(-300, 300)}deg) scale(1)`,
            opacity: 1,
            offset: 0.45
          },
          {
            transform: `translate(${Math.cos(a) * d * 1.3 * u}px,${26 * u}px) rotate(${random(-600, 600)}deg) scale(.9)`,
            opacity: 0
          }
        ],
        { duration: random(900, 1500) / speed(), easing: 'cubic-bezier(.2,.7,.6,1)' }
      ).onfinish = () => s.remove();
    }
  }
  // big picture buttons; resolves with the index tapped. good: which ones the test robot may tap
  pick(list, good, cls) {
    return new Promise(r => {
      const row = make(
        'div',
        { c: 'opts ' + (cls || '') },
        list.map((o, i) =>
          make(
            'button',
            {
              'data-go': !good || good.includes(i) ? 1 : null,
              on: () => {
                if (!this.alive || row.dead) return;
                row.dead = true;
                if (good && !good.includes(i)) this.miss++;
                Sound.pop();
                [...row.children].forEach((b, j) => b.classList.add(j === i ? 'yes' : 'no'));
                setTimeout(() => {
                  row.remove();
                  if (this.alive) r(i);
                }, 380 / speed());
              }
            },
            o
          )
        )
      );
      this.el.append(row);
      this.row = row;
    });
  }
  // makes something tappable. go marks what the automatic tests should tap
  tapOn(el, f, go) {
    el.classList.add('hit');
    if (go !== false) el.dataset.go = 1;
    el.addEventListener('pointerdown', e => {
      e.preventDefault();
      if (this.alive) f(e);
    });
  }
  // the talk button. With the microphone the voice itself works; without it the child holds the button while talking
  btn(label) {
    if (this.tb) return this.tb;
    const mic = settings.mic && Mic.on;
    const b = make(
      'button',
      { c: 'talkb' + (mic ? ' mic' : ''), 'data-talk': 1, 'aria-label': wordFor('hold') },
      make('i', { c: 'rg' }),
      make('i', {
        c: 'cr',
        html: `<svg viewBox="0 0 60 60">
      <rect x="21" y="8" width="18" height="30" rx="9" fill="#fff"/>
      <path d="M13 29q0 17 17 17t17-17M30 46v8M20 54h20" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    </svg>`
      }),
      make('span', {}, label || wordFor(mic ? 'talk' : 'hold'))
    );
    let hold = 0;
    const dn = e => {
      e.preventDefault();
      hold = 1;
      Sound.init();
      b.classList.add('dn');
    };
    const up = () => {
      hold = 0;
      b.classList.remove('dn');
    };
    b.addEventListener('pointerdown', dn);
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(k => b.addEventListener(k, up));
    b.addEventListener('contextmenu', e => e.preventDefault());
    // on a computer the space bar can be held instead of the button
    const isTyping = e => /INPUT|TEXTAREA/.test(e.target.tagName);
    const keyDown = e => {
      if (e.code === 'Space' && !isTyping(e)) dn(e);
    };
    const keyUp = e => {
      if (e.code === 'Space') up();
    };
    addEventListener('keydown', keyDown);
    addEventListener('keyup', keyUp);
    this.dropKeys = () => {
      removeEventListener('keydown', keyDown);
      removeEventListener('keyup', keyUp);
    };
    this.ends.push(this.dropKeys);
    this.ends.push(up);
    let v = 0;
    this.level = () => {
      const l = window.__auto ? 0.6 : Math.max(hold ? 0.6 : 0, settings.mic ? Mic.level() : 0);
      v += (l - v) * 0.3;
      b.style.setProperty('--l', v.toFixed(2));
      return l;
    };
    this.tb = b;
    this.el.append(b);
    return b;
  }
  unbtn() {
    if (this.tb) {
      this.dropKeys();
      this.tb.remove();
      this.tb = null;
    }
  }
  /* The child says something. Any voice counts, short bits add up, and silence is never a dead end:
     Starry first says it together with the child, and later the game simply goes on. */
  async talk(p, o) {
    o = o || {};
    const b = this.btn();
    const need = (o.need || 0.7) + Math.min(0.6, me.day / 200);
    let acc = 0;
    let idle = 0;
    let stage = 0;
    let who = null;
    Sound.duck(0.15);
    if (p) {
      who = make(
        'div',
        { c: 'mine' },
        make('b', {}, speechText(p, o.o)),
        romanText(p, o.o) ? make('small', {}, romanText(p, o.o)) : null
      );
      this.el.append(who);
    }
    this.mood('big', 'listen');
    // how the child managed it: "voice", or "help" if Starry said it together with the child
    const how = await new Promise(r => {
      let busy = false;
      const stop = this.loop(dt => {
        const l = this.level();
        if (l > 0.07) {
          acc += dt * (o.any ? 1 : 0.8 + l * 0.4);
          idle = 0;
        } else idle += dt;
        const k = clamp(acc / need, 0, 1);
        b.style.setProperty('--k', k);
        if (o.on) o.on(l, k, dt);
        if (k >= 1) {
          stop();
          r('voice');
          return false;
        }
        if (!busy && stage === 0 && idle > 7) {
          stage = 1;
          busy = true;
          idle = 0;
          this.host(pickOne([WORDS.tog, WORDS.tiny]), 'wink', null, 'wave').then(async () => {
            if (p) await this.speak({ text: speechText(p, o.o, true), lang: me.sp, pitch: 1.6 });
            busy = false;
            idle = 0;
          });
        } else if (!busy && stage === 1 && idle > 7) {
          stop();
          r('help');
          return false;
        }
      });
    });
    this.said = p && how === 'voice' ? { p, o: o.o } : null;
    b.style.setProperty('--k', 1);
    if (who) who.classList.add('ok');
    Sound.duck(1);
    Sound.good();
    if (how === 'voice') {
      me.voices = (me.voices || 0) + 1;
      save();
    }
    this.mood('joy', 'cheer');
    await this.wait(350);
    if (who) who.remove();
    this.unbtn();
    return how;
  }
  async yay(how) {
    this.lastC = Date.now();
    await this.host(
      pickOne(how === 'help' ? HELPED : PRAISE),
      pickOne(['joy', 'love', 'big', 'wink']),
      null,
      pickOne(['cheer', 'clap', 'thumb'])
    );
    // Starry learns by copying the child
    const S = this.said;
    this.said = null;
    if (S && how === 'voice' && !this.copied && this.face) {
      this.copied = 1;
      await this.host(STORY.copy, 'shy', null, 'think');
      this.face.dataset.m = 'big';
      this.face.dataset.p = 'arms';
      this.txt.replaceChildren(speechText(S.p, S.o));
      this.txt.classList.remove('fade');
      this.face.classList.add('talk');
      await this.speak({ text: speechText(S.p, S.o, true), lang: me.sp, pitch: 1.6 });
      this.face.classList.remove('talk');
      this.face.dataset.m = 'joy';
    }
  }
}
