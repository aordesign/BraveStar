/*
  WORDS 2: buttons and labels on the screens. Fetch one with wordFor('name').
*/
const BASE_WORDS = {
  app: Label('Brave Little Star', 'Brave Little Star', 'Brave Little Star'),
  tag: Label('Small brave steps, together', 'साथ-साथ, हिम्मत के छोटे क़दम', 'ಜೊತೆಯಾಗಿ, ಧೈರ್ಯದ ಪುಟ್ಟ ಹೆಜ್ಜೆಗಳು'),
  newp: Label('New child', 'नया बच्चा', 'ಹೊಸ ಮಗು'),
  yourname: Label('What is your name?', 'तुम्हारा नाम क्या है?', 'ನಿನ್ನ ಹೆಸರೇನು?'),
  typename: Label('Type the name', 'नाम लिखें', 'ಹೆಸರು ಬರೆಯಿರಿ'),

  uilang: Label('Language for instructions', 'निर्देश की भाषा', 'ಸೂಚನೆಗಳ ಭಾಷೆ'),
  splang: Label('Language to practise speaking', 'बोलने के अभ्यास की भाषा', 'ಮಾತಾಡಲು ಅಭ್ಯಾಸದ ಭಾಷೆ'),

  teacher: Label('What do you call your teacher?', 'टीचर को क्या कहते हो?', 'ಟೀಚರ್‌ಗೆ ಏನೆಂದು ಕರೆಯುತ್ತೀಯ?'),
  sayas: Label(
    'How should the app say the name? (optional)',
    'ऐप नाम कैसे बोले? (वैकल्पिक)',
    'ಆ್ಯಪ್ ಹೆಸರನ್ನು ಹೇಗೆ ಹೇಳಬೇಕು? (ಐಚ್ಛಿಕ)'
  ),
  start: Label("Let's start!", 'शुरू करें!', 'ಶುರು ಮಾಡೋಣ!'),
  needname: Label('Please type a name first.', 'पहले नाम लिखें।', 'ಮೊದಲು ಹೆಸರು ಬರೆಯಿರಿ.'),
  hi: Label('Hi, {n}!', 'नमस्ते, {n}!', 'ನಮಸ್ಕಾರ, {n}!'),
  again: Label('Done for today', 'आज का हो गया', 'ಇವತ್ತಿನದು ಮುಗಿಯಿತು'),
  calm: Label('Calm Corner', 'शांत कोना', 'ಶಾಂತ ಮೂಲೆ'),
  garden: Label('My brave garden', 'मेरी हिम्मत की बगिया', 'ನನ್ನ ಧೈರ್ಯದ ತೋಟ'),

  next: Label('Next', 'आगे', 'ಮುಂದೆ'),

  breathe: Label('Breathe first', 'पहले साँस लें', 'ಮೊದಲು ಉಸಿರಾಡು'),
  think: Label('Thinking time', 'सोचने का समय', 'ಯೋಚಿಸುವ ಸಮಯ'),
  grown: Label('Grown-up', 'बड़ों के लिए', 'ದೊಡ್ಡವರಿಗೆ'),
  yay: Label('You tried, {n}!', '{n}, तुमने कोशिश की!', '{n}, ನೀನು ಪ್ರಯತ್ನಿಸಿದೆ!'),
  later: Label('Later', 'बाद में', 'ಆಮೇಲೆ'),

  heard: Label('I heard you', 'मैंने सुना', 'ನನಗೆ ಕೇಳಿಸಿತು'),

  look: Label('Look and listen', 'देखो और सुनो', 'ನೋಡು ಮತ್ತು ಕೇಳು'),

  found: Label('Tap when you find one', 'मिले तो दबाओ', 'ಸಿಕ್ಕಾಗ ಒತ್ತು'),

  away: Label(
    'Put the phone away and play something together.',
    'अब फ़ोन रख दें और साथ में कुछ खेलें।',
    'ಈಗ ಫೋನ್ ಇಟ್ಟು ಜೊತೆಯಾಗಿ ಏನಾದರೂ ಆಡಿ.'
  ),
  gate: Label('For grown-ups: what is {q}?', 'बड़ों के लिए: {q} कितना होता है?', 'ದೊಡ್ಡವರಿಗೆ: {q} ಎಷ್ಟು?'),
  wrong: Label('Please try again.', 'फिर से कोशिश करें।', 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'),
  open: Label('Open', 'खोलें', 'ತೆರೆಯಿರಿ'),

  smic: Label('Voice flower', 'आवाज़ का फूल', 'ಧ್ವನಿಯ ಹೂವು'),
  micfail: Label(
    'The microphone is not available here. Everything else works without it.',
    'यहाँ माइक्रोफ़ोन उपलब्ध नहीं है। बाक़ी सब इसके बिना चलता है।',
    'ಇಲ್ಲಿ ಮೈಕ್ರೊಫೋನ್ ಲಭ್ಯವಿಲ್ಲ. ಉಳಿದದ್ದೆಲ್ಲ ಅದಿಲ್ಲದೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ.'
  ),
  svoice: Label('Spoken voice', 'बोलने वाली आवाज़', 'ಮಾತಿನ ಧ್ವನಿ'),
  sfx: Label('Sound effects', 'ध्वनि प्रभाव', 'ಶಬ್ದಗಳು'),
  sroman: Label('Also show words in English letters', 'शब्द अंग्रेज़ी अक्षरों में भी दिखाएँ', 'ಪದಗಳನ್ನು ಇಂಗ್ಲಿಷ್ ಅಕ್ಷರಗಳಲ್ಲೂ ತೋರಿಸಿ'),
  svoicehelp: Label(
    'No Hindi or Kannada voice? On Android: Settings, search "Text-to-speech", then install the voice data. This needs internet once.',
    'हिन्दी या कन्नड़ आवाज़ नहीं है? Android में: सेटिंग में "Text-to-speech" खोजें और आवाज़ इंस्टॉल करें। इसके लिए एक बार इंटरनेट चाहिए।',
    'ಹಿಂದಿ ಅಥವಾ ಕನ್ನಡ ಧ್ವನಿ ಇಲ್ಲವೇ? Android ನಲ್ಲಿ: ಸೆಟ್ಟಿಂಗ್‌ನಲ್ಲಿ "Text-to-speech" ಹುಡುಕಿ, ಧ್ವನಿಯನ್ನು ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ. ಒಂದು ಸಲ ಇಂಟರ್ನೆಟ್ ಬೇಕು.'
  ),
  sdelq: Label(
    'Delete {n} and all progress? This cannot be undone.',
    '{n} और सारी प्रगति मिटाएँ? यह वापस नहीं आएगी।',
    '{n} ಮತ್ತು ಎಲ್ಲಾ ಪ್ರಗತಿ ಅಳಿಸಬೇಕೇ? ಇದನ್ನು ಮರಳಿ ಪಡೆಯಲಾಗದು.'
  ),
  keep: Label('Keep', 'रहने दें', 'ಇರಲಿ'),
  save: Label('Save', 'सेव करें', 'ಉಳಿಸಿ')
};
