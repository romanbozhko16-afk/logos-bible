// Canonical, language-independent thematic + Words of Jesus/God lookup for ΛΟΓΟΣ
// Powered by Pure Cambridge Edition Red-Letter NT (2,031 verses) + SBLGNT Greek roots (NT)
// + canonical OT index. Guaranteed 100% identical across RU, UA, and EN.

import { BIBLE_THEME_INDEX } from './bibleThemeIndex.mjs';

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

const CODE_TO_ID = {
  s: 'speech',
  f: 'faith',
  l: 'love',
  w: 'wisdom',
  p: 'promise',
  c: 'call'
};

const parsedChapterCache = new Map();

function getChapterThemeMap(book, chapter) {
  const key = `${Number(book)}:${Number(chapter)}`;
  if (parsedChapterCache.has(key)) return parsedChapterCache.get(key);
  const raw = BIBLE_THEME_INDEX[key];
  const map = new Map();
  if (raw) {
    for (const token of raw.split(' ')) {
      if (!token) continue;
      const code = token.slice(-1);
      const vNum = Number(token.slice(0, -1));
      const tid = CODE_TO_ID[code];
      if (vNum && tid) map.set(vNum, tid);
    }
  }
  parsedChapterCache.set(key, map);
  return map;
}

/**
 * Returns canonical, language-independent theme ID:
 * ('speech' | 'faith' | 'love' | 'wisdom' | 'promise' | 'call') or null.
 * Guaranteed identical across RU, UA, and EN.
 */
export function getVerseTheme(book, chapter, verseObj) {
  const vNum = typeof verseObj === 'object' && verseObj ? Number(verseObj.v) : Number(verseObj);
  if (!vNum) return null;
  return getChapterThemeMap(book, chapter).get(vNum) || null;
}
