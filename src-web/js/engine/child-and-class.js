/*
  THE CHILD WHO IS PLAYING, and the class around that child.

  Two languages belong to each child: me.ui for instructions and me.sp for the words practised aloud.
*/
const uiLang = () => (me ? me.ui : newChildLang);
// puts names into a text; spoken = use the way the grown-up spelt the name for the voice
function fillIn(s, L, o, spoken) {
  const T = me ? TITLE[me.teacher] : TITLE.maam;
  return s.replace(/\{(\w+)\}/g, (m, k) =>
    o && k in o ? o[k] : k === 'n' ? (me ? (spoken && me.sayAs) || me.name : '') : k === 'T' ? T[L] : m
  );
}
const wordFor = (k, o) => {
  const x = typeof k === 'string' ? WORDS[k] || BASE_WORDS[k] : k;
  return fillIn(x[uiLang()], uiLang(), o);
};
// o may hold objects such as a name {en,hi,kn}; pick the right language for each
const inLanguage = (o, L) => {
  const r = {};
  for (const k in o || {})
    r[k] = typeof o[k] === 'object' ? (L === 'hr' || L === 'kr' ? o[k][L] || o[k].en : o[k][L]) : o[k];
  return r;
};
// a text in the language of instructions, or in the language of practice
const uiText = (x, o) => fillIn(x[uiLang()], uiLang(), inLanguage(o, uiLang()));
const speechText = (p, o, sp) => fillIn(p[me.sp], me.sp, inLanguage(o, me.sp), sp);
// the practice words in English letters, if that is switched on
const romanText = (p, o) => {
  if (me.sp === 'en' || !settings.roman) return null;
  const k = me.sp === 'hi' ? 'hr' : 'kr';
  return p[k] ? fillIn(p[k], k, inLanguage(o, k)) : null;
};
const sameInAll = s => ({ en: s, hi: s, kn: s });
const classmate = i => me.cls[i];
const realName = i => (me.cls[i].cn ? sameInAll(me.cls[i].cn) : CAST[i].n);
// friends join one at a time, so the game asks here before it uses a name
const hasMet = i => me.day >= FRIEND_DAY[i];
const friendsMet = () => FRIEND_DAY.filter(d => me.day >= d).length; // friends join one at a time
// a child who is not a friend yet has no name
const friendName = i => (hasMet(i) ? realName(i) : SOMEONE);
const hasMetTeacher = i => me.day >= TEACHERS[i].d;
const teacherTitle = i => TITLE[TEACHERS[i].s || me.teacher];
const teacherName = i => {
  const c = me.tns[i];
  const T = teacherTitle(i);
  const r = {};
  for (const L of ['en', 'hi', 'kn']) r[L] = c || TEACHERS[i].n[L] + ' ' + T[L];
  return r;
};
// each game remembers how easily it went: 0 = first try, 11 = hardest
let currentGame = null;
let levelBoost = 0;
const gameLevel = () => (currentGame ? Math.floor(me.lv[currentGame] || 0) + levelBoost : 0);
