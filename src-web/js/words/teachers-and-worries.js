/*
  WORDS 5: when friends and teachers arrive, and Starry's worries.

  A teacher: d = day of arrival, s = Sir or Ma'am (empty: as the child's own teacher), n = name, L = looks,
  r = role, g = greeting.
  A worry: e = picture, f = the worry as Starry says it, ok = how it went, said at the end of the day.
  Only small, ordinary school worries belong here, so that the game never plants a new fear.
*/
/* ===================== friends and teachers arrive one at a time ===================== */
// the day on which each of the 12 classmates becomes a friend
const FRIEND_DAY = [2, 8, 17, 27, 37, 47, 57, 67, 77, 87, 97, 107]; // the day each classmate becomes a friend
const STARRY = { en: 'Starry', hi: 'स्टारी', kn: 'ಸ್ಟಾರಿ', hr: 'Starry', kr: 'Starry' };
const SOMEONE = { en: 'friend', hi: 'दोस्त', kn: 'ಗೆಳೆಯ', hr: 'dost', kr: 'geleya' }; // used for a child whose name is not known yet
const TE = (id, d, s, n, L, r, g) => ({ id, d, s, n, L, r, g });
const TEACHERS = [
  TE(
    'class',
    3,
    '',
    ASHA,
    { hair: 'bun', skin: 2, top: '#8e5bd0', rib: '#ff7ab6' },
    Label('Class teacher', 'कक्षा टीचर', 'ತರಗತಿ ಟೀಚರ್'),
    Label('I will teach you letters!', 'मुझसे अक्षर सीखना!', 'ನಾನು ಅಕ್ಷರ ಕಲಿಸುತ್ತೇನೆ!')
  ),
  TE(
    'didi',
    13,
    'didi',
    N('Lata', 'लता', 'ಲತಾ'),
    { hair: 'braids', skin: 3, top: '#17a2b8', rib: '#ffb300' },
    Label('School helper', 'स्कूल की दीदी', 'ಶಾಲೆಯ ಅಕ್ಕ'),
    Label('I help when you need anything!', 'कुछ भी चाहिए तो मुझे बताना!', 'ಏನು ಬೇಕಾದರೂ ನನಗೆ ಹೇಳು!')
  ),
  TE(
    'music',
    23,
    'sir',
    N('Ravi', 'रवि', 'ರವಿ'),
    { hair: 'curly', skin: 2, top: '#ffe0a8', rib: '#8e5bd0' },
    Label('Music teacher', 'संगीत के टीचर', 'ಸಂಗೀತ ಟೀಚರ್'),
    Label('I love funny rhymes!', 'मुझे मज़ेदार तुकबंदी पसंद है!', 'ನನಗೆ ತಮಾಷೆಯ ಪ್ರಾಸ ಇಷ್ಟ!')
  ),
  TE(
    'sports',
    33,
    'sir',
    N('Imran', 'इमरान', 'ಇಮ್ರಾನ್'),
    { hair: 'short', skin: 3, top: '#ffd9d0', rib: '#e4574f', cap: '#e4574f' },
    Label('Sports teacher', 'खेल के टीचर', 'ಕ್ರೀಡಾ ಟೀಚರ್'),
    Label('Ready, steady, count!', 'तैयार? चलो गिनें!', 'ರೆಡಿಯಾ? ಎಣಿಸೋಣ!')
  ),
  TE(
    'art',
    43,
    'maam',
    N('Nandini', 'नंदिनी', 'ನಂದಿನಿ'),
    { hair: 'long', skin: 1, top: '#e0458f', rib: '#ffd54f', glasses: 1 },
    Label('Art teacher', 'चित्रकला टीचर', 'ಚಿತ್ರಕಲೆ ಟೀಚರ್'),
    Label('Shall we mix some colours?', 'रंग मिलाएँ?', 'ಬಣ್ಣ ಬೆರೆಸೋಣವೇ?')
  ),
  TE(
    'garden',
    53,
    'sir',
    N('Gopal', 'गोपाल', 'ಗೋಪಾಲ್'),
    { hair: 'side', hc: '#8a8a8a', skin: 3, top: '#cdeccb', rib: '#22a06b' },
    Label('Garden teacher', 'बाग़वानी के टीचर', 'ತೋಟದ ಟೀಚರ್'),
    Label('Animals and plants are my friends!', 'पेड़ और जानवर मेरे दोस्त हैं!', 'ಗಿಡ ಮತ್ತು ಪ್ರಾಣಿಗಳು ನನ್ನ ಸ್ನೇಹಿತರು!')
  ),
  TE(
    'library',
    63,
    'maam',
    N('Mary', 'मैरी', 'ಮೇರಿ'),
    { hair: 'bob', skin: 2, top: '#22a06b', rib: '#ffb300', glasses: 1 },
    Label('Librarian', 'पुस्तकालय टीचर', 'ಗ್ರಂಥಾಲಯ ಟೀಚರ್'),
    Label('Books have magic words inside!', 'किताबों में जादुई शब्द होते हैं!', 'ಪುಸ್ತಕದಲ್ಲಿ ಮಾಯಾ ಪದಗಳಿವೆ!')
  ),
  TE(
    'head',
    83,
    'maam',
    N('Rao', 'राव', 'ರಾವ್'),
    { hair: 'bun', hc: '#8a8a8a', skin: 1, top: '#c2355f', rib: '#ffd54f' },
    Label('Principal', 'प्रिंसिपल', 'ಪ್ರಿನ್ಸಿಪಾಲ್'),
    Label('Every child in this school matters to me!', 'इस स्कूल का हर बच्चा मेरे लिए ख़ास है!', 'ಈ ಶಾಲೆಯ ಪ್ರತಿ ಮಗುವೂ ನನಗೆ ಮುಖ್ಯ!')
  )
];
TITLE.didi = { en: 'Didi', hi: 'दीदी', kn: 'ಅಕ್ಕ', hr: 'Didi', kr: 'Akka' };

/* ===================== Starry is afraid of small everyday things. The child helps. ===================== */
const FE = (e, f, ok) => ({ e, f, ok });
const FEARS = [
  FE(
    '🛝',
    Label('What if nobody plays with me?', 'अगर मेरे साथ कोई न खेले तो?', 'ನನ್ನ ಜೊತೆ ಯಾರೂ ಆಡದಿದ್ದರೆ?'),
    Label('I asked, and they played with me!', 'मैंने पूछा, और सब मेरे साथ खेले!', 'ನಾನು ಕೇಳಿದೆ, ಎಲ್ಲರೂ ನನ್ನ ಜೊತೆ ಆಡಿದರು!')
  ),
  FE(
    '🙈',
    Label('What if I say a wrong answer?', 'अगर मेरा जवाब ग़लत हो तो?', 'ನನ್ನ ಉತ್ತರ ತಪ್ಪಾದರೆ?'),
    Label(
      'I said a wrong answer. Nothing bad happened!',
      'मेरा जवाब ग़लत था। कुछ बुरा नहीं हुआ!',
      'ನನ್ನ ಉತ್ತರ ತಪ್ಪಾಗಿತ್ತು. ಏನೂ ಆಗಲಿಲ್ಲ!'
    )
  ),
  FE(
    '🤫',
    Label('My voice hides in my tummy.', 'मेरी आवाज़ पेट में छुप जाती है।', 'ನನ್ನ ಧ್ವನಿ ಹೊಟ್ಟೆಯಲ್ಲಿ ಅಡಗಿಕೊಳ್ಳುತ್ತದೆ.'),
    Label(
      'My voice came out! First tiny, then big!',
      'मेरी आवाज़ निकली! पहले छोटी, फिर बड़ी!',
      'ನನ್ನ ಧ್ವನಿ ಹೊರಬಂತು! ಮೊದಲು ಚಿಕ್ಕದು, ಆಮೇಲೆ ದೊಡ್ಡದು!'
    )
  ),
  FE(
    '🚻',
    Label(
      'I need the toilet, but I feel shy to ask.',
      'मुझे टॉयलेट जाना है, पर पूछने में झिझक है।',
      'ನನಗೆ ಟಾಯ್ಲೆಟ್‌ಗೆ ಹೋಗಬೇಕು, ಕೇಳಲು ನಾಚಿಕೆ.'
    ),
    Label('I asked for the toilet. It was easy!', 'मैंने टॉयलेट के लिए पूछ लिया। आसान था!', 'ಟಾಯ್ಲೆಟ್‌ಗೆ ಕೇಳಿದೆ. ಸುಲಭವಾಗಿತ್ತು!')
  ),
  FE(
    '👀',
    Label('Everyone is looking at me!', 'सब मुझे देख रहे हैं!', 'ಎಲ್ಲರೂ ನನ್ನನ್ನೇ ನೋಡುತ್ತಿದ್ದಾರೆ!'),
    Label('They were looking, and they were smiling!', 'सब देख रहे थे, और मुस्कुरा रहे थे!', 'ಎಲ್ಲರೂ ನೋಡುತ್ತಿದ್ದರು, ನಗುತ್ತಿದ್ದರು!')
  ),
  FE(
    '😂',
    Label('What if they laugh at me?', 'अगर सब मुझ पर हँसें तो?', 'ಎಲ್ಲರೂ ನನ್ನನ್ನು ನೋಡಿ ನಕ್ಕರೆ?'),
    Label('We all laughed together. It felt good!', 'हम सब साथ में हँसे। अच्छा लगा!', 'ನಾವೆಲ್ಲ ಜೊತೆಯಾಗಿ ನಕ್ಕೆವು. ಚೆನ್ನಾಗಿತ್ತು!')
  ),
  FE(
    '🏠',
    Label('I miss my home in the sky.', 'मुझे आसमान वाले घर की याद आती है।', 'ನನಗೆ ಆಕಾಶದ ಮನೆ ನೆನಪಾಗುತ್ತದೆ.'),
    Label(
      'I still miss home, but I had fun with you!',
      'घर याद आता है, पर तुम्हारे साथ मज़ा आया!',
      'ಮನೆ ನೆನಪಾಗುತ್ತದೆ, ಆದರೆ ನಿನ್ನ ಜೊತೆ ಮಜಾ ಬಂತು!'
    )
  ),
  FE(
    '❓',
    Label('I did not understand. Can I ask again?', 'मुझे समझ नहीं आया। क्या फिर से पूछूँ?', 'ನನಗೆ ಅರ್ಥವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಕೇಳಲಾ?'),
    Label('I asked again, and now I understand!', 'मैंने फिर से पूछा, और अब समझ आ गया!', 'ಮತ್ತೆ ಕೇಳಿದೆ, ಈಗ ಅರ್ಥವಾಯಿತು!')
  ),
  FE(
    '🥪',
    Label('Where do I sit at lunch?', 'खाने के समय कहाँ बैठूँ?', 'ಊಟಕ್ಕೆ ಎಲ್ಲಿ ಕೂರಲಿ?'),
    Label('I sat with friends and shared my lunch!', 'मैं दोस्तों के साथ बैठा और खाना बाँटा!', 'ಸ್ನೇಹಿತರ ಜೊತೆ ಕೂತು ಊಟ ಹಂಚಿಕೊಂಡೆ!')
  ),
  FE(
    '🏁',
    Label('What if I lose the game?', 'अगर मैं खेल में हार जाऊँ तो?', 'ಆಟದಲ್ಲಿ ಸೋತರೆ?'),
    Label('I lost one game, and it was still fun!', 'मैं एक खेल हारा, फिर भी मज़ा आया!', 'ಒಂದು ಆಟ ಸೋತೆ, ಆದರೂ ಮಜಾ ಬಂತು!')
  ),
  FE(
    '🙋',
    Label('My hand feels too heavy to put up.', 'हाथ उठाने में झिझक होती है।', 'ಕೈ ಎತ್ತಲು ಹಿಂಜರಿಕೆ ಆಗುತ್ತದೆ.'),
    Label('Whoosh! My hand went up today!', 'सर्र! आज मेरा हाथ उठ गया!', 'ಸರ್ರ್! ಇವತ್ತು ನನ್ನ ಕೈ ಮೇಲೆ ಹೋಯಿತು!')
  ),
  FE(
    '🔊',
    Label('That loud bell scared me!', 'उस ज़ोर की घंटी से डर लगा!', 'ಆ ಜೋರಾದ ಗಂಟೆಯಿಂದ ಹೆದರಿದೆ!'),
    Label('Now I know it is only a bell. Ding dong!', 'अब पता है, वह बस घंटी है। टन टन!', 'ಈಗ ಗೊತ್ತು, ಅದು ಬರೀ ಗಂಟೆ. ಢಣ್ ಢಣ್!')
  ),
  FE(
    '💭',
    Label('What if I forget my words?', 'अगर मैं अपनी बात भूल जाऊँ तो?', 'ಹೇಳಬೇಕಾದ್ದು ಮರೆತುಹೋದರೆ?'),
    Label('I forgot a word, so I started again!', 'एक शब्द भूल गया, तो फिर से शुरू किया!', 'ಒಂದು ಪದ ಮರೆತೆ, ಮತ್ತೆ ಶುರು ಮಾಡಿದೆ!')
  ),
  FE(
    '🧸',
    Label(
      'Someone took my toy. What do I say?',
      'किसी ने मेरा खिलौना ले लिया। क्या कहूँ?',
      'ಯಾರೋ ನನ್ನ ಆಟಿಕೆ ತಗೊಂಡರು. ಏನು ಹೇಳಲಿ?'
    ),
    Label(
      'I said: it is my turn. They gave it back!',
      'मैंने कहा, मेरी बारी है। उन्होंने लौटा दिया!',
      'ನನ್ನ ಸರದಿ ಎಂದೆ. ಅವರು ವಾಪಸ್ ಕೊಟ್ಟರು!'
    )
  ),
  FE(
    '🚪',
    Label('I am late. Everyone is already inside!', 'मुझे देर हो गई। सब अंदर हैं!', 'ನನಗೆ ತಡವಾಯಿತು. ಎಲ್ಲರೂ ಒಳಗಿದ್ದಾರೆ!'),
    Label(
      'I knocked and went in. It was fine!',
      'मैंने खटखटाया और अंदर गया। सब ठीक था!',
      'ಬಾಗಿಲು ತಟ್ಟಿ ಒಳಗೆ ಹೋದೆ. ಎಲ್ಲಾ ಸರಿಹೋಯಿತು!'
    )
  ),
  FE(
    '🖍️',
    Label('My drawing does not look good.', 'मेरा चित्र अच्छा नहीं लग रहा।', 'ನನ್ನ ಚಿತ್ರ ಚೆನ್ನಾಗಿಲ್ಲ ಅನಿಸುತ್ತಿದೆ.'),
    Label('I showed my drawing. I am glad I did!', 'मैंने चित्र दिखाया। अच्छा किया!', 'ಚಿತ್ರ ತೋರಿಸಿದೆ. ತೋರಿಸಿದ್ದು ಒಳ್ಳೆಯದಾಯಿತು!')
  ),
  FE(
    '👋',
    Label(
      'I want to say hi, but my legs run away.',
      'हाय कहना है, पर पैर भाग जाते हैं।',
      'ಹಾಯ್ ಹೇಳಬೇಕು, ಆದರೆ ಕಾಲು ಓಡಿಹೋಗುತ್ತದೆ.'
    ),
    Label('My legs stayed, and I said hi!', 'पैर रुके रहे, और मैंने हाय कहा!', 'ಕಾಲು ನಿಂತಿತು, ನಾನು ಹಾಯ್ ಹೇಳಿದೆ!')
  ),
  FE(
    '🤒',
    Label('My tummy hurts. Who do I tell?', 'मेरे पेट में दर्द है। किसे बताऊँ?', 'ನನ್ನ ಹೊಟ್ಟೆ ನೋಯುತ್ತಿದೆ. ಯಾರಿಗೆ ಹೇಳಲಿ?'),
    Label(
      'I told a grown-up, and they helped me!',
      'मैंने बड़ों को बताया, और उन्होंने मदद की!',
      'ದೊಡ್ಡವರಿಗೆ ಹೇಳಿದೆ, ಅವರು ಸಹಾಯ ಮಾಡಿದರು!'
    )
  ),
  FE(
    '🎤',
    Label(
      'Talking to so many people feels big.',
      'इतने लोगों के सामने बोलना बड़ा लगता है।',
      'ಇಷ್ಟು ಜನರ ಮುಂದೆ ಮಾತಾಡುವುದು ದೊಡ್ಡದು ಅನಿಸುತ್ತದೆ.'
    ),
    Label('I looked at you, and then I could talk!', 'मैंने तुम्हें देखा, फिर बोल पाया!', 'ನಿನ್ನನ್ನು ನೋಡಿದೆ, ಆಮೇಲೆ ಮಾತಾಡಿದೆ!')
  ),
  FE(
    '🧩',
    Label('This looks too hard for me.', 'यह मेरे लिए बहुत मुश्किल लगता है।', 'ಇದು ನನಗೆ ತುಂಬಾ ಕಷ್ಟ ಅನಿಸುತ್ತದೆ.'),
    Label('One small bit at a time, and we did it!', 'थोड़ा-थोड़ा करके, हमने कर लिया!', 'ಸ್ವಲ್ಪ ಸ್ವಲ್ಪವಾಗಿ, ನಾವು ಮಾಡಿದೆವು!')
  )
];
// the three ways to help Starry: k = key, e = picture, t = button, a = his thanks, r = what he remembers later
const HELPS = [
  {
    k: 'hand',
    e: '🤝',
    t: Label('Hold hands', 'हाथ पकड़ो', 'ಕೈ ಹಿಡಿ'),
    a: Label('Your hand is warm. I feel braver!', 'तुम्हारा हाथ कितना प्यारा है। हिम्मत आ गई!', 'ನಿನ್ನ ಕೈ ಬೆಚ್ಚಗಿದೆ. ಧೈರ್ಯ ಬಂತು!'),
    r: Label(
      'I was scared again. Then I remembered you held my hand!',
      'मुझे फिर डर लगा। तब याद आया, तुमने मेरा हाथ पकड़ा था!',
      'ಮತ್ತೆ ಭಯವಾಯಿತು. ಆಗ ನೀನು ಕೈ ಹಿಡಿದದ್ದು ನೆನಪಾಯಿತು!'
    )
  },
  {
    k: 'breathe',
    e: '🎈',
    t: Label('Breathe with me', 'साथ में साँस लो', 'ಜೊತೆಗೆ ಉಸಿರಾಡು'),
    a: Label('Ahh. My tummy is quiet now!', 'आह। अब मेरा पेट शांत है!', 'ಆಹಾ. ಈಗ ನನ್ನ ಹೊಟ್ಟೆ ಶಾಂತವಾಯಿತು!'),
    r: Label(
      'I was scared again. So I breathed slowly, like you showed me!',
      'मुझे फिर डर लगा। तो मैंने धीरे साँस ली, जैसे तुमने सिखाया!',
      'ಮತ್ತೆ ಭಯವಾಯಿತು. ನೀನು ಕಲಿಸಿದಂತೆ ನಿಧಾನವಾಗಿ ಉಸಿರಾಡಿದೆ!'
    )
  },
  {
    k: 'words',
    e: '💬',
    t: Label('Brave words', 'हिम्मत के शब्द', 'ಧೈರ್ಯದ ಮಾತು'),
    a: Label('I will keep those words in my pocket!', 'ये शब्द मैं जेब में रखूँगा!', 'ಈ ಮಾತನ್ನು ಜೇಬಿನಲ್ಲಿ ಇಟ್ಟುಕೊಳ್ಳುತ್ತೇನೆ!'),
    r: Label(
      'I was scared again. Then I said your brave words!',
      'मुझे फिर डर लगा। तब मैंने तुम्हारे हिम्मत वाले शब्द कहे!',
      'ಮತ್ತೆ ಭಯವಾಯಿತು. ಆಗ ನಿನ್ನ ಧೈರ್ಯದ ಮಾತು ಹೇಳಿಕೊಂಡೆ!'
    )
  }
];
// brave words the child can say
const BRAVE = [
  Phrase(
    'I am with you!',
    'मैं तुम्हारे साथ हूँ!',
    'Main tumhaare saath hoon!',
    'ನಾನು ನಿನ್ನ ಜೊತೆ ಇದ್ದೇನೆ!',
    'Naanu ninna jote iddene!'
  ),
  Phrase(
    'You can do it, Starry!',
    'तुम कर सकते हो, स्टारी!',
    'Tum kar sakte ho, Starry!',
    'ನಿನ್ನಿಂದ ಆಗುತ್ತದೆ, ಸ್ಟಾರಿ!',
    'Ninninda aaguttade, Starry!'
  ),
  Phrase('Let us try together!', 'चलो साथ में करें!', 'Chalo saath mein karein!', 'ಜೊತೆಯಾಗಿ ಮಾಡೋಣ!', 'Joteyaagi maadona!'),
  Phrase(
    'It is okay to be scared!',
    'डर लगना ठीक है!',
    'Dar lagna theek hai!',
    'ಭಯ ಆದರೆ ಪರವಾಗಿಲ್ಲ!',
    'Bhaya aadare paravaagilla!'
  ),
  Phrase('Mistakes are okay!', 'ग़लती हो तो भी ठीक है!', 'Galti ho to bhi theek hai!', 'ತಪ್ಪಾದರೂ ಸರಿ!', 'Tappaadaroo sari!')
];
// Starry's lines in the story
const STORY = {
  name: Label("Hi! I'm Starry! What's your name?", 'हाय! मैं स्टारी! तुम्हारा नाम क्या है?', 'ಹಾಯ್! ನಾನು ಸ್ಟಾರಿ! ನಿನ್ನ ಹೆಸರೇನು?'),
  nice: Label('{n}! What a lovely name!', '{n}! कितना प्यारा नाम!', '{n}! ಎಷ್ಟು ಚಂದದ ಹೆಸರು!'),
  fell: Label(
    'I fell down from the sky! Everything here is new to me.',
    'मैं आसमान से गिर पड़ा! यहाँ सब कुछ नया है।',
    'ನಾನು ಆಕಾಶದಿಂದ ಬಿದ್ದೆ! ಇಲ್ಲಿ ಎಲ್ಲವೂ ಹೊಸದು.'
  ),
  come: Label(
    'My tummy feels wobbly. Will you come with me?',
    'पेट में गुदगुदी हो रही है। मेरे साथ चलोगे?',
    'ಸ್ವಲ್ಪ ಗಾಬರಿ ಆಗ್ತಿದೆ. ನನ್ನ ಜೊತೆ ಬರ್ತೀಯಾ?'
  ),
  what: Label('{f} What should I do?', '{f} मैं क्या करूँ?', '{f} ನಾನು ಏನು ಮಾಡಲಿ?'),
  slow: Label('Take your time. I can wait!', 'आराम से। मैं रुका हूँ!', 'ನಿಧಾನವಾಗಿ. ನಾನು ಕಾಯುತ್ತೇನೆ!'),
  heard: Label('I heard you! Show me too!', 'मैंने सुना! मुझे दिखाओ भी!', 'ನನಗೆ ಕೇಳಿಸಿತು! ತೋರಿಸು ಕೂಡ!'),
  yes: Label('Yes!', 'हाँ!', 'ಹೌದು!'),
  yes1: Label('Yay! With you, I am not so scared!', 'वाह! तुम साथ हो तो डर कम है!', 'ವಾಹ್! ನೀನು ಜೊತೆಗಿದ್ದರೆ ಭಯ ಕಡಿಮೆ!'),
  smile: Label(
    'Look! Somebody is watching us play. Shall we smile?',
    'देखो! कोई हमें खेलते देख रहा है। मुस्कुराएँ?',
    'ನೋಡು! ಯಾರೋ ನಮ್ಮನ್ನು ನೋಡುತ್ತಿದ್ದಾರೆ. ನಗೋಣವೇ?'
  ),
  smiled: Label('They smiled back at you!', 'तुम्हें देखकर वे भी मुस्कुराए!', 'ನಿನ್ನನ್ನು ನೋಡಿ ಅವರೂ ನಕ್ಕರು!'),
  meet1: Label(
    'It is them again! I want to say hi, but I am shy. You go first!',
    'फिर वही! मुझे हाय कहना है, पर शर्म आ रही है। पहले तुम!',
    'ಮತ್ತೆ ಅವರೇ! ಹಾಯ್ ಹೇಳಬೇಕು, ಆದರೆ ನಾಚಿಕೆ. ಮೊದಲು ನೀನು!'
  ),
  meet2: Label('A new friend! Let us say hi together!', 'नया दोस्त! चलो साथ में हाय कहें!', 'ಹೊಸ ಗೆಳೆಯ! ಜೊತೆಯಾಗಿ ಹಾಯ್ ಹೇಳೋಣ!'),
  meet3: Label(
    'That child looks shy, like I was. I will go first this time!',
    'वह बच्चा झिझक रहा है, जैसे मैं झिझकता था। इस बार पहले मैं!',
    'ಆ ಮಗುವಿಗೆ ನಾಚಿಕೆ, ನನಗಿದ್ದ ಹಾಗೆ. ಈ ಸಲ ಮೊದಲು ನಾನು!'
  ),
  copy: Label('You showed me how! Now me!', 'तुमने सिखाया! अब मेरी बारी!', 'ನೀನು ಕಲಿಸಿದೆ! ಈಗ ನನ್ನ ಸರದಿ!'),
  newf: Label('{f} is our friend now!', '{f} अब हमारा साथी!', '{f} ಈಗ ನಮ್ಮ ಜೊತೆ!'),
  grown: Label(
    'A new grown-up! I will hide behind you. What do we say?',
    'एक नए टीचर! मैं तुम्हारे पीछे छुपता हूँ। क्या कहें?',
    'ಹೊಸ ದೊಡ್ಡವರು! ನಾನು ನಿನ್ನ ಹಿಂದೆ ಅಡಗುತ್ತೇನೆ. ಏನು ಹೇಳೋಣ?'
  ),
  kindt: Label(
    '{f} is kind! I was scared for nothing!',
    '{f} तो बहुत अच्छे हैं! डर बेकार था!',
    '{f} ಎಷ್ಟು ಒಳ್ಳೆಯವರು! ಸುಮ್ಮನೆ ಹೆದರಿದೆ!'
  ),
  because: Label('I did it because you helped me!', 'तुमने मदद की, इसलिए मुझसे हो गया!', 'ನೀನು ಸಹಾಯ ಮಾಡಿದ್ದರಿಂದ ನನ್ನಿಂದ ಆಯಿತು!'),
  grew: Label('Look! Something new in our world!', 'देखो! हमारी दुनिया में कुछ नया!', 'ನೋಡು! ನಮ್ಮ ಲೋಕದಲ್ಲಿ ಏನೋ ಹೊಸದು!'),
  brk: Label(
    'Half the games are done! Let us drink some water.',
    'आधे खेल हो गए! चलो पानी पिएँ।',
    'ಅರ್ಧ ಆಟ ಮುಗಿಯಿತು! ನೀರು ಕುಡಿಯೋಣ.'
  ),
  more: Label('One more round?', 'एक बार और?', 'ಇನ್ನೊಂದು ಸಲ?'),
  look: Label('How do I look?', 'मैं कैसा लग रहा हूँ?', 'ನಾನು ಹೇಗೆ ಕಾಣುತ್ತಿದ್ದೇನೆ?'),
  late: Label(
    'My eyes are closing. Let us play tomorrow!',
    'मेरी आँखें बंद हो रही हैं। कल खेलेंगे!',
    'ನನ್ನ ಕಣ್ಣು ಮುಚ್ಚುತ್ತಿದೆ. ನಾಳೆ ಆಡೋಣ!'
  )
};
const GOOD_MORNING = Phrase(
  'Good morning, {T}!',
  'गुड मॉर्निंग, {T}!',
  'Good morning, {T}!',
  'ಗುಡ್ ಮಾರ್ನಿಂಗ್, {T}!',
  'Good morning, {T}!'
);
const TEACHER_INTRO = Phrase(
  'Good morning, {n}! I am {f}!',
  'गुड मॉर्निंग, {n}! मैं {f} हूँ!',
  'Good morning, {n}! Main {f} hoon!',
  'ಗುಡ್ ಮಾರ್ನಿಂಗ್, {n}! ನಾನು {f}!',
  'Good morning, {n}! Naanu {f}!'
);
PRAISE.push(
  Label('You asked so clearly, {n}!', '{n}, तुमने कितना साफ़ कहा!', '{n}, ಎಷ್ಟು ಸ್ಪಷ್ಟವಾಗಿ ಹೇಳಿದೆ!'),
  Label('You showed me how, {n}!', '{n}, तुमने मुझे सिखा दिया!', '{n}, ನೀನು ನನಗೆ ಕಲಿಸಿದೆ!'),
  Label('You did not stop, {n}!', '{n}, तुमने हार नहीं मानी!', '{n}, ನೀನು ನಿಲ್ಲಲಿಲ್ಲ!')
);
// said in quiet moments during a game
const CHEER = [
  Label('Go, {n}, go!', 'चलो {n}, चलो!', 'ಹೋಗು {n}, ಹೋಗು!'),
  Label('Yes! Like that!', 'हाँ! ऐसे ही!', 'ಹೌದು! ಹಾಗೇ!'),
  Label('I am clapping for you!', 'तुम्हारे लिए ताली!', 'ನಿನಗೆ ಚಪ್ಪಾಳೆ!'),
  Label('Wow, {n}!', 'वाह, {n}!', 'ವಾಹ್, {n}!'),
  Label('You are trying so hard!', 'वाह, कितनी मेहनत!', 'ಎಷ್ಟು ಪ್ರಯತ್ನ!'),
  Label('Keep going!', 'बढ़ते रहो!', 'ಮುಂದುವರಿ!'),
  Label('That was a good one!', 'यह बढ़िया था!', 'ಇದು ಸೂಪರ್!')
];
// said on the card after a game
const DONE = [
  Label('We finished it together, {n}!', '{n}, हमने साथ में पूरा किया!', '{n}, ಜೊತೆಯಾಗಿ ಮುಗಿಸಿದೆವು!'),
  Label('You kept trying, {n}!', '{n}, तुमने कोशिश नहीं छोड़ी!', '{n}, ನೀನು ಪ್ರಯತ್ನ ಬಿಡಲಿಲ್ಲ!'),
  Label('Hooray! What fun!', 'हुर्रे! कितना मज़ा!', 'ಹುರ್ರೇ! ಎಷ್ಟು ಮಜಾ!'),
  Label('High five, {n}!', 'हाई-फ़ाइव, {n}!', 'ಹೈ-ಫೈವ್, {n}!')
];
Object.assign(WORDS, {
  girl: Label('Girl', 'लड़की', 'ಹುಡುಗಿ'),
  boy: Label('Boy', 'लड़का', 'ಹುಡುಗ'),
  who: Label('Who are you?', 'तुम कौन हो?', 'ನೀನು ಯಾರು?'),
  haircol: Label('Hair colour', 'बालों का रंग', 'ಕೂದಲ ಬಣ್ಣ'),
  skin: Label('Skin', 'त्वचा का रंग', 'ಮೈಬಣ್ಣ'),
  cloth: Label('Clothes', 'कपड़ों का रंग', 'ಬಟ್ಟೆಯ ಬಣ್ಣ'),
  extra: Label('Extras', 'और चीज़ें', 'ಇತರೆ'),
  change: Label('Change my look', 'मेरा रूप बदलो', 'ನನ್ನ ರೂಪ ಬದಲಿಸು'),
  edit: Label('Edit', 'बदलें', 'ಬದಲಿಸಿ'),
  remove: Label('Remove', 'हटाएँ', 'ತೆಗೆಯಿರಿ'),
  again: Label('One more!', 'एक और!', 'ಇನ್ನೊಂದು!'),
  go: Label('Next', 'आगे', 'ಮುಂದೆ'),
  cont: Label('Play on', 'और खेलो', 'ಮುಂದೆ ಆಡು'),
  rest: Label('Later', 'बाद में', 'ಆಮೇಲೆ'),
  corner: Label('Play corner', 'खेल कोना', 'ಆಟದ ಮೂಲೆ'),

  pcorner: Label('Play corner limit each day', 'खेल कोने की रोज़ की सीमा', 'ಆಟದ ಮೂಲೆಯ ದಿನದ ಮಿತಿ'),
  pcornerh: Label(
    'The play corner opens after the day is finished. The Indian Academy of Pediatrics advises less than 2 hours of screen time a day at ages 5 to 10.',
    'दिन के खेल पूरे होने पर खेल कोना खुलता है। इंडियन एकेडमी ऑफ़ पीडियाट्रिक्स 5 से 10 वर्ष में रोज़ 2 घंटे से कम स्क्रीन की सलाह देती है।',
    'ದಿನದ ಆಟ ಮುಗಿದ ಮೇಲೆ ಆಟದ ಮೂಲೆ ತೆರೆಯುತ್ತದೆ. ಇಂಡಿಯನ್ ಅಕಾಡೆಮಿ ಆಫ್ ಪೀಡಿಯಾಟ್ರಿಕ್ಸ್ 5 ರಿಂದ 10 ವರ್ಷಕ್ಕೆ ದಿನಕ್ಕೆ 2 ಗಂಟೆಗಿಂತ ಕಡಿಮೆ ಪರದೆ ಸಮಯ ಸೂಚಿಸುತ್ತದೆ.'
  ),
  off: Label('Off', 'बंद', 'ಬೇಡ'),
  min: Label('{m} min', '{m} मिनट', '{m} ನಿಮಿಷ'),
  pteachers: Label('Teachers', 'टीचर', 'ಟೀಚರ್‌ಗಳು'),
  pmeets: Label('Joins on day {d}', 'दिन {d} पर मिलेंगे', 'ದಿನ {d} ರಂದು ಸಿಗುತ್ತಾರೆ')
});
// chapter openings no longer introduce Starry (day 1 does that properly)
CHAPTERS[0].s = [STORY.name, STORY.come];
