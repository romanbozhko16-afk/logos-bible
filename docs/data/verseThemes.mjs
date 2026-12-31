// Curated & high-precision thematic + Divine/Jesus speech classification for ΛΟΓΟΣ
// Categories:
//   speech  - Direct words of Jesus or God (red-letter / terracotta)
//   faith   - Faith, trust, belief (sapphire blue)
//   love    - Love, grace, mercy, compassion (soft rose)
//   wisdom  - Wisdom, truth, understanding, discernment (sage green)
//   promise - God's promises, hope, eternal life, peace (warm gold)
//   call    - Call to action, commandment, repentance, warning (muted plum)

export const THEME_ORDER = ['speech', 'faith', 'love', 'wisdom', 'promise', 'call'];

export const THEME_META = {
  speech: {
    id: 'speech',
    ru: 'Слова Иисуса / Бога',
    ua: 'Слова Ісуса / Бога',
    en: 'Words of Jesus / God',
    shortRu: 'Слова Бога',
    shortUa: 'Слова Бога',
    shortEn: 'Jesus / God'
  },
  faith: {
    id: 'faith',
    ru: 'Вера',
    ua: 'Віра',
    en: 'Faith',
    shortRu: 'Вера',
    shortUa: 'Віра',
    shortEn: 'Faith'
  },
  love: {
    id: 'love',
    ru: 'Любовь и милость',
    ua: 'Любов і милість',
    en: 'Love & Grace',
    shortRu: 'Любовь',
    shortUa: 'Любов',
    shortEn: 'Love'
  },
  wisdom: {
    id: 'wisdom',
    ru: 'Мудрость и истина',
    ua: 'Мудрість та істина',
    en: 'Wisdom & Truth',
    shortRu: 'Мудрость',
    shortUa: 'Мудрість',
    shortEn: 'Wisdom'
  },
  promise: {
    id: 'promise',
    ru: 'Обетование',
    ua: 'Обітниця',
    en: 'Promise',
    shortRu: 'Обетование',
    shortUa: 'Обітниця',
    shortEn: 'Promise'
  },
  call: {
    id: 'call',
    ru: 'Призыв',
    ua: 'Заклик',
    en: 'Calling',
    shortRu: 'Призыв',
    shortUa: 'Заклик',
    shortEn: 'Call'
  }
};

// Hand-verified verse tags for key study chapters (book:chapter -> { verse: themeId })
const CURATED_THEMES = {
  // Genesis 1 (Direct words of God + Creation promises)
  '1:1': {
    3: 'speech', 6: 'speech', 9: 'speech', 11: 'speech', 14: 'speech',
    20: 'speech', 22: 'speech', 24: 'speech', 26: 'speech', 28: 'speech', 29: 'speech', 30: 'speech',
    1: 'wisdom', 27: 'love', 31: 'promise'
  },
  // Psalm 1
  '1:19': {},
  '19:1': {
    1: 'wisdom', 2: 'wisdom', 3: 'promise', 4: 'call', 5: 'call', 6: 'promise'
  },
  // Psalm 23
  '19:23': {
    1: 'promise', 2: 'promise', 3: 'love', 4: 'faith', 5: 'promise', 6: 'love'
  },
  // Psalm 91
  '19:91': {
    1: 'promise', 2: 'faith', 3: 'promise', 4: 'love', 5: 'faith', 6: 'faith',
    9: 'faith', 10: 'promise', 11: 'promise', 12: 'promise', 14: 'speech', 15: 'speech', 16: 'speech'
  },
  // Proverbs 1
  '20:1': {
    2: 'wisdom', 3: 'wisdom', 5: 'wisdom', 7: 'wisdom', 8: 'call', 10: 'call',
    15: 'call', 20: 'wisdom', 23: 'promise', 33: 'promise'
  },
  // Proverbs 3
  '20:3': {
    1: 'call', 2: 'promise', 3: 'love', 4: 'promise', 5: 'faith', 6: 'faith',
    7: 'wisdom', 9: 'call', 10: 'promise', 11: 'call', 12: 'love', 13: 'wisdom',
    14: 'wisdom', 15: 'wisdom', 17: 'promise', 18: 'wisdom', 27: 'love', 32: 'wisdom', 35: 'promise'
  },
  // Matthew 5 (Sermon on the Mount - Jesus speaking throughout from v.3)
  '40:5': {
    3: 'speech', 4: 'speech', 5: 'speech', 6: 'speech', 7: 'speech', 8: 'speech',
    9: 'speech', 10: 'speech', 11: 'speech', 12: 'speech', 13: 'speech', 14: 'speech',
    15: 'speech', 16: 'speech', 17: 'speech', 18: 'speech', 19: 'speech', 20: 'speech',
    21: 'speech', 22: 'speech', 23: 'speech', 24: 'speech', 28: 'speech', 37: 'speech',
    39: 'speech', 43: 'speech', 44: 'speech', 45: 'speech', 48: 'speech'
  },
  // John 1
  '43:1': {
    1: 'wisdom', 2: 'wisdom', 3: 'wisdom', 4: 'promise', 5: 'promise',
    7: 'faith', 9: 'wisdom', 12: 'faith', 13: 'faith', 14: 'love', 16: 'love', 17: 'love',
    18: 'wisdom', 23: 'call', 29: 'love', 36: 'faith',
    38: 'speech', 39: 'speech', 42: 'speech', 43: 'speech', 47: 'speech', 48: 'speech', 50: 'speech', 51: 'speech'
  },
  // John 3
  '43:3': {
    3: 'speech', 5: 'speech', 6: 'speech', 7: 'speech', 8: 'speech', 10: 'speech',
    11: 'speech', 12: 'speech', 13: 'speech', 14: 'speech', 15: 'speech',
    16: 'love', 17: 'love', 18: 'faith', 19: 'wisdom', 20: 'call', 21: 'wisdom',
    30: 'call', 35: 'love', 36: 'faith'
  },
  // John 14
  '43:14': {
    1: 'speech', 2: 'speech', 3: 'speech', 4: 'speech', 6: 'speech', 7: 'speech',
    9: 'speech', 10: 'speech', 11: 'speech', 12: 'speech', 13: 'speech', 14: 'speech',
    15: 'speech', 16: 'speech', 17: 'speech', 18: 'speech', 21: 'speech', 23: 'speech',
    26: 'speech', 27: 'speech'
  },
  // John 15
  '43:15': {
    1: 'speech', 4: 'speech', 5: 'speech', 7: 'speech', 9: 'speech', 10: 'speech',
    11: 'speech', 12: 'speech', 13: 'speech', 14: 'speech', 15: 'speech', 16: 'speech', 17: 'speech'
  },
  // Romans 8
  '45:8': {
    1: 'promise', 2: 'promise', 5: 'wisdom', 6: 'wisdom', 9: 'faith', 11: 'promise',
    14: 'promise', 15: 'love', 16: 'promise', 17: 'promise', 18: 'promise',
    24: 'faith', 25: 'faith', 26: 'love', 28: 'promise', 31: 'promise',
    32: 'love', 35: 'love', 37: 'promise', 38: 'love', 39: 'love'
  },
  // 1 Corinthians 13
  '46:13': {
    1: 'love', 2: 'faith', 3: 'love', 4: 'love', 5: 'love', 6: 'love',
    7: 'love', 8: 'love', 9: 'wisdom', 10: 'promise', 11: 'wisdom', 12: 'promise', 13: 'love'
  }
};

// Gospels & Revelation (where Jesus speaks directly)
const JESUS_BOOKS = new Set([40, 41, 42, 43, 66]);

// Strict speech intro patterns (high precision, avoids false positives)
const SPEECH_RE_RU = /(?:иисус\s+(?:сказал|говорит|отвечал|ответил|воззвал|воскликнул)|и\s+сказал\s+(?:бог|господь|им\s+иисус|ему\s+иисус)|так\s+говорит\s+господь|истинно,\s*истинно\s+говорю|истинно\s+говорю\s+вам|слово\s+господне\s+было|сказал\s+господь\s+бог)/i;
const SPEECH_RE_UA = /(?:ісус\s+(?:сказав|промовив|відповів|каже|відказав)|і\s+сказав\s+(?:бог|господь)|так\s+говорить\s+господь|поправді,\s*поправді\s+кажу|поправді\s+кажу\s+вам|слово\s+господнє)/i;
const SPEECH_RE_EN = /(?:jesus\s+(?:said|answered|replied|spoke|called\s+out|cried\s+out)|and\s+(?:god|the\s+lord)\s+said|thus\s+says\s+the\s+lord|truly,\s*truly,\s*i\s+say|truly\s+i\s+say\s+to\s+you|verily,\s*verily)/i;

// Negation guards so "do not love the world" isn't tagged as Love
const NEG_LOVE_RE = /(?:не\s+любите\s+мир|не\s+любіть\s+світ|do\s+not\s+love\s+the\s+world|love\s+of\s+money|сребролюби)/i;

// Strict theme patterns (only clear, unmistakable biblical expressions)
const THEME_RULES = [
  {
    id: 'faith',
    ru: /(?:верующий\s+в|верующ|верою|верой|вера\s+твоя|уповай|уповаю|надейся\s+на\s+господа|доверие|доверя)/i,
    ua: /(?:віруюч|вірою|віра\s+твоя|надійся\s+на\s+господа|упова|довіря)/i,
    en: /(?:\bfaith\b|\bbelieve(?:s|d|ing)?\s+in\b|\btrust(?:s|ed|ing)?\s+in\s+the\s+lord\b|\btrust\s+in\s+god\b)/i
  },
  {
    id: 'love',
    ru: /(?:возлюбил|возлюби|любовь\s+бож|любовь\s+долготерпит|любите\s+друг\s+друга|милосерд|благодат|милость\s+твоя|милость\s+его|прощайте|простил)/i,
    ua: /(?:полюбив|полюби|любов\s+бож|любіть\s+один\s+одного|милосерд|благодат|милість\s+твоя|милість\s+його|прощайте)/i,
    en: /(?:\blove\s+one\s+another\b|\bgod\s+so\s+loved\b|\bsteadfast\s+love\b|\blovingkindness\b|\bgrace\b|\bmerciful\b|\bmercy\b|\bcompassion\b|\bforgive\b)/i
  },
  {
    id: 'promise',
    ru: /(?:жизнь\s+вечн|не\s+оставлю|не\s+покину|буду\s+с\s+тобою|я\s+с\s+вами|мир\s+мой\s+даю|блаженны|блажен\s+муж|обетован|спасение\s+от\s+господа|избавит)/i,
    ua: /(?:життя\s+вічн|не\s+покину|не\s+залишу|буду\s+з\s+тобою|я\s+з\s+вами|мир\s+мій\s+даю|блаженні|блаженний|обітниц|спасіння)/i,
    en: /(?:\beternal\s+life\b|\bnever\s+leave\s+you\b|\bi\s+am\s+with\s+you\b|\bmy\s+peace\s+i\s+give\b|\bblessed\s+(?:are|is)\b|\bpromise(?:s|d)?\b|\bsalvation\b)/i
  },
  {
    id: 'wisdom',
    ru: /(?:мудрост|премудрост|разум\s+и|истина\s+сделает|познаете\s+истину|начало\s+мудрости|наставлен|рассудительн)/i,
    ua: /(?:мудрост|мудрість|премудрість|пізнаєте\s+правду|істина|початок\s+мудрості|настанов|розважлив)/i,
    en: /(?:\bwisdom\b|\bunderstanding\b|\bdiscernment\b|\btruth\s+will\s+make\b|\bknow\s+the\s+truth\b|\bfear\s+of\s+the\s+lord\b)/i
  },
  {
    id: 'call',
    ru: /(?:покайтесь|покаян|следуй\s+за\s+мною|берегитесь|бодрствуйте|молитесь|заповедь\s+новую|не\s+бойся|не\s+бойтесь|будь\s+тверд)/i,
    ua: /(?:покайтесь|покаян|йди\s+за\s+мною|стережіться|пильнуйте|моліться|заповідь\s+нову|не\s+бійся|не\s+бійтеся|будь\s+сильний)/i,
    en: /(?:\brepent\b|\bfollow\s+me\b|\bbeware\b|\bwatch\s+and\s+pray\b|\bdo\s+not\s+be\s+afraid\b|\bdo\s+not\s+fear\b|\bbe\s+strong\s+and\s+courageous\b|\bnew\s+commandment\b)/i
  }
];

/**
 * Returns theme ID ('speech'|'faith'|'love'|'wisdom'|'promise'|'call') or null.
 * Prioritizes hand-verified curated map, then high-precision textual markers.
 */
export function getVerseTheme(book, chapter, verseObj, lang = 'ru') {
  const key = `${Number(book)}:${Number(chapter)}`;
  const curatedCh = CURATED_THEMES[key];
  if (curatedCh) {
    return curatedCh[Number(verseObj.v)] || null;
  }

  const txt = String(verseObj[lang] || verseObj.ru || verseObj.en || '');
  if (!txt) return null;

  // 1. Direct speech of God / Jesus
  const speechRe = lang === 'en' ? SPEECH_RE_EN : lang === 'ua' ? SPEECH_RE_UA : SPEECH_RE_RU;
  if (speechRe.test(txt)) {
    return 'speech';
  }
  // In Gospels, verses starting with direct quotes after Jesus is speaking aren't guessed blindly;
  // only explicit markers above are used to prevent false positives.
  if (JESUS_BOOKS.has(Number(book)) && (lang === 'en' ? /\bI am the\b/.test(txt) : /Я есмь |Я є /.test(txt))) {
    return 'speech';
  }

  // 2. High-precision thematic match
  for (const rule of THEME_RULES) {
    const re = rule[lang] || rule.ru;
    if (re && re.test(txt)) {
      if (rule.id === 'love' && NEG_LOVE_RE.test(txt)) continue;
      return rule.id;
    }
  }

  return null;
}
