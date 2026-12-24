# How the code works

The whole game is plain JavaScript and CSS, with no libraries. `python3 build.py` joins the files into one page,
`Brave Star.html`, and puts the same page into the Android app. Open the page in a browser to see your change.

## Where things are

| Folder | What is in it |
|---|---|
| `js/words` | every text, in English, Hindi and Kannada |
| `js/art` | drawings: people, Starry, places, the growing world |
| `js/engine` | sound, voice, microphone, characters, scenes |
| `js/games` | one file for each of the 42 games, and `plan.js`, which decides what is played on which day |
| `js/screens` | everything around the games: setup, home, story, day, stickers, settings |
| `css` | styles; `characters.css` holds all moods and poses |

Each file starts with a short explanation.

## Four things to know first

1. **The stage is 100 units wide on every screen.** `scene.me(50, 46, 26)` puts the child in the middle, 46 units above
   the bottom edge, 26 units wide.
2. **A game is one function that waits.** `await scene.host(...)` lets Starry speak, `await scene.pick(...)` waits for a
   tap, `await scene.talk(...)` waits for the child's voice. Read a game from top to bottom, as it is played.
3. **Texts always come in three languages.** `Label(en, hi, kn)` for what Starry says, `Phrase(en, hi, hr, kn, kr)` for
   what is practised aloud (`hr` and `kr` are the same words in English letters).
4. **Do not rename what is saved.** The short names of a saved child, such as `me.lv`, are explained in
   `js/screens/saved-child.js`. Phones that already have the game know them by these names.

## Short names you will meet

`x`, `y` place on the stage. `w` width. `dt` seconds since the last picture. `e` an emoji or an event.
In `make('button', {c, on, html}, ...)`: `c` = CSS classes, `on` = what happens on a tap.
In `scene.talk(phrase, {o, need, on})`: `o` = words to fill in, `need` = how many seconds of voice,
`on(loudness, progress)` = what happens meanwhile.

## Adding a game

1. Copy a short one, for example `js/games/friends/kind.js`, and give it a new id.
2. Add the file to the list in `build.py`.
3. Add its first day to `UNLOCK_DAY` in `js/games/plan.js`.

Keep the rules at the top of `js/games/_common.js`: every game ends happily, and a silent child is never stuck.

## Changing a text or a date

Texts are in `js/words`. The days on which friends and teachers arrive are in `js/words/teachers-and-worries.js`.
