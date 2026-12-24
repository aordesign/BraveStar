# Brave Star

An offline game for children of about 5 to 6 years, in English, Hindi and Kannada.

Starry, a little star, has fallen from the sky and starts school. Everything is new to him, and the child helps him:
120 days of games, new friends, teachers, and a world that grows by one thing every day. Along the way children practise
answering, asking for help, joining in and speaking to a group.

<p>
<img src="fastlane/metadata/android/en-US/images/phoneScreenshots/1.png" width="24%" alt="Home screen with the child's own world">
<img src="fastlane/metadata/android/en-US/images/phoneScreenshots/2.png" width="24%" alt="Starry asks the child for help">
<img src="fastlane/metadata/android/en-US/images/phoneScreenshots/3.png" width="24%" alt="The child teaches Starry to count">
<img src="fastlane/metadata/android/en-US/images/phoneScreenshots/4.png" width="24%" alt="Snakes and ladders">
</p>

## What is in it

* 42 games, eight for each day, each in two rounds, with a break in the middle
* Learning games in which the child teaches Starry numbers, letters, words, shapes, time and coins
* Games played with the voice. The app only measures how loud a voice is; a button can be held instead
* 12 classmates and 8 teachers, who join one at a time and can be given real names

## Private by design

* No ads, purchases, tracking or links, and no internet permission: the app cannot send anything anywhere
* No sound is recorded. Everything that is saved stays on the device. See the [privacy policy](docs/privacy-policy.html)
* A grown-up is needed only for the settings, which are behind a sum

Brave Star is a game, not a treatment, and it has not been tested in a study.

## Build it

Open this folder in Android Studio and press Run, or run `./gradlew assembleDebug`.
Minimum Android 7.0 (API 24), target Android 16 (API 36). App ID: `io.github.aordesign.bravestar`.

## Change it

The source of the game is in [`src-web`](src-web), one file for each game and screen, in plain JavaScript and CSS.
`python3 src-web/build.py` joins the files and updates the app. Start with
[How the code works](src-web/HOW-IT-WORKS.md). All pictures, animations, music and sounds are made in code.

Corrections to the Hindi and Kannada texts are very welcome; they are in `src-web/js/words`.

## Licence

Copyright (C) 2026 AoR Studio

This program is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License
as published by the Free Software Foundation, either version 3 of the License, or (at your option) any later version.
See [LICENSE](LICENSE).
