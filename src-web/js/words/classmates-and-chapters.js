/*
  WORDS 3: the 12 classmates, the 12 chapters of 10 days, greetings and praise.

  A classmate: n = name in each language, k = a picture that goes with the child, like = what the child likes, L = looks.
  A chapter: p = place, ic = picture, acc = what Starry gets to wear at its end, t = title,
  s = two opening lines, g = what the chapter practises.
*/
/* ===================== the class ===================== */
const N = (en, hi, kn) => ({ en, hi, kn });
const CAST = [
  {
    id: 'meera',
    n: N('Meera', 'मीरा', 'ಮೀರಾ'),
    L: { hair: 'braids', skin: 2, top: '#ff8a3d' },
    k: '🥭',
    like: Label('mangoes', 'आम', 'ಮಾವು')
  },
  {
    id: 'kabir',
    n: N('Kabir', 'कबीर', 'ಕಬೀರ್'),
    L: { hair: 'curly', skin: 3, top: '#22a06b' },
    k: '🏏',
    like: Label('cricket', 'क्रिकेट', 'ಕ್ರಿಕೆಟ್')
  },
  {
    id: 'zoya',
    n: N('Zoya', 'ज़ोया', 'ಜೋಯಾ'),
    L: { hair: 'puffs', skin: 1, top: '#8e5bd0' },
    k: '💃',
    like: Label('dancing', 'नाचना', 'ನೃತ್ಯ')
  },
  {
    id: 'gurpreet',
    n: N('Gurpreet', 'गुरप्रीत', 'ಗುರ್‌ಪ್ರೀತ್'),
    L: { hair: 'patka', rib: '#ff8a1f', skin: 1, top: '#4f8df7' },
    k: '⚽',
    like: Label('football', 'फुटबॉल', 'ಫುಟ್‌ಬಾಲ್')
  },
  {
    id: 'ananya',
    n: N('Ananya', 'अनन्या', 'ಅನನ್ಯಾ'),
    L: { hair: 'bob', skin: 2, top: '#e0458f' },
    k: '🎵',
    like: Label('singing', 'गाना', 'ಹಾಡು')
  },
  {
    id: 'dev',
    n: N('Dev', 'देव', 'ದೇವ್'),
    L: { hair: 'side', skin: 2, top: '#22a06b', chair: 1 },
    k: '🚀',
    like: Label('rockets', 'रॉकेट', 'ರಾಕೆಟ್')
  },
  {
    id: 'lakshmi',
    n: N('Lakshmi', 'लक्ष्मी', 'ಲಕ್ಷ್ಮಿ'),
    L: { hair: 'bun', skin: 4, top: '#f2b705' },
    k: '🎨',
    like: Label('painting', 'चित्र बनाना', 'ಚಿತ್ರ')
  },
  {
    id: 'joseph',
    n: N('Joseph', 'जोसेफ़', 'ಜೋಸೆಫ್'),
    L: { hair: 'short', skin: 3, top: '#e4574f', glasses: 1 },
    k: '📚',
    like: Label('stories', 'कहानी', 'ಕಥೆ')
  },
  {
    id: 'tara',
    n: N('Tara', 'तारा', 'ತಾರಾ'),
    L: { hair: 'pony', skin: 0, top: '#4f8df7' },
    k: '🐱',
    like: Label('cats', 'बिल्ली', 'ಬೆಕ್ಕು')
  },
  {
    id: 'rohan',
    n: N('Rohan', 'रोहन', 'ರೋಹನ್'),
    L: { hair: 'spiky', skin: 2, top: '#f2b705' },
    k: '🚂',
    like: Label('trains', 'ट्रेन', 'ರೈಲು')
  },
  {
    id: 'fatima',
    n: N('Fatima', 'फ़ातिमा', 'ಫಾತಿಮಾ'),
    L: { hair: 'long', skin: 1, top: '#22a06b' },
    k: '🌻',
    like: Label('flowers', 'फूल', 'ಹೂವು')
  },
  {
    id: 'arjun',
    n: N('Arjun', 'अर्जुन', 'ಅರ್ಜುನ್'),
    L: { hair: 'short', skin: 4, top: '#8e5bd0', cap: '#ff4d6d' },
    k: '🪁',
    like: Label('kites', 'पतंग', 'ಗಾಳಿಪಟ')
  }
];
const ASHA = N('Asha', 'आशा', 'ಆಶಾ');

/* ===================== 12 chapters of 10 days ===================== */
const CHAPTERS = [
  {
    p: 'gate',
    ic: '🏫',
    acc: 'flower',
    t: Label('Hello, school!', 'नमस्ते स्कूल!', 'ಹಲೋ ಶಾಲೆ!'),
    s: [
      Label('I am Starry! I fell down from the sky.', 'मैं स्टारी! मैं आसमान से गिर पड़ा।', 'ನಾನು ಸ್ಟಾರಿ! ಆಕಾಶದಿಂದ ಬಿದ್ದೆ.'),
      Label(
        'This school is new to me. My tummy feels wobbly. Will you come with me?',
        'यह स्कूल मेरे लिए नया है। पेट में गुदगुदी हो रही है। मेरे साथ चलोगे?',
        'ಈ ಶಾಲೆ ನನಗೆ ಹೊಸದು. ಸ್ವಲ್ಪ ಗಾಬರಿ ಆಗ್ತಿದೆ. ನನ್ನ ಜೊತೆ ಬರ್ತೀಯಾ?'
      )
    ],
    g: Label('Saying hello to new people', 'नए लोगों को नमस्ते कहना', 'ಹೊಸಬರಿಗೆ ಹಲೋ ಹೇಳುವುದು')
  },
  {
    p: 'class',
    ic: '✏️',
    acc: 'bag',
    t: Label('My classroom', 'मेरी कक्षा', 'ನನ್ನ ತರಗತಿ'),
    s: [
      Label('Wow, look at our classroom!', 'वाह, हमारी कक्षा देखो!', 'ವಾಹ್, ನಮ್ಮ ತರಗತಿ ನೋಡು!'),
      Label(
        'The teacher calls names here. Let us listen for ours!',
        'यहाँ टीचर नाम बुलाते हैं। चलो अपना नाम सुनें!',
        'ಇಲ್ಲಿ ಟೀಚರ್ ಹೆಸರು ಕರೆಯುತ್ತಾರೆ. ನಮ್ಮ ಹೆಸರು ಕೇಳಿಸಿಕೊಳ್ಳೋಣ!'
      )
    ],
    g: Label('Answering when their name is called', 'नाम पुकारे जाने पर जवाब देना', 'ಹೆಸರು ಕರೆದಾಗ ಉತ್ತರಿಸುವುದು')
  },
  {
    p: 'park',
    ic: '🛝',
    acc: 'cape',
    t: Label('Playground fun', 'खेल के मैदान में', 'ಆಟದ ಮೈದಾನ'),
    s: [
      Label('A playground! I want to try everything.', 'खेल का मैदान! मुझे सब खेलना है।', 'ಆಟದ ಮೈದಾನ! ನನಗೆ ಎಲ್ಲಾ ಆಡಬೇಕು.'),
      Label('How do we join a game? You show me!', 'खेल में कैसे शामिल हों? तुम दिखाओ!', 'ಆಟಕ್ಕೆ ಹೇಗೆ ಸೇರುವುದು? ನೀನು ತೋರಿಸು!')
    ],
    g: Label('Joining other children at play', 'दूसरे बच्चों के खेल में शामिल होना', 'ಬೇರೆ ಮಕ್ಕಳ ಆಟಕ್ಕೆ ಸೇರುವುದು')
  },
  {
    p: 'canteen',
    ic: '🥪',
    acc: 'bow',
    t: Label('Yummy lunch time', 'खाने का मज़ा', 'ಊಟದ ಸಮಯ'),
    s: [
      Label(
        'My tummy is singing. It must be lunch time!',
        'मेरे पेट में चूहे कूद रहे हैं। खाने का समय!',
        'ನನ್ನ ಹೊಟ್ಟೆ ಹಾಡ್ತಿದೆ. ಊಟದ ಸಮಯ!'
      ),
      Label(
        'If we ask nicely, we get yummy things.',
        'प्यार से माँगो तो बढ़िया चीज़ें मिलती हैं।',
        'ಚೆನ್ನಾಗಿ ಕೇಳಿದರೆ ರುಚಿಯಾದದ್ದು ಸಿಗುತ್ತದೆ.'
      )
    ],
    g: Label('Asking for what they need', 'अपनी ज़रूरत की चीज़ माँगना', 'ಬೇಕಾದದ್ದನ್ನು ಕೇಳುವುದು')
  },
  {
    p: 'music',
    ic: '🎹',
    acc: 'guitar',
    t: Label('The music room', 'संगीत का कमरा', 'ಸಂಗೀತ ಕೋಣೆ'),
    s: [
      Label('La la la! Do you hear the music?', 'ला ला ला! संगीत सुनाई दे रहा है?', 'ಲಾ ಲಾ ಲಾ! ಸಂಗೀತ ಕೇಳಿಸ್ತಿದೆಯಾ?'),
      Label(
        'Loud, soft, silly. Every voice is music here!',
        'तेज़, धीमी, मज़ेदार। यहाँ हर आवाज़ संगीत है!',
        'ಜೋರು, ಮೆಲು, ತಮಾಷೆ. ಇಲ್ಲಿ ಎಲ್ಲಾ ಧ್ವನಿಯೂ ಸಂಗೀತ!'
      )
    ],
    g: Label('Using a big voice and a small voice', 'तेज़ और धीमी आवाज़ का इस्तेमाल', 'ದೊಡ್ಡ ಮತ್ತು ಮೆಲು ಧ್ವನಿ ಬಳಸುವುದು')
  },
  {
    p: 'garden',
    ic: '🌻',
    acc: 'antenna',
    t: Label('The secret garden', 'छुपा हुआ बग़ीचा', 'ಗುಟ್ಟಿನ ತೋಟ'),
    s: [
      Label(
        'Shhh! There is a secret garden behind the school.',
        'श्श्श! स्कूल के पीछे एक छुपा बग़ीचा है।',
        'ಶ್! ಶಾಲೆಯ ಹಿಂದೆ ಗುಟ್ಟಿನ ತೋಟ ಇದೆ.'
      ),
      Label(
        'So many things to wonder about. Let us ask!',
        'कितनी सारी नई बातें! चलो पूछें!',
        'ಎಷ್ಟೊಂದು ಹೊಸ ವಿಷಯಗಳು! ಕೇಳೋಣ ಬಾ!'
      )
    ],
    g: Label('Asking questions', 'सवाल पूछना', 'ಪ್ರಶ್ನೆ ಕೇಳುವುದು')
  },
  {
    p: 'art',
    ic: '🎨',
    acc: 'brush',
    t: Label('Splashy art room', 'रंगों का कमरा', 'ಬಣ್ಣದ ಕೋಣೆ'),
    s: [
      Label('Oops! I got paint on my nose.', 'अरे! मेरी नाक पर रंग लग गया।', 'ಅಯ್ಯೋ! ನನ್ನ ಮೂಗಿಗೆ ಬಣ್ಣ ತಾಗಿತು.'),
      Label(
        'Everyone here likes different things. What do you like?',
        'यहाँ सबकी पसंद अलग है। तुम्हें क्या पसंद है?',
        'ಇಲ್ಲಿ ಎಲ್ಲರ ಇಷ್ಟ ಬೇರೆ ಬೇರೆ. ನಿನಗೆ ಏನಿಷ್ಟ?'
      )
    ],
    g: Label('Saying what they like and think', 'अपनी पसंद और राय बताना', 'ತನ್ನ ಇಷ್ಟ ಮತ್ತು ಅಭಿಪ್ರಾಯ ಹೇಳುವುದು')
  },
  {
    p: 'sports',
    ic: '🏃',
    acc: 'medal',
    t: Label('Sports day', 'खेल दिवस', 'ಕ್ರೀಡಾ ದಿನ'),
    s: [
      Label(
        'Today I fell down three times. And I got up four times!',
        'आज मैं तीन बार गिर पड़ा, पर चार बार उठा!',
        'ಇವತ್ತು ಮೂರು ಸಲ ಬಿದ್ದೆ. ನಾಲ್ಕು ಸಲ ಎದ್ದೆ!'
      ),
      Label(
        'Falling is funny. Trying again is brave!',
        'गिरना मज़ेदार है। फिर कोशिश करना बहादुरी है!',
        'ಬೀಳುವುದು ತಮಾಷೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸುವುದು ಧೈರ್ಯ!'
      )
    ],
    g: Label('Trying again after a mistake', 'ग़लती के बाद फिर कोशिश करना', 'ತಪ್ಪಾದ ಮೇಲೆ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸುವುದು')
  },
  {
    p: 'library',
    ic: '📖',
    acc: 'glasses',
    t: Label('Whispery library', 'फुसफुसाता पुस्तकालय', 'ಪಿಸುಮಾತಿನ ಗ್ರಂಥಾಲಯ'),
    s: [
      Label(
        'Books, books, books! I think that one winked at me.',
        'किताबें ही किताबें! लगता है एक ने मुझे आँख मारी।',
        'ಪುಸ್ತಕಗಳೇ ಪುಸ್ತಕಗಳು! ಒಂದು ನನಗೆ ಕಣ್ಣು ಹೊಡೆಯಿತು.'
      ),
      Label(
        'When I get stuck, I ask for help. It works like magic.',
        'मैं अटक जाऊँ तो मदद माँगता हूँ। जादू हो जाता है।',
        'ಕಷ್ಟವಾದರೆ ನಾನು ಸಹಾಯ ಕೇಳುತ್ತೇನೆ. ಮ್ಯಾಜಿಕ್ ಆಗುತ್ತದೆ!'
      )
    ],
    g: Label('Asking for help when stuck', 'अटकने पर मदद माँगना', 'ಕಷ್ಟವಾದಾಗ ಸಹಾಯ ಕೇಳುವುದು')
  },
  {
    p: 'zoo',
    ic: '🦁',
    acc: 'scarf',
    t: Label('The big zoo trip', 'चिड़ियाघर की सैर', 'ಮೃಗಾಲಯದ ಪ್ರವಾಸ'),
    s: [
      Label('A school trip! Hold my hand, please.', 'स्कूल की सैर! मेरा हाथ पकड़ो ना।', 'ಶಾಲೆಯ ಪ್ರವಾಸ! ನನ್ನ ಕೈ ಹಿಡಿ.'),
      Label('New place, new people, new roars!', 'नई जगह, नए लोग, नई दहाड़!', 'ಹೊಸ ಜಾಗ, ಹೊಸ ಜನ, ಹೊಸ ಘರ್ಜನೆ!')
    ],
    g: Label('Feeling at ease in new places', 'नई जगह पर सहज रहना', 'ಹೊಸ ಜಾಗದಲ್ಲಿ ಆರಾಮಾಗಿರುವುದು')
  },
  {
    p: 'space',
    ic: '🚀',
    acc: 'wand',
    t: Label('Space fair', 'अंतरिक्ष मेला', 'ಬಾಹ್ಯಾಕಾಶ ಮೇಳ'),
    s: [
      Label('This looks like my home in the sky!', 'यह तो आसमान वाले मेरे घर जैसा है!', 'ಇದು ಆಕಾಶದಲ್ಲಿರುವ ನನ್ನ ಮನೆಯ ಹಾಗೇ ಇದೆ!'),
      Label(
        'Hands up if you want to explore. Me, me, me!',
        'जिसे घूमना है वह हाथ उठाए। मैं, मैं, मैं!',
        'ಸುತ್ತಾಡಬೇಕಾದವರು ಕೈ ಎತ್ತಿ. ನಾನು, ನಾನು, ನಾನು!'
      )
    ],
    g: Label('Putting a hand up in class', 'कक्षा में हाथ उठाना', 'ತರಗತಿಯಲ್ಲಿ ಕೈ ಎತ್ತುವುದು')
  },
  {
    p: 'stage',
    ic: '🎤',
    acc: 'crown',
    t: Label('The big show', 'बड़ा शो', 'ದೊಡ್ಡ ಪ್ರದರ್ಶನ'),
    s: [
      Label(
        'The big show is coming. My tummy feels wobbly again!',
        'बड़ा शो आने वाला है। फिर पेट में गुदगुदी हो रही है!',
        'ದೊಡ್ಡ ಪ್ರದರ್ಶನ ಬರುತ್ತಿದೆ. ಮತ್ತೆ ಗಾಬರಿ ಆಗ್ತಿದೆ!'
      ),
      Label(
        'But I know a brave trick now. I have friends!',
        'पर अब मुझे एक तरकीब पता है। मेरे दोस्त हैं!',
        'ಆದರೆ ಈಗ ಒಂದು ಉಪಾಯ ಗೊತ್ತು. ನನಗೆ ಸ್ನೇಹಿತರಿದ್ದಾರೆ!'
      )
    ],
    g: Label('Speaking in front of a group', 'सबके सामने बोलना', 'ಎಲ್ಲರ ಮುಂದೆ ಮಾತಾಡುವುದು')
  }
];
const ACCESSORY_LINES = [
  Label(
    'Look! My light is brighter now, because of you!',
    'देखो! तुम्हारी वजह से मेरी चमक बढ़ गई!',
    'ನೋಡು! ನಿನ್ನಿಂದ ನನ್ನ ಬೆಳಕು ಹೆಚ್ಚಾಯಿತು!'
  ),
  Label('I got a present! How do I look?', 'मुझे तोहफ़ा मिला! कैसा लग रहा है?', 'ನನಗೆ ಉಡುಗೊರೆ ಸಿಕ್ಕಿತು! ಹೇಗಿದೆ?')
];
const ENDING_LINES = [
  Label('We did it! 120 days together!', 'हमने कर दिखाया! साथ-साथ 120 दिन!', 'ನಾವು ಮಾಡಿದೆವು! ಜೊತೆಯಾಗಿ 120 ದಿನ!'),
  Label(
    'I could fly back to the sky. But my friends are here. I will stay!',
    'अब आसमान में लौटना आसान है। पर दोस्त तो यहाँ हैं। मुझे यहीं रहना है!',
    'ಈಗ ಆಕಾಶಕ್ಕೆ ಮರಳಬಹುದು. ಆದರೆ ಸ್ನೇಹಿತರು ಇಲ್ಲಿದ್ದಾರೆ. ನಾನು ಇಲ್ಲೇ ಇರುತ್ತೇನೆ!'
  )
];
const HELLO = [
  Label('Hi {n}! I was waiting for you!', 'हाय {n}! तुम्हारा ही इंतज़ार था!', 'ಹಾಯ್ {n}! ನಿನಗಾಗಿಯೇ ಕಾಯ್ತಿದ್ದೆ!'),
  Label('Yay, {n} is here! Let us play!', 'वाह, {n}! चलो खेलें!', 'ವಾಹ್, {n}! ಬಾ ಆಡೋಣ!'),
  Label('Boo! Did I scare you? Hee hee!', 'भौं! डर गए? ही ही!', 'ಬೂ! ಹೆದರಿದೆಯಾ? ಹಿ ಹಿ!'),
  Label('I had a dream about a flying elephant!', 'मेरे सपने में उड़ता हुआ हाथी आया!', 'ನನ್ನ ಕನಸಲ್ಲಿ ಹಾರುವ ಆನೆ ಬಂತು!'),
  Label('Ha ha! A bird is sitting on my head!', 'हा हा! मेरे सिर पर चिड़िया बैठी है!', 'ಹಾ ಹಾ! ನನ್ನ ತಲೆ ಮೇಲೆ ಹಕ್ಕಿ ಕೂತಿದೆ!'),
  Label('Watch my best spin!', 'मेरा सबसे बढ़िया चक्कर देखो!', 'ನನ್ನ ಸೂಪರ್ ಗಿರಕಿ ನೋಡು!'),
  Label('Ah… ah… achoo! Sorry, star dust!', 'आ… आ… आछूँ! तारों की धूल!', 'ಆ… ಆ… ಆಕ್ಷಿ! ನಕ್ಷತ್ರದ ಧೂಳು!'),
  Label('Give me five, {n}!', 'हाई-फ़ाइव दो, {n}!', 'ಹೈ-ಫೈವ್ ಕೊಡು, {n}!'),
  Label('Guess what? Our friends want to play too!', 'पता है? दोस्त भी खेलने आए हैं!', 'ಗೊತ್ತಾ? ಸ್ನೇಹಿತರೂ ಆಡಲು ಬಂದಿದ್ದಾರೆ!')
];
const BYE = [
  Label('That was so much fun! See you tomorrow, {n}!', 'बहुत मज़ा आया! कल मिलेंगे, {n}!', 'ತುಂಬಾ ಮಜಾ ಬಂತು! ನಾಳೆ ಸಿಗೋಣ, {n}!'),
  Label('My cheeks hurt from laughing. Bye, {n}!', 'हँस-हँसकर गाल दुख गए। बाय, {n}!', 'ನಕ್ಕು ನಕ್ಕು ಕೆನ್ನೆ ನೋವು. ಬಾಯ್, {n}!'),
  Label('I am sleepy now. Tomorrow we play new games!', 'अब नींद आ रही है। कल नए खेल!', 'ಈಗ ನಿದ್ದೆ ಬರ್ತಿದೆ. ನಾಳೆ ಹೊಸ ಆಟ!')
];
const PRAISE = [
  Label('I heard you!', 'मैंने सुन लिया!', 'ನನಗೆ ಕೇಳಿಸಿತು!'),
  Label('What a brave voice!', 'कितनी बहादुर आवाज़!', 'ಎಂಥ ಧೈರ್ಯದ ಧ್ವನಿ!'),
  Label('You said it!', 'तुमने कह दिया!', 'ನೀನು ಹೇಳಿಬಿಟ್ಟೆ!'),
  Label('Your voice made me glow!', 'तुम्हारी आवाज़ से मुझमें चमक आ गई!', 'ನಿನ್ನ ಧ್ವನಿಯಿಂದ ನಾನು ಹೊಳೆದೆ!'),
  Label('Everyone heard you!', 'सबने सुन लिया!', 'ಎಲ್ಲರಿಗೂ ಕೇಳಿಸಿತು!'),
  Label('Ha ha, that was great!', 'हा हा, बहुत बढ़िया!', 'ಹಾ ಹಾ, ಸೂಪರ್!')
];
const HELPED = [
  Label('We said it together!', 'हमने साथ में कहा!', 'ಜೊತೆಯಾಗಿ ಹೇಳಿದೆವು!'),
  Label('I liked playing that with you!', 'तुम्हारे साथ मज़ा आया!', 'ನಿನ್ನ ಜೊತೆ ಮಜಾ ಬಂತು!')
];
const WORDS = {
  play: Label('Play', 'खेलो', 'ಆಡು'),
  day: Label('Day {d}', 'दिन {d}', 'ದಿನ {d}'),
  soon: Label('New games tomorrow!', 'नए खेल कल!', 'ನಾಳೆ ಹೊಸ ಆಟ!'),
  map: Label('My map', 'मेरा नक़्शा', 'ನನ್ನ ನಕ್ಷೆ'),
  stick: Label('Stickers', 'स्टिकर', 'ಸ್ಟಿಕ್ಕರ್'),
  dress: Label('Dress up', 'तैयार हो', 'ಅಲಂಕಾರ'),
  look: Label('This is me!', 'यह मैं हूँ!', 'ಇದು ನಾನು!'),
  done: Label('Done', 'हो गया', 'ಆಯಿತು'),
  hair: Label('Hair', 'बाल', 'ಕೂದಲು'),
  skin: Label('Skin', 'रंग', 'ಮೈಬಣ್ಣ'),
  cloth: Label('Clothes', 'कपड़े', 'ಬಟ್ಟೆ'),
  extra: Label('Extras', 'और भी', 'ಇತರೆ'),
  hold: Label('Hold and talk', 'दबाकर बोलो', 'ಒತ್ತಿ ಮಾತಾಡು'),
  talk: Label('Talk!', 'बोलो!', 'ಮಾತಾಡು!'),
  tog: Label('Let us say it together!', 'चलो साथ में कहें!', 'ಜೊತೆಯಾಗಿ ಹೇಳೋಣ!'),
  tiny: Label('A tiny voice is fine too!', 'धीमी आवाज़ भी चलेगी!', 'ಚಿಕ್ಕ ಧ್ವನಿಯೂ ಸರಿ!'),
  newst: Label('A new sticker!', 'नया स्टिकर!', 'ಹೊಸ ಸ್ಟಿಕ್ಕರ್!'),

  yes: Label('Yes', 'हाँ', 'ಹೌದು'),
  no: Label('No, use the button', 'नहीं, बटन ठीक है', 'ಬೇಡ, ಬಟನ್ ಸಾಕು'),
  pclass: Label('My class', 'मेरी कक्षा', 'ನನ್ನ ತರಗತಿ'),
  pset: Label('Settings', 'सेटिंग', 'ಸೆಟ್ಟಿಂಗ್'),

  pmates: Label(
    'Classmates (tap a face to change it)',
    'सहपाठी (बदलने के लिए चेहरा दबाएँ)',
    'ಸಹಪಾಠಿಗಳು (ಬದಲಿಸಲು ಮುಖವನ್ನು ಒತ್ತಿ)'
  ),
  popen: Label('Open the next day now', 'अगला दिन अभी खोलें', 'ಮುಂದಿನ ದಿನ ಈಗಲೇ ತೆರೆಯಿರಿ'),
  popenh: Label(
    'One day at a time keeps it special and keeps screen time short.',
    'एक दिन में एक ही दिन खेलने से मज़ा बना रहता है और स्क्रीन का समय कम रहता है।',
    'ದಿನಕ್ಕೆ ಒಂದೇ ದಿನದ ಆಟ ಆಡಿದರೆ ಮಜಾ ಉಳಿಯುತ್ತದೆ, ಪರದೆ ಸಮಯವೂ ಕಡಿಮೆ.'
  ),
  smusic: Label('Music', 'संगीत', 'ಸಂಗೀತ'),
  smic: Label('Play with the voice (microphone)', 'आवाज़ से खेलें (माइक्रोफ़ोन)', 'ಧ್ವನಿಯಿಂದ ಆಟ (ಮೈಕ್ರೊಫೋನ್)')
};
