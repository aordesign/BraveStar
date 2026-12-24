/*
  WORDS 1: languages, and 20 everyday moments at school.

  Every text exists in English (en), Hindi (hi) and Kannada (kn).
    Label(en, hi, kn)            what Starry or a screen says
    Phrase(en, hi, hr, kn, kr)   what people say aloud in the story; hr and kr are the same words in English letters
  Places to fill in: {n} the child's name, {T} Ma'am or Sir, {f} a friend, {w} a word, {a} {b} anything else.

  A moment in SCENES: id, a = who is there (teacher or friends), bg = place, prop = picture, t = title,
  s = what is happening, q = what the other person says, p = good things to answer, mood and arm = how the child looks.
*/
/* Every text is {en, hi, kn}. Phrases a child or teacher says also carry hr / kr: the same words in English letters. */
// name of the language, and the code a phone uses for its voice
const LANGS = { en: ['English', 'en-IN'], hi: ['हिन्दी', 'hi-IN'], kn: ['ಕನ್ನಡ', 'kn-IN'] };
// how teachers are addressed
const TITLE = {
  maam: { en: "Ma'am", hi: 'मैम', kn: 'ಮೇಡಂ', hr: "Ma'am", kr: 'Madam' },
  sir: { en: 'Sir', hi: 'सर', kn: 'ಸರ್', hr: 'Sir', kr: 'Sir' }
};
const Phrase = (en, hi, hr, kn, kr) => ({ en, hi, hr, kn, kr });
const Label = (en, hi, kn) => ({ en, hi, kn });

// {n} = child's name, {T} = Ma'am / Sir
const SCENES = [
  {
    id: 'register',
    a: 'teacher',
    bg: 'class',
    prop: '📋',
    t: Label('Attendance', 'हाज़िरी', 'ಹಾಜರಿ'),
    s: Label(
      'It is attendance time. Now it is your turn!',
      'हाज़िरी का समय है। अब तुम्हारी बारी है!',
      'ಹಾಜರಿ ಕರೆಯುವ ಸಮಯ. ಈಗ ನಿನ್ನ ಸರದಿ!'
    ),
    q: Phrase('{n}?', '{n}?', '{n}?', '{n}?', '{n}?'),
    p: [
      Phrase('Present, {T}!', 'उपस्थित, {T}!', 'Upasthit, {T}!', 'ಹಾಜರ್, {T}!', 'Haajar, {T}!'),
      Phrase(
        'I am here, {T}!',
        'मैं यहाँ हूँ, {T}!',
        'Main yahaan hoon, {T}!',
        'ನಾನು ಇಲ್ಲಿದ್ದೇನೆ, {T}!',
        'Naanu illiddene, {T}!'
      )
    ]
  },
  {
    id: 'name',
    a: 'teacher',
    bg: 'class',
    prop: '👋',
    t: Label('My name', 'मेरा नाम', 'ನನ್ನ ಹೆಸರು'),
    s: Label('The teacher asked your name.', 'टीचर ने तुम्हारा नाम पूछा।', 'ಟೀಚರ್ ನಿನ್ನ ಹೆಸರು ಕೇಳಿದರು.'),
    q: Phrase('What is your name?', 'तुम्हारा नाम क्या है?', 'Tumhaara naam kya hai?', 'ನಿನ್ನ ಹೆಸರೇನು?', 'Ninna hesarenu?'),
    p: [
      Phrase('My name is {n}.', 'मेरा नाम {n} है।', 'Mera naam {n} hai.', 'ನನ್ನ ಹೆಸರು {n}.', 'Nanna hesaru {n}.'),
      Phrase('I am {n}.', 'मैं {n} हूँ।', 'Main {n} hoon.', 'ನಾನು {n}.', 'Naanu {n}.')
    ]
  },
  {
    id: 'like',
    a: 'teacher',
    bg: 'class',
    prop: '🎨',
    t: Label('What I like', 'मेरी पसंद', 'ನನಗೆ ಇಷ್ಟ'),
    s: Label(
      'The teacher asked what you like. Every answer is right!',
      'टीचर ने तुम्हारी पसंद पूछी। हर जवाब सही है!',
      'ಟೀಚರ್ ನಿನಗೆ ಯಾವುದು ಇಷ್ಟ ಎಂದು ಕೇಳಿದರು. ಎಲ್ಲಾ ಉತ್ತರಗಳೂ ಸರಿ!'
    ),
    q: Phrase(
      'Which colour do you like?',
      'तुम्हें कौन-सा रंग पसंद है?',
      'Tumhein kaun-sa rang pasand hai?',
      'ನಿನಗೆ ಯಾವ ಬಣ್ಣ ಇಷ್ಟ?',
      'Ninage yaava banna ishta?'
    ),
    p: [
      Phrase(
        'I like red.',
        'मुझे लाल रंग पसंद है।',
        'Mujhe laal rang pasand hai.',
        'ನನಗೆ ಕೆಂಪು ಬಣ್ಣ ಇಷ್ಟ.',
        'Nanage kempu banna ishta.'
      ),
      Phrase(
        'I like blue.',
        'मुझे नीला रंग पसंद है।',
        'Mujhe neela rang pasand hai.',
        'ನನಗೆ ನೀಲಿ ಬಣ್ಣ ಇಷ್ಟ.',
        'Nanage neeli banna ishta.'
      )
    ]
  },
  {
    id: 'know',
    a: 'teacher',
    bg: 'class',
    prop: '🐘',
    arm: 'up',
    t: Label('I know!', 'मुझे पता है!', 'ನನಗೆ ಗೊತ್ತು!'),
    s: Label('You know the answer! Put your hand up.', 'तुम्हें जवाब पता है! हाथ उठाओ।', 'ನಿನಗೆ ಉತ್ತರ ಗೊತ್ತು! ಕೈ ಎತ್ತು.'),
    q: Phrase('What is this?', 'यह क्या है?', 'Yeh kya hai?', 'ಇದು ಏನು?', 'Idu enu?'),
    p: [
      Phrase('It is an elephant.', 'यह हाथी है।', 'Yeh haathi hai.', 'ಇದು ಆನೆ.', 'Idu aane.'),
      Phrase(
        'I think it is an elephant.',
        'मुझे लगता है, यह हाथी है।',
        'Mujhe lagta hai, yeh haathi hai.',
        'ಇದು ಆನೆ ಅನಿಸುತ್ತದೆ.',
        'Idu aane anisuttade.'
      )
    ]
  },
  {
    id: 'dontknow',
    a: 'teacher',
    bg: 'class',
    prop: '🕷️',
    mood: 'shy',
    t: Label("I don't know yet", 'मुझे अभी नहीं पता', 'ಇನ್ನೂ ಗೊತ್ತಿಲ್ಲ'),
    s: Label(
      "You don't know the answer. That is okay. You can still speak!",
      'जवाब नहीं पता? कोई बात नहीं। फिर भी बोल सकते हैं!',
      'ಉತ್ತರ ಗೊತ್ತಿಲ್ಲವೇ? ಪರವಾಗಿಲ್ಲ. ಆದರೂ ಮಾತಾಡಬಹುದು!'
    ),
    q: Phrase(
      'How many legs does a spider have?',
      'मकड़ी के कितने पैर होते हैं?',
      'Makdi ke kitne pair hote hain?',
      'ಜೇಡಕ್ಕೆ ಎಷ್ಟು ಕಾಲುಗಳಿವೆ?',
      'Jedakke eshtu kaalugalive?'
    ),
    p: [
      Phrase(
        "I don't know yet.",
        'मुझे अभी नहीं पता।',
        'Mujhe abhi nahin pata.',
        'ನನಗೆ ಇನ್ನೂ ಗೊತ್ತಿಲ್ಲ.',
        'Nanage innoo gottilla.'
      ),
      Phrase(
        'Please help me, {T}.',
        '{T}, मेरी मदद कीजिए।',
        '{T}, meri madad keejiye.',
        '{T}, ನನಗೆ ಸಹಾಯ ಮಾಡಿ.',
        '{T}, nanage sahaaya maadi.'
      )
    ]
  },

  {
    id: 'toilet',
    a: 'help',
    bg: 'class',
    prop: '🚻',
    arm: 'up',
    t: Label('Toilet', 'टॉयलेट', 'ಟಾಯ್ಲೆಟ್'),
    s: Label(
      'You need the toilet. You can ask at any time.',
      'तुम्हें टॉयलेट जाना है। कभी भी पूछ सकते हैं।',
      'ನೀನು ಟಾಯ್ಲೆಟ್‌ಗೆ ಹೋಗಬೇಕು. ಯಾವಾಗ ಬೇಕಾದರೂ ಕೇಳಬಹುದು.'
    ),
    p: [
      Phrase(
        '{T}, may I go to the toilet?',
        '{T}, क्या मैं टॉयलेट जाऊँ?',
        '{T}, kya main toilet jaaoon?',
        '{T}, ನಾನು ಟಾಯ್ಲೆಟ್‌ಗೆ ಹೋಗಲಾ?',
        '{T}, naanu toilet-ge hogalaa?'
      ),
      Phrase(
        '{T}, I need the toilet.',
        '{T}, मुझे टॉयलेट जाना है।',
        '{T}, mujhe toilet jaana hai.',
        '{T}, ನಾನು ಟಾಯ್ಲೆಟ್‌ಗೆ ಹೋಗಬೇಕು.',
        '{T}, naanu toilet-ge hogabeku.'
      )
    ]
  },
  {
    id: 'water',
    a: 'help',
    bg: 'class',
    prop: '💧',
    arm: 'up',
    t: Label('Water', 'पानी', 'ನೀರು'),
    s: Label('You are thirsty in class.', 'कक्षा में तुम्हें प्यास लगी है।', 'ತರಗತಿಯಲ್ಲಿ ನಿನಗೆ ಬಾಯಾರಿಕೆ ಆಗಿದೆ.'),
    p: [
      Phrase(
        '{T}, may I drink water?',
        '{T}, क्या मैं पानी पी लूँ?',
        '{T}, kya main paani pee loon?',
        '{T}, ನಾನು ನೀರು ಕುಡಿಯಲಾ?',
        '{T}, naanu neeru kudiyalaa?'
      ),
      Phrase(
        '{T}, I am thirsty.',
        '{T}, मुझे प्यास लगी है।',
        '{T}, mujhe pyaas lagi hai.',
        '{T}, ನನಗೆ ಬಾಯಾರಿಕೆ ಆಗಿದೆ.',
        '{T}, nanage baayaarike aagide.'
      )
    ]
  },
  {
    id: 'again',
    a: 'help',
    bg: 'class',
    prop: '❓',
    mood: 'shy',
    t: Label("I didn't understand", 'समझ नहीं आया', 'ಅರ್ಥ ಆಗಲಿಲ್ಲ'),
    s: Label(
      'The teacher said something, but you did not understand.',
      'टीचर ने कुछ कहा, पर तुम्हें समझ नहीं आया।',
      'ಟೀಚರ್ ಏನೋ ಹೇಳಿದರು, ಆದರೆ ನಿನಗೆ ಅರ್ಥ ಆಗಲಿಲ್ಲ.'
    ),
    p: [
      Phrase(
        'I did not understand, {T}.',
        '{T}, मुझे समझ नहीं आया।',
        '{T}, mujhe samajh nahin aaya.',
        '{T}, ನನಗೆ ಅರ್ಥ ಆಗಲಿಲ್ಲ.',
        '{T}, nanage artha aagalilla.'
      ),
      Phrase(
        'Please say it again, {T}.',
        '{T}, फिर से बताइए।',
        '{T}, phir se bataaiye.',
        '{T}, ಇನ್ನೊಮ್ಮೆ ಹೇಳಿ.',
        '{T}, innomme heli.'
      )
    ]
  },
  {
    id: 'unwell',
    a: 'help',
    bg: 'class',
    prop: '🤒',
    mood: 'sad',
    t: Label('Not feeling well', 'तबीयत ठीक नहीं', 'ಹುಷಾರಿಲ್ಲ'),
    s: Label(
      'Your tummy hurts at school. Tell the teacher.',
      'स्कूल में तुम्हारे पेट में दर्द है। टीचर को बताओ।',
      'ಶಾಲೆಯಲ್ಲಿ ನಿನಗೆ ಹೊಟ್ಟೆ ನೋಯುತ್ತಿದೆ. ಟೀಚರ್‌ಗೆ ಹೇಳು.'
    ),
    p: [
      Phrase(
        '{T}, my tummy hurts.',
        '{T}, मेरे पेट में दर्द है।',
        '{T}, mere pet mein dard hai.',
        '{T}, ನನಗೆ ಹೊಟ್ಟೆ ನೋಯುತ್ತಿದೆ.',
        '{T}, nanage hotte noyuttide.'
      ),
      Phrase(
        "{T}, I don't feel well.",
        '{T}, मेरी तबीयत ठीक नहीं है।',
        '{T}, meri tabeeyat theek nahin hai.',
        '{T}, ನನಗೆ ಹುಷಾರಿಲ್ಲ.',
        '{T}, nanage hushaarilla.'
      )
    ]
  },
  {
    id: 'stop',
    a: 'help',
    bg: 'park',
    prop: '✋',
    arm: 'stop',
    mood: 'shy',
    t: Label('Say stop', 'रुको कहना', 'ನಿಲ್ಲಿಸು ಎನ್ನುವುದು'),
    s: Label(
      'Someone keeps pushing you. You can say stop. You can always tell a grown-up.',
      'कोई तुम्हें बार-बार धक्का दे रहा है। तुम "रुको" कह सकते हो। बड़ों को ज़रूर बताओ।',
      'ಯಾರೋ ನಿನ್ನನ್ನು ಪದೇ ಪದೇ ತಳ್ಳುತ್ತಿದ್ದಾರೆ. "ನಿಲ್ಲಿಸು" ಎಂದು ಹೇಳಬಹುದು. ದೊಡ್ಡವರಿಗೆ ಖಂಡಿತ ಹೇಳು.'
    ),
    p: [
      Phrase(
        "Stop! I don't like it.",
        'रुको! मुझे यह अच्छा नहीं लगता।',
        'Ruko! Mujhe yeh achchha nahin lagta.',
        'ನಿಲ್ಲಿಸು! ನನಗೆ ಇದು ಇಷ್ಟ ಇಲ್ಲ.',
        'Nillisu! Nanage idu ishta illa.'
      ),
      Phrase(
        '{T}, they are pushing me.',
        '{T}, ये मुझे धक्का दे रहे हैं।',
        '{T}, ye mujhe dhakka de rahe hain.',
        '{T}, ಇವರು ನನ್ನನ್ನು ತಳ್ಳುತ್ತಿದ್ದಾರೆ.',
        '{T}, ivaru nannannu talluttiddaare.'
      )
    ]
  },

  {
    id: 'hello',
    a: 'friends',
    bg: 'park',
    prop: '👋',
    arm: 'wave',
    t: Label('Say hi', 'हाय कहना', 'ಹಾಯ್ ಹೇಳು'),
    s: Label('You see a new child at school.', 'स्कूल में एक नया बच्चा दिखा।', 'ಶಾಲೆಯಲ್ಲಿ ಒಂದು ಹೊಸ ಮಗು ಇದೆ.'),
    p: [
      Phrase('Hi! I am {n}.', 'हाय! मैं {n} हूँ।', 'Hi! Main {n} hoon.', 'ಹಾಯ್! ನಾನು {n}.', 'Hi! Naanu {n}.'),
      Phrase(
        'Hi! What is your name?',
        'हाय! तुम्हारा नाम क्या है?',
        'Hi! Tumhaara naam kya hai?',
        'ಹಾಯ್! ನಿನ್ನ ಹೆಸರೇನು?',
        'Hi! Ninna hesarenu?'
      )
    ]
  },
  {
    id: 'join',
    a: 'friends',
    bg: 'park',
    prop: '⚽',
    t: Label('Join the game', 'खेल में शामिल होना', 'ಆಟಕ್ಕೆ ಸೇರು'),
    s: Label(
      'Some children are playing. You want to play too.',
      'कुछ बच्चे खेल रहे हैं। तुम्हें भी खेलना है।',
      'ಕೆಲವು ಮಕ್ಕಳು ಆಡುತ್ತಿದ್ದಾರೆ. ನಿನಗೂ ಆಡಬೇಕು.'
    ),
    p: [
      Phrase(
        'Can I play with you?',
        'क्या मैं भी खेलूँ?',
        'Kya main bhi kheloon?',
        'ನಾನೂ ಆಟಕ್ಕೆ ಬರಲಾ?',
        'Naanoo aatakke baralaa?'
      ),
      Phrase(
        'What are you playing?',
        'तुम लोग क्या खेल रहे हो?',
        'Tum log kya khel rahe ho?',
        'ನೀವು ಯಾವ ಆಟ ಆಡುತ್ತಿದ್ದೀರಿ?',
        'Neevu yaava aata aaduttiddeeri?'
      )
    ]
  },
  {
    id: 'share',
    a: 'friends',
    bg: 'class',
    prop: '🖍️',
    t: Label('Sharing', 'बाँटना', 'ಹಂಚಿಕೊಳ್ಳುವುದು'),
    s: Label(
      'A friend wants to use your crayon. You can choose.',
      'एक दोस्त को तुम्हारा क्रेयॉन चाहिए। तुम चुन सकते हो।',
      'ಸ್ನೇಹಿತರಿಗೆ ನಿನ್ನ ಕ್ರೇಯಾನ್ ಬೇಕು. ನೀನೇ ಆಯ್ಕೆ ಮಾಡು.'
    ),
    q: Phrase(
      'Can I use your crayon?',
      'क्या मैं तुम्हारा क्रेयॉन ले लूँ?',
      'Kya main tumhaara crayon le loon?',
      'ನಿನ್ನ ಕ್ರೇಯಾನ್ ತಗೊಳ್ಳಲಾ?',
      'Ninna crayon tagollalaa?'
    ),
    p: [
      Phrase('Yes, take it.', 'हाँ, ले लो।', 'Haan, le lo.', 'ಹೂಂ, ತಗೋ.', 'Hoon, tago.'),
      Phrase(
        'You can have it after me.',
        'मेरे बाद ले लेना।',
        'Mere baad le lena.',
        'ನಾನು ಮುಗಿಸಿದ ಮೇಲೆ ತಗೋ.',
        'Naanu mugisida mele tago.'
      )
    ]
  },
  {
    id: 'later',
    a: 'friends',
    bg: 'park',
    prop: '🪁',
    mood: 'sad',
    t: Label('When they say no', 'जब कोई मना करे', 'ಬೇಡ ಎಂದಾಗ'),
    s: Label(
      'They said no this time. It happens to everyone.',
      'इस बार उन्होंने मना कर दिया। ऐसा सबके साथ होता है।',
      'ಈ ಸಲ ಬೇಡ ಎಂದರು. ಇದು ಎಲ್ಲರಿಗೂ ಆಗುತ್ತದೆ.'
    ),
    q: Phrase(
      'Not now. The game is full.',
      'अभी नहीं। खेल में जगह नहीं है।',
      'Abhi nahin. Khel mein jagah nahin hai.',
      'ಈಗ ಬೇಡ. ಆಟದಲ್ಲಿ ಜಾಗ ಇಲ್ಲ.',
      'Eega beda. Aatadalli jaaga illa.'
    ),
    p: [
      Phrase(
        'Okay. Can I play next time?',
        'ठीक है। क्या मैं अगली बार खेलूँ?',
        'Theek hai. Kya main agli baar kheloon?',
        'ಸರಿ. ಮುಂದಿನ ಸಲ ಬರಲಾ?',
        'Sari. Mundina sala baralaa?'
      ),
      Phrase(
        'Okay, no problem.',
        'ठीक है, कोई बात नहीं।',
        'Theek hai, koi baat nahin.',
        'ಸರಿ, ಪರವಾಗಿಲ್ಲ.',
        'Sari, paravaagilla.'
      )
    ]
  },
  {
    id: 'kind',
    a: 'friends',
    bg: 'park',
    prop: '🩹',
    t: Label('Help a friend', 'दोस्त की मदद', 'ಸ್ನೇಹಿತರಿಗೆ ಸಹಾಯ'),
    s: Label('A friend fell down while playing.', 'खेलते-खेलते एक दोस्त गिर गया।', 'ಆಡುವಾಗ ಒಬ್ಬ ಸ್ನೇಹಿತ ಬಿದ್ದ.'),
    p: [
      Phrase('Are you hurt?', 'चोट लगी क्या?', 'Chot lagi kya?', 'ಪೆಟ್ಟಾಯಿತಾ?', 'Pettaayitaa?'),
      Phrase(
        'Come, let us tell the teacher.',
        'चलो, टीचर को बताते हैं।',
        'Chalo, teacher ko bataate hain.',
        'ಬಾ, ಟೀಚರ್‌ಗೆ ಹೇಳೋಣ.',
        'Baa, teacher-ge helona.'
      )
    ]
  },

  {
    id: 'greet',
    a: 'group',
    bg: 'stage',
    prop: '☀️',
    arm: 'wave',
    t: Label('Greet the class', 'कक्षा को नमस्ते', 'ತರಗತಿಗೆ ನಮಸ್ಕಾರ'),
    s: Label(
      'You are standing in front of the class. Say hello to everyone.',
      'तुम कक्षा के सामने हो। सबको नमस्ते कहो।',
      'ನೀನು ತರಗತಿಯ ಮುಂದೆ ಇದ್ದೀಯ. ಎಲ್ಲರಿಗೂ ನಮಸ್ಕಾರ ಹೇಳು.'
    ),
    p: [
      Phrase('Good morning, everyone!', 'सबको सुप्रभात!', 'Sabko suprabhaat!', 'ಎಲ್ಲರಿಗೂ ಶುಭೋದಯ!', 'Ellarigoo shubhodaya!'),
      Phrase('Hello, friends!', 'नमस्ते दोस्तो!', 'Namaste dosto!', 'ನಮಸ್ಕಾರ ಸ್ನೇಹಿತರೇ!', 'Namaskaara snehitare!')
    ]
  },
  {
    id: 'show',
    a: 'group',
    bg: 'stage',
    prop: '🧸',
    arm: 'hold',
    t: Label('Show and tell', 'दिखाओ और बताओ', 'ತೋರಿಸು ಮತ್ತು ಹೇಳು'),
    s: Label(
      'Show the class your toy. Tell them what it is.',
      'कक्षा को अपना खिलौना दिखाओ। बताओ वह क्या है।',
      'ತರಗತಿಗೆ ನಿನ್ನ ಆಟಿಕೆ ತೋರಿಸು. ಅದು ಏನೆಂದು ಹೇಳು.'
    ),
    p: [
      Phrase('This is my teddy.', 'यह मेरा टेडी है।', 'Yeh mera teddy hai.', 'ಇದು ನನ್ನ ಟೆಡ್ಡಿ.', 'Idu nanna teddy.'),
      Phrase('This is my ball.', 'यह मेरी गेंद है।', 'Yeh meri gend hai.', 'ಇದು ನನ್ನ ಚೆಂಡು.', 'Idu nanna chendu.')
    ]
  },
  {
    id: 'why',
    a: 'group',
    bg: 'stage',
    prop: '🧸',
    arm: 'hold',
    t: Label('Tell why', 'क्यों पसंद है', 'ಯಾಕೆ ಇಷ್ಟ'),
    s: Label(
      'Tell the class why you like your toy.',
      'कक्षा को बताओ कि खिलौना क्यों पसंद है।',
      'ಆಟಿಕೆ ಯಾಕೆ ಇಷ್ಟ ಎಂದು ತರಗತಿಗೆ ಹೇಳು.'
    ),
    q: Phrase(
      'Why do you like it?',
      'तुम्हें यह क्यों पसंद है?',
      'Tumhein yeh kyon pasand hai?',
      'ನಿನಗೆ ಇದು ಯಾಕೆ ಇಷ್ಟ?',
      'Ninage idu yaake ishta?'
    ),
    p: [
      Phrase(
        'Because it is soft.',
        'क्योंकि यह मुलायम है।',
        'Kyonki yeh mulaayam hai.',
        'ಯಾಕೆಂದರೆ ಇದು ಮೃದುವಾಗಿದೆ.',
        'Yaakendare idu mruduvaagide.'
      ),
      Phrase(
        'Because it is fun.',
        'क्योंकि इसमें मज़ा आता है।',
        'Kyonki ismein maza aata hai.',
        'ಯಾಕೆಂದರೆ ಇದು ಮಜವಾಗಿದೆ.',
        'Yaakendare idu majavaagide.'
      )
    ]
  },
  {
    id: 'count',
    a: 'group',
    bg: 'stage',
    prop: '🔢',
    t: Label('Say it out loud', 'ज़ोर से बोलो', 'ಜೋರಾಗಿ ಹೇಳು'),
    s: Label(
      'Say this in front of everyone. Slow is fine!',
      'सबके सामने यह बोलो। धीरे-धीरे भी ठीक है!',
      'ಎಲ್ಲರ ಮುಂದೆ ಇದನ್ನು ಹೇಳು. ನಿಧಾನವಾಗಿ ಹೇಳಿದರೂ ಸರಿ!'
    ),
    p: [
      Phrase(
        'One, two, three, four, five!',
        'एक, दो, तीन, चार, पाँच!',
        'Ek, do, teen, chaar, paanch!',
        'ಒಂದು, ಎರಡು, ಮೂರು, ನಾಲ್ಕು, ಐದು!',
        'Ondu, eradu, mooru, naalku, aidu!'
      ),
      Phrase(
        'Red, blue, yellow, green!',
        'लाल, नीला, पीला, हरा!',
        'Laal, neela, peela, hara!',
        'ಕೆಂಪು, ನೀಲಿ, ಹಳದಿ, ಹಸಿರು!',
        'Kempu, neeli, haladi, hasiru!'
      )
    ]
  },
  {
    id: 'forgot',
    a: 'group',
    bg: 'stage',
    prop: '💭',
    mood: 'shy',
    t: Label('I forgot my words', 'शब्द भूल गए', 'ಮಾತು ಮರೆತಾಗ'),
    s: Label(
      'You forgot your words on the stage. Everyone forgets sometimes.',
      'मंच पर शब्द याद नहीं आ रहे। कभी-कभी सब भूल जाते हैं।',
      'ವೇದಿಕೆಯಲ್ಲಿ ಮಾತು ಮರೆತುಹೋಯಿತು. ಕೆಲವೊಮ್ಮೆ ಎಲ್ಲರೂ ಮರೆಯುತ್ತಾರೆ.'
    ),
    p: [
      Phrase(
        'May I start again?',
        'क्या मैं फिर से शुरू करूँ?',
        'Kya main phir se shuroo karoon?',
        'ನಾನು ಮತ್ತೆ ಶುರು ಮಾಡಲಾ?',
        'Naanu matte shuru maadalaa?'
      ),
      Phrase(
        'I forgot. Please help me.',
        'मुझे याद नहीं आ रहा। मदद कीजिए।',
        'Mujhe yaad nahin aa raha. Madad keejiye.',
        'ನನಗೆ ಮರೆತುಹೋಯಿತು. ಸಹಾಯ ಮಾಡಿ.',
        'Nanage maretuhoyitu. Sahaaya maadi.'
      )
    ]
  }
];

// chat ball: "this or that" questions, then open ones. k = [emoji, word]
const C = (q, a, b) => ({ q, k: [a, b] });
// questions for Chat Ball: q = the question, k = [picture, word] for each answer
const CHAT = [
  C(
    Phrase('Mango or banana?', 'आम या केला?', 'Aam ya kela?', 'ಮಾವು ಅಥವಾ ಬಾಳೆಹಣ್ಣು?', 'Maavu athava baalehannu?'),
    ['🥭', Label('Mango', 'आम', 'ಮಾವು')],
    ['🍌', Label('Banana', 'केला', 'ಬಾಳೆಹಣ್ಣು')]
  ),
  C(
    Phrase('Dog or cat?', 'कुत्ता या बिल्ली?', 'Kutta ya billi?', 'ನಾಯಿ ಅಥವಾ ಬೆಕ್ಕು?', 'Naayi athava bekku?'),
    ['🐶', Label('Dog', 'कुत्ता', 'ನಾಯಿ')],
    ['🐱', Label('Cat', 'बिल्ली', 'ಬೆಕ್ಕು')]
  ),
  C(
    Phrase('Sun or rain?', 'धूप या बारिश?', 'Dhoop ya baarish?', 'ಬಿಸಿಲು ಅಥವಾ ಮಳೆ?', 'Bisilu athava male?'),
    ['☀️', Label('Sun', 'धूप', 'ಬಿಸಿಲು')],
    ['🌧️', Label('Rain', 'बारिश', 'ಮಳೆ')]
  ),
  C(
    Phrase('Car or train?', 'कार या ट्रेन?', 'Car ya train?', 'ಕಾರು ಅಥವಾ ರೈಲು?', 'Kaaru athava railu?'),
    ['🚗', Label('Car', 'कार', 'ಕಾರು')],
    ['🚂', Label('Train', 'ट्रेन', 'ರೈಲು')]
  ),
  C(
    Phrase('Milk or juice?', 'दूध या जूस?', 'Doodh ya juice?', 'ಹಾಲು ಅಥವಾ ಜ್ಯೂಸ್?', 'Haalu athava juice?'),
    ['🥛', Label('Milk', 'दूध', 'ಹಾಲು')],
    ['🧃', Label('Juice', 'जूस', 'ಜ್ಯೂಸ್')]
  ),
  C(
    Phrase('Lion or elephant?', 'शेर या हाथी?', 'Sher ya haathi?', 'ಸಿಂಹ ಅಥವಾ ಆನೆ?', 'Simha athava aane?'),
    ['🦁', Label('Lion', 'शेर', 'ಸಿಂಹ')],
    ['🐘', Label('Elephant', 'हाथी', 'ಆನೆ')]
  ),
  C(
    Phrase(
      'Drawing or dancing?',
      'चित्र बनाना या नाचना?',
      'Chitra banaana ya naachna?',
      'ಚಿತ್ರ ಅಥವಾ ನೃತ್ಯ?',
      'Chitra athava nrutya?'
    ),
    ['🖍️', Label('Drawing', 'चित्र बनाना', 'ಚಿತ್ರ')],
    ['💃', Label('Dancing', 'नाचना', 'ನೃತ್ಯ')]
  ),
  C(
    Phrase('Ball or book?', 'गेंद या किताब?', 'Gend ya kitaab?', 'ಚೆಂಡು ಅಥವಾ ಪುಸ್ತಕ?', 'Chendu athava pustaka?'),
    ['⚽', Label('Ball', 'गेंद', 'ಚೆಂಡು')],
    ['📖', Label('Book', 'किताब', 'ಪುಸ್ತಕ')]
  ),
  C(
    Phrase('Red or blue?', 'लाल या नीला?', 'Laal ya neela?', 'ಕೆಂಪು ಅಥವಾ ನೀಲಿ?', 'Kempu athava neeli?'),
    ['🔴', Label('Red', 'लाल', 'ಕೆಂಪು')],
    ['🔵', Label('Blue', 'नीला', 'ನೀಲಿ')]
  ),
  C(
    Phrase('Rice or roti?', 'चावल या रोटी?', 'Chaawal ya roti?', 'ಅನ್ನ ಅಥವಾ ರೊಟ್ಟಿ?', 'Anna athava rotti?'),
    ['🍚', Label('Rice', 'चावल', 'ಅನ್ನ')],
    ['🫓', Label('Roti', 'रोटी', 'ರೊಟ್ಟಿ')]
  ),
  C(
    Phrase('Moon or stars?', 'चाँद या तारे?', 'Chaand ya taare?', 'ಚಂದ್ರ ಅಥವಾ ನಕ್ಷತ್ರ?', 'Chandra athava nakshatra?'),
    ['🌙', Label('Moon', 'चाँद', 'ಚಂದ್ರ')],
    ['⭐', Label('Stars', 'तारे', 'ನಕ್ಷತ್ರ')]
  ),
  C(
    Phrase('Fish or bird?', 'मछली या चिड़िया?', 'Machhli ya chidiya?', 'ಮೀನು ಅಥವಾ ಹಕ್ಕಿ?', 'Meenu athava hakki?'),
    ['🐟', Label('Fish', 'मछली', 'ಮೀನು')],
    ['🐦', Label('Bird', 'चिड़िया', 'ಹಕ್ಕಿ')]
  )
];
