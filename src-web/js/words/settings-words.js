/*
  WORDS 7: lines that were added later. Nothing here assumes who lives at home with the child.
*/
/* ===================== settings and story lines that assume nothing about who is at home ===================== */
Object.assign(WORDS, {
  pclassh: Label(
    'Write the real names of teachers and classmates. They join the story one by one, as at a real school.',
    'टीचर और सहपाठियों के असली नाम लिखें। वे असली स्कूल की तरह एक-एक करके कहानी में आएँगे।',
    'ಟೀಚರ್ ಮತ್ತು ಸಹಪಾಠಿಗಳ ನಿಜವಾದ ಹೆಸರು ಬರೆಯಿರಿ. ನಿಜವಾದ ಶಾಲೆಯಂತೆ ಒಬ್ಬೊಬ್ಬರಾಗಿ ಕಥೆಗೆ ಬರುತ್ತಾರೆ.'
  ),
  micq: Label('May Starry hear your voice?', 'क्या स्टारी तुम्हारी आवाज़ सुने?', 'ಸ್ಟಾರಿ ನಿನ್ನ ಧ್ವನಿ ಕೇಳಬಹುದೇ?'),
  micd: Label(
    'Many games are played with the voice. The app only measures how loud a voice is. It never records or sends sound. Without the microphone, you hold a button while talking.',
    'कई खेल आवाज़ से चलते हैं। ऐप केवल यह मापता है कि आवाज़ कितनी तेज़ है। कुछ भी रिकॉर्ड या भेजा नहीं जाता। माइक्रोफ़ोन के बिना बटन दबाकर बोलना होगा।',
    'ಹಲವು ಆಟಗಳು ಧ್ವನಿಯಿಂದ ನಡೆಯುತ್ತವೆ. ಧ್ವನಿ ಎಷ್ಟು ಜೋರಾಗಿದೆ ಎಂದು ಮಾತ್ರ ಆ್ಯಪ್ ಅಳೆಯುತ್ತದೆ. ಏನನ್ನೂ ರೆಕಾರ್ಡ್ ಮಾಡುವುದಿಲ್ಲ, ಕಳುಹಿಸುವುದಿಲ್ಲ. ಮೈಕ್ರೊಫೋನ್ ಇಲ್ಲದಿದ್ದರೆ ಬಟನ್ ಒತ್ತಿ ಮಾತಾಡಬೇಕು.'
  ),
  splanghint: Label(
    'Choose the language spoken at school.',
    'वह भाषा चुनें जो स्कूल में बोली जाती है।',
    'ಶಾಲೆಯಲ್ಲಿ ಮಾತಾಡುವ ಭಾಷೆಯನ್ನು ಆರಿಸಿ.'
  ),
  novoice: Label(
    'This phone has no {l} voice. See "Spoken voice" below.',
    'इस फ़ोन में {l} आवाज़ नहीं है। नीचे "बोलने वाली आवाज़" देखें।',
    'ಈ ಫೋನ್‌ನಲ್ಲಿ {l} ಧ್ವನಿ ಇಲ್ಲ. ಕೆಳಗೆ "ಮಾತಿನ ಧ್ವನಿ" ನೋಡಿ.'
  ),
  smile: Label('Smile', 'मुस्कुराओ', 'ನಗು'),
  wave: Label('Wave', 'हाथ हिलाओ', 'ಕೈ ಬೀಸು'),
  left: Label('{m} min left', '{m} मिनट बाक़ी', 'ಇನ್ನು {m} ನಿಮಿಷ')
});
Object.assign(STORY, {
  round2: Label('Round 2!', 'दूसरा राउंड!', 'ಎರಡನೇ ಸುತ್ತು!'),
  air: Label('Breathe in. And slowly out!', 'साँस अंदर। और धीरे से बाहर!', 'ಉಸಿರು ಒಳಗೆ. ನಿಧಾನವಾಗಿ ಹೊರಗೆ!'),
  both: Label(
    '{f} is worried, just like I was. Let us both help!',
    '{f} को चिंता है, जैसे मुझे होती थी। चलो दोनों मदद करें!',
    '{f} ಗೆ ಚಿಂತೆ, ನನಗೆ ಆಗುತ್ತಿದ್ದ ಹಾಗೆ. ಇಬ್ಬರೂ ಸಹಾಯ ಮಾಡೋಣ!'
  ),
  wedo: Label('What shall we do?', 'हम क्या करें?', 'ನಾವು ಏನು ಮಾಡೋಣ?'),
  glad: Label('We helped {f} together!', 'हमने साथ में {f} की मदद की!', 'ಜೊತೆಯಾಗಿ {f} ಗೆ ಸಹಾಯ ಮಾಡಿದೆವು!')
});
const IAM = Phrase('I am {n}!', 'मैं {n} हूँ!', 'Main {n} hoon!', 'ನಾನು {n}!', 'Naanu {n}!');
const BETTER = Phrase(
  'Thank you! I feel better!',
  'शुक्रिया! अब अच्छा लग रहा है!',
  'Shukriya! Ab achchha lag raha hai!',
  'ಥ್ಯಾಂಕ್ಸ್! ಈಗ ಚೆನ್ನಾಗಿದೆ!',
  'Thanks! Eega chennaagide!'
);

// Said when a new sticker has been shown, to make the child curious about the next one. {a} is a number.
// No line says that anything is lost by skipping a day.
const NEXT_STICKER = [
  Label(
    'What a lovely sticker! I wonder what the next one will be!',
    'कितना प्यारा स्टिकर! अगला कौन-सा होगा?',
    'ಎಷ್ಟು ಮುದ್ದಾದ ಸ್ಟಿಕರ್! ಮುಂದಿನದು ಯಾವುದಿರಬಹುದು?'
  ),
  Label(
    'You earned this one! Another surprise is waiting for you!',
    'यह तुमने कमाया है! एक और सरप्राइज़ तुम्हारा इंतज़ार कर रहा है!',
    'ಇದನ್ನು ನೀನೇ ಗಳಿಸಿದೆ! ಇನ್ನೊಂದು ಸರ್ಪ್ರೈಸ್ ನಿನಗಾಗಿ ಕಾಯುತ್ತಿದೆ!'
  ),
  Label(
    'I peeked at the next sticker. Shh, it is a secret!',
    'मैंने अगला स्टिकर देख लिया। श्श, वह राज़ है!',
    'ಮುಂದಿನ ಸ್ಟಿಕರ್ ನೋಡಿಬಿಟ್ಟೆ. ಶ್, ಅದು ಗುಟ್ಟು!'
  ),
  Label(
    'Our sticker book is growing! Shall we fill the next space?',
    'हमारी स्टिकर वाली किताब भर रही है! अगली जगह भी भरें?',
    'ನಮ್ಮ ಸ್ಟಿಕರ್ ಪುಸ್ತಕ ತುಂಬುತ್ತಿದೆ! ಮುಂದಿನ ಜಾಗವನ್ನೂ ತುಂಬೋಣವೇ?'
  ),
  Label(
    'This one is so pretty! Let us get the next one together!',
    'यह कितना सुंदर है! अगला भी हम साथ में लेंगे!',
    'ಇದು ತುಂಬಾ ಚೆನ್ನಾಗಿದೆ! ಮುಂದಿನದನ್ನೂ ಜೊತೆಯಾಗಿ ಪಡೆಯೋಣ!'
  ),
  Label(
    'Wow, you have {a} stickers now! Which will be next?',
    'वाह, अब तुम्हारे पास {a} स्टिकर हैं! अगला कौन-सा होगा?',
    'ವಾವ್, ಈಗ ನಿನ್ನ ಹತ್ತಿರ {a} ಸ್ಟಿಕರ್ ಇವೆ! ಮುಂದಿನದು ಯಾವುದು?'
  )
];
// near the end of a chapter a present for Starry is close
const PRESENT_SOON = Label(
  'Only {a} more stickers, and we open a big surprise!',
  'बस {a} स्टिकर और, फिर एक बड़ा सरप्राइज़ खुलेगा!',
  'ಇನ್ನು {a} ಸ್ಟಿಕರ್ ಸಾಕು, ಆಮೇಲೆ ದೊಡ್ಡ ಸರ್ಪ್ರೈಸ್!'
);
const PRESENT_NEXT = Label(
  'Just one more sticker, and we open a big surprise!',
  'बस एक स्टिकर और, फिर एक बड़ा सरप्राइज़ खुलेगा!',
  'ಇನ್ನೊಂದೇ ಸ್ಟಿಕರ್, ಆಮೇಲೆ ದೊಡ್ಡ ಸರ್ಪ್ರೈಸ್!'
);
const BOOK_FULL = Label(
  'The last sticker! You filled the whole book!',
  'आख़िरी स्टिकर! तुमने पूरी किताब भर दी!',
  'ಕೊನೆಯ ಸ್ಟಿಕರ್! ನೀನು ಇಡೀ ಪುಸ್ತಕ ತುಂಬಿಸಿದೆ!'
);
