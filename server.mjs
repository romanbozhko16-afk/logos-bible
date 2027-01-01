import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import { BOOKS } from './data/books.mjs';
import { CURATED_CHAPTERS } from './data/curated.mjs';
import { JOHN_CURATED } from './data/johnCurated.mjs';
import { WISDOM_CURATED, SCRIPTURE_ECHOES, CHAPTER_REFLECTIONS } from './data/wisdomCurated.mjs';
import { extractGreekWords, transliterateGreek, GREEK_LEXICON } from './data/greekLexicon.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3080);
const DB_PATH = path.join(__dirname, 'data', 'bible.sqlite');
const PUBLIC_DIR = path.join(__dirname, 'public');

const db = new DatabaseSync(DB_PATH, { readOnly: true });

// Map curated chapters by "book:chapter"
const CURATED_MAP = {
  '43:1': CURATED_CHAPTERS.find(c => c.id === 'john-1'),
  '46:13': CURATED_CHAPTERS.find(c => c.id === '1cor-13'),
  '40:5': CURATED_CHAPTERS.find(c => c.id === 'matt-5')
};

// Preload exact chapter numbers per book from SQLite
const chapterCountStmt = db.prepare('SELECT book, MAX(chapter) as max_ch FROM chapters_meta GROUP BY book');
const chapterCountMap = new Map();
for (const row of chapterCountStmt.all()) {
  chapterCountMap.set(row.book, row.max_ch);
}

const getVersesStmt = db.prepare(`
  SELECT verse, synod, ru_lit, ubio, ua_lit, bsb, en_lit, greek
  FROM verses
  WHERE book = ? AND chapter = ?
  ORDER BY verse ASC
`);

const searchStmts = {
  ru: db.prepare('SELECT book, chapter, verse, synod as text, greek FROM verses WHERE synod LIKE ? OR ru_lit LIKE ? LIMIT 40'),
  ua: db.prepare('SELECT book, chapter, verse, ubio as text, greek FROM verses WHERE ubio LIKE ? OR ua_lit LIKE ? LIMIT 40'),
  en: db.prepare('SELECT book, chapter, verse, bsb as text, greek FROM verses WHERE bsb LIKE ? OR en_lit LIKE ? LIMIT 40')
};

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

  const ruLead = `Вы прочитали главу ${chapterNum} книги «${bookObj.ru}» (${enrichedVerses.length} стихов). ${bookObj.intro.ru}`;
  const uaLead = `Ви прочитали розділ ${chapterNum} книги «${bookObj.ua}» (${enrichedVerses.length} віршів). ${bookObj.intro.ua}`;
  const enLead = `You just read ${bookObj.en} chapter ${chapterNum} (${enrichedVerses.length} verses). ${bookObj.intro.en}`;

  const ruPoints = [
    {
      title: 'С чего начинается глава (стих 1)',
      text: firstV ? `«${firstV.ru_lit || firstV.ru}»` : ''
    },
    {
      title: `Чем завершается отрывок (стих ${lastV ? lastV.v : 1})`,
      text: lastV ? `«${lastV.ru_lit || lastV.ru}»` : ''
    },
    {
      title: isOT ? 'Греческий текст Ветхого Завета (Септуагинта)' : 'Оригинал Нового Завета (Койне)',
      text: isOT
        ? 'Под каждым стихом показан греческий перевод Септуагинты (LXX, III-II вв. до н.э.), который цитировали Иисус и апостолы, а сразу под ним прямой перевод на русский.'
        : 'Под каждым стихом идёт подлинный древнегреческий текст Нового Завета (SBLGNT), а сразу под ним прямой современный перевод с оригинала на русский.'
    }
  ];

  const uaPoints = [
    {
      title: 'Із чого починається розділ (вірш 1)',
      text: firstV ? `«${firstV.ua_lit || firstV.ua}»` : ''
    },
    {
      title: `Чим завершується уривок (вірш ${lastV ? lastV.v : 1})`,
      text: lastV ? `«${lastV.ua_lit || lastV.ua}»` : ''
    },
    {
      title: isOT ? 'Грецький текст Старого Заповіту (Септуагінта)' : 'Оригінал Нового Заповіту (Койне)',
      text: isOT
        ? 'Під кожним віршем показано грецький текст Септуагінти (LXX), а одразу під ним прямий український переклад із грецької (УБТ Р. Турконяка).'
        : 'Під кожним віршем подано давньогрецький оригінал Нового Заповіту (SBLGNT), а одразу під ним прямий український переклад.'
    }
  ];

  const enPoints = [
    {
      title: 'How the chapter opens (verse 1)',
      text: firstV ? `"${firstV.en}"` : ''
    },
    {
      title: `Where the chapter lands (verse ${lastV ? lastV.v : 1})`,
      text: lastV ? `"${lastV.en}"` : ''
    },
    {
      title: isOT ? 'Greek Old Testament (Septuagint LXX)' : 'Koine Greek New Testament (SBLGNT)',
      text: isOT
        ? 'Under each verse you see the Greek Septuagint (LXX) used by the early church, followed directly by a literal English rendering.'
        : 'Under each verse you see the original Koine Greek (SBLGNT), followed immediately by a literal English rendering so you can spot every nuance.'
    }
  ];

  return {
    ru: {
      heading: `Разбор главы: ${bookObj.ru} ${chapterNum}`,
      lead: ruLead,
      points: ruPoints,
      greekTerm: topTerm ? `${topTerm.gr} · ${topTerm.strong}` : 'Κοινή · SBLGNT / LXX',
      greekNote: topTerm ? topTerm.ru : 'Нажми на любой стих выше, чтобы сравнить классический перевод, греческий текст и прямой перевод с оригинала.'
    },
    ua: {
      heading: `Розбір розділу: ${bookObj.ua} ${chapterNum}`,
      lead: uaLead,
      points: uaPoints,
      greekTerm: topTerm ? `${topTerm.gr} · ${topTerm.strong}` : 'Κοινή · SBLGNT / LXX',
      greekNote: topTerm ? topTerm.ua : 'Натисни на будь-який вірш вище, щоб порівняти переклад Огієнка, грецький текст і прямий переклад з оригіналу.'
    },
    en: {
      heading: `Chapter Overview: ${bookObj.en} ${chapterNum}`,
      lead: enLead,
      points: enPoints,
      greekTerm: topTerm ? `${topTerm.gr} · ${topTerm.strong}` : 'Koine · SBLGNT / LXX',
      greekNote: topTerm ? topTerm.en : 'Tap any verse above to compare the standard translation, Greek text, and direct literal translation side by side.'
    }
  };
}

function getChapterPayload(bookId, chapterNum) {
  const bookObj = BOOKS.find(b => b.id === bookId);
  if (!bookObj) return null;

  const maxCh = bookObj.chapters;
  const safeCh = Math.max(1, Math.min(maxCh, chapterNum));
  const rawVerses = getVersesStmt.all(bookId, safeCh);
  if (!rawVerses.length) return null;

  const curated = CURATED_MAP[`${bookId}:${safeCh}`] || null;
  const curatedVerseMap = new Map();
  if (curated) {
    for (const cv of curated.verses) curatedVerseMap.set(cv.v, cv);
  }

  const chapterGreekTerms = [];
  const seenStrong = new Set();
  const johnCh = (bookId === 43 && JOHN_CURATED[safeCh]) ? JOHN_CURATED[safeCh] : null;
  const wisdomCh = WISDOM_CURATED[`${bookId}:${safeCh}`] || null;
  const extraCh = johnCh || wisdomCh;
  let dynamicDepthCount = 0;
  const hasExplicitCuratedVerses = Boolean(
    (curated && curated.verses && curated.verses.length) ||
    (extraCh && extraCh.keyVerses && Object.keys(extraCh.keyVerses).length)
  );

  const verses = rawVerses.map(row => {
    const cv = curatedVerseMap.get(row.verse);
    const kv = (extraCh && extraCh.keyVerses && extraCh.keyVerses[row.verse]) ? extraCh.keyVerses[row.verse] : null;
    const gr = (cv && cv.gr) ? cv.gr : (row.greek || '');
    const words = (cv && cv.words && cv.words.length) ? cv.words : extractGreekWords(gr, 5);
    const echoes = SCRIPTURE_ECHOES[`${bookId}:${safeCh}:${row.verse}`] || [];

    let introducedNewTerm = false;
    for (const w of words) {
      if (w.strong && !seenStrong.has(w.strong)) {
        seenStrong.add(w.strong);
        chapterGreekTerms.push({ ...w, firstVerse: row.verse });
        introducedNewTerm = true;
      }
    }

    let hasDepth = Boolean(kv || echoes.length > 0 || (cv && cv.words && cv.words.length >= 2));
    if (!hasDepth && !hasExplicitCuratedVerses && introducedNewTerm && dynamicDepthCount < 5) {
      hasDepth = true;
      dynamicDepthCount += 1;
    }

    const ru = row.synod || (cv && cv.ru) || '';
    const ru_lit = row.ru_lit || ru;
    const ua = row.ubio || (cv && cv.ua) || '';
    const ua_lit = row.ua_lit || ua;
    const en = row.bsb || (cv && cv.en) || '';
    const en_lit = row.en_lit || en;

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
      v: row.verse,
      ru, ru_lit,
      ua, ua_lit,
      en, en_lit,
      gr,
      translit,
      words,
      plain,
      context,
      echoes,
      hasDepth,
      isCurated: Boolean(cv || kv)
    };
  });

  const isOT = bookObj.test === 'ot';
  const activeCurated = curated || extraCh;
  const summary = activeCurated ? activeCurated.summary : buildDynamicSummary(bookObj, safeCh, verses, chapterGreekTerms);
  const quiz = activeCurated ? activeCurated.quiz : buildDynamicQuiz(bookObj, safeCh, verses, chapterGreekTerms);
  const reflection = (activeCurated && activeCurated.reflection) || CHAPTER_REFLECTIONS[`${bookId}:${safeCh}`] || {
    ru: `Какая одна мысль или стих из ${bookObj.ru} ${safeCh} откликнулись тебе сегодня сильнее всего, и как это может отразиться в одном твоём поступке?`,
    ua: `Яка одна думка чи вірш із ${bookObj.ua} ${safeCh} відгукнулися тобі сьогодні найбільше, і як це може проявитися в одному твоєму вчинку?`,
    en: `Which single line from ${bookObj.en} ${safeCh} stood out most to you today, and how might you carry it into one ordinary moment?`
  };

  const cleanSubtitle = (s) => String(s || '').replace(/\s*\((стихи|вірші|vv\.)[^)]*\)/gi, '');

  return {
    book: bookId,
    chapter: safeCh,
    maxChapters: maxCh,
    testament: bookObj.test,
    isCurated: Boolean(activeCurated),
    greekSource: isOT ? 'LXX (Септуагинта)' : 'SBLGNT (Койне)',
    greekSourceEn: isOT ? 'LXX Septuagint' : 'SBLGNT Koine',
    refShort: {
      ru: `${bookObj.ru} ${safeCh}`,
      ua: `${bookObj.ua} ${safeCh}`,
      en: `${bookObj.en} ${safeCh}`
    },
    eyebrow: {
      ru: isOT ? 'Ветхий Завет · Греческий (Септуагинта LXX)' : 'Новый Завет · Греческий оригинал (Койне)',
      ua: isOT ? 'Старий Заповіт · Грецький текст (Септуагінта LXX)' : 'Новий Заповіт · Грецький оригінал (Койне)',
      en: isOT ? 'Old Testament · Greek Septuagint (LXX)' : 'New Testament · Koine Greek Original (SBLGNT)'
    },
    title: {
      ru: `${bookObj.ru}, глава ${safeCh}`,
      ua: `${bookObj.ua}, розділ ${safeCh}`,
      en: `${bookObj.en}, Chapter ${safeCh}`
    },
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
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png'
};

const JOHN_ALL_CH = Array.from({ length: 21 }, (_, i) => i + 1);

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const pathname = url.pathname;

  if (pathname === '/api/books') {
    const payload = BOOKS.map(b => ({
      ...b,
      curatedChapters:
        b.id === 43 ? JOHN_ALL_CH :
        b.id === 19 ? [1, 23, 91] :
        b.id === 20 ? [1, 3] :
        b.id === 46 ? [13] :
        b.id === 40 ? [5] : []
    }));
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=3600' });
    res.end(JSON.stringify(payload));
    return;
  }

  if (pathname === '/api/chapter') {
    const book = Number(url.searchParams.get('book') || 43);
    const chapter = Number(url.searchParams.get('chapter') || 1);
    const data = getChapterPayload(book, chapter);
    if (!data) {
      res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: 'Chapter not found' }));
      return;
    }
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(data));
    return;
  }

  if (pathname === '/api/search') {
    const q = (url.searchParams.get('q') || '').trim();
    const lang = ['ru', 'ua', 'en'].includes(url.searchParams.get('lang')) ? url.searchParams.get('lang') : 'ru';
    if (q.length < 2) {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify([]));
      return;
    }
    const pattern = `%${q}%`;
    const rows = searchStmts[lang].all(pattern, pattern).map(r => {
      const b = BOOKS.find(x => x.id === r.book);
      return {
        book: r.book,
        chapter: r.chapter,
        verse: r.verse,
        bookName: b ? b[lang] : String(r.book),
        text: r.text,
        greek: r.greek
      };
    });
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(rows));
    return;
  }

  // Static files
  let filePath = path.join(PUBLIC_DIR, pathname === '/' ? 'index.html' : pathname);
  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(PUBLIC_DIR, 'index.html');
  }
  const ext = path.extname(filePath);
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`ΛΟΓΟΣ Bible Server running on http://localhost:${PORT}`);
});
