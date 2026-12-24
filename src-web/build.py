"""Joins the source files into one offline page, "Brave Star.html".

Run it with:   python3 build.py
No other tools or packages are needed.

The files are joined in the order listed below. The order matters: a file may
use what an earlier file has defined, and the list of games also decides the
order in which games are picked for each day.
"""
import pathlib

HERE = pathlib.Path(__file__).parent

STYLES = [
    'characters.css',
    'base.css',
    'stage.css',
    'places-and-story.css',
    'home.css',
    'pages.css',
    'world-and-editor.css',
    'learning.css',
    'classic-games.css',
    'wide-screens.css',
]

SCRIPTS = [
    'words/school-moments.js',
    'words/interface.js',
    'words/classmates-and-chapters.js',
    'words/game-words.js',
    'words/teachers-and-worries.js',
    'words/learning-words.js',
    'words/settings-words.js',
    'art/people.js',
    'art/starry.js',
    'art/places.js',
    'engine/helpers.js',
    'engine/child-and-class.js',
    'engine/sound.js',
    'engine/voice.js',
    'engine/microphone.js',
    'engine/stage.js',
    'engine/scene.js',
    'engine/transitions.js',
    'art/town.js',
    'games/_common.js',
    'games/friends/names.js',
    'games/voice/wake.js',
    'games/friends/hide.js',
    'games/action/five.js',
    'games/voice/fly.js',
    'games/action/dance.js',
    'games/voice/roll.js',
    'games/friends/volley.js',
    'games/friends/shop.js',
    'games/voice/stage.js',
    'games/voice/door.js',
    'games/action/says.js',
    'games/friends/rescue.js',
    'games/action/rope.js',
    'games/friends/kind.js',
    'games/friends/quiz.js',
    'games/action/breathe.js',
    'games/voice/lion.js',
    'games/friends/story.js',
    'games/learning/_common.js',
    'games/learning/count.js',
    'games/learning/colour.js',
    'games/learning/shape.js',
    'games/learning/letter.js',
    'games/learning/more.js',
    'games/learning/next.js',
    'games/learning/body.js',
    'games/learning/sum.js',
    'games/learning/sort.js',
    'games/learning/coins.js',
    'games/learning/rhyme.js',
    'games/learning/spell.js',
    'games/learning/days.js',
    'games/learning/time.js',
    'games/learning/read.js',
    'games/classic/_common.js',
    'games/classic/bubbles.js',
    'games/classic/catch.js',
    'games/classic/memory.js',
    'games/classic/sounds.js',
    'games/classic/feed.js',
    'games/classic/jigsaw.js',
    'games/classic/ttt.js',
    'games/classic/snakes.js',
    'games/plan.js',
    'screens/page-frame.js',
    'screens/saved-child.js',
    'screens/child-form.js',
    'screens/look-editor.js',
    'screens/players.js',
    'screens/home.js',
    'screens/play-corner.js',
    'screens/run-game.js',
    'screens/story-tools.js',
    'screens/story.js',
    'screens/day.js',
    'screens/map-stickers-dressup.js',
    'screens/settings.js',
    'screens/start.js',
]

PAGE = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#6d4df2">
<title>Brave Star</title>
<!--
  Brave Star. Copyright (C) 2026 AoR Studio.
  Free software: GNU General Public License, version 3 or (at your option) any later version.
  Works offline. Sends nothing anywhere.
-->
<style>
%(css)s</style>
</head>
<body>
<div id="app"></div>
<script>
(() => {
'use strict';
%(js)s})();
</script>
</body>
</html>
"""


def join(folder, names):
    """Reads the named files and puts them one after another."""
    return '\n'.join((HERE / folder / name).read_text(encoding='utf-8') for name in names)


page = PAGE % {'css': join('css', STYLES), 'js': join('js', SCRIPTS)}
target = HERE.parent / 'Brave Star.html'
target.write_text(page, encoding='utf-8')
print('Wrote', target, len(page.encode()) // 1024, 'KB')

# inside the Android project, the page is also put where the app looks for it
assets = HERE.parent / 'app/src/main/assets'
if assets.is_dir():
    (assets / 'index.html').write_text(page, encoding='utf-8')
    print('Updated the Android app as well')
