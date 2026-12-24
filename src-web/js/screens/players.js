/*
  WHO IS PLAYING? And, once, the question whether the microphone may be used.
*/
// asked once; without it the child holds a button while talking
function askMicrophone(then) {
  if (settings.micAsked) return then();
  settings.micAsked = true;
  saveSettings();
  page('mic', {
    title: '',
    body: [
      make('div', { c: 'logo' }, miniCharacter(drawStarry(), 'big', 'listen', 'star')),
      make('div', { c: 'card mid' }, make('h2', {}, wordFor('micq')), make('p', { c: 'pp1' }, wordFor('micd')))
    ],
    foot: [
      button(wordFor('no'), then, 'w'),
      button(
        wordFor('yes'),
        async () => {
          settings.mic = true;
          saveSettings();
          const ok = await Mic.start();
          if (!ok && window.AndroidMic && AndroidMic.asking && AndroidMic.asking()) {
            window.__micThen = then;
            return;
          }
          if (!ok) {
            settings.mic = false;
            saveSettings();
          }
          Mic.stop();
          then();
        },
        'g'
      )
    ]
  });
}
function showPlayers() {
  me = null;
  Sound.music();
  const L = newChildLang;
  const asMe = (p, f) => {
    me = p;
    askSum(f, () => {
      me = null;
    });
  };
  page('players', {
    title: 'Brave Star',
    body: [
      make('div', { c: 'logo' }, miniCharacter(drawStarry(), 'joy', 'wave', 'star')),
      make(
        'div',
        { c: 'grid' },
        players.map(p =>
          make(
            'div',
            { c: 'tile pc' },
            make(
              'button',
              {
                c: 'plb',
                on: () => {
                  Sound.tap();
                  me = p;
                  if (!p.picked && p.day === 1 && !p.step) return showGirlOrBoy();
                  showHome();
                }
              },
              faceTile(p.L),
              make('b', {}, p.name),
              make('small', {}, '⭐ ' + (Math.min(121, p.day) - 1))
            ),
            make(
              'div',
              { c: 'two2' },
              make(
                'button',
                {
                  'data-a': 'edit',
                  on: () => {
                    Sound.tap();
                    asMe(p, () => showChildForm(p));
                  }
                },
                emoji('✏️'),
                ' ' + WORDS.edit[L]
              ),
              make(
                'button',
                {
                  'data-a': 'rem',
                  on: () => {
                    Sound.tap();
                    asMe(p, () =>
                      confirmRemove(p, () => {
                        me = null;
                      })
                    );
                  }
                },
                emoji('🗑️'),
                ' ' + WORDS.remove[L]
              )
            )
          )
        ),
        make(
          'button',
          {
            c: 'tile',
            on: () => {
              Sound.tap();
              newChild = null;
              showChildForm();
            }
          },
          make('span', { c: 'plus' }, '+'),
          make('b', {}, BASE_WORDS.newp[L])
        )
      )
    ]
  });
}
// removing asks again, because it cannot be undone
function confirmRemove(p, no) {
  const c = modal(
    make('p', { style: 'font-weight:800;font-size:19px' }, wordFor('sdelq')),
    make(
      'div',
      { c: 'two1' },
      button(
        wordFor('keep'),
        () => {
          c();
          if (no) no();
        },
        'w'
      ),
      button(
        wordFor('remove'),
        () => {
          players = players.filter(x => x !== p);
          me = null;
          save();
          players.length ? showPlayers() : showChildForm();
        },
        'r'
      )
    )
  );
}
