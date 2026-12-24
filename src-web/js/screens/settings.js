/*
  SETTINGS, behind a sum so that children do not get there by accident.
*/
/* ===================== settings, behind a sum any grown-up can do ===================== */
// the sum is asked again only after three minutes
let sumSolvedAt = 0;
// then = what to do after the right answer, no = what to do if it is cancelled
function askSum(then, no) {
  if (Date.now() - sumSolvedAt < 180000) return then();
  const a = randomInt(3, 9);
  const b = randomInt(4, 9);
  const inp = make('input', { type: 'number', id: 'gt', inputmode: 'numeric' });
  const er = make('div', { c: 'err', role: 'alert' });
  window.__sum = a * b;
  const go = () => {
    if (+inp.value === a * b) {
      sumSolvedAt = Date.now();
      close();
      then();
    } else {
      er.textContent = wordFor('wrong');
      inp.value = '';
    }
  };
  inp.onkeydown = e => {
    if (e.key === 'Enter') go();
  };
  const close = modal(
    make('label', { for: 'gt', style: 'font-weight:900;font-size:20px' }, wordFor('gate', { q: `${a} × ${b}` })),
    inp,
    er,
    make(
      'div',
      { c: 'two1' },
      button(
        '✕',
        () => {
          close();
          if (no) no();
        },
        'w'
      ),
      button(wordFor('open'), go)
    )
  );
  setTimeout(() => inp.focus(), 100);
}
function showSettings(tab) {
  const tabs = make(
    'div',
    { c: 'tabs two' },
    ['pset', 'pclass'].map(k =>
      make(
        'button',
        {
          c: k === tab ? 'on' : '',
          on: () => {
            Sound.tap();
            showSettings(k);
          }
        },
        wordFor(k)
      )
    )
  );
  let b;
  if (tab === 'pclass')
    b = [
      make('p', { c: 'pp1' }, wordFor('pclassh')),
      make(
        'div',
        { c: 'card' },
        make('h2', {}, '🧑‍🏫 ' + wordFor('pteachers')),
        TEACHERS.map((T, i) => {
          const I = make('input', {
            type: 'text',
            id: 'tn' + i,
            maxlength: 24,
            placeholder: T.n[me.sp] + ' ' + teacherTitle(i)[me.sp]
          });
          I.value = me.tns[i] || '';
          I.oninput = () => {
            me.tns[i] = I.value.trim();
            save();
          };
          return make(
            'div',
            {},
            make(
              'label',
              { c: 'f', for: 'tn' + i },
              wordFor(T.r),
              hasMetTeacher(i) ? '' : make('small', {}, ' · ' + wordFor('pmeets', { d: T.d }))
            ),
            I,
            i ? null : make('div', { style: 'height:8px' }),
            i
              ? null
              : choiceRow(
                  ['maam', 'sir'].map(k => [k, TITLE[k][me.sp]]),
                  me.teacher,
                  v => {
                    me.teacher = v;
                    save();
                  }
                )
          );
        })
      ),
      make(
        'div',
        { c: 'card' },
        make('h2', {}, '🧒 ' + wordFor('pmates')),
        make(
          'div',
          { c: 'cls' },
          me.cls.map((m, i) =>
            make(
              'button',
              {
                on: () => {
                  Sound.tap();
                  editClassmate(i);
                }
              },
              faceTile(m.L),
              make('span', {}, realName(i)[me.sp]),
              hasMet(i) ? null : make('small', {}, wordFor('pmeets', { d: FRIEND_DAY[i] }))
            )
          )
        )
      )
    ];
  else {
    const note = make('div', { c: 'err', id: 'micnote', role: 'status' });
    const sw = (k, l, hint, on) =>
      make(
        'div',
        {},
        make(
          'div',
          { c: 'row' },
          make('span', {}, wordFor(l)),
          make('button', {
            c: 'sw ' + (settings[k] ? 'on' : ''),
            role: 'switch',
            'aria-checked': String(!!settings[k]),
            'aria-label': wordFor(l),
            on: () => {
              settings[k] = !settings[k];
              saveSettings();
              if (on) on();
              else showSettings('pset');
            }
          })
        ),
        hint ? make('p', { c: 'hint' }, wordFor(hint)) : null
      );
    const ms = async () => {
      if (!settings.mic) return showSettings('pset');
      const ok = await Mic.start();
      if (!ok && window.AndroidMic && AndroidMic.asking && AndroidMic.asking()) return;
      Mic.stop();
      if (!ok) {
        settings.mic = false;
        saveSettings();
      }
      if (pageName === 'set') {
        showSettings('pset');
        if (!ok) $('#micnote').textContent = wordFor('micfail');
      }
    };
    const nv =
      settings.voice && Voice.ready() && !Voice.has(me.sp)
        ? make('div', { c: 'card warn' }, wordFor('novoice', { l: LANGS[me.sp][0] }))
        : null;
    b = [
      nv,
      make(
        'div',
        { c: 'card' },
        make(
          'div',
          { c: 'two1' },
          button('✏️ ' + wordFor('edit') + ': ' + me.name, () => showChildForm(me), 'w'),
          button('🗑️ ' + wordFor('remove'), () => confirmRemove(me), 'w')
        )
      ),
      make(
        'div',
        { c: 'card' },
        make('h2', {}, '🎡 ' + wordFor('pcorner')),
        make('div', { style: 'height:8px' }),
        choiceRow(
          [0, 10, 15, 20, 30].map(m => [m, m ? wordFor('min', { m }) : wordFor('off')]),
          me.lim,
          v => {
            me.lim = v;
            save();
          },
          'five'
        ),
        make('p', { c: 'hint' }, wordFor('pcornerh'))
      ),
      make(
        'div',
        { c: 'card' },
        sw('mic', 'smic', 'micd', ms),
        note,
        sw('voice', 'svoice', 'svoicehelp'),
        sw('music', 'smusic'),
        sw('sfx', 'sfx'),
        sw('roman', 'sroman')
      ),
      !canPlayToday() && me.day <= 120
        ? make(
            'div',
            { c: 'card' },
            button(
              wordFor('popen'),
              () => {
                me.last = '';
                save();
                showHome();
              },
              'w'
            ),
            make('p', { c: 'hint' }, wordFor('popenh'))
          )
        : null
    ];
  }
  Sound.music();
  page('set', {
    title: '⚙️ ' + wordFor('pset'),
    back: showHome,
    body: [tabs, ...b, make('p', { c: 'credit' }, 'Brave Star · AoR Studio')]
  });
}
function editClassmate(i) {
  const m = me.cls[i];
  const nm = make('input', { type: 'text', id: 'mn', maxlength: 20, placeholder: CAST[i].n[me.sp] });
  nm.value = m.cn;
  nm.oninput = () => {
    m.cn = nm.value.trim();
    save();
  };
  page('mate', {
    title: realName(i)[me.sp],
    back: () => showSettings('pclass'),
    c: 'fun',
    body: [nm, lookEditor(m.L, save, true)],
    foot: [button(wordFor('done'), () => showSettings('pclass'), 'g')]
  });
}
