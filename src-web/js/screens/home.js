/*
  HOME: the world the child is building, with everyone met so far.
*/
/* ===================== home: the world the child is building ===================== */
const chapterOf = d => Math.min(11, Math.floor((d - 1) / 10));
// one day of the story per calendar day
const canPlayToday = () => me.day <= 120 && me.last !== today();
// the time limit starts anew every day
const cornerSecondsLeft = () => {
  if (me.pc.d !== today()) me.pc = { d: today(), s: 0 };
  return Math.max(0, me.lim * 60 - me.pc.s);
};
function goHome() {
  Mic.stop();
  showHome();
}
// fresh = a day has just been finished, so its new thing drops in
function showHome(fresh) {
  pageName = 'home';
  onBack = null;
  currentGame = null;
  Mic.stop();
  const go = canPlayToday();
  const n = me.day - 1;
  const end = me.day > 120;
  const d = Math.min(120, go ? me.day : n) || 1;
  const chapter = CHAPTERS[chapterOf(d)];
  const scene = new Scene();
  const left = cornerSecondsLeft();
  const sleepy = !go && !left;
  scene.el.classList.add('hm');
  if (!go) scene.el.classList.add('eve');
  const pan = make('div', { c: 'pan' }, make('div', { c: 'twn', html: drawTown(n, fresh === true) }));
  scene.el.append(pan);
  showScene(scene, 'home');
  // how far the world has been dragged
  let px = 0;
  const mx = 300;
  const mv = (x, ms) => {
    px = clamp(x, 0, mx);
    pan.style.transition = ms ? `transform ${ms / speed()}ms ease-in-out` : '';
    pan.style.transform = `translateX(calc(var(--u)*${-px}))`;
  };
  const focus = Math.max(0, townItemX(Math.max(1, n)) / 4 - 50);
  mv(fresh === true ? focus : focus, 0);
  // friends stand near the place where they were met
  FRIEND_DAY.forEach((fd, i) => {
    if (me.day <= fd && !(me.day === fd && me.step)) return;
    const x = Math.min(386, townItemX(fd) / 4 + (i % 2 ? 17 : -13) + (i === 1 ? 4 : 0));
    const a = scene.kid(i, x, 72, 14);
    a.el.append(make('div', { c: 'tag' }, realName(i)[me.sp]));
    pan.append(a.el);
    a.do(sleepy ? 'sleep' : 'smile', sleepy ? 'nap' : '');
    a.wx = x;
    scene.tapOn(
      a.el,
      () => {
        if (a.b || drag) return;
        a.b = 1;
        a.x = clamp(a.wx - px, 8, 92);
        Sound.pop();
        a.do('joy', pickOne(['wave', 'jump', 'cheer', 'dance']));
        a.say(SPOKEN.hin).then(() => {
          a.do('smile', '');
          a.b = 0;
        });
      },
      false
    );
  });
  // dragging moves the world; a short tap makes a thing hop
  let drag = null;
  pan.addEventListener('pointerdown', e => {
    drag = null;
    const x0 = e.clientX;
    const p0 = px;
    const tgt = e.target;
    let moved = false;
    const m1 = q => {
      if (!moved && Math.abs(q.clientX - x0) < 7) return;
      moved = true;
      drag = 1;
      mv(p0 - (q.clientX - x0) / fitStage.u);
    };
    const up = () => {
      removeEventListener('pointermove', m1);
      removeEventListener('pointerup', up);
      removeEventListener('pointercancel', up);
      drag = null;
      if (!moved) {
        const it = tgt.closest && tgt.closest('.it');
        if (it) {
          Sound.boing();
          it.classList.remove('hop');
          void it.getBoundingClientRect();
          it.classList.add('hop');
        }
      }
    };
    addEventListener('pointermove', m1);
    addEventListener('pointerup', up);
    addEventListener('pointercancel', up);
  });
  if (n > 9)
    scene.el.append(
      make('button', {
        c: 'arr l',
        'aria-label': 'Left',
        html: ICON.back,
        on: () => {
          Sound.swish();
          mv(px - 66, 450);
        }
      }),
      make('button', {
        c: 'arr r',
        'aria-label': 'Right',
        html: ICON.back,
        on: () => {
          Sound.swish();
          mv(px + 66, 450);
        }
      })
    );
  scene.el.append(musicButton('hmu'));
  const up = go ? 4 : 13;
  const child = scene.me(17, 48 + up, 23);
  const starry = scene.star(81, 45 + up, 31);
  child.do(sleepy ? 'smile' : 'big', '');
  starry.do(sleepy ? 'sleep' : 'big', sleepy ? 'nap' : 'wave');
  child.el.append(make('div', { c: 'tag brush' }, '🎨 ' + me.name));
  scene.tapOn(
    child.el,
    () => {
      Sound.pop();
      showLook(showHome);
    },
    false
  );
  let busy = 0;
  const react = [
    ['joy', 'spin', 'boing'],
    ['love', 'cheer', 'twinkle'],
    ['wow', 'jump', 'boing'],
    ['wink', 'thumb', 'pop'],
    ['joy', 'dance', 'good'],
    ['joy', 'shake', 'boing'],
    ['big', 'five', 'clap']
  ];
  let rk = randomInt(0, 6);
  scene.tapOn(
    starry.el,
    () => {
      if (busy) return;
      busy = 1;
      const [a, b, x] = cycle(react, rk++);
      starry.do(a, b);
      Sound[x]();
      scene.burst(81, 76, ['⭐', '💛'], 6);
      scene.wait(1500).then(() => {
        starry.do(sleepy ? 'sleep' : 'big', sleepy ? 'nap' : '');
        busy = 0;
      });
    },
    false
  );
  scene.loop((dt, T) => {
    if (!busy && !sleepy && Math.floor(T) % 7 === 6 && Math.random() < 0.02)
      starry.do(pickOne(['big', 'wink', 'smile', 'joy']), pickOne(['', 'wave', 'think', 'dance', 'thumb', '']));
  });
  scene.el.append(
    make(
      'div',
      { c: 'top' },
      make('button', {
        c: 'ib',
        'aria-label': 'Change child',
        html: ICON.people,
        on: () => {
          Sound.tap();
          showPlayers();
        }
      }),
      make(
        'div',
        { c: 'dayb' },
        make('b', {}, `${chapter.ic} ${wordFor('day', { d })}`),
        make('span', {}, wordFor(chapter.t)),
        make('i', { c: 'pbar' }, make('i', { style: `width:${(n / 120) * 100}%` }))
      ),
      make(
        'button',
        {
          c: 'ib key',
          'aria-label': wordFor('pset'),
          on: () => {
            Sound.tap();
            askSum(() => showSettings('pset'));
          }
        },
        emoji('⚙️')
      )
    )
  );
  const step = me.step || 0;
  scene.el.append(
    make(
      'div',
      { c: 'dock' },
      go
        ? make(
            'button',
            {
              c: 'playb',
              on: () => {
                Sound.good();
                playDay(me.day);
              }
            },
            make('span', {
              html: `<svg viewBox="0 0 24 24">
      <path d="M6 4v16l14-8z" fill="#fff" stroke="#fff" stroke-width="2.500" stroke-linejoin="round"/>
    </svg>`
            }),
            make(
              'span',
              {},
              wordFor(step ? 'cont' : 'play'),
              step
                ? make(
                    'i',
                    { c: 'pdots' },
                    Array.from({ length: 8 }, (_, i) => make('i', { c: i < step ? 'on' : '' }))
                  )
                : null
            )
          )
        : make(
            'div',
            { c: 'soon' },
            make('b', {}, end ? '🏆' : '🌙 ' + wordFor('soon')),
            me.lim && left
              ? make(
                  'button',
                  {
                    c: 'btn g',
                    'data-corner': 1,
                    on: () => {
                      Sound.good();
                      showPlayCorner();
                    }
                  },
                  '🎡 ' + wordFor('corner')
                )
              : null
          ),
      make(
        'div',
        { c: 'tri' },
        [
          ['🗺️', 'map', showMap],
          ['🎁', 'stick', showStickers],
          ['🎩', 'dress', showDressUp]
        ].map(([e, k, f]) =>
          make(
            'button',
            {
              on: () => {
                Sound.tap();
                f();
              }
            },
            emoji(e),
            make('span', {}, wordFor(k))
          )
        )
      )
    )
  );
  scene.wait(fresh === true ? 700 : 500).then(async () => {
    if (Voice.busy()) return;
    if (fresh === true) {
      Sound.twinkle();
      scene.burst(50, 88, ['✨', '⭐'], 16);
      starry.do('wow', 'arms');
      await scene.speak({ text: uiText(STORY.grew), lang: uiLang(), pitch: 1.6 });
      starry.do('joy', 'dance');
    } else
      await scene.speak({
        text: uiText(go ? WORDS.day : sleepy && me.lim ? STORY.late : WORDS.soon, { d }),
        lang: uiLang(),
        pitch: 1.6
      });
  });
}
