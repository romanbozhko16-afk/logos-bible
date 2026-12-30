// Core Biblical Greek (Koine / LXX) theological lexicon + automatic phonetic transliteration

export function stripGreekAccents(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

export const GREEK_LEXICON = [
  { stems: ['λογο', 'λογω', 'λογου', 'λογον'], gr: 'λόγος', strong: 'G3056', tr: 'logos',
    ru: 'Слово, разум, замысел, смысл мироздания. В Библии Бог творит и открывает Себя через Слово.',
    ua: 'Слово, розум, задум, сенс світобудови. У Біблії Бог творить і відкриває Себе через Слово.',
    en: 'Word, reason, divine blueprint. In Scripture, God creates and reveals Himself through His Word.' },
  { stems: ['αγαπ'], gr: 'ἀγάπη', strong: 'G26', tr: 'agapē',
    ru: 'Осознанная, отдающая любовь, которая выбирает благо другого, а не просто вспышку чувств.',
    ua: 'Свідома, жертовна любов, що обирає добро для іншого, а не просто спалах емоцій.',
    en: 'Deliberate, self-giving love committed to another person’s good, beyond fleeting emotion.' },
  { stems: ['χαριτ', 'χαριν', 'χαρις'], gr: 'χάρις', strong: 'G5485', tr: 'charis',
    ru: 'Благодать: незаслуженный дар, доброта Бога, которую невозможно заработать, но можно принять.',
    ua: 'Благодать: незаслужений дар, доброта Бога, яку неможливо купити, але можна прийняти.',
    en: 'Grace: unmerited favor and generosity from God, received as a gift rather than earned.' },
  { stems: ['πιστ'], gr: 'πίστις', strong: 'G4102', tr: 'pistis',
    ru: 'Вера и верность: не просто согласие с фактом в голове, а личное доверие и опора на Бога.',
    ua: 'Віра й вірність: не просто згода розумом, а особиста довіра та опора на Бога.',
    en: 'Faith and faithfulness: active personal trust and loyalty, not merely agreeing with an idea.' },
  { stems: ['ζωη', 'ζωην', 'ζωης'], gr: 'ζωή', strong: 'G2222', tr: 'zōē',
    ru: 'Подлинная, полная жизнь от Бога (в отличие от простого биологического существования βίος).',
    ua: 'Справжнє, повне життя від Бога (на відміну від простого біологічного існування βίος).',
    en: 'Full, enduring life sourced in God (contrasted with mere biological existence, bios).' },
  { stems: ['φως', 'φωτ'], gr: 'φῶς', strong: 'G5457', tr: 'phōs',
    ru: 'Свет: ясность, правда, ориентир и тепло Божьего присутствия посреди темноты.',
    ua: 'Світло: ясність, правда, орієнтир і тепло Божої присутності посеред темряви.',
    en: 'Light: clarity, truth, guidance, and the warmth of God’s presence against darkness.' },
  { stems: ['αληθει'], gr: 'ἀλήθεια', strong: 'G225', tr: 'alētheia',
    ru: 'Истина: реальность без прикрас и фальши, верность Бога Своему слову.',
    ua: 'Істина, правда: реальність без фальші й вірність Бога Своєму слову.',
    en: 'Truth: reality unveiled without distortion, paired with God’s reliability and faithfulness.' },
  { stems: ['δικαιοσυν', 'δικαι'], gr: 'δικαιοσύνη', strong: 'G1343', tr: 'dikaiosynē',
    ru: 'Праведность и справедливость: правильные, честные отношения с Богом и людьми.',
    ua: 'Праведність і справедливість: чесні, правильні стосунки з Богом і людьми.',
    en: 'Righteousness and justice: right standing before God expressed in fair, honest living.' },
  { stems: ['ειρην'], gr: 'εἰρήνη', strong: 'G1515', tr: 'eirēnē',
    ru: 'Мир (библейский шалом): не просто отсутствие ссор, а внутренняя целостность и примирение с Богом.',
    ua: 'Мир (біблійний шалом): не лише відсутність сварок, а внутрішня цілісність і примирення з Богом.',
    en: 'Peace (biblical shalom): more than the absence of conflict; deep wholeness and reconciliation with God.' },
  { stems: ['βασιλει'], gr: 'βασιλεία', strong: 'G932', tr: 'basileia',
    ru: 'Царство: прежде всего не территория на карте, а живое правление и власть Бога.',
    ua: 'Царство: насамперед не територія на карті, а живе правління і влада Бога.',
    en: 'Kingdom: primarily God’s active reign and rule rather than a geographic territory on a map.' },
  { stems: ['πνευμ'], gr: 'πνεῦμα', strong: 'G4151', tr: 'pneuma',
    ru: 'Дух, дыхание, ветер: невидимая живая сила и присутствие Бога (Святой Дух).',
    ua: 'Дух, подих, вітер: невидима жива сила і присутність Бога (Святий Дух).',
    en: 'Spirit, breath, wind: the invisible, life-giving presence and power of God.' },
  { stems: ['θεο', 'θεω', 'θεου', 'θεον'], gr: 'θεός', strong: 'G2316', tr: 'theos',
    ru: 'Бог, Творец и Источник всякой жизни.',
    ua: 'Бог, Творець і Джерело всякого життя.',
    en: 'God, the Creator and ultimate source of all life.' },
  { stems: ['κυρι'], gr: 'κύριος', strong: 'G2962', tr: 'kyrios',
    ru: 'Господь, Хозяин, Владыка. В греческой Библии этим словом передают священное имя Бога Яхве.',
    ua: 'Господь, Владика. У грецькій Біблії цим словом передають священне ім’я Бога Ягве.',
    en: 'Lord, Master. In the Greek Bible (LXX and NT), this word translates God’s sacred covenant name YHWH.' },
  { stems: ['σωτηρ', 'σωζ', 'εσωσ'], gr: 'σωτηρία', strong: 'G4991', tr: 'sōtēria',
    ru: 'Спасение, исцеление, избавление от гибели и возвращение целостности.',
    ua: 'Спасіння, зцілення, визволення від загибелі та повернення цілісності.',
    en: 'Salvation, rescue, healing, and restoration to wholeness.' },
  { stems: ['αμαρτι', 'αμαρτ'], gr: 'ἁμαρτία', strong: 'G266', tr: 'hamartia',
    ru: 'Грех: буквально «промах мимо цели» (термин лучников). Сбой направления, уводящий от Бога.',
    ua: 'Гріх: буквально «промах повз ціль» (термін лучників). Збій напрямку, що відводить від Бога.',
    en: 'Sin: literally "missing the mark" (an archery term), drifting off the target God designed for life.' },
  { stems: ['μετανοι', 'μετανο'], gr: 'μετάνοια', strong: 'G3341', tr: 'metanoia',
    ru: 'Покаяние: буквально «перемена ума и разворота жизни», а не просто чувство вины.',
    ua: 'Покаяння: буквально «зміна мислення і розворот життя», а не лише почуття провини.',
    en: 'Repentance: literally a "change of mind and direction," turning around rather than mere regret.' },
  { stems: ['δοξ'], gr: 'δόξα', strong: 'G1391', tr: 'doxa',
    ru: 'Слава: видимое сияние, весомость и величие характера Бога.',
    ua: 'Слава: видиме сяйво, велич і краса характеру Бога.',
    en: 'Glory: the radiant weight, splendor, and visible majesty of God’s character.' },
  { stems: ['καρδι'], gr: 'καρδία', strong: 'G2588', tr: 'kardia',
    ru: 'Сердце: в Библии это центр всей личности (ум, воля, мотивы и чувства вместе).',
    ua: 'Серце: у Біблії це центр усієї особистості (розум, воля, мотиви й почуття разом).',
    en: 'Heart: in biblical thought, the command center of mind, will, motives, and emotions.' },
  { stems: ['ψυχ'], gr: 'ψυχή', strong: 'G5590', tr: 'psychē',
    ru: 'Душа, внутреннее «я», живая личность (отсюда слово «психология»).',
    ua: 'Душа, внутрішнє «я», жива особистість (звідси слово «психологія»).',
    en: 'Soul, inner self, living person (the Greek root of "psychology").' },
  { stems: ['σαρκ', 'σαρξ'], gr: 'σάρξ', strong: 'G4561', tr: 'sarx',
    ru: 'Плоть: живое уязвимое человеческое тело, либо жизнь человека в опоре только на себя без Бога.',
    ua: 'Тіло, плоть: вразливе людське тіло, або життя людини в опорі лише на себе без Бога.',
    en: 'Flesh: real, vulnerable human nature, or human effort trying to live independently of God.' },
  { stems: ['κοσμ'], gr: 'κόσμος', strong: 'G2889', tr: 'kosmos',
    ru: 'Мир, космос: упорядоченная вселенная, а также человечество, которое Бог любит и спасает.',
    ua: 'Світ, космос: впорядкований всесвіт, а також людство, яке Бог любить і рятує.',
    en: 'World, cosmos: the ordered universe, as well as humanity loved and pursued by God.' },
  { stems: ['εκκλησι'], gr: 'ἐκκλησία', strong: 'G1577', tr: 'ekklēsia',
    ru: 'Церковь: буквально «собрание призванных». Не каменное здание, а живая община людей.',
    ua: 'Церква: буквально «зібрання покликаних». Не кам’яна будівля, а жива спільнота людей.',
    en: 'Church: literally "gathering / called-out assembly." A living community of people, not a stone building.' },
  { stems: ['ευαγγελι'], gr: 'εὐαγγέλιον', strong: 'G2098', tr: 'euangelion',
    ru: 'Евангелие: «добрая весть» (в античности так объявляли о победе царя и наступлении мира).',
    ua: 'Євангеліє: «добра новина» (в античності так оголошували про перемогу царя й настання миру).',
    en: 'Gospel: "good news," originally a royal announcement of victory and a new era of peace.' },
  { stems: ['μακαρι'], gr: 'μακάριος', strong: 'G3107', tr: 'makarios',
    ru: 'Блаженный: по-настоящему счастливый, находящийся в благословенном положении перед Богом.',
    ua: 'Блаженний: по-справжньому щасливий, благословенний перед Богом.',
    en: 'Blessed: deeply fortunate, flourishing under God’s favor.' },
  { stems: ['ελεο', 'ελεη'], gr: 'ἔλεος', strong: 'G1656', tr: 'eleos',
    ru: 'Милость: деятельное сострадание, которое приходит на помощь тому, кто сам не справится.',
    ua: 'Милість: дієве співчуття, що приходить на допомогу тому, хто сам не впорається.',
    en: 'Mercy: active compassion that steps in to help someone who cannot rescue themselves.' },
  { stems: ['ελπι'], gr: 'ἐλπίς', strong: 'G1680', tr: 'elpis',
    ru: 'Надежда: не хрупкое «авось повезёт», а твёрдое ожидание, опирающееся на верность Бога.',
    ua: 'Надія: не крихке «може пощастить», а тверде очікування, що спирається на вірність Бога.',
    en: 'Hope: not wishful thinking, but confident expectation anchored in God’s faithfulness.' },
  { stems: ['χαρ', 'χαιρ'], gr: 'χαρά', strong: 'G5479', tr: 'chara',
    ru: 'Радость: глубокий внутренний свет, связанный с благодатью (χάρις), не зависящий от погоды и удачи.',
    ua: 'Радість: глибоке внутрішнє світло, споріднене з благодаттю (χάρις).',
    en: 'Joy: deep inner gladness closely tied to grace (charis), steadier than passing circumstances.' },
  { stems: ['δυναμ'], gr: 'δύναμις', strong: 'G1411', tr: 'dynamis',
    ru: 'Сила, способность к действию (от этого греческого корня пошло слово «динамика»).',
    ua: 'Сила, здатність діяти (від цього грецького кореня походить слово «динаміка»).',
    en: 'Power, active strength and capability (root of "dynamic").' },
  { stems: ['εξουσι'], gr: 'ἐξουσία', strong: 'G1849', tr: 'exousia',
    ru: 'Власть, законное право и полномочие (не грубая сила, а право действовать).',
    ua: 'Влада, законне право і повноваження (не груба сила, а право діяти).',
    en: 'Authority, legitimate right and delegated standing.' },
  { stems: ['σταυρ'], gr: 'σταυρός', strong: 'G4716', tr: 'stauros',
    ru: 'Крест: орудие римской казни, ставшее главным знаком самоотверженной любви и победы Христа.',
    ua: 'Хрест: знаряддя римської страти, що стало головним знаком жертовної любові Христа.',
    en: 'Cross: Rome’s instrument of execution transformed into the central emblem of Christ’s self-giving love.' },
  { stems: ['αναστασ'], gr: 'ἀνάστασις', strong: 'G386', tr: 'anastasis',
    ru: 'Воскресение: буквально «вставание обратно к жизни», победа над смертью.',
    ua: 'Воскресіння: буквально «підняття до життя», перемога над смертю.',
    en: 'Resurrection: literally "standing up again," God’s decisive victory over death.' },
  { stems: ['αμην'], gr: 'ἀμήν', strong: 'G281', tr: 'amēn',
    ru: 'Аминь (из древнееврейского): «истинно, твёрдо, да будет так».',
    ua: 'Амінь (із давньоєврейської): «істинно, твердо, нехай буде так».',
    en: 'Amen (from Hebrew): "truly, firmly, so be it."' },
  { stems: ['χριστ'], gr: 'Χριστός', strong: 'G5547', tr: 'Christos',
    ru: 'Христос (греческий перевод слова «Мессия»): «Помазанник», обещанный Царь и Спаситель.',
    ua: 'Христос (грецький переклад слова «Месія»): «Помазаник», обіцяний Цар і Спаситель.',
    en: 'Christ (Greek translation of Messiah): "Anointed One," the promised King and Savior.' },
  { stems: ['μαθητ'], gr: 'μαθητής', strong: 'G3101', tr: 'mathētēs',
    ru: 'Ученик: не просто слушатель лекций, а подмастерье, который учится жить как его Учитель.',
    ua: 'Учень: не просто слухач, а послідовник, який вчиться жити так, як його Вчитель.',
    en: 'Disciple: an apprentice who walks closely with a teacher to learn their way of life.' },
  { stems: ['νομ'], gr: 'νόμος', strong: 'G3551', tr: 'nomos',
    ru: 'Закон (Тора): Божье наставление и путеводитель, данный Израилю через Моисея.',
    ua: 'Закон (Тора): Божа настанова і дороговказ, даний Ізраїлю через Мойсея.',
    en: 'Law (Torah): God’s covenant instruction given to Israel through Moses.' },
  { stems: ['αρχ'], gr: 'ἀρχή', strong: 'G746', tr: 'archē',
    ru: 'Начало, исток, первопричина (отсюда «архитектор» и «археология»).',
    ua: 'Початок, витік, першопричина (звідси «архітектор» і «археологія»).',
    en: 'Beginning, origin, first principle (root of "architect" and "archaeology").' },
  { stems: ['αιων'], gr: 'αἰώνιος', strong: 'G166', tr: 'aiōnios',
    ru: 'Вечный: относящийся к грядущему веку Божьего Царства; не просто бесконечное время, а новое качество жизни.',
    ua: 'Вічний: той, що належить до віку Божого Царства; не лише нескінченний час, а нова якість життя.',
    en: 'Eternal: belonging to the age of God’s Kingdom, signifying both endless duration and a richer quality of life.' },
  { stems: ['αγι'], gr: 'ἅγιος', strong: 'G40', tr: 'hagios',
    ru: 'Святой: буквально «отделённый для Бога, чистый, особенный».',
    ua: 'Святий: буквально «відокремлений для Бога, чистий, особливий».',
    en: 'Holy: literally "set apart for God," distinct, pure, and consecrated.' },
  { stems: ['οικ', 'σκην'], gr: 'οἶκος', strong: 'G3624', tr: 'oikos',
    ru: 'Дом, семья, домочадцы (живой очаг, где люди живут вместе).',
    ua: 'Дім, родина, домашні (живий осередок, де люди живуть разом).',
    en: 'House, household, family dwelling together.' },
  { stems: ['οδ'], gr: 'ὁδός', strong: 'G3598', tr: 'hodos',
    ru: 'Путь, дорога, образ жизни. Первых христиан в книге Деяний называли просто «людьми Пути».',
    ua: 'Шлях, дорога, спосіб життя. Перших християн у Діях називали «людьми Шляху».',
    en: 'Way, road, manner of life. Early Christians in Acts were simply called followers of "the Way."' }
];

export function extractGreekWords(greekText, maxCount = 4) {
  if (!greekText) return [];
  const tokens = greekText.split(/[\s,.;:·?!«»"()\[\]]+/).filter(Boolean);
  const found = [];
  const used = new Set();

  for (const tok of tokens) {
    const clean = stripGreekAccents(tok);
    if (clean.length < 3) continue;
    for (const entry of GREEK_LEXICON) {
      if (used.has(entry.strong)) continue;
      if (entry.stems.some(st => clean.startsWith(st))) {
        used.add(entry.strong);
        found.push(entry);
        break;
      }
    }
    if (found.length >= maxCount) break;
  }
  return found;
}

const GR_MAP_EN = {
  'α':'a','β':'b','γ':'g','δ':'d','ε':'e','ζ':'z','η':'ē','θ':'th','ι':'i','κ':'k','λ':'l',
  'μ':'m','ν':'n','ξ':'x','ο':'o','π':'p','ρ':'r','σ':'s','ς':'s','τ':'t','υ':'y','φ':'ph',
  'χ':'ch','ψ':'ps','ω':'ō'
};

const GR_MAP_CYR = {
  'α':'а','β':'б','γ':'г','δ':'д','ε':'э','ζ':'дз','η':'э','θ':'т','ι':'и','κ':'к','λ':'л',
  'μ':'м','ν':'н','ξ':'кс','ο':'о','π':'п','ρ':'р','σ':'с','ς':'с','τ':'т','υ':'ю','φ':'ф',
  'χ':'х','ψ':'пс','ω':'о'
};

export function transliterateGreek(greekText, lang = 'ru') {
  if (!greekText) return '';
  const base = stripGreekAccents(greekText);
  const map = lang === 'en' ? GR_MAP_EN : GR_MAP_CYR;
  let out = '';
  for (let i = 0; i < base.length; i++) {
    const ch = base[i];
    out += map[ch] !== undefined ? map[ch] : ch;
  }
  if (lang === 'ua') {
    out = out.replace(/и/g, 'і').replace(/э/g, 'е');
  }
  return out;
}
