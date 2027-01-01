import { BOOKS } from '../data/books.mjs';
import { CURATED_CHAPTERS } from '../data/curated.mjs';
import { JOHN_CURATED } from '../data/johnCurated.mjs';
import { WISDOM_CURATED, SCRIPTURE_ECHOES, CHAPTER_REFLECTIONS } from '../data/wisdomCurated.mjs';
import {
  extractGreekWords,
  transliterateGreek,
  lookupGreekWord,
  isRichGreekWord,
  GREEK_LEXICON
} from '../data/greekLexicon.mjs';

export { lookupGreekWord, isRichGreekWord };

export function getBookName(bookId, lang = 'ru') {
  const b = BOOKS.find(x => x.id === Number(bookId));
  return b ? (b[lang] || b.ru) : String(bookId);
}

const CURATED_MAP = {
  '43:1': CURATED_CHAPTERS.find(c => c.id === 'john-1'),
  '46:13': CURATED_CHAPTERS.find(c => c.id === '1cor-13'),
  '40:5': CURATED_CHAPTERS.find(c => c.id === 'matt-5')
};

const chapterCache = new Map();
const MAX_LOCAL_CHAPTERS = 60;

const LXX_PSALM_CODES = new Set(['SYNOD', 'BTI', 'UTT', 'LXX']);

function toLxxPsalm(ch) {
  const n = Number(ch);
  if (n <= 9) return n;
  if (n === 10) return 9;
  if (n >= 11 && n <= 113) return n - 1;
  if (n === 114 || n === 115) return 113;
  if (n === 116) return 114;
  if (n >= 117 && n <= 146) return n - 1;
  if (n === 147) return 146;
  return n;
}

function cleanText(t) {
  if (!t) return '';
  return String(t)
    .replace(/<S>.*?<\/S>/g, '')
    .replace(/<sup>.*?<\/sup>/g, '')
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<\/b>\s*/gi, ' — ')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/\s+/g, ' ')
    .replace(/\s*—\s*$/g, '')
    .trim();
}

function readOfflineChapter(storeKey) {
  try {
    const cached = localStorage.getItem(storeKey) || sessionStorage.getItem(storeKey);
    if (!cached) return null;
    const parsed = JSON.parse(cached);
    const map = new Map();
    for (const [k, v] of parsed) map.set(Number(k), v);
    return map;
  } catch (e) {
    return null;
  }
}

function saveOfflineChapter(storeKey, map) {
  try {
    const payload = JSON.stringify(Array.from(map.entries()));
    sessionStorage.setItem(storeKey, payload);
    // Keep a bounded LRU list in localStorage so visited chapters work offline
    const idxKey = 'logos_offline_idx_v2';
    let idx = [];
    try { idx = JSON.parse(localStorage.getItem(idxKey) || '[]'); } catch (e) { idx = []; }
    idx = idx.filter(k => k !== storeKey);
    idx.push(storeKey);
    while (idx.length > MAX_LOCAL_CHAPTERS) {
      const oldest = idx.shift();
      try { localStorage.removeItem(oldest); } catch (e) {}
    }
    localStorage.setItem(storeKey, payload);
    localStorage.setItem(idxKey, JSON.stringify(idx));
  } catch (e) {}
}

async function fetchTransChapter(code, book, chapter) {
  const apiChapter = (Number(book) === 19 && LXX_PSALM_CODES.has(code))
    ? toLxxPsalm(chapter)
    : Number(chapter);
  const storeKey = `logos_tr_v2_${code}_${book}_${apiChapter}`;
  const offline = readOfflineChapter(storeKey);
  if (offline && offline.size > 0) return offline;

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(`https://bolls.life/get-text/${code}/${book}/${apiChapter}/`);
      if (res.status === 429 && attempt === 0) {
        await new Promise(r => setTimeout(r, 650));
        continue;
      }
      if (!res.ok) return new Map();
      const arr = await res.json();
      const map = new Map();
      for (const item of arr) {
        map.set(Number(item.verse), cleanText(item.text));
      }
      if (map.size > 0) saveOfflineChapter(storeKey, map);
      return map;
    } catch (e) {
      if (attempt === 0) {
        await new Promise(r => setTimeout(r, 400));
        continue;
      }
      return new Map();
    }
  }
  return new Map();
}

const JOHN_ALL_CH = Array.from({ length: 21 }, (_, i) => i + 1);

export function getBooks() {
  return BOOKS.map(b => ({
    ...b,
    curatedChapters:
      b.id === 43 ? JOHN_ALL_CH :
      b.id === 19 ? [1, 23, 91] :
      b.id === 20 ? [1, 3] :
      b.id === 46 ? [13] :
      b.id === 40 ? [5] : []
  }));
}

function shortenSnippet(txt, maxLen = 110) {
  const clean = String(txt || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const cut = clean.slice(0, maxLen);
  const lastSpace = cut.lastIndexOf(' ');
  return (lastSpace > 45 ? cut.slice(0, lastSpace) : cut).replace(/[,;:\-—]+$/, '') + '…';
}

function buildDynamicQuiz(bookObj, chapterNum, enrichedVerses) {
  const quiz = [];
  const totalV = enrichedVerses.length;
  if (!totalV) return quiz;

  // Prefer meaningful verses (not tiny 2-word fragments) for chapter-content recall
  const goodVerses = enrichedVerses.filter(v => (v.ru || v.en || '').trim().length >= 35);
  const pool = goodVerses.length >= 4 ? goodVerses : enrichedVerses;

  if (pool.length >= 4) {
    const pickTargets = [
      Math.max(0, Math.floor(pool.length * 0.2)),
      Math.min(pool.length - 1, Math.floor(pool.length * 0.72))
    ];
    const usedVerseNums = new Set();

    for (const targetIdx of pickTargets) {
      const target = pool[targetIdx];
      if (!target || usedVerseNums.has(target.v)) continue;
      usedVerseNums.add(target.v);

      // Pick 3 distinct distractor verses spread across the same chapter
      const others = pool.filter(x => x.v !== target.v);
      const step = Math.max(1, Math.floor(others.length / 3));
      const distractors = [];
      for (let i = 0; i < others.length && distractors.length < 3; i += step) {
        const cand = others[i];
        if (!distractors.some(d => d.v === cand.v)) distractors.push(cand);
      }
      for (const cand of others) {
        if (distractors.length >= 3) break;
        if (!distractors.some(d => d.v === cand.v)) distractors.push(cand);
      }

      const allOpts = [target, ...distractors];
      const seed = (bookObj.id * 31 + chapterNum * 17 + target.v) % 4;
      const rotated = [...allOpts.slice(seed), ...allOpts.slice(0, seed)];
      const answerIdx = rotated.findIndex(x => x.v === target.v);

      quiz.push({
        verse: target.v,
        q: {
          ru: `О чём говорится в стихе ${target.v} этой главы?`,
          ua: `Про що йдеться у вірші ${target.v} цього розділу?`,
          en: `What is said in verse ${target.v} of this chapter?`
        },
        options: {
          ru: rotated.map(x => `«${shortenSnippet(x.ru)}»`),
          ua: rotated.map(x => `«${shortenSnippet(x.ua)}»`),
          en: rotated.map(x => `"${shortenSnippet(x.en)}"`)
        },
        answer: answerIdx,
        feedback: {
          ru: `Стих ${target.v}: «${shortenSnippet(target.ru, 180)}»`,
          ua: `Вірш ${target.v}: «${shortenSnippet(target.ua, 180)}»`,
          en: `Verse ${target.v}: "${shortenSnippet(target.en, 180)}"`
        }
      });
    }
  }

  // Final question: chapter's place in the book
  const midIdx = Math.min(totalV - 1, Math.floor(totalV / 2));
  const anchorVerse = enrichedVerses[midIdx] || enrichedVerses[0];
  const otherBooks = BOOKS.filter(b => b.id !== bookObj.id && b.test === bookObj.test)
    .sort((a, b) => ((a.id * 13 + chapterNum) % 19) - ((b.id * 13 + chapterNum) % 19))
    .slice(0, 3);
  const bookPool = [bookObj, ...otherBooks];
  const rotB = (bookObj.id + chapterNum) % 4;
  const bookOpts = [...bookPool.slice(rotB), ...bookPool.slice(0, rotB)];
  const bookAns = bookOpts.findIndex(b => b.id === bookObj.id);

  quiz.push({
    verse: anchorVerse.v,
    q: {
      ru: `Какую главную тему раскрывает книга «${bookObj.ru}», в которую входит эта глава?`,
      ua: `Яку головну тему розкриває книга «${bookObj.ua}», до якої належить цей розділ?`,
      en: `What central theme does the book of ${bookObj.en} focus on?`
    },
    options: {
      ru: bookOpts.map(b => b.intro.ru),
      ua: bookOpts.map(b => b.intro.ua),
      en: bookOpts.map(b => b.intro.en)
    },
    answer: bookAns,
    feedback: {
      ru: `Книга «${bookObj.ru}»: ${bookObj.intro.ru}`,
      ua: `Книга «${bookObj.ua}»: ${bookObj.intro.ua}`,
      en: `${bookObj.en}: ${bookObj.intro.en}`
    }
  });

  return quiz;
}

function buildDynamicSummary(bookObj, chapterNum, enrichedVerses, chapterGreekTerms) {
  const firstV = enrichedVerses[0];
  const lastV = enrichedVerses[enrichedVerses.length - 1];
  const topTerm = chapterGreekTerms[0];
  const isOT = bookObj.test === 'ot';

  return {
    ru: {
      heading: `Разбор главы: ${bookObj.ru} ${chapterNum}`,
      lead: `Вы прочитали главу ${chapterNum} книги «${bookObj.ru}» (${enrichedVerses.length} стихов). ${bookObj.intro.ru}`,
      points: [
        { title: 'С чего начинается глава (стих 1)', text: firstV ? `«${firstV.ru_lit || firstV.ru}»` : '' },
        { title: `Чем завершается отрывок (стих ${lastV ? lastV.v : 1})`, text: lastV ? `«${lastV.ru_lit || lastV.ru}»` : '' },
        {
          title: isOT ? 'Греческий текст Ветхого Завета (Септуагинта)' : 'Оригинал Нового Завета (Койне)',
          text: isOT
            ? 'Под каждым стихом показан греческий перевод Септуагинты (LXX), а сразу под ним прямой перевод на русский.'
            : 'Под каждым стихом идёт подлинный древнегреческий текст Нового Завета (SBLGNT), а сразу под ним прямой перевод с оригинала на русский.'
        }
      ],
      greekTerm: topTerm ? `${topTerm.gr} · ${topTerm.strong}` : 'Κοινή · SBLGNT / LXX',
      greekNote: topTerm ? topTerm.ru : 'Нажми на любой стих выше, чтобы сравнить классический перевод, греческий текст и прямой перевод с оригинала.'
    },
    ua: {
      heading: `Розбір розділу: ${bookObj.ua} ${chapterNum}`,
      lead: `Ви прочитали розділ ${chapterNum} книги «${bookObj.ua}» (${enrichedVerses.length} віршів). ${bookObj.intro.ua}`,
      points: [
        { title: 'Із чого починається розділ (вірш 1)', text: firstV ? `«${firstV.ua_lit || firstV.ua}»` : '' },
        { title: `Чим завершується уривок (вірш ${lastV ? lastV.v : 1})`, text: lastV ? `«${lastV.ua_lit || lastV.ua}»` : '' },
        {
          title: isOT ? 'Грецький текст Старого Заповіту (Септуагінта)' : 'Оригінал Нового Заповіту (Койне)',
          text: isOT
            ? 'Під кожним віршем показано грецький текст Септуагінти (LXX), а одразу під ним прямий український переклад із грецької (УБТ Р. Турконяка).'
            : 'Під кожним віршем подано давньогрецький оригінал Нового Заповіту (SBLGNT), а одразу під ним прямий український переклад.'
        }
      ],
      greekTerm: topTerm ? `${topTerm.gr} · ${topTerm.strong}` : 'Κοινή · SBLGNT / LXX',
      greekNote: topTerm ? topTerm.ua : 'Натисни на будь-який вірш вище, щоб порівняти переклад Огієнка, грецький текст і прямий переклад з оригіналу.'
    },
    en: {
      heading: `Chapter Overview: ${bookObj.en} ${chapterNum}`,
      lead: `You just read ${bookObj.en} chapter ${chapterNum} (${enrichedVerses.length} verses). ${bookObj.intro.en}`,
      points: [
        { title: 'How the chapter opens (verse 1)', text: firstV ? `"${firstV.en}"` : '' },
        { title: `Where the chapter lands (verse ${lastV ? lastV.v : 1})`, text: lastV ? `"${lastV.en}"` : '' },
        {
          title: isOT ? 'Greek Old Testament (Septuagint LXX)' : 'Koine Greek New Testament (SBLGNT)',
          text: isOT
            ? 'Under each verse you see the Greek Septuagint (LXX), followed directly by a literal English rendering.'
            : 'Under each verse you see the original Koine Greek (SBLGNT), followed immediately by a literal English rendering.'
        }
      ],
      greekTerm: topTerm ? `${topTerm.gr} · ${topTerm.strong}` : 'Koine · SBLGNT / LXX',
      greekNote: topTerm ? topTerm.en : 'Tap any verse above to compare the standard translation, Greek text, and literal translation side by side.'
    }
  };
}

export async function getChapter(bookId, chapterNum, lang = 'ru') {
  const bookObj = BOOKS.find(b => b.id === bookId);
  if (!bookObj) return null;

  const maxCh = bookObj.chapters;
  const safeCh = Math.max(1, Math.min(maxCh, chapterNum));
  const baseKey = `${bookId}:${safeCh}`;
  const cacheKey = `${baseKey}:${lang}`;
  if (chapterCache.has(cacheKey)) return chapterCache.get(cacheKey);

  const isOT = bookObj.test === 'ot';
  const greekCode = isOT ? 'LXX' : 'SBLGNT';
  const pairCodes = lang === 'ua'
    ? ['UBIO', 'UTT']
    : lang === 'en'
      ? ['BSB', 'YLT']
      : ['SYNOD', 'BTI'];

  // Fetch only 3 lightweight endpoints (primary + direct + Greek) to avoid API rate limits
  const [primMap, litMap, grMap] = await Promise.all([
    fetchTransChapter(pairCodes[0], bookId, safeCh),
    fetchTransChapter(pairCodes[1], bookId, safeCh),
    fetchTransChapter(greekCode, bookId, safeCh)
  ]);

  const curated = CURATED_MAP[baseKey] || null;
  const johnCh = (bookId === 43 && JOHN_CURATED[safeCh]) ? JOHN_CURATED[safeCh] : null;
  const wisdomCh = WISDOM_CURATED[baseKey] || null;
  const extraCh = johnCh || wisdomCh;
  const curatedVerseMap = new Map();
  if (curated) {
    for (const cv of curated.verses) curatedVerseMap.set(cv.v, cv);
  }

  const verseNums = Array.from(
    new Set([...primMap.keys(), ...litMap.keys(), ...curatedVerseMap.keys()])
  ).sort((a, b) => a - b);

  if (!verseNums.length) return null;

  const chapterGreekTerms = [];
  const seenStrong = new Set();
  let dynamicDepthCount = 0;
  const hasExplicitCuratedVerses = Boolean(
    (curated && curated.verses && curated.verses.length) ||
    (extraCh && extraCh.keyVerses && Object.keys(extraCh.keyVerses).length)
  );

  const verses = verseNums.map(vNum => {
    const cv = curatedVerseMap.get(vNum);
    const kv = (extraCh && extraCh.keyVerses && extraCh.keyVerses[vNum]) ? extraCh.keyVerses[vNum] : null;
    const gr = (cv && cv.gr) ? cv.gr : (grMap.get(vNum) || '');
    const words = (cv && cv.words && cv.words.length) ? cv.words : extractGreekWords(gr, 5);
    const echoes = SCRIPTURE_ECHOES[`${bookId}:${safeCh}:${vNum}`] || [];

    let introducedNewTerm = false;
    for (const w of words) {
      if (w.strong && !seenStrong.has(w.strong)) {
        seenStrong.add(w.strong);
        chapterGreekTerms.push({ ...w, firstVerse: vNum });
        introducedNewTerm = true;
      }
    }

    let hasDepth = Boolean(kv || echoes.length > 0 || (cv && cv.words && cv.words.length >= 2));
    if (!hasDepth && !hasExplicitCuratedVerses && introducedNewTerm && dynamicDepthCount < 5) {
      hasDepth = true;
      dynamicDepthCount += 1;
    }

    const primTxt = primMap.get(vNum) || (cv && cv[lang]) || '';
    const litTxt = litMap.get(vNum) || primTxt;

    const ru = lang === 'ru' ? primTxt : ((cv && cv.ru) || primTxt);
    const ru_lit = lang === 'ru' ? litTxt : ru;
    const ua = lang === 'ua' ? primTxt : ((cv && cv.ua) || primTxt);
    const ua_lit = lang === 'ua' ? litTxt : ua;
    const en = lang === 'en' ? primTxt : ((cv && cv.en) || primTxt);
    const en_lit = lang === 'en' ? litTxt : en;

    const translit = (cv && cv.translit) ? cv.translit : {
      ru: transliterateGreek(gr, 'ru'),
      ua: transliterateGreek(gr, 'ua'),
      en: transliterateGreek(gr, 'en')
    };

    const topW = words[0];
    const secondW = words[1];
    const plain = (cv && cv.plain) ? cv.plain : (kv && kv.plain) ? kv.plain : {
      ru: topW
        ? `«${ru_lit}». Смысл держится на слове ${topW.gr} (${topW.tr_ru || topW.tr}): ${topW.ru}${secondW ? ` Рядом звучит ${secondW.gr} (${secondW.tr_ru || secondW.tr}): ${secondW.ru}` : ''}`
        : `«${ru_lit}». Сравни, как формулировки упрощают архаичные обороты классического текста.`,
      ua: topW
        ? `«${ua_lit}». Головний акцент на слові ${topW.gr} (${topW.tr_ru || topW.tr}): ${topW.ua}${secondW ? ` Поруч звучить ${secondW.gr} (${secondW.tr_ru || secondW.tr}): ${secondW.ua}` : ''}`
        : `«${ua_lit}». Порівняй формулювання з класичним перекладом Огієнка.`,
      en: topW
        ? `"${en_lit}" The verse centers on ${topW.gr} (${topW.tr}): ${topW.en}${secondW ? ` Paired with ${secondW.gr} (${secondW.tr}): ${secondW.en}` : ''}`
        : `"${en_lit}" Notice how the literal wording sharpens the standard translation above.`
    };

    const context = (cv && cv.context) ? cv.context : (kv && kv.context) ? kv.context : (extraCh && extraCh.intro) ? extraCh.intro : {
      ru: `${bookObj.ru}, глава ${safeCh}. ${bookObj.intro.ru}`,
      ua: `${bookObj.ua}, розділ ${safeCh}. ${bookObj.intro.ua}`,
      en: `${bookObj.en}, chapter ${safeCh}. ${bookObj.intro.en}`
    };

    return {
      v: vNum,
      ru, ru_lit, ua, ua_lit, en, en_lit,
      gr, translit, words, plain, context,
      echoes,
      hasDepth,
      isCurated: Boolean(cv || kv)
    };
  });

  const cleanSubtitle = (s) => String(s || '').replace(/\s*\((стихи|вірші|vv\.)[^)]*\)/gi, '');
  const activeCurated = curated || extraCh;
  const summary = activeCurated ? activeCurated.summary : buildDynamicSummary(bookObj, safeCh, verses, chapterGreekTerms);
  const quiz = activeCurated ? activeCurated.quiz : buildDynamicQuiz(bookObj, safeCh, verses, chapterGreekTerms);
  const reflection = (activeCurated && activeCurated.reflection) || CHAPTER_REFLECTIONS[baseKey] || {
    ru: `Какая одна мысль или стих из ${bookObj.ru} ${safeCh} откликнулись тебе сегодня сильнее всего, и как это может отразиться в одном твоём поступке?`,
    ua: `Яка одна думка чи вірш із ${bookObj.ua} ${safeCh} відгукнулися тобі сьогодні найбільше, і як це може проявитися в одному твоєму вчинку?`,
    en: `Which single line from ${bookObj.en} ${safeCh} stood out most to you today, and how might you carry it into one ordinary moment?`
  };

  const payload = {
    book: bookId,
    chapter: safeCh,
    maxChapters: maxCh,
    testament: bookObj.test,
    isCurated: Boolean(activeCurated),
    greekSource: isOT ? 'LXX (Септуагинта)' : 'SBLGNT (Койне)',
    greekSourceEn: isOT ? 'LXX Septuagint' : 'SBLGNT Koine',
    refShort: { ru: `${bookObj.ru} ${safeCh}`, ua: `${bookObj.ua} ${safeCh}`, en: `${bookObj.en} ${safeCh}` },
    eyebrow: {
      ru: isOT ? 'Ветхий Завет · Греческий (Септуагинта LXX)' : 'Новый Завет · Греческий оригинал (Койне)',
      ua: isOT ? 'Старий Заповіт · Грецький текст (Септуагінта LXX)' : 'Новий Заповіт · Грецький оригінал (Койне)',
      en: isOT ? 'Old Testament · Greek Septuagint (LXX)' : 'New Testament · Koine Greek Original (SBLGNT)'
    },
    title: { ru: `${bookObj.ru}, глава ${safeCh}`, ua: `${bookObj.ua}, розділ ${safeCh}`, en: `${bookObj.en}, Chapter ${safeCh}` },
    subtitle: activeCurated ? {
      ru: cleanSubtitle(activeCurated.subtitle.ru),
      ua: cleanSubtitle(activeCurated.subtitle.ua),
      en: cleanSubtitle(activeCurated.subtitle.en)
    } : {
      ru: `${verses.length} стихов · Полный текст с греческим и прямым переводом`,
      ua: `${verses.length} віршів · Повний текст із грецькою та прямим перекладом`,
      en: `${verses.length} verses · Full text with Greek and direct translation`
    },
    readMinutes: Math.max(2, Math.round(verses.length / 6)),
    intro: activeCurated ? activeCurated.intro : bookObj.intro,
    verses,
    summary,
    reflection,
    quiz
  };

  chapterCache.set(cacheKey, payload);
  return payload;
}

export async function searchBible(query, lang = 'ru') {
  const code = lang === 'ua' ? 'UBIO' : lang === 'en' ? 'BSB' : 'SYNOD';
  try {
    const res = await fetch(`https://bolls.life/v2/find/${code}?search=${encodeURIComponent(query)}&limit=35`);
    if (!res.ok) return [];
    const data = await res.json();
    const list = Array.isArray(data) ? data : (data.results || []);
    return list.filter(r => r.book >= 1 && r.book <= 66).slice(0, 35).map(r => {
      const b = BOOKS.find(x => x.id === r.book);
      return {
        book: r.book,
        chapter: r.chapter,
        verse: r.verse,
        bookName: b ? b[lang] : String(r.book),
        text: cleanText(r.text),
        greek: ''
      };
    });
  } catch (e) {
    return [];
  }
}
