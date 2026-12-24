/*
  WHO IS MAKING THAT NOISE? The child listens, finds the animal, and then makes the noise too.
*/
/* animal sounds, made in code */
Sound.animal = k => Sound.cry(k);
const animalSound = (e, k, en, hi, hr, kn, kr) => ({ e, k, w: Phrase(en, hi, hr, kn, kr) });
const ANIMAL_SOUNDS = [
  animalSound('🐮', 'cow', 'Moo!', 'मूँ!', 'Moo!', 'ಅಂಬಾ!', 'Ambaa!'),
  animalSound('🐶', 'dog', 'Woof woof!', 'भौं भौं!', 'Bhaun bhaun!', 'ಬೌ ಬೌ!', 'Bow bow!'),
  animalSound('🐱', 'cat', 'Meow!', 'म्याऊँ!', 'Myaaoon!', 'ಮಿಯಾಂವ್!', 'Miyaav!'),
  animalSound('🦁', 'lion', 'Roarrr!', 'दहाड़!', 'Dahaad!', 'ಗರ್ರ್!', 'Garrr!'),
  animalSound('🐑', 'sheep', 'Baa baa!', 'में में!', 'Mein mein!', 'ಬ್ಯಾ ಬ್ಯಾ!', 'Byaa byaa!'),
  animalSound('🐷', 'pig', 'Oink oink!', 'ओइंक ओइंक!', 'Oink oink!', 'ಗುರ್ ಗುರ್!', 'Gur gur!'),
  animalSound('🦆', 'duck', 'Quack quack!', 'क्वैक क्वैक!', 'Quack quack!', 'ಕ್ವಾಕ್ ಕ್ವಾಕ್!', 'Quack quack!'),
  animalSound('🐓', 'rooster', 'Cock-a-doodle-doo!', 'कुकड़ू कूँ!', 'Kukdoo koon!', 'ಕೊಕ್ಕೊಕ್ಕೋ!', 'Kokkokkoo!'),
  animalSound('🐸', 'frog', 'Ribbit ribbit!', 'टर्र टर्र!', 'Tarr tarr!', 'ವಟ ವಟ!', 'Vata vata!'),
  animalSound('🐝', 'bee', 'Bzzzz!', 'भन भन!', 'Bhan bhan!', 'ಝೇಂ ಝೇಂ!', 'Jhen jhen!'),
  animalSound('🦉', 'owl', 'Hoo hoo!', 'हू हू!', 'Hoo hoo!', 'ಗೂ ಗೂ!', 'Goo goo!'),
  animalSound('🐴', 'horse', 'Neigh!', 'हिन हिन!', 'Hin hin!', 'ಹೀ ಹೀ!', 'Hee hee!'),
  animalSound('🐭', 'mouse', 'Squeak squeak!', 'चूँ चूँ!', 'Choon choon!', 'ಚೀಂ ಚೀಂ!', 'Cheen cheen!')
];
addGame(
  'sounds',
  'C',
  '🔊',
  Label('Who is making that noise?', 'यह आवाज़ किसकी?', 'ಈ ಸದ್ದು ಯಾರದು?'),
  async (scene, turn) => {
    const B = ANIMAL_SOUNDS;
    const child = scene.me(20, 44, 25);
    const used = shuffle(B).slice(0, 6);
    await scene.host(
      Label('Shh! Somebody is behind the bush. Listen!', 'श्श! झाड़ी के पीछे कोई है। सुनो!', 'ಶ್! ಪೊದೆಯ ಹಿಂದೆ ಯಾರೋ ಇದ್ದಾರೆ. ಕೇಳು!'),
      'think',
      null,
      'listen'
    );
    for (let round = 0; round < used.length; round++) {
      const x = used[round];
      const an = scene.prop(64, 52, 30, x.e);
      const bu = scene.prop(
        64,
        44,
        52,
        `<svg viewBox="0 0 120 80" style="width:1em">
      <g fill="#3f9d5d">
        <circle cx="24" cy="54" r="24"/>
        <circle cx="96" cy="54" r="24"/>
        <circle cx="60" cy="40" r="34"/>
        <path d="M4 58h112v20H4z"/>
      </g>
      <g fill="#4fb56a">
        <circle cx="30" cy="50" r="19"/>
        <circle cx="90" cy="50" r="19"/>
        <circle cx="60" cy="38" r="28"/>
      </g>
    </svg>`
      );
      an.style.zIndex = 300;
      bu.style.zIndex = 320;
      an.style.opacity = 0;
      const noise = () => {
        Sound.animal(x.k);
        bu.classList.remove('wob');
        void bu.offsetWidth;
        bu.classList.add('wob');
      };
      noise();
      child.do('wow', 'listen');
      await scene.wait(1700);
      scene.tapOn(bu, noise, false);
      const op = shuffle([x, ...shuffle(B.filter(y => y.k !== x.k)).slice(0, gameLevel() > 2 ? 3 : 2)]);
      while (true) {
        const i = await scene.pick(
          op.map(y => pictureTile(y.e)),
          [op.indexOf(x)],
          op.length > 3 ? 'four' : ''
        );
        if (op[i] === x) break;
        Sound.animal(op[i].k);
        child.do('joy', 'shake');
        await scene.wait(1300);
        await scene.host(
          Label('That is a funny one! Listen again!', 'यह तो मज़ेदार है! फिर से सुनो!', 'ಇದು ತಮಾಷೆ! ಮತ್ತೆ ಕೇಳು!'),
          'wink',
          null,
          'listen'
        );
        noise();
        await scene.wait(1400);
      }
      an.style.opacity = 1;
      an.at(64, 84, 420);
      noise();
      scene.spark(64, 90, 2);
      child.do('joy', 'jump');
      await scene.wait(1100);
      await scene.host(Label('Now you do it!', 'अब तुम करो!', 'ಈಗ ನೀನು ಮಾಡು!'), 'big', null, 'listen');
      const how = await scene.talk(x.w, { need: 0.5 });
      child.do('joy', 'dance');
      Sound.animal(x.k);
      if (round === 1) await scene.yay(how);
      else await scene.wait(700);
      an.remove();
      bu.remove();
      child.do('smile', '');
    }
    Sound.win();
    await scene.wait(500);
  }
);
