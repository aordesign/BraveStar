/*
  WORDS 4: the words the games use: food, things, spoken lines, stage acts, silly answers, stories and the 120 stickers.
*/
/* ===================== words for the games ===================== */
const I = (e, en, hi, hr, kn, kr, x) => Object.assign({ e, w: Phrase(en, hi, hr, kn, kr) }, x);
const FOODS = [
  I('🥭', 'Mango', 'आम', 'Aam', 'ಮಾವು', 'Maavu'),
  I('🍌', 'Banana', 'केला', 'Kela', 'ಬಾಳೆಹಣ್ಣು', 'Baalehannu'),
  I('🍎', 'Apple', 'सेब', 'Seb', 'ಸೇಬು', 'Sebu'),
  I('🍓', 'Strawberry', 'स्ट्रॉबेरी', 'Strawberry', 'ಸ್ಟ್ರಾಬೆರಿ', 'Strawberry'),
  I('🍪', 'Biscuit', 'बिस्कुट', 'Biskut', 'ಬಿಸ್ಕತ್ತು', 'Biskattu'),
  I('🥪', 'Sandwich', 'सैंडविच', 'Sandwich', 'ಸ್ಯಾಂಡ್‌ವಿಚ್', 'Sandwich'),
  I('🧃', 'Juice', 'जूस', 'Juice', 'ಜ್ಯೂಸ್', 'Juice', { m: 1 }),
  I('🥛', 'Milk', 'दूध', 'Doodh', 'ಹಾಲು', 'Haalu', { m: 1 }),
  I('🍦', 'Ice cream', 'आइसक्रीम', 'Ice cream', 'ಐಸ್ ಕ್ರೀಮ್', 'Ice cream', { m: 1 }),
  I('🍫', 'Chocolate', 'चॉकलेट', 'Chocolate', 'ಚಾಕೊಲೇಟ್', 'Chocolate', { m: 1 })
];
const THINGS = [
  I('🐘', 'Elephant', 'हाथी', 'Haathi', 'ಆನೆ', 'Aane'),
  I('🦁', 'Lion', 'शेर', 'Sher', 'ಸಿಂಹ', 'Simha'),
  I('🐒', 'Monkey', 'बंदर', 'Bandar', 'ಕೋತಿ', 'Koti'),
  I('🐟', 'Fish', 'मछली', 'Machhli', 'ಮೀನು', 'Meenu'),
  I('🦋', 'Butterfly', 'तितली', 'Titli', 'ಚಿಟ್ಟೆ', 'Chitte'),
  I('⚽', 'Ball', 'गेंद', 'Gend', 'ಚೆಂಡು', 'Chendu'),
  I('🚗', 'Car', 'कार', 'Car', 'ಕಾರು', 'Kaaru'),
  I('🚂', 'Train', 'ट्रेन', 'Train', 'ರೈಲು', 'Railu'),
  I('🚀', 'Rocket', 'रॉकेट', 'Rocket', 'ರಾಕೆಟ್', 'Rocket'),
  I('🌳', 'Tree', 'पेड़', 'Ped', 'ಮರ', 'Mara'),
  I('☂️', 'Umbrella', 'छाता', 'Chhaata', 'ಕೊಡೆ', 'Kode'),
  I('🎈', 'Balloon', 'ग़ुब्बारा', 'Gubbaara', 'ಬಲೂನ್', 'Balloon'),
  I('📖', 'Book', 'किताब', 'Kitaab', 'ಪುಸ್ತಕ', 'Pustaka'),
  I('🔑', 'Key', 'चाबी', 'Chaabi', 'ಕೀಲಿ', 'Keeli'),
  I('👟', 'Shoe', 'जूता', 'Joota', 'ಶೂ', 'Shoe'),
  I('🐢', 'Turtle', 'कछुआ', 'Kachhua', 'ಆಮೆ', 'Aame'),
  I('🥁', 'Drum', 'ढोल', 'Dhol', 'ಡ್ರಮ್', 'Drum'),
  I('🌙', 'Moon', 'चाँद', 'Chaand', 'ಚಂದ್ರ', 'Chandra'),
  I('🧸', 'Teddy', 'टेडी', 'Teddy', 'ಟೆಡ್ಡಿ', 'Teddy'),
  I('🍉', 'Watermelon', 'तरबूज़', 'Tarbooz', 'ಕಲ್ಲಂಗಡಿ', 'Kallangadi')
];
// English needs "a" or "an"
const withArticle = w => (/^[aeiou]/i.test(w) ? 'an ' : 'a ') + w.toLowerCase();
// short lines spoken in many games
const SPOKEN = {
  // spoken lines in the practice language
  hi: Phrase('Hi! I am {f}!', 'हाय! मैं {f} हूँ!', 'Hi! Main {f} hoon!', 'ಹಾಯ್! ನಾನು {f}!', 'Hi! Naanu {f}!'),
  like: Phrase('I like {w}!', 'मुझे {w} पसंद है!', 'Mujhe {w} pasand hai!', 'ನನಗೆ {w} ಇಷ್ಟ!', 'Nanage {w} ishta!'),
  hif: Phrase('Hi, {f}!', 'हाय, {f}!', 'Hi, {f}!', 'ಹಾಯ್, {f}!', 'Hi, {f}!'),
  hin: Phrase('Hi, {n}!', 'हाय, {n}!', 'Hi, {n}!', 'ಹಾಯ್, {n}!', 'Hi, {n}!'),
  gm: Phrase('Good morning!', 'गुड मॉर्निंग!', 'Good morning!', 'ಗುಡ್ ಮಾರ್ನಿಂಗ್!', 'Good morning!'),
  wake: Phrase('Wake up!', 'उठो, उठो!', 'Utho, utho!', 'ಎದ್ದೇಳು!', 'Eddelu!'),
  wakef: Phrase('{f}, wake up!', '{f}, उठो!', '{f}, utho!', '{f}, ಎದ್ದೇಳು!', '{f}, eddelu!'),
  boo: Phrase('Boo!', 'भौं!', 'Bhaun!', 'ಬೂ!', 'Boo!'),
  found: Phrase('You found me!', 'मुझे ढूँढ लिया!', 'Mujhe dhoondh liya!', 'ನನ್ನನ್ನು ಹುಡುಕಿದೆ!', 'Nannannu hudukide!'),
  please: Phrase('{w}, please!', '{w} दीजिए!', '{w} deejiye!', '{w} ಕೊಡಿ!', '{w} kodi!'),
  want: Phrase('{w}, please!', 'मुझे {w} चाहिए!', 'Mujhe {w} chaahiye!', 'ನನಗೆ {w} ಬೇಕು!', 'Nanage {w} beku!'),
  what: Phrase('What would you like?', 'तुम्हें क्या चाहिए?', 'Tumhein kya chaahiye?', 'ನಿನಗೆ ಏನು ಬೇಕು?', 'Ninage enu beku?'),
  thanks: Phrase('Thank you!', 'शुक्रिया!', 'Shukriya!', 'ಥ್ಯಾಂಕ್ಸ್!', 'Thanks!'),
  yum: Phrase('Yummy!', 'मज़ेदार!', 'Mazedaar!', 'ತುಂಬಾ ರುಚಿ!', 'Tumba ruchi!'),
  present: Phrase('Present, {T}!', 'उपस्थित, {T}!', 'Upasthit, {T}!', 'ಹಾಜರ್, {T}!', 'Haajar, {T}!'),
  notme: Phrase(
    'Hee hee, that is me!',
    'ही ही, वह तो मैं हूँ!',
    'Hee hee, voh to main hoon!',
    'ಹಿ ಹಿ, ಅದು ನಾನು!',
    'Hi hi, adu naanu!'
  ),
  play: Phrase('Can I play?', 'क्या मैं भी खेलूँ?', 'Kya main bhi kheloon?', 'ನಾನೂ ಆಡಲಾ?', 'Naanoo aadalaa?'),
  come: Phrase('Yes! Come, come!', 'हाँ! आओ, आओ!', 'Haan! Aao, aao!', 'ಹೂಂ! ಬಾ, ಬಾ!', 'Hoon! Baa, baa!'),
  isit: Phrase('Is it {a}?', 'क्या यह {w} है?', 'Kya yeh {w} hai?', 'ಇದು {w} ನಾ?', 'Idu {w} naa?'),
  itis: Phrase('It is {a}!', 'यह {w} है!', 'Yeh {w} hai!', 'ಇದು {w}!', 'Idu {w}!'),
  yes: Phrase('Yes, {n}?', 'हाँ, {n}?', 'Haan, {n}?', 'ಹೇಳು, {n}?', 'Helu, {n}?'),
  right: Phrase('Yes, it is!', 'हाँ, बिल्कुल!', 'Haan, bilkul!', 'ಹೌದು, ಅದೇ!', 'Houdu, ade!'),
  good: Phrase('Good try!', 'अच्छी कोशिश!', 'Achchhi koshish!', 'ಒಳ್ಳೆ ಪ್ರಯತ್ನ!', 'Olle prayatna!'),
  me: Phrase('Me too!', 'मुझे भी!', 'Mujhe bhi!', 'ನನಗೂ!', 'Nanagoo!'),
  i: Phrase('I choose {w}!', 'मुझे {w} पसंद है!', 'Mujhe {w} pasand hai!', 'ನನಗೆ {w} ಇಷ್ಟ!', 'Nanage {w} ishta!'),
  feel: Phrase(
    'Thank you! I feel better!',
    'शुक्रिया! अब अच्छा लग रहा है!',
    'Shukriya! Ab achchha lag raha hai!',
    'ಥ್ಯಾಂಕ್ಸ್! ಈಗ ಚೆನ್ನಾಗಿದೆ!',
    'Thanks! Eega chennaagide!'
  ),
  hf: Phrase('High five!', 'हाई-फ़ाइव!', 'High five!', 'ಹೈ-ಫೈವ್!', 'High five!'),
  told: Phrase(
    'Thank you for telling me!',
    'बताने के लिए शुक्रिया!',
    'Bataane ke liye shukriya!',
    'ಹೇಳಿದ್ದಕ್ಕೆ ಥ್ಯಾಂಕ್ಸ್!',
    'Helidakke thanks!'
  )
};
const DOOR_WORDS = [
  Phrase('Knock knock!', 'ठक ठक!', 'Thak thak!', 'ಟಕ್ ಟಕ್!', 'Tak tak!'),
  Phrase('May I come in?', 'क्या मैं अंदर आऊँ?', 'Kya main andar aaoon?', 'ಒಳಗೆ ಬರಲಾ?', 'Olage baralaa?'),
  Phrase(
    'Hello! Is anyone there?',
    'सुनो! कोई है?',
    'Suno! Koi hai?',
    'ಹಲೋ! ಯಾರಾದರೂ ಇದ್ದೀರಾ?',
    'Hello! Yaaraadaroo iddeeraa?'
  ),
  Phrase('Please open!', 'दरवाज़ा खोलो ना!', 'Darwaaza kholo na!', 'ಬಾಗಿಲು ತೆಗೆಯಿರಿ!', 'Baagilu tegeyiri!'),
  Phrase('It is me, {n}!', 'मैं हूँ, {n}!', 'Main hoon, {n}!', 'ನಾನು, {n}!', 'Naanu, {n}!'),
  Phrase('Excuse me!', 'ज़रा सुनिए!', 'Zara suniye!', 'ಸ್ವಲ್ಪ ಕೇಳಿ!', 'Swalpa keli!')
];
// [picture, silly thing to say]: offered beside the good answers, so choosing wrong is funny
const SILLY_ANSWERS = [
  [
    '🐘',
    Phrase(
      'My elephant ate my homework!',
      'मेरा हाथी होमवर्क खा गया!',
      'Mera haathi homework kha gaya!',
      'ನನ್ನ ಆನೆ ಹೋಮ್‌ವರ್ಕ್ ತಿಂದಿತು!',
      'Nanna aane homework tindithu!'
    )
  ],
  [
    '🍌',
    Phrase(
      'Banana, banana, banana!',
      'केला, केला, केला!',
      'Kela, kela, kela!',
      'ಬಾಳೆಹಣ್ಣು, ಬಾಳೆಹಣ್ಣು!',
      'Baalehannu, baalehannu!'
    )
  ],
  [
    '🧦',
    Phrase(
      'My socks are singing!',
      'मेरे मोज़े गा रहे हैं!',
      'Mere moze ga rahe hain!',
      'ನನ್ನ ಸಾಕ್ಸ್ ಹಾಡುತ್ತಿದೆ!',
      'Nanna socks haaduttide!'
    )
  ],
  [
    '🐟',
    Phrase(
      'There is a fish in my hat!',
      'मेरी टोपी में मछली है!',
      'Meri topi mein machhli hai!',
      'ನನ್ನ ಟೋಪಿಯಲ್ಲಿ ಮೀನು ಇದೆ!',
      'Nanna topiyalli meenu ide!'
    )
  ],
  [
    '🥔',
    Phrase(
      'I am a flying potato!',
      'मैं उड़ता हुआ आलू हूँ!',
      'Main udta hua aaloo hoon!',
      'ನಾನು ಹಾರುವ ಆಲೂಗಡ್ಡೆ!',
      'Naanu haaruva aaloogadde!'
    )
  ],
  ['🐮', Phrase('Moo! I am a cow!', 'मूँ! मैं गाय हूँ!', 'Moo! Main gaay hoon!', 'ಅಂಬಾ! ನಾನು ಹಸು!', 'Ambaa! Naanu hasu!')]
];
// [picture, what Starry asks for, what the child says on stage]
const STAGE_ACTS = [
  [
    '🦁',
    Label('Roar like a lion!', 'शेर की तरह दहाड़ो!', 'ಸಿಂಹದಂತೆ ಘರ್ಜಿಸು!'),
    Phrase('Roarrr!', 'दहाड़!', 'Roarrr!', 'ಗರ್ರ್!', 'Garrr!')
  ],
  [
    '🎵',
    Label('Sing la la la!', 'गाओ ला ला ला!', 'ಹಾಡು ಲಾ ಲಾ ಲಾ!'),
    Phrase('La la la!', 'ला ला ला!', 'La la la!', 'ಲಾ ಲಾ ಲಾ!', 'La la la!')
  ],
  [
    '⭐',
    Label('Shout your name!', 'अपना नाम ज़ोर से बोलो!', 'ನಿನ್ನ ಹೆಸರನ್ನು ಜೋರಾಗಿ ಹೇಳು!'),
    Phrase('I am {n}!', 'मैं {n} हूँ!', 'Main {n} hoon!', 'ನಾನು {n}!', 'Naanu {n}!')
  ],
  [
    '🚂',
    Label('Be a train!', 'ट्रेन बन जाओ!', 'ರೈಲು ಆಗು!'),
    Phrase('Choo choo!', 'छुक छुक!', 'Chhuk chhuk!', 'ಚುಕು ಬುಕು!', 'Chuku buku!')
  ],
  ['🔢', Label('Count to five!', 'पाँच तक गिनो!', 'ಐದರವರೆಗೆ ಎಣಿಸು!'), SCENES.find(s => s.id === 'count').p[0]],
  [
    '🐸',
    Label('Talk like a frog!', 'मेंढक की तरह बोलो!', 'ಕಪ್ಪೆಯಂತೆ ಮಾತಾಡು!'),
    Phrase('Ribbit, ribbit!', 'टर्र टर्र!', 'Tarr tarr!', 'ವಟ ವಟ!', 'Vata vata!')
  ],
  [
    '😂',
    Label('Laugh like a giant!', 'राक्षस की तरह हँसो!', 'ದೈತ್ಯನಂತೆ ನಗು!'),
    Phrase('Ho ho ho!', 'हो हो हो!', 'Ho ho ho!', 'ಹೋ ಹೋ ಹೋ!', 'Ho ho ho!')
  ],
  ['🌞', Label('Greet everyone!', 'सबको नमस्ते कहो!', 'ಎಲ್ಲರಿಗೂ ನಮಸ್ಕಾರ ಹೇಳು!'), SCENES.find(s => s.id === 'greet').p[1]],
  [
    '🐓',
    Label('Wake them like a rooster!', 'मुर्ग़े की तरह जगाओ!', 'ಕೋಳಿಯಂತೆ ಕೂಗು!'),
    Phrase('Cock-a-doodle-doo!', 'कुकड़ूँ कूँ!', 'Kukdoo koo!', 'ಕೊಕ್ಕೊಕ್ಕೋ!', 'Kokkokko!')
  ],
  ['🌈', Label('Say your colours!', 'रंगों के नाम बोलो!', 'ಬಣ್ಣಗಳ ಹೆಸರು ಹೇಳು!'), SCENES.find(s => s.id === 'count').p[1]],
  [
    '🧸',
    Label('Show them your toy!', 'सबको अपना खिलौना दिखाओ!', 'ನಿನ್ನ ಆಟಿಕೆ ತೋರಿಸು!'),
    SCENES.find(s => s.id === 'show').p[0]
  ],
  [
    '🙏',
    Label('Thank everyone!', 'सबको शुक्रिया कहो!', 'ಎಲ್ಲರಿಗೂ ಥ್ಯಾಂಕ್ಸ್ ಹೇಳು!'),
    Phrase('Thank you, friends!', 'शुक्रिया दोस्तो!', 'Shukriya dosto!', 'ಥ್ಯಾಂಕ್ಸ್ ಸ್ನೇಹಿತರೇ!', 'Thanks snehitare!')
  ]
];
// [mood, what helps, what happened, what the child can say]
const SAD_FRIENDS = [
  // [mood, picture, best helper, what happened, kind words]
  [
    'sad',
    '⚽',
    Label('{f} has no one to play with.', '{f} के साथ खेलने वाला कोई नहीं है।', '{f} ಜೊತೆ ಆಡಲು ಯಾರೂ ಇಲ್ಲ.'),
    Phrase(
      'Come, play with me!',
      'आओ, मेरे साथ खेलो!',
      'Aao, mere saath khelo!',
      'ಬಾ, ನನ್ನ ಜೊತೆ ಆಡು!',
      'Baa, nanna jote aadu!'
    )
  ],
  [
    'sad',
    '🩹',
    Label('Ouch! {f} fell down.', 'आह! {f} को चोट लगी।', 'ಅಯ್ಯೋ! {f} ಬಿದ್ದು ಪೆಟ್ಟಾಯಿತು.'),
    Phrase('Are you okay?', 'तुम ठीक हो?', 'Tum theek ho?', 'ಪೆಟ್ಟಾಯಿತಾ?', 'Pettaayitaa?')
  ],
  [
    'shy',
    '🤗',
    Label('{f} is scared of the thunder.', '{f} को बादल की गरज से डर लगा।', '{f} ಗೆ ಗುಡುಗಿನ ಭಯ.'),
    Phrase('Hold my hand!', 'मेरा हाथ पकड़ो!', 'Mera haath pakdo!', 'ನನ್ನ ಕೈ ಹಿಡಿ!', 'Nanna kai hidi!')
  ],
  [
    'shy',
    '💧',
    Label('{f} is very thirsty.', '{f} को बहुत प्यास लगी है।', '{f} ಗೆ ತುಂಬಾ ಬಾಯಾರಿಕೆ.'),
    Phrase('Here, take some water!', 'लो, पानी पियो!', 'Lo, paani piyo!', 'ತಗೋ, ನೀರು ಕುಡಿ!', 'Tago, neeru kudi!')
  ],
  [
    'angry',
    '🎈',
    Label('{f} lost a balloon and is cross.', '{f} का ग़ुब्बारा उड़ गया।', '{f} ಬಲೂನ್ ಹಾರಿಹೋಯಿತು.'),
    Phrase('Take my balloon!', 'मेरा ग़ुब्बारा ले लो!', 'Mera gubbaara le lo!', 'ನನ್ನ ಬಲೂನ್ ತಗೋ!', 'Nanna balloon tago!')
  ],
  [
    'sad',
    '🖍️',
    Label('{f} broke a crayon.', '{f} का क्रेयॉन टूट गया।', '{f} ಕ್ರೇಯಾನ್ ಮುರಿಯಿತು.'),
    Phrase('You can use mine!', 'मेरा ले लो!', 'Mera le lo!', 'ನನ್ನದು ತಗೋ!', 'Nannadu tago!')
  ]
];
// the pieces of a silly story: who, where, what
const STORY_PARTS = {
  who: [
    ['elephant', '🐘', 'An elephant', 'एक हाथी', 'ಒಂದು ಆನೆ'],
    ['lion', '🦁', 'A lion', 'एक शेर', 'ಒಂದು ಸಿಂಹ'],
    ['monkey', '🐵', 'A monkey', 'एक बंदर', 'ಒಂದು ಕೋತಿ'],
    ['bear', '🐻', 'A bear', 'एक भालू', 'ಒಂದು ಕರಡಿ']
  ],
  where: [
    ['class', '✏️', 'came to our class', 'हमारी कक्षा में आया', 'ನಮ್ಮ ತರಗತಿಗೆ ಬಂದು'],
    ['canteen', '🥪', 'came to the lunch room', 'खाने के कमरे में आया', 'ಊಟದ ಕೋಣೆಗೆ ಬಂದು'],
    ['space', '🚀', 'went to space', 'अंतरिक्ष में गया', 'ಬಾಹ್ಯಾಕಾಶಕ್ಕೆ ಹೋಗಿ'],
    ['sea', '🌊', 'went into the sea', 'समुद्र में गया', 'ಸಮುದ್ರಕ್ಕೆ ಹೋಗಿ']
  ],
  what: [
    ['dance', '💃', 'and danced!', 'और नाचने लगा!', 'ಕುಣಿಯಿತು!'],
    ['nap', '😴', 'and fell asleep!', 'और सो गया!', 'ಮಲಗಿಬಿಟ್ಟಿತು!'],
    ['shake', '🤧', 'and sneezed!', 'और ज़ोर से छींका!', 'ಜೋರಾಗಿ ಸೀನಿತು!'],
    ['spin', '🌀', 'and spun around!', 'और गोल-गोल घूमने लगा!', 'ಗಿರಗಿರ ತಿರುಗಿತು!']
  ]
};
// one sticker for each day
const STICKERS = [
  '🦄',
  '🐯',
  '🦊',
  '🐼',
  '🐸',
  '🐙',
  '🦖',
  '🐳',
  '🦋',
  '🐝',
  '🐞',
  '🦜',
  '🐧',
  '🦉',
  '🦁',
  '🐨',
  '🐰',
  '🐢',
  '🦀',
  '🐬',
  '🦩',
  '🐘',
  '🦒',
  '🐫',
  '🦔',
  '🐿️',
  '🦚',
  '🐲',
  '🦈',
  '🐌',
  '🍕',
  '🍩',
  '🧁',
  '🍭',
  '🍓',
  '🍉',
  '🥭',
  '🍍',
  '🥥',
  '🍿',
  '🌮',
  '🍦',
  '🍪',
  '🥨',
  '🍒',
  '🚀',
  '🛸',
  '🚁',
  '🚂',
  '🏎️',
  '🚜',
  '⛵',
  '🚲',
  '🛴',
  '🎡',
  '🎢',
  '🎠',
  '🏰',
  '🗼',
  '⛺',
  '🌈',
  '⚡',
  '🌟',
  '🌙',
  '☀️',
  '❄️',
  '🌻',
  '🌵',
  '🍄',
  '🌴',
  '🎈',
  '🎁',
  '🎉',
  '🪁',
  '⚽',
  '🏀',
  '🏏',
  '🏸',
  '🥇',
  '🏆',
  '🎸',
  '🥁',
  '🎺',
  '🎻',
  '🎹',
  '🎤',
  '🎧',
  '🎨',
  '🖍️',
  '🎬',
  '🎩',
  '👑',
  '🕶️',
  '🧢',
  '👟',
  '🧦',
  '🎒',
  '💎',
  '🔮',
  '🧸',
  '🤖',
  '👾',
  '👽',
  '👻',
  '🤡',
  '🥷',
  '🧙',
  '🧚',
  '🦸',
  '🧜',
  '🪄',
  '💡',
  '🔭',
  '🧲',
  '🧩',
  '🎯',
  '🪅',
  '🌍',
  '❤️',
  '⭐'
];
