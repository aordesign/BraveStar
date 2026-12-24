/*
  PLAIN PAGES: title bar, content and buttons, and small parts used on them.
*/
/* ===================== frame for plain pages (forms, stickers, settings) ===================== */
// what the back button of the phone does now
let onBack = null;
let pageName = '';
// puts a page on the screen and ends the scene that was there
function page(name, o) {
  if (currentScene) currentScene.end();
  currentScene = null;
  pageName = name;
  onBack = o.back || null;
  Voice.stop();
  Mic.stop();
  fitStage();
  appRoot().replaceChildren(
    make(
      'div',
      { c: 'page ' + (o.c || '') },
      make(
        'div',
        { c: 'bar' },
        o.back
          ? make('button', {
              c: 'ib',
              'aria-label': 'Back',
              html: ICON.back,
              on: () => {
                Sound.tap();
                o.back();
              }
            })
          : null,
        make('div', { c: 't' }, o.title || '')
      ),
      make('div', { c: 'body' }, make('div', { c: 'wrap' }, o.body)),
      o.foot ? make('div', { c: 'foot' }, o.foot) : null
    )
  );
  document.documentElement.lang = uiLang();
}
const button = (label, on, c) =>
  make(
    'button',
    {
      c: 'btn ' + (c || ''),
      on: () => {
        Sound.tap();
        on();
      }
    },
    label
  );
// a row of choices of which one is chosen
const choiceRow = (opts, val, on, c) =>
  make(
    'div',
    { c: 'seg ' + (c || '') },
    opts.map(([v, l]) =>
      make(
        'button',
        {
          c: v === val ? 'on' : '',
          on: e => {
            Sound.tap();
            [...e.currentTarget.parentNode.children].forEach(x => x.classList.toggle('on', x === e.currentTarget));
            on(v);
          }
        },
        l
      )
    )
  );
const LANGUAGE_CHOICES = Object.keys(LANGS).map(k => [k, LANGS[k][0]]);
// a small window over the page; gives a function that closes it
function modal(...kids) {
  const m = make('div', { c: 'modal' }, make('div', { c: 'card' }, kids));
  const pb = onBack;
  const close = () => {
    m.remove();
    onBack = pb;
  };
  appRoot().append(m);
  onBack = close;
  return close;
}
const miniCharacter = (html, m, p, c) =>
  make('div', { c: 'ch ' + (c || ''), 'data-m': m || 'smile', 'data-p': p || '', html });
const faceTile = L => make('div', { c: 'hd2' }, miniCharacter(drawPerson(Object.assign({}, L, { chair: 0 })), 'big'));
