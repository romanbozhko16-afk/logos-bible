// Complete 66-book canonical Bible metadata with RU, UA, EN names and historical context
export const BOOKS = [
  // OLD TESTAMENT (1-39)
  { id: 1, test: 'ot', chapters: 50, ru: 'Бытие', ua: 'Буття', en: 'Genesis',
    intro: {
      ru: 'Книга начал: сотворение мира, история первых людей, Потоп и завет Бога с Авраамом, Исааком, Иаковом и Иосифом. Показывает, как Бог не бросает человечество даже после его падения.',
      ua: 'Книга початків: створення світу, історія перших людей, Потоп і завіт Бога з Авраамом, Ісааком, Яковом та Йосипом. Показує, як Бог не полишає людство навіть після падіння.',
      en: 'The book of beginnings: creation, humanity’s fall, the Flood, and God’s covenant with Abraham, Isaac, Jacob, and Joseph. Sets the stage for the entire biblical story.'
    }},
  { id: 2, test: 'ot', chapters: 40, ru: 'Исход', ua: 'Вихід', en: 'Exodus',
    intro: {
      ru: 'Освобождение Израиля из египетского рабства через Моисея, Пасха, дарование Десяти заповедей на горе Синай и устройство Скинии присутствия Божьего.',
      ua: 'Визволення Ізраїлю з єгипетського рабства через Мойсея, Пасха, Десять заповідей на горі Синай і побудова Скинії Божої присутності.',
      en: 'Israel’s rescue from slavery in Egypt through Moses, the Passover, the Ten Commandments at Mount Sinai, and the building of the Tabernacle.'
    }},
  { id: 3, test: 'ot', chapters: 27, ru: 'Левит', ua: 'Левит', en: 'Leviticus',
    intro: {
      ru: 'Законы о святости, жертвоприношениях и праздниках. Главный вопрос книги: как обычные, несовершенные люди могут жить рядом со святым Богом.',
      ua: 'Закони про святість, жертвоприношення та свята. Головне питання книги: як недосконалі люди можуть жити поруч зі святим Богом.',
      en: 'Laws of holiness, sacrifices, and sacred festivals addressing one central question: how imperfect people can live in the presence of a holy God.'
    }},
  { id: 4, test: 'ot', chapters: 36, ru: 'Числа', ua: 'Числа', en: 'Numbers',
    intro: {
      ru: 'Сорок лет странствий Израиля по пустыне от Синая до границ Обетованной земли. История сомнений, ропота и Божьей верности вопреки слабости людей.',
      ua: 'Сорок років мандрів Ізраїлю пустелею від Синаю до меж Обіцяної землі. Історія випробувань і Божої вірності попри людську слабкість.',
      en: 'Forty years of Israel’s wilderness journey from Sinai to the border of the Promised Land, contrasting human rebellion with God’s steady faithfulness.'
    }},
  { id: 5, test: 'ot', chapters: 34, ru: 'Второзаконие', ua: 'Повторення Закону', en: 'Deuteronomy',
    intro: {
      ru: 'Прощальные речи Моисея новому поколению перед входом в Ханаан. Призыв любить Бога всем сердцем и помнить Его дела.',
      ua: 'Прощальні промови Мойсея новому поколінню перед входом у Ханаан. Заклик любити Бога всім серцем і пам’ятати Його діла.',
      en: 'Moses’ farewell speeches to a new generation poised to enter the Promised Land, calling them to wholehearted love and covenant loyalty.'
    }},
  { id: 6, test: 'ot', chapters: 24, ru: 'Иисус Навин', ua: 'Ісус Навин', en: 'Joshua',
    intro: {
      ru: 'Вход Израиля в Обетованную землю под руководством Иисуса Навина, падение Иерихона и раздел земли между двенадцатью коленами.',
      ua: 'Вхід Ізраїлю в Обіцяну землю під проводом Ісуса Навина, падіння Єрихону та розподіл землі між дванадцятьма колінами.',
      en: 'Israel crosses the Jordan under Joshua, enters the Promised Land, and settles the twelve tribes while being called to serve the Lord alone.'
    }},
  { id: 7, test: 'ot', chapters: 21, ru: 'Книга Судей', ua: 'Суддів', en: 'Judges',
    intro: {
      ru: 'Эпоха до царей: повторяющийся цикл, когда народ забывает Бога, попадает в беду, взывает о помощи, и Бог поднимает судей (Девора, Гедеон, Самсон).',
      ua: 'Епоха до царів: цикл, коли народ забуває Бога, потрапляє в біду, благає про допомогу, і Бог підіймає суддів (Девора, Гедеон, Самсон).',
      en: 'The turbulent era before Israel’s kings, cycling through disobedience, crisis, repentance, and deliverance through leaders like Deborah, Gideon, and Samson.'
    }},
  { id: 8, test: 'ot', chapters: 4, ru: 'Руфь', ua: 'Рут', en: 'Ruth',
    intro: {
      ru: 'Тёплая история верности и милосердия в мрачную эпоху судей. Чужеземка Руфь выбирает остаться со свекровью и становится прабабушкой царя Давида.',
      ua: 'Тепла історія вірності й милосердя в сувору добу суддів. Чужинка Рут обирає залишитися зі свекрухою і стає прабабусею царя Давида.',
      en: 'A quiet story of loyalty and kindness set during the dark days of the Judges, where Moabite widow Ruth becomes the great-grandmother of King David.'
    }},
  { id: 9, test: 'ot', chapters: 31, ru: '1-я Царств', ua: '1 Самуїлова', en: '1 Samuel',
    intro: {
      ru: 'Переход от судей к царству: пророк Самуил, первый царь Саул и восхождение юного пастуха Давида, победившего Голиафа.',
      ua: 'Перехід від суддів до царства: пророк Самуїл, перший цар Саул і становлення юного пастуха Давида, що переміг Голіафа.',
      en: 'Israel’s transition from judges to monarchy through Samuel, King Saul’s rise and fall, and the anointing of young David.'
    }},
  { id: 10, test: 'ot', chapters: 24, ru: '2-я Царств', ua: '2 Самуїлова', en: '2 Samuel',
    intro: {
      ru: 'Правление царя Давида: объединение Израиля, перенос ковчега в Иерусалим, обещание вечного царства, но также честный рассказ о его тяжёлом грехе и покаянии.',
      ua: 'Правління царя Давида: об’єднання Ізраїлю, перенесення ковчега в Єрусалим, обітниця вічного царства і чесна розповідь про його гріх та покаяння.',
      en: 'King David’s reign: uniting Israel, establishing Jerusalem, receiving God’s covenant promise, and facing the painful fallout of his own sin.'
    }},
  { id: 11, test: 'ot', chapters: 22, ru: '3-я Царств', ua: '1 Царів', en: '1 Kings',
    intro: {
      ru: 'Мудрость Соломона и постройка Иерусалимского храма, а затем трагический раскол страны на два царства и служение пророка Илии.',
      ua: 'Мудрість Соломона та побудова Храму, а згодом трагічний розкол країни на два царства і служіння пророка Іллі.',
      en: 'Solomon’s wisdom and temple, followed by the kingdom’s tragic split into Israel and Judah and the bold ministry of Elijah.'
    }},
  { id: 12, test: 'ot', chapters: 25, ru: '4-я Царств', ua: '2 Царів', en: '2 Kings',
    intro: {
      ru: 'Служение пророка Елисея и драматичная история обоих царств вплоть до падения Самарии и вавилонского плена.',
      ua: 'Служіння пророка Єлисея та драматична історія обох царств аж до падіння Самарії й вавилонського полону.',
      en: 'The miracles of Elisha and the downward spiral of both kingdoms leading to exile in Assyria and Babylon.'
    }},
  { id: 13, test: 'ot', chapters: 29, ru: '1-я Паралипоменон', ua: '1 Хронік', en: '1 Chronicles',
    intro: {
      ru: 'Взгляд на историю Израиля после возвращения из плена: родословные от Адама и духовное наследие царя Давида в подготовке к строительству Храма.',
      ua: 'Погляд на історію Ізраїлю після повернення з полону: родоводи від Адама та духовна спадщина Давида у підготовці до Храму.',
      en: 'Written for exiles returning home, tracing Israel’s roots from Adam and spotlighting David’s devotion to worship and temple preparations.'
    }},
  { id: 14, test: 'ot', chapters: 36, ru: '2-я Паралипоменон', ua: '2 Хронік', en: '2 Chronicles',
    intro: {
      ru: 'История Храма и царей Иудеи от Соломона до указа персидского царя Кира о возвращении народа домой.',
      ua: 'Історія Храму та царів Юдеї від Соломона до указу царя Кіра про повернення народу додому.',
      en: 'The story of the Temple and Judah’s kings from Solomon through the exile, ending on a note of hope with Cyrus’ decree to return.'
    }},
  { id: 15, test: 'ot', chapters: 10, ru: 'Ездра', ua: 'Ездри', en: 'Ezra',
    intro: {
      ru: 'Возвращение из вавилонского плена, восстановление Храма и духовное обновление народа через чтение и объяснение Писания.',
      ua: 'Повернення з вавилонського полону, відбудова Храму та духовне оновлення народу через читання Писання.',
      en: 'The return from Babylonian exile, the rebuilding of the Temple, and spiritual renewal led by Ezra the scribe.'
    }},
  { id: 16, test: 'ot', chapters: 13, ru: 'Неемия', ua: 'Неемії', en: 'Nehemiah',
    intro: {
      ru: 'Восстановление разрушенных стен Иерусалима за 52 дня вопреки сопротивлению врагов и обновление завета с Богом.',
      ua: 'Відбудова зруйнованих мурів Єрусалима за 52 дні попри опір ворогів і відновлення завіту з Богом.',
      en: 'Rebuilding Jerusalem’s broken walls in 52 days despite fierce opposition, alongside social and spiritual reform.'
    }},
  { id: 17, test: 'ot', chapters: 10, ru: 'Есфирь', ua: 'Естер', en: 'Esther',
    intro: {
      ru: 'Спасение еврейского народа в Персидской империи благодаря смелости царицы Есфири. Имя Бога ни разу не названо вслух, но Его провидение видно в каждом повороте.',
      ua: 'Порятунок єврейського народу в Перській імперії завдяки сміливості цариці Естер. Ім’я Бога не згадане прямо, але Його промисел видно в кожній події.',
      en: 'Queen Esther risks her life to save her people in Persia. God’s name is never mentioned once, yet His providence shapes every twist.'
    }},
  { id: 18, test: 'ot', chapters: 42, ru: 'Иов', ua: 'Йова', en: 'Job',
    intro: {
      ru: 'Глубокий поэтический диалог о страданиях невинного человека. Разрушает примитивную идею, что беда всегда является наказанием за личный грех.',
      ua: 'Глибокий поетичний діалог про страждання невинної людини. Спростовує примітивну думку, ніби біда завжди є карою за особистий гріх.',
      en: 'A profound poetic exploration of undeserved suffering, dismantling simplistic formulas and ending in a humbling encounter with the Creator.'
    }},
  { id: 19, test: 'ot', chapters: 150, ru: 'Псалтирь', ua: 'Псалми', en: 'Psalms',
    intro: {
      ru: 'Молитвенник и песенник Библии: 150 псалмов радости, боли, сомнений, благодарности и надежды. Учит говорить с Богом предельно честно.',
      ua: 'Молитовник і пісенник Біблії: 150 псалмів радості, болю, сумнівів, вдячності та надії. Вчить говорити з Богом гранично щиро.',
      en: 'Israel’s songbook and prayerbook: 150 poems covering joy, grief, anger, doubt, and trust, teaching raw honesty before God.'
    }},
  { id: 20, test: 'ot', chapters: 31, ru: 'Притчи', ua: 'Приповісті', en: 'Proverbs',
    intro: {
      ru: 'Практическая мудрость на каждый день: о речи, дружбе, деньгах, семье и характере. Начало мудрости — благоговение перед Богом.',
      ua: 'Практична мудрість на кожен день: про слова, дружбу, гроші, родину та характер. Початок мудрості — пошана до Господа.',
      en: 'Practical everyday wisdom on speech, integrity, friendship, work, and family, anchored in reverence for God.'
    }},
  { id: 21, test: 'ot', chapters: 12, ru: 'Екклесиаст', ua: 'Екклезіяст', en: 'Ecclesiastes',
    intro: {
      ru: 'Честное философское исследование смысла жизни «под солнцем»: почему погоня за властью, успехом и удовольствиями без Бога оставляет пустоту.',
      ua: 'Чесне філософське дослідження сенсу життя «під сонцем»: чому гонитва за успіхом і насолодами без Бога залишає порожнечу.',
      en: 'A candid philosophical search for meaning "under the sun," exposing how wealth, pleasure, and status evaporate without God.'
    }},
  { id: 22, test: 'ot', chapters: 8, ru: 'Песнь Песней', ua: 'Пісня над піснями', en: 'Song of Solomon',
    intro: {
      ru: 'Поэма о взаимной любви, верности и красоте между мужчиной и женщиной, которую традиция также читает как образ любви Бога к человеку.',
      ua: 'Поема про взаємну любов, вірність і красу, яку традиція також читає як образ любові Бога до людини.',
      en: 'A celebration of devoted romantic love and beauty, long treasured as both a gift of human love and a mirror of God’s delight in His people.'
    }},
  { id: 23, test: 'ot', chapters: 66, ru: 'Исаия', ua: 'Ісаї', en: 'Isaiah',
    intro: {
      ru: 'Пророк VIII века до н.э.: обличение лицемерия и несправедливости, утешение в испытаниях и ярчайшие пророчества о приходе Мессии и новом небе.',
      ua: 'Пророк VIII століття до н.е.: викриття лицемірства й несправедливості, утіха у випробуваннях і пророцтва про Месію та нове небо.',
      en: 'An 8th-century BC prophet confronting injustice and idolatry while unveiling breathtaking promises of the coming Messiah and a restored creation.'
    }},
  { id: 24, test: 'ot', chapters: 52, ru: 'Иеремия', ua: 'Єремії', en: 'Jeremiah',
    intro: {
      ru: '«Плачущий пророк», который сорок лет предупреждал Иерусалим о падении, оставаясь верным в одиночестве, и возвестил о Новом Завете, записанном на сердце.',
      ua: 'Пророк, який сорок років попереджав Єрусалим про падіння, лишаючись вірним у самотності, та сповістив про Новий Завіт у людському серці.',
      en: 'The weeping prophet who warned Jerusalem for forty years through lonely rejection, yet promised a New Covenant written on the human heart.'
    }},
  { id: 25, test: 'ot', chapters: 5, ru: 'Плач Иеремии', ua: 'Плач Єремії', en: 'Lamentations',
    intro: {
      ru: 'Пять трагических поэм после разрушения Иерусалима (586 г. до н.э.), в самой середине которых звучит надежда: «Милость Господа обновляется каждое утро».',
      ua: 'П’ять поем після зруйнування Єрусалима (586 р. до н.е.), у самому центрі яких звучить надія: «Милість Господня оновлюється щоранку».',
      en: 'Five grief poems after Jerusalem’s fall in 586 BC, anchoring its very center on hope: God’s mercies are new every morning.'
    }},
  { id: 26, test: 'ot', chapters: 48, ru: 'Иезекииль', ua: 'Єзекіїля', en: 'Ezekiel',
    intro: {
      ru: 'Пророк среди изгнанников в Вавилоне: яркие видения Божьей славы, долина сухих костей и обещание дать людям новое, живое сердце.',
      ua: 'Пророк серед вигнанців у Вавилоні: видіння Божої слави, долина сухих кісток і обітниця дати людям нове, живе серце.',
      en: 'A prophet among exiles in Babylon delivering vivid visions of God’s glory, the valley of dry bones, and the promise of a new heart.'
    }},
  { id: 27, test: 'ot', chapters: 12, ru: 'Даниил', ua: 'Даниїла', en: 'Daniel',
    intro: {
      ru: 'Как сохранять верность Богу в чужой империи (истории про печь и львиный ров) и видения о смене мировых царств, над которыми стоит Царство Бога.',
      ua: 'Як зберігати вірність Богу в чужій імперії (піч і лев’яча яма) та видіння про зміну царств, над якими стоїть Царство Боже.',
      en: 'Staying faithful inside a foreign empire (the fiery furnace and lions’ den) paired with visions showing God’s Kingdom outlasting every earthly power.'
    }},
  { id: 28, test: 'ot', chapters: 14, ru: 'Осия', ua: 'Осії', en: 'Hosea',
    intro: {
      ru: 'Божья верная любовь, показанная через драму семьи пророка: даже когда народ изменяет Ему, Бог не перестаёт звать его обратно.',
      ua: 'Божа вірна любов через драму родини пророка: навіть коли народ зраджує, Бог не припиняє кликати його назад.',
      en: 'God’s relentless love portrayed through the prophet’s painful marriage: even when Israel is unfaithful, God keeps pursuing them.'
    }},
  { id: 29, test: 'ot', chapters: 3, ru: 'Иоиль', ua: 'Йоїла', en: 'Joel',
    intro: {
      ru: 'От бедствия саранчи к призыву «раздирайте сердца ваши, а не одежды» и знаменитому обещанию об излиянии Святого Духа на всякую плоть.',
      ua: 'Від нашестя сарани до заклику «роздирайте серця ваші, а не одяг» і знаменитої обітниці про вилиття Святого Духа.',
      en: 'Moving from a devastating locust plague to a call for genuine repentance and the famous promise of God pouring out His Spirit on all people.'
    }},
  { id: 30, test: 'ot', chapters: 9, ru: 'Амос', ua: 'Амоса', en: 'Amos',
    intro: {
      ru: 'Пастух из Иудеи обличает богатую элиту за эксплуатацию бедных и формальную религию: «Пусть суд течёт, как вода, и правда, как сильный поток».',
      ua: 'Пастух із Юдеї викриває заможну еліту за утиски бідних і формальну релігію: «Нехай правосуддя тече, як вода».',
      en: 'A shepherd confronting wealthy complacency and hollow worship, demanding that justice roll down like waters.'
    }},
  { id: 31, test: 'ot', chapters: 1, ru: 'Авдий', ua: 'Овдія', en: 'Obadiah',
    intro: {
      ru: 'Самая короткая книга Ветхого Завета: суд над гордыней и злорадством Едома, который не помог брату в день беды.',
      ua: 'Найкоротша книга Старого Заповіту: застереження проти гордині й зловтіхи Едому, який не допоміг братові в біді.',
      en: 'The shortest Old Testament book, warning against pride and gloating over a neighbor’s suffering.'
    }},
  { id: 32, test: 'ot', chapters: 4, ru: 'Иона', ua: 'Йони', en: 'Jonah',
    intro: {
      ru: 'История не только про большую рыбу, а про упрямого пророка, который злится из-за того, что Бог готов помиловать даже врагов в Ниневии.',
      ua: 'Історія не лише про велику рибу, а про впертого пророка, який гнівається, бо Бог готовий помилувати навіть ворогів у Ніневії.',
      en: 'Less about a great fish and more about a reluctant prophet forced to confront how wide God’s mercy reaches, even to Israel’s enemies.'
    }},
  { id: 33, test: 'ot', chapters: 7, ru: 'Михей', ua: 'Михея', en: 'Micah',
    intro: {
      ru: 'Пророчество о рождении Мессии в Вифлееме и ясная формула жизни перед Богом: «действовать справедливо, любить дела милосердия и смиренно ходить пред Богом».',
      ua: 'Пророцтво про народження Месії у Віфлеємі та чітка формула життя перед Богом: чинити правду, любити милосердя й покірно ходити з Богом.',
      en: 'Foretells the Messiah’s birth in Bethlehem and distills faithful living into three lines: do justice, love mercy, and walk humbly with God.'
    }},
  { id: 34, test: 'ot', chapters: 3, ru: 'Наум', ua: 'Наума', en: 'Nahum',
    intro: {
      ru: 'Провозглашение конца жестокой Ассирийской империи и утешение для народов, живших под её гнётом.',
      ua: 'Звістка про кінець жорстокої Ассирійської імперії та втіха для народів під її гнітом.',
      en: 'Announces the downfall of brutal Assyria, assuring oppressed nations that tyranny does not get the final word.'
    }},
  { id: 35, test: 'ot', chapters: 3, ru: 'Аввакум', ua: 'Авакума', en: 'Habakkuk',
    intro: {
      ru: 'Честный спор пророка с Богом: «Почему зло торжествует, а Ты молчишь?». Финал — одна из сильнейших песен доверия вопреки обстоятельствам.',
      ua: 'Щира розмова пророка з Богом: «Чому зло панує, а Ти мовчиш?». Фінал — одна з найсильніших пісень довіри попри обставини.',
      en: 'A prophet’s raw wrestle with God over unanswered injustice, ending in one of Scripture’s most moving songs of trust.'
    }},
  { id: 36, test: 'ot', chapters: 3, ru: 'Софония', ua: 'Софонії', en: 'Zephaniah',
    intro: {
      ru: 'Предупреждение о дне очищения от гордыни и неожиданная картина Бога, который «возвеселится о тебе с пением».',
      ua: 'Попередження про день очищення від гордині й несподіваний образ Бога, Який «радітиме тобою з піснями».',
      en: 'Warns against complacency and closes with the tender image of God rejoicing over His restored people with singing.'
    }},
  { id: 37, test: 'ot', chapters: 2, ru: 'Аггей', ua: 'Огія', en: 'Haggai',
    intro: {
      ru: 'Короткий и прямой призыв к вернувшимся из плена не откладывать восстановление Дома Божьего ради одних лишь личных удобств.',
      ua: 'Короткий і прямий заклик до тих, хто повернувся з полону, не відкладати відбудову Божого Дому.',
      en: 'A crisp call to returning exiles to stop neglecting God’s House while paneling their own homes.'
    }},
  { id: 38, test: 'ot', chapters: 14, ru: 'Захария', ua: 'Захарії', en: 'Zechariah',
    intro: {
      ru: 'Ночные видения надежды для восстанавливающегося Иерусалима и пророчества о кротком Царе, въезжающем на ослёнке.',
      ua: 'Нічні видіння надії для відбудови Єрусалима та пророцтва про лагідного Царя, що в’їжджає на осляті.',
      en: 'Night visions encouraging Jerusalem’s rebuilders and foretelling a humble King riding into the city on a donkey.'
    }},
  { id: 39, test: 'ot', chapters: 4, ru: 'Малахия', ua: 'Малахії', en: 'Malachi',
    intro: {
      ru: 'Последняя книга Ветхого Завета: откровенный разговор о выгорании в вере, верности в семье и обещание скорого прихода вестника перед Господом.',
      ua: 'Остання книга Старого Заповіту: відверта розмова про втому у вірі, вірність у родині та обітниця приходу вісника перед Господом.',
      en: 'The closing book of the Old Testament, confronting spiritual cynicism and promising the messenger who will prepare the Lord’s way.'
    }},

  // NEW TESTAMENT (40-66)
  { id: 40, test: 'nt', chapters: 28, ru: 'От Матфея', ua: 'Від Матвія', en: 'Matthew',
    intro: {
      ru: 'Евангелие, написанное прежде всего для читателей, знающих Ветхий Завет: показывает Иисуса как обещанного Царя и Учителя, исполнившего древние пророчества.',
      ua: 'Євангеліє, написане насамперед для читачів, знайомих зі Старим Заповітом: показує Ісуса як обіцяного Царя та Вчителя.',
      en: 'Written with Jewish readers in mind, presenting Jesus as the promised Messiah-King who fulfills the Law and the Prophets.'
    }},
  { id: 41, test: 'nt', chapters: 16, ru: 'От Марка', ua: 'Від Марка', en: 'Mark',
    intro: {
      ru: 'Самое короткое и динамичное Евангелие (часто использует слово «тотчас»). Показывает Иисуса в действии как Слугу, отдающего жизнь за людей.',
      ua: 'Найкоротше й найдинамічніше Євангеліє. Показує Ісуса в дії як Слугу, який віддає Своє життя заради людей.',
      en: 'The shortest, fastest-paced Gospel, spotlighting Jesus in action as the Servant-King who gives His life as a ransom.'
    }},
  { id: 42, test: 'nt', chapters: 24, ru: 'От Луки', ua: 'Від Луки', en: 'Luke',
    intro: {
      ru: 'Врач и историк Лука подробно описывает жизнь Иисуса для грекоязычного читателя, уделяя особое внимание милосердию к бедным, чужакам и женщинам.',
      ua: 'Лікар та історик Лука детально описує життя Ісуса для грекомовного читача, наголошуючи на милосерді до бідних і відкинутих.',
      en: 'A physician’s carefully researched account for Gentile readers, highlighting Jesus’ compassion for the poor, outsiders, and the overlooked.'
    }},
  { id: 43, test: 'nt', chapters: 21, ru: 'От Иоанна', ua: 'Від Івана', en: 'John',
    intro: {
      ru: 'Глубокое Евангелие семи знамений и личных бесед Иисуса. Начинается с вечного Слова (Λόγος), ставшего человеком, чтобы открыть нам сердце Бога.',
      ua: 'Глибоке Євангеліє семи знамень та особистих бесід Ісуса. Починається з вічного Слова (Λόγος), що стало людиною, аби відкрити серце Бога.',
      en: 'A deeply reflective Gospel built around seven signs and personal conversations, opening with the eternal Word (Logos) stepping into human flesh.'
    }},
  { id: 44, test: 'nt', chapters: 28, ru: 'Деяния', ua: 'Дії Апостолів', en: 'Acts',
    intro: {
      ru: 'Продолжение Евангелия от Луки: сошествие Святого Духа в Пятидесятницу и то, как небольшая группа учеников за 30 лет донесла весть о Христе до Рима.',
      ua: 'Продовження Євангелія від Луки: зішестя Святого Духа у П’ятидесятницю і шлях першої церкви від Єрусалима до Рима.',
      en: 'Luke’s sequel tracing the birth of the early church at Pentecost and the spread of the gospel from Jerusalem all the way to Rome.'
    }},
  { id: 45, test: 'nt', chapters: 16, ru: 'К Римлянам', ua: 'До Римлян', en: 'Romans',
    intro: {
      ru: 'Главный богословский труд апостола Павла: как Бог спасает и примиряет людей по благодати через веру, а не по заслугам, и как это меняет повседневную жизнь.',
      ua: 'Головний богословський лист апостола Павла: як Бог примиряє людей благодаттю через віру і як це змінює щоденне життя.',
      en: 'Paul’s fullest exposition of the gospel: how God’s grace rescues and unites people through faith, and how that grace reshapes daily life.'
    }},
  { id: 46, test: 'nt', chapters: 16, ru: '1-е Коринфянам', ua: '1 до Коринтян', en: '1 Corinthians',
    intro: {
      ru: 'Откровенное письмо в шумную, расколотую церковь портового Коринфа: о единстве, свободе, браке, духовных дарах и любви (ἀγάπη) как главном критерии.',
      ua: 'Відвертий лист до розсвареної церкви портового Коринта: про єдність, свободу, шлюб, духовні дари та любов (ἀγάπη) як головний вимір.',
      en: 'A candid letter to a divided, status-driven church in bustling Corinth, addressing factions, ethics, gifts, and self-giving love (agapē).'
    }},
  { id: 47, test: 'nt', chapters: 13, ru: '2-е Коринфянам', ua: '2 до Коринтян', en: '2 Corinthians',
    intro: {
      ru: 'Самое личное письмо Павла: о том, как Божья сила раскрывается именно в человеческой слабости и как примиряться после тяжёлых конфликтов.',
      ua: 'Найособистіший лист Павла: про те, як Божа сила відкривається в людській слабкості та як примирятися після конфліктів.',
      en: 'Paul’s most personal letter, exploring reconciliation and the paradox that God’s power is perfected in human weakness.'
    }},
  { id: 48, test: 'nt', chapters: 6, ru: 'К Галатам', ua: 'До Галатів', en: 'Galatians',
    intro: {
      ru: 'Горячая защита христианской свободы: принятие Богом не покупается ритуалами, а даётся даром во Христе и приносит плод Духа.',
      ua: 'Гарячий захист християнської свободи: прийняття Богом не купується ритуалами, а дається даром у Христі й приносить плід Духа.',
      en: 'A passionate defense of Christian freedom: God’s acceptance is a gift of grace in Christ, not earned by religious checklists.'
    }},
  { id: 49, test: 'nt', chapters: 6, ru: 'К Ефесянам', ua: 'До Ефесян', en: 'Ephesians',
    intro: {
      ru: 'Письмо из тюрьмы о большом Божьем замысле: как Христос ломает стены вражды между народами и строит новую семью.',
      ua: 'Лист із в’язниці про великий Божий задум: як Христос руйнує мури ворожнечі між народами й будує нову родину.',
      en: 'Written from prison, celebrating how Christ tears down walls of hostility to build one reconciled family, with practical wisdom for daily life.'
    }},
  { id: 50, test: 'nt', chapters: 4, ru: 'К Филиппийцам', ua: 'До Филип’ян', en: 'Philippians',
    intro: {
      ru: 'Письмо радости, написанное Павлом в римских узах: о смирении Христа, внутреннем покое и умении сохранять благодарность в любых условиях.',
      ua: 'Лист радості, написаний Павлом у римських кайданах: про смирення Христа, внутрішній мир і вдячність за будь-яких обставин.',
      en: 'A letter overflowing with joy despite Paul’s imprisonment, centered on Christ’s humility and deep contentment in every circumstance.'
    }},
  { id: 51, test: 'nt', chapters: 4, ru: 'К Колоссянам', ua: 'До Колосян', en: 'Colossians',
    intro: {
      ru: 'Величие Христа как Творца и Главы всего мироздания: в Нём уже есть вся полнота, поэтому не нужно искать тайных обходных путей к Богу.',
      ua: 'Велич Христа як Творця і Голови всього світу: у Ньому вже є вся повнота, тож не потрібно шукати таємних обхідних шляхів.',
      en: 'Exalts the supremacy and sufficiency of Christ over all creation, freeing believers from empty spiritual rules and fear.'
    }},
  { id: 52, test: 'nt', chapters: 5, ru: '1-е Фессалоникийцам', ua: '1 до Солунян', en: '1 Thessalonians',
    intro: {
      ru: 'Одно из самых ранних писем Нового Завета: тёплая поддержка молодой общины в гонениях и светлая надежда на возвращение Христа.',
      ua: 'Один із найраніших листів Нового Заповіту: тепла підтримка молодої громади в утисках і надія на повернення Христа.',
      en: 'One of the earliest New Testament letters, encouraging a young church under pressure with steady hope in Christ’s return.'
    }},
  { id: 53, test: 'nt', chapters: 3, ru: '2-е Фессалоникийцам', ua: '2 до Солунян', en: '2 Thessalonians',
    intro: {
      ru: 'Успокоение общины, напуганной слухами о «конце света»: призыв сохранять трезвый ум, трудиться честно и не впадать в панику.',
      ua: 'Заспокоєння громади, наляканої чутками про кінець світу: заклик зберігати тверезий розум і чесно працювати.',
      en: 'Calms rumors about the end times, urging steady perseverance, discernment, and honest everyday work.'
    }},
  { id: 54, test: 'nt', chapters: 6, ru: '1-е Тимофею', ua: '1 до Тимофія', en: '1 Timothy',
    intro: {
      ru: 'Наставления опытного Павла молодому руководителю церкви в Эфесе: как отличать здравое учение от пустых споров и заботиться о людях.',
      ua: 'Настанови Павла молодому керівнику церкви в Ефесі: як відрізняти здорове вчення від порожніх суперечок і дбати про людей.',
      en: 'Paul mentors young leader Timothy in Ephesus on sound teaching, trustworthy leadership, and caring for a healthy community.'
    }},
  { id: 55, test: 'nt', chapters: 4, ru: '2-е Тимофею', ua: '2 до Тимофія', en: '2 Timothy',
    intro: {
      ru: 'Последнее завещание апостола Павла перед казнью в Риме: призыв не стыдиться веры, держаться Писания и передать эстафету дальше.',
      ua: 'Останній заповіт апостола Павла перед стратою в Римі: заклик не соромитися віри, триматися Писання й передати естафету далі.',
      en: 'Paul’s final farewell letter before execution in Rome, urging courage, faithfulness to Scripture, and passing the torch.'
    }},
  { id: 56, test: 'nt', chapters: 3, ru: 'К Титу', ua: 'До Тита', en: 'Titus',
    intro: {
      ru: 'Короткое практическое письмо Титу на остров Крит: как Божья благодать учит жить честно, мирно и доброжелательно в непростом обществе.',
      ua: 'Короткий практичний лист Титу на Крит: як Божа благодать вчить жити чесно, мирно й доброзичливо у складному суспільстві.',
      en: 'Practical guidance to Titus on Crete showing how God’s grace trains believers to live with integrity and quiet goodness.'
    }},
  { id: 57, test: 'nt', chapters: 1, ru: 'К Филимону', ua: 'До Филимона', en: 'Philemon',
    intro: {
      ru: 'Одна страница, перевернувшая античный порядок: Павел просит хозяина принять беглого раба Онисима уже не как раба, а как родного брата.',
      ua: 'Одна сторінка, що змінила античний порядок: Павло просить господаря прийняти раба Онисима вже не як раба, а як рідного брата.',
      en: 'A single-page letter quietly dismantling ancient social hierarchy: Paul urges a master to welcome back a runaway slave as a beloved brother.'
    }},
  { id: 58, test: 'nt', chapters: 13, ru: 'К Евреям', ua: 'До Євреїв', en: 'Hebrews',
    intro: {
      ru: 'Мощная проповедь уставшим христианам, подумывающим отступить: показывает, как Христос исполняет все древние образы Храма и жертвы.',
      ua: 'Потужна проповідь втомленим християнам: показує, як Христос звершує всі давні образи Храму та жертви і дає прямий доступ до Бога.',
      en: 'A rich sermon to weary believers tempted to drift back, showing how Jesus fulfills every Old Testament shadow as our great High Priest.'
    }},
  { id: 59, test: 'nt', chapters: 5, ru: 'Иакова', ua: 'Якова', en: 'James',
    intro: {
      ru: 'Самое «приземлённое» письмо Нового Завета: вера проверяется не красивыми словами, а языком, поступками и отношением к уязвимым людям.',
      ua: 'Найпрактичніший лист Нового Заповіту: віра перевіряється не гарними словами, а вчинками, стриманістю язика й турботою про слабких.',
      en: 'The Proverbs of the New Testament: real faith shows up in taming the tongue, resisting favoritism, and practical compassion.'
    }},
  { id: 60, test: 'nt', chapters: 5, ru: '1-е Петра', ua: '1 Петра', en: '1 Peter',
    intro: {
      ru: 'Письмо надежды людям, оказавшимся в меньшинстве и под давлением: как отвечать на враждебность достоинством и добром.',
      ua: 'Лист надії людям, які опинилися в меншості й під тиском: як відповідати на ворожість гідністю та добром.',
      en: 'A letter of living hope to scattered believers facing social pressure, teaching them to answer hostility with quiet courage and goodness.'
    }},
  { id: 61, test: 'nt', chapters: 3, ru: '2-е Петра', ua: '2 Петра', en: '2 Peter',
    intro: {
      ru: 'Прощальное предостережение Петра против искажения веры и напоминание о терпении Бога, который не медлит, а даёт время всем.',
      ua: 'Прощальне застереження Петра проти спотворення віри й нагадування про Боже терпіння, яке дає шанс кожному.',
      en: 'Peter’s farewell warning against spiritual distortion and reassurance that God’s patience is rooted in His desire to save.'
    }},
  { id: 62, test: 'nt', chapters: 5, ru: '1-е Иоанна', ua: '1 Івана', en: '1 John',
    intro: {
      ru: 'Ясное и тёплое письмо о том, как распознать настоящую веру: Бог есть свет и Бог есть любовь, и любовь к Нему неотделима от любви к ближнему.',
      ua: 'Ясний і теплий лист про те, як розпізнати справжню віру: Бог є світло і Бог є любов, і любов до Нього невіддільна від любові до ближнього.',
      en: 'A warm, lucid letter testing authentic faith by three simple marks: truth about Jesus, walking in the light, and loving one another.'
    }},
  { id: 63, test: 'nt', chapters: 1, ru: '2-е Иоанна', ua: '2 Івана', en: '2 John',
    intro: {
      ru: 'Короткая записка общине о балансе между любовью и правдой: быть гостеприимными, но не терять трезвости в учении о Христе.',
      ua: 'Короткий лист громаді про баланс між любов’ю та правдою: бути гостинними, але не втрачати тверезості у вченні.',
      en: 'A brief note balancing warm hospitality with discernment, holding truth and love tightly together.'
    }},
  { id: 64, test: 'nt', chapters: 1, ru: '3-е Иоанна', ua: '3 Івана', en: '3 John',
    intro: {
      ru: 'Личная записка Гаию: благодарность за щедрое гостеприимство и предостережение против властолюбия в церкви.',
      ua: 'Особистий лист Гаю: подяка за щиру гостинність і застереження проти владолюбства в церкві.',
      en: 'A personal note praising Gaius for generous hospitality while warning against ego-driven control in church leadership.'
    }},
  { id: 65, test: 'nt', chapters: 1, ru: 'Иуды', ua: 'Юди', en: 'Jude',
    intro: {
      ru: 'Короткий энергичный призыв беречь суть веры, не превращать благодать в вседозволенность и проявлять милость к сомневающимся.',
      ua: 'Короткий енергійний заклик берегти суть віри, не плутати благодать із вседозволеністю та виявляти милість до тих, хто сумнівається.',
      en: 'A vivid call to guard the core of the faith, refuse using grace as an excuse for selfishness, and show mercy to those who doubt.'
    }},
  { id: 66, test: 'nt', chapters: 22, ru: 'Откровение', ua: 'Об’явлення', en: 'Revelation',
    intro: {
      ru: 'Символическое видение апостола Иоанна на острове Патмос, призванное не запугать, а укрепить гонимых христиан: за всеми бурями истории побеждает Агнец, и Бог обновляет мир.',
      ua: 'Символічне видіння апостола Івана на острові Патмос, покликане не налякати, а зміцнити віруючих: за всіма бурями історії перемагає Агнець, і Бог оновлює світ.',
      en: 'John’s symbolic vision from exile on Patmos, written not to frighten but to steady suffering believers: the Lamb wins, and God makes all things new.'
    }}
];
