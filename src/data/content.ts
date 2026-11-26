import { EN } from "@/data/en";

export type Lang = "de" | "ru" | "uk" | "ar" | "en";

export const LANGS: { code: Lang; label: string }[] = [
  { code: "de", label: "Deutsch" },
  { code: "en", label: "English" },
  { code: "ru", label: "Русский" },
  { code: "uk", label: "Українська" },
  { code: "ar", label: "العربية" },
];

type L4 = Record<Lang, string>;

export const t = (de: string, ru: string, uk: string, ar: string): L4 => ({
  de,
  ru,
  uk,
  ar,
  en: EN[de] ?? de,
});

export type Doc = { id: string; name: L4; note: L4; hint: L4 };

const passport: Doc = {
  id: "passport",
  name: t("Reisepass oder Ausweis", "Загранпаспорт или удостоверение", "Закордонний паспорт або посвідчення", "جواز السفر أو بطاقة الهوية"),
  note: t("Original, noch gültig", "Оригинал, ещё действует", "Оригінал, ще чинний", "الأصل، وما زال ساريًا"),
  hint: t("Fehlt er, fragen Sie Konsulat oder Ausländerbehörde.", "Если нет — консульство или Ausländerbehörde.", "Якщо немає — консульство або Ausländerbehörde.", "إن لم يكن لديك، اسأل القنصلية أو دائرة الأجانب."),
};

const wohn: Doc = {
  id: "wohn",
  name: t("Wohnungsgeberbestätigung", "Подтверждение от арендодателя", "Підтвердження від орендодавця", "شهادة من مؤجر السكن"),
  note: t("Vom Vermieter ausgefüllt und unterschrieben", "Заполняет и подписывает арендодатель", "Заповнює і підписує орендодавець", "يملأها المؤجر ويوقّعها"),
  hint: t("Blanko gibt es auf der Website der Stadt. Kopie reicht oft nicht.", "Бланк на сайте города. Копии часто недостаточно.", "Бланк на сайті міста. Копії часто недостатньо.", "النموذج على موقع المدينة. النسخة غالبًا لا تكفي."),
};

const photo: Doc = {
  id: "photo",
  name: t("Biometrisches Passfoto", "Биометрическое фото", "Біометричне фото", "صورة بيومترية"),
  note: t("Nur wenn das Amt es verlangt", "Только если ведомство просит", "Лише якщо установа просить", "فقط إذا طلبها المكتب"),
  hint: t("Im Fotoatelier machen lassen und vorher nachfragen.", "Сделайте в фотоателье и заранее уточните.", "Зробіть у фотоательє і заздалегідь уточніть.", "صوّرها في استوديو واسأل قبل الموعد."),
};

const trans: Doc = {
  id: "trans",
  name: t("Beglaubigte Übersetzung", "Заверенный перевод", "Засвідчений переклад", "ترجمة معتمدة"),
  note: t("Wenn das Papier nicht auf Deutsch ist", "Если документ не на немецком", "Якщо документ не німецькою", "إذا لم تكن الوثيقة بالألمانية"),
  hint: t("Maschinenübersetzung gilt nicht. Suchen Sie eine vereidigte Person.", "Машинный перевод не примут. Нужен присяжный переводчик.", "Машинний переклад не приймуть. Потрібен присяжний перекладач.", "الترجمة الآلية لا تُقبل. ابحث عن مترجم محلف."),
};

export type ServiceId =
  | "ummeldung"
  | "anmeldung"
  | "kindergeld"
  | "krankenkasse"
  | "jobcenter"
  | "sprachkurs"
  | "fuehrerschein"
  | "digital";

export type Service = {
  id: ServiceId;
  title: L4;
  sub: L4;
  deadline: L4;
  docs: Doc[];
  steps: L4[];
};

export const COUNTER: L4[] = [
  t(
    "Kommen Sie 10 Minuten früher. Originale in einer Mappe, Fotos auf dem Handy reichen nicht.",
    "Придите на 10 минут раньше. Оригиналы в одной папке. Фото в телефоне не примут.",
    "Прийдіть на 10 хвилин раніше. Оригінали в одній теці. Фото в телефоні не приймуть.",
    "تعال قبل الموعد بعشر دقائق. الأصول في ملف واحد. صور الهاتف لا تكفي.",
  ),
  t(
    "Sagen Sie: „Ich möchte mich anmelden.“ Zeigen Sie Ausweis und Wohnungsgeberbestätigung.",
    "Скажите: „Ich möchte mich anmelden.“ Покажите удостоверение и подтверждение арендодателя.",
    "Скажіть: „Ich möchte mich anmelden.“ Покажіть посвідчення і підтвердження орендодавця.",
    "قل: „Ich möchte mich anmelden.“ أظهر الهوية وشهادة المؤجر.",
  ),
  t(
    "Gehen Sie erst, wenn auf der Meldebescheinigung Ihr Name und die neue Adresse stehen.",
    "Уходите, только когда в справке Meldebescheinigung ваши имя и новый адрес.",
    "Ідіть лише коли в довідці Meldebescheinigung ваші ім’я і нова адреса.",
    "لا تغادر قبل أن تظهر في شهادة السكن اسمك والعنوان الجديد.",
  ),
];

export const SERVICES: Service[] = [
  {
    id: "ummeldung",
    title: t("Ummeldung", "Ummeldung — новый адрес", "Ummeldung — нова адреса", "تغيير العنوان"),
    sub: t("Adresse innerhalb Deutschlands ändern", "Смена адреса внутри Германии", "Зміна адреси всередині Німеччини", "تغيير العنوان داخل ألمانيا"),
    deadline: t("In der Regel 2 Wochen nach dem Einzug.", "Обычно 2 недели после переезда.", "Зазвичай 2 тижні після переїзду.", "عادةً خلال أسبوعين بعد الانتقال."),
    docs: [passport, wohn],
    steps: [
      t("Termin beim Bürgeramt suchen oder anrufen.", "Найдите запись в Bürgeramt или позвоните.", "Знайдіть запис у Bürgeramt або зателефонуйте.", "ابحث عن موعد في مكتب المواطنين أو اتصل."),
      t("Originale und die Wohnungsgeberbestätigung in eine Mappe legen.", "Положите оригиналы и подтверждение арендодателя в одну папку.", "Покладіть оригінали і підтвердження в одну теку.", "ضع الأصول وشهادة المؤجر في ملف واحد."),
      t("Im Amt den Satz unten sagen und die Papiere zeigen.", "В ведомстве скажите фразу ниже и покажите бумаги.", "В установі скажіть фразу нижче і покажіть папери.", "في المكتب قل الجملة أدناه وأظهر الأوراق."),
    ],
  },
  {
    id: "anmeldung",
    title: t("Anmeldung", "Anmeldung — первая регистрация", "Anmeldung — перша реєстрація", "التسجيل الأول"),
    sub: t("Erste Adresse in der Gemeinde anmelden", "Первая регистрация адреса", "Перша реєстрація адреси", "تسجيل أول عنوان في البلدية"),
    deadline: t("In der Regel 2 Wochen nach dem Einzug.", "Обычно 2 недели после заселения.", "Зазвичай 2 тижні після заселення.", "عادةً خلال أسبوعين بعد السكن."),
    docs: [passport, wohn],
    steps: [
      t("Prüfen, welches Bürgeramt für Ihre neue Adresse zuständig ist.", "Уточните, какое Bürgeramt отвечает за новый адрес.", "Уточніть, яке Bürgeramt відповідає за нову адресу.", "تأكد أي مكتب مسؤول عن عنوانك الجديد."),
      t("Wohnungsgeberbestätigung vor dem Termin holen.", "Возьмите подтверждение арендодателя до визита.", "Візьміть підтвердження орендодавця до візиту.", "احصل على شهادة المؤجر قبل الموعد."),
      t("Nach der Anmeldung die Meldebescheinigung aufbewahren.", "После регистрации сохраните Meldebescheinigung.", "Після реєстрації збережіть Meldebescheinigung.", "بعد التسجيل احتفظ بشهادة السكن."),
    ],
  },
  {
    id: "kindergeld",
    title: t("Kindergeld", "Kindergeld — пособие на ребёнка", "Kindergeld — допомога на дитину", "إعانة الطفل"),
    sub: t("Antrag bei der Familienkasse", "Заявление в Familienkasse", "Заява до Familienkasse", "طلب لدى صندوق الأسرة"),
    deadline: t("So bald wie möglich stellen. Rückwirkend nur begrenzt.", "Подавайте как можно скорее. Задним числом — ограниченно.", "Подавайте якнайшвидше. Заднім числом — обмежено.", "قدّم الطلب بأسرع ما يمكن. الرجوع للخلف محدود."),
    docs: [
      passport,
      {
        id: "birth",
        name: t("Geburtsurkunde des Kindes", "Свидетельство о рождении ребёнка", "Свідоцтво про народження дитини", "شهادة ميلاد الطفل"),
        note: t("Oft mit Übersetzung", "Часто с переводом", "Часто з перекладом", "غالبًا مع ترجمة"),
        hint: t("Fragen Sie die Familienkasse, welche Form sie braucht.", "Спросите Familienkasse, какая форма нужна.", "Запитайте Familienkasse, яка форма потрібна.", "اسأل صندوق الأسرة عن الصيغة المطلوبة."),
      },
      {
        id: "steuer",
        name: t("Steuer-ID", "Налоговый номер Steuer-ID", "Податковий номер Steuer-ID", "الرقم الضريبي"),
        note: t("Für Sie und das Kind, sobald vorhanden", "Для вас и ребёнка, когда будет", "Для вас і дитини, коли буде", "لك وللطفل عند توفره"),
        hint: t("Kommt per Brief vom Bundeszentralamt für Steuern.", "Приходит письмом от налогового ведомства.", "Надходить листом від податкового відомства.", "يصل برسالة من مكتب الضرائب الاتحادي."),
      },
      {
        id: "bank",
        name: t("Bankverbindung", "Банковские реквизиты", "Банківські реквізити", "بيانات الحساب البنكي"),
        note: t("IBAN eines Kontos auf Ihren Namen", "IBAN счёта на ваше имя", "IBAN рахунку на ваше ім’я", "آيبان لحساب باسمك"),
        hint: t("Ein Konto können Sie bei einer Bank mit Ausweis eröffnen.", "Счёт открывают в банке с удостоверением.", "Рахунок відкривають у банку з посвідченням.", "يمكن فتح حساب في بنك بوثيقة الهوية."),
      },
    ],
    steps: [
      t("Familienkasse der Bundesagentur für Arbeit suchen.", "Найдите Familienkasse при Agentur für Arbeit.", "Знайдіть Familienkasse при Agentur für Arbeit.", "ابحث عن صندوق الأسرة لدى وكالة العمل."),
      t("Antrag online oder auf Papier stellen.", "Подайте заявление онлайн или на бумаге.", "Подайте заяву онлайн або на папері.", "قدّم الطلب عبر الإنترنت أو ورقيًا."),
      t("Fristen im Antwortbrief notieren.", "Запишите сроки из ответного письма.", "Запишіть строки з листа-відповіді.", "دوّن المهل في رسالة الرد."),
    ],
  },
  {
    id: "krankenkasse",
    title: t("Krankenkasse", "Медицинская страховка", "Медичне страхування", "التأمين الصحي"),
    sub: t("Gesetzliche Krankenversicherung", "Государственная больничная касса", "Державна лікарняна каса", "تأمين صحي قانوني"),
    deadline: t("Ohne Versicherung keine reguläre Behandlung. Schnell klären.", "Без страховки обычное лечение недоступно. Решайте быстро.", "Без страховки звичайне лікування недоступне. Вирішуйте швидко.", "بدون تأمين لا يوجد علاج عادي. وضّح الأمر سريعًا."),
    docs: [
      passport,
      {
        id: "melde",
        name: t("Meldebescheinigung", "Справка о регистрации", "Довідка про реєстрацію", "شهادة التسجيل"),
        note: t("Nach Anmeldung beim Bürgeramt", "После Anmeldung в Bürgeramt", "Після Anmeldung у Bürgeramt", "بعد التسجيل في مكتب المواطنين"),
        hint: t("Beim Bürgeramt nach der Anmeldung mitnehmen.", "Возьмите в Bürgeramt после регистрации.", "Візьміть у Bürgeramt після реєстрації.", "احصل عليها من المكتب بعد التسجيل."),
      },
      {
        id: "job",
        name: t("Nachweis Arbeit oder Jobcenter", "Подтверждение работы или Jobcenter", "Підтвердження роботи або Jobcenter", "إثبات عمل أو مركز العمل"),
        note: t("Vertrag, Bescheid oder Mitgliedsbescheinigung", "Договор, решение или справка", "Договір, рішення або довідка", "عقد أو قرار أو شهادة عضوية"),
        hint: t("Die Kasse sagt, welcher Nachweis reicht.", "Касса скажет, какого подтверждения достаточно.", "Каса скаже, якого підтвердження достатньо.", "ستخبرك الشركة أي إثبات يكفي."),
      },
    ],
    steps: [
      t("Eine gesetzliche Kasse wählen, zum Beispiel vor Ort.", "Выберите государственную кассу, например рядом с домом.", "Оберіть державну касу, наприклад поруч із домом.", "اختر شركة تأمين قانونية، مثلًا قريبة منك."),
      t("Fragen: Bin ich pflichtversichert oder über das Jobcenter?", "Спросите: я обязан страховаться или через Jobcenter?", "Запитайте: я зобов’язаний страхуватися чи через Jobcenter?", "اسأل: هل تأميني إلزامي أم عبر مركز العمل؟"),
      t("Karte und Schreiben aufbewahren.", "Храните карточку и письма.", "Зберігайте картку і листи.", "احتفظ بالبطاقة والرسائل."),
    ],
  },
  {
    id: "jobcenter",
    title: t("Jobcenter", "Jobcenter — помощь на жизнь", "Jobcenter — допомога на життя", "مركز العمل"),
    sub: t("Bürgergeld und Unterstützung bei Arbeit", "Bürgergeld и помощь с работой", "Bürgergeld і допомога з роботою", "إعانة المعيشة والمساعدة في العمل"),
    deadline: t("Antrag stellen, sobald das Geld nicht reicht. Nicht warten.", "Подавайте, как только денег не хватает. Не ждите.", "Подавайте, щойно грошей не вистачає. Не чекайте.", "قدّم الطلب عندما لا يكفي المال. لا تنتظر."),
    docs: [
      passport,
      wohn,
      {
        id: "miete",
        name: t("Mietvertrag", "Договор аренды", "Договір оренди", "عقد الإيجار"),
        note: t("Zeigt Miete und Nebenkosten", "Показывает аренду и коммунальные", "Показує оренду і комунальні", "يبيّن الإيجار والتكاليف"),
        hint: t("Kopie vom Vermieter erbitten.", "Попросите копию у арендодателя.", "Попросіть копію в орендодавця.", "اطلب نسخة من المؤجر."),
      },
      {
        id: "konto",
        name: t("Kontoauszüge", "Выписки по счёту", "Виписки з рахунку", "كشوف الحساب"),
        note: t("Oft die letzten Monate", "Часто за последние месяцы", "Часто за останні місяці", "غالبًا للأشهر الأخيرة"),
        hint: t("Die Einladung sagt, wie viele Monate.", "В приглашении написано, за сколько месяцев.", "У запрошенні написано, за скільки місяців.", "رسالة الدعوة تحدد عدد الأشهر."),
      },
    ],
    steps: [
      t("Zuständiges Jobcenter über die neue Adresse finden.", "Найдите Jobcenter по новому адресу.", "Знайдіть Jobcenter за новою адресою.", "اعثر على مركز العمل حسب عنوانك الجديد."),
      t("Antrag Bürgergeld stellen und Termin mitnehmen.", "Подайте заявление на Bürgergeld и сохраните дату.", "Подайте заяву на Bürgergeld і збережіть дату.", "قدّم طلب الإعانة واحفظ الموعد."),
      t("Jede Frist im Brief sofort notieren.", "Каждый срок в письме сразу запишите.", "Кожен строк у листі одразу запишіть.", "دوّن كل مهلة في الرسالة فورًا."),
    ],
  },
  {
    id: "sprachkurs",
    title: t("Sprachkurs", "Языковой курс", "Мовний курс", "دورة اللغة"),
    sub: t("Integrationskurs und Deutsch lernen", "Интеграционный курс и немецкий", "Інтеграційний курс і німецька", "دورة الاندماج وتعلّم الألمانية"),
    deadline: t("Mit Berechtigung oder Verpflichtung nicht zu lange warten.", "Если есть направление или обязанность — не откладывайте.", "Якщо є направлення або обов’язок — не відкладайте.", "إذا كان لديك إذن أو التزام فلا تؤجل."),
    docs: [
      passport,
      {
        id: "bamf",
        name: t("Berechtigung oder Verpflichtung", "Направление или обязательство", "Направлення або зобов’язання", "إذن أو التزام بالدورة"),
        note: t("Vom BAMF, Jobcenter oder Ausländerbehörde", "От BAMF, Jobcenter или Ausländerbehörde", "Від BAMF, Jobcenter або Ausländerbehörde", "من المكتب الاتحادي أو مركز العمل أو دائرة الأجانب"),
        hint: t("Ohne Papier fragen diese Stellen zuerst.", "Без бумаги сначала спросите эти ведомства.", "Без паперу спочатку запитайте ці установи.", "بدون ورقة اسأل هذه الجهات أولًا."),
      },
    ],
    steps: [
      t("Kursträger in der Stadt suchen (Volkshochschule und andere).", "Найдите школу в городе (Volkshochschule и другие).", "Знайдіть школу в місті (Volkshochschule та інші).", "ابحث عن جهة دورة في المدينة."),
      t("Einstufungstest machen.", "Пройдите тест на уровень.", "Пройдіть тест на рівень.", "أجرِ اختبار تحديد المستوى."),
      t("Zeiten und Fehlzeiten-Regeln aufschreiben.", "Запишите расписание и правила пропусков.", "Запишіть розклад і правила пропусків.", "دوّن المواعيد وقواعد الغياب."),
    ],
  },
  {
    id: "fuehrerschein",
    title: t("Führerschein", "Водительские права", "Водійські права", "رخصة القيادة"),
    sub: t("Ausländischen Führerschein klären", "Иностранные права", "Іноземні права", "رخصة قيادة أجنبية"),
    deadline: t("Fristen hängen vom Herkunftsland ab. Amt fragen.", "Сроки зависят от страны выдачи. Спросите ведомство.", "Строки залежать від країни видачі. Запитайте установу.", "المهل تعتمد على بلد الإصدار. اسأل المكتب."),
    docs: [
      passport,
      {
        id: "license",
        name: t("Führerschein im Original", "Права, оригинал", "Права, оригінал", "الرخصة الأصلية"),
        note: t("Plus oft beglaubigte Übersetzung", "Часто ещё заверенный перевод", "Часто ще засвідчений переклад", "وغالبًا ترجمة معتمدة"),
        hint: t("Nicht selbst übersetzen.", "Не переводите сами.", "Не перекладайте самі.", "لا تترجمها بنفسك."),
      },
      photo,
      trans,
    ],
    steps: [
      t("Fahrerlaubnisbehörde des Landkreises oder der Stadt finden.", "Найдите Fahrerlaubnisbehörde города или района.", "Знайдіть Fahrerlaubnisbehörde міста або району.", "اعثر على دائرة رخص القيادة في المدينة أو المحافظة."),
      t("Fragen, ob Umschreibung, Prüfung oder nur Registrierung nötig ist.", "Спросите: переоформление, экзамен или только регистрация.", "Запитайте: переоформлення, іспит чи лише реєстрація.", "اسأل: تحويل أم امتحان أم تسجيل فقط."),
      t("Nichts unterschreiben, das Sie nicht verstehen. Hilfe mitnehmen.", "Не подписывайте то, чего не понимаете. Возьмите помощь.", "Не підписуйте те, чого не розумієте. Візьміть допомогу.", "لا توقّع ما لا تفهمه. اصطحب مساعدة."),
    ],
  },
  {
    id: "digital",
    title: t("Digitale ID", "Цифровая идентификация", "Цифрова ідентифікація", "الهوية الرقمية"),
    sub: t("Online-Ausweis und BundID", "Online-Ausweis и аккаунт BundID", "Online-Ausweis і акаунт BundID", "بطاقة الهوية الإلكترونية وحساب BundID"),
    deadline: t(
      "Ohne aktivierte Online-Funktion geht die digitale Anmeldung nicht. Papier-Bescheinigung reicht dafür nicht.",
      "Без включённой онлайн-функции цифровой вход не работает. Бумажной справки для этого недостаточно.",
      "Без увімкненої онлайн-функції цифровий вхід не працює. Паперової довідки для цього недостатньо.",
      "بدون تفعيل الوظيفة الإلكترونية لا يعمل الدخول الرقمي. الورقة وحدها لا تكفي.",
    ),
    docs: [
      {
        id: "card",
        name: t("Karte mit Chip", "Карта с чипом", "Картка з чіпом", "بطاقة بشريحة"),
        note: t("Deutscher Personalausweis oder elektronischer Aufenthaltstitel (eAT)", "Немецкий Personalausweis или электронный ВНЖ (eAT)", "Німецький Personalausweis або електронний дозвіл на перебування (eAT)", "بطاقة هوية ألمانية أو تصريح إقامة إلكتروني (eAT)"),
        hint: t("Fiktionsbescheinigung und viele Papierdokumente haben keinen Online-Ausweis.", "Fiktionsbescheinigung и многие бумажные документы не дают Online-Ausweis.", "Fiktionsbescheinigung і багато паперових документів не дають Online-Ausweis.", "شهادة الانتظار وكثير من الأوراق لا تحتوي على هوية إلكترونية."),
      },
      {
        id: "pin",
        name: t("PIN-Brief", "Письмо с PIN", "Лист із PIN", "رسالة الرقم السري"),
        note: t("Sechs Ziffern, kommt getrennt von der Karte", "Шесть цифр, приходит отдельно от карты", "Шість цифр, надходить окремо від картки", "ستة أرقام، تصل منفصلة عن البطاقة"),
        hint: t("Verloren? Neue PIN nur beim Bürgeramt, nicht per E-Mail.", "Потеряли? Новый PIN только в Bürgeramt, не по почте.", "Втратили? Новий PIN лише в Bürgeramt, не електронною поштою.", "ضاع؟ الرقم الجديد فقط في مكتب المواطنين، لا عبر البريد."),
      },
      {
        id: "app",
        name: t("AusweisApp", "Приложение AusweisApp", "Застосунок AusweisApp", "تطبيق AusweisApp"),
        note: t("Kostenlose App des Bundes, plus NFC am Telefon", "Бесплатное приложение государства и NFC на телефоне", "Безкоштовний застосунок держави і NFC на телефоні", "تطبيق اتحادي مجاني مع NFC في الهاتف"),
        hint: t("Nur die App von ausweisapp.bund.de nutzen.", "Ставьте только приложение с ausweisapp.bund.de.", "Ставте лише застосунок з ausweisapp.bund.de.", "ثبّت التطبيق فقط من ausweisapp.bund.de."),
      },
    ],
    steps: [
      t("Prüfen, ob Ihre Karte die Online-Funktion hat. Steht oft auf der Karte oder im PIN-Brief.", "Проверьте, есть ли у карты онлайн-функция. Часто написано на карте или в письме с PIN.", "Перевірте, чи є в картки онлайн-функція. Часто написано на картці або в листі з PIN.", "تحقق هل لبطاقتك وظيفة إلكترونية. غالبًا مكتوب على البطاقة أو في رسالة الرقم."),
      t("PIN beim ersten Mal ändern. Transport-PIN aus dem Brief allein reicht nicht dauerhaft.", "При первом использовании смените PIN. Транспортного PIN из письма навсегда недостаточно.", "Під час першого використання змініть PIN. Транспортного PIN з листа назавжди недостатньо.", "غيّر الرقم عند أول استخدام. رقم الرسالة وحده لا يكفي دائمًا."),
      t("AusweisApp installieren. Karte ans Telefon halten, wenn eine Behörde nach Online-Ausweis fragt.", "Установите AusweisApp. Приложите карту к телефону, когда ведомство просит Online-Ausweis.", "Встановіть AusweisApp. Прикладіть картку до телефону, коли установа просить Online-Ausweis.", "ثبّت AusweisApp. قرّب البطاقة من الهاتف عندما يطلب المكتب الهوية الإلكترونية."),
      t("BundID ist das Konto für viele Behörden-Websites. Der Online-Ausweis ist ein Weg, sich dort anzumelden.", "BundID — аккаунт для многих сайтов ведомств. Online-Ausweis — один из способов туда войти.", "BundID — акаунт для багатьох сайтів установ. Online-Ausweis — один зі способів увійти.", "BundID حساب لكثير من مواقع الدوائر. الهوية الإلكترونية طريقة للدخول إليه."),
      t("Am Schalter bleibt das Original nötig. Die App ersetzt den Besuch nicht immer.", "В окошке оригинал всё равно нужен. Приложение не всегда заменяет визит.", "У вікні оригінал все одно потрібен. Застосунок не завжди замінює візит.", "عند الشباك يبقى الأصل مطلوبًا. التطبيق لا يغني دائمًا عن الزيارة."),
    ],
  },
];

export const PHRASES: { id: string; audio: string; de: string; ru: string; uk: string; ar: string; en: string }[] = [
  {
    id: "anmelden",
    audio: "/audio/phrase-1.mp3",
    de: "Guten Tag, ich möchte mich anmelden.",
    ru: "Здравствуйте, я хочу зарегистрироваться.",
    uk: "Добрий день, я хочу зареєструватися.",
    ar: "مرحبًا، أريد التسجيل.",
    en: "Hello, I would like to register my address.",
  },
  {
    id: "ummelden",
    audio: "/audio/phrase-2.mp3",
    de: "Guten Tag, ich möchte mich ummelden.",
    ru: "Здравствуйте, я хочу сменить адрес.",
    uk: "Добрий день, я хочу змінити адресу.",
    ar: "مرحبًا، أريد تغيير عنواني.",
    en: "Hello, I would like to change my address.",
  },
  {
    id: "wohn",
    audio: "/audio/phrase-3.mp3",
    de: "Ich habe hier die Wohnungsgeberbestätigung.",
    ru: "Вот подтверждение от арендодателя.",
    uk: "Ось підтвердження від орендодавця.",
    ar: "هذه شهادة المؤجر.",
    en: "Here is the landlord confirmation.",
  },
  {
    id: "termin",
    audio: "/audio/phrase-4.mp3",
    de: "Wann kann ich einen Termin bekommen?",
    ru: "Когда можно записаться?",
    uk: "Коли можна записатися?",
    ar: "متى يمكنني الحصول على موعد؟",
    en: "When can I get an appointment?",
  },
  {
    id: "wiederholen",
    audio: "/audio/phrase-5.mp3",
    de: "Können Sie das bitte wiederholen?",
    ru: "Повторите, пожалуйста.",
    uk: "Повторіть, будь ласка.",
    ar: "هل يمكنك الإعادة من فضلك؟",
    en: "Could you repeat that, please?",
  },
  {
    id: "englisch",
    audio: "/audio/phrase-6.mp3",
    de: "Ich spreche wenig Deutsch. Gibt es jemanden für Englisch?",
    ru: "Я мало говорю по-немецки. Есть кто-то на английском?",
    uk: "Я мало говорю німецькою. Чи є хтось англійською?",
    ar: "أتكلم الألمانية قليلًا. هل يوجد من يتحدث الإنجليزية؟",
    en: "I speak little German. Is there someone who speaks English?",
  },
  {
    id: "aufschreiben",
    audio: "/audio/phrase-7.mp3",
    de: "Bitte schreiben Sie das für mich auf.",
    ru: "Запишите это для меня, пожалуйста.",
    uk: "Запишіть це для мене, будь ласка.",
    ar: "من فضلك اكتب ذلك لي.",
    en: "Please write that down for me.",
  },
];

export const GLOSSARY: { de: string; ru: string; uk: string; ar: string; en: string; why: L4 }[] = [
  {
    de: "Frist",
    ru: "Срок",
    uk: "Строк",
    ar: "مهلة",
    en: "Deadline",
    why: t("Bis zu diesem Tag müssen Sie antworten oder handeln.", "До этого дня нужно ответить или сделать действие.", "До цього дня треба відповісти або діяти.", "حتى هذا اليوم يجب أن ترد أو تتصرف."),
  },
  {
    de: "Termin",
    ru: "Назначенное время",
    uk: "Призначений час",
    ar: "موعد",
    en: "Appointment",
    why: t("Ein festes Datum für einen Besuch.", "Конкретные дата и время визита.", "Конкретні дата і час візиту.", "تاريخ محدد للزيارة."),
  },
  {
    de: "Anhörung",
    ru: "Запрос объяснений",
    uk: "Запит пояснень",
    ar: "طلب توضيح",
    en: "Request for a statement",
    why: t("Sie sollen antworten, bevor entschieden wird.", "Вас просят ответить до решения.", "Вас просять відповісти до рішення.", "يُطلب منك الرد قبل صدور القرار."),
  },
  {
    de: "Bescheid",
    ru: "Официальное решение",
    uk: "Офіційне рішення",
    ar: "قرار رسمي",
    en: "Official decision",
    why: t("Das Amt hat entschieden. Oft mit Rechtsbehelfsbelehrung.", "Ведомство решило. Часто есть инструкция, как оспорить.", "Установа вирішила. Часто є інструкція, як оскаржити.", "اتخذ المكتب قرارًا. غالبًا مع شرح كيفية الاعتراض."),
  },
  {
    de: "Widerspruch",
    ru: "Возражение",
    uk: "Заперечення",
    ar: "اعتراض",
    en: "Objection",
    why: t("Ihr Nein gegen einen Bescheid, meist mit kurzer Frist.", "Ваше «нет» решению, обычно с коротким сроком.", "Ваше «ні» рішенню, зазвичай із коротким строком.", "رفضك للقرار، غالبًا بمهلة قصيرة."),
  },
  {
    de: "Gebühr",
    ru: "Пошлина",
    uk: "Збір",
    ar: "رسوم",
    en: "Fee",
    why: t("Ein Betrag, den Sie zahlen sollen.", "Сумма, которую нужно заплатить.", "Сума, яку треба сплатити.", "مبلغ مطلوب دفعه."),
  },
  {
    de: "Nachweis",
    ru: "Подтверждающий документ",
    uk: "Підтвердний документ",
    ar: "إثبات",
    en: "Proof",
    why: t("Ein Papier, das etwas belegt.", "Бумага, которая что-то доказывает.", "Папір, який щось підтверджує.", "ورقة تثبت أمرًا."),
  },
];

export const UI = {
  app: t("Brandenburg Helfer", "Помощник Бранденбурга", "Помічник Бранденбургу", "مساعد براندنبورغ"),
  intro: t(
    "Schritt für Schritt durch Behörden im Land Brandenburg. Keine Rechtsberatung.",
    "Шаг за шагом по ведомствам земли Бранденбург. Это не юридическая консультация.",
    "Крок за кроком установами землі Бранденбург. Це не юридична консультація.",
    "خطوة بخطوة في دوائر ولاية براندنبورغ. هذه ليست استشارة قانونية.",
  ),
  homeStart: t(
    "Zuerst die Stadt, dann eine Aufgabe aus der Liste.",
    "Сначала город, потом задача из списка.",
    "Спочатку місто, потім задача зі списку.",
    "أولًا المدينة، ثم مهمة من القائمة.",
  ),
  tourKicker: t("Erste Schritte", "С чего начать", "З чого почати", "من أين تبدأ"),
  tourTitle: t(
    "So benutzen Sie die App",
    "Как пользоваться приложением",
    "Як користуватися застосунком",
    "كيف تستخدم التطبيق",
  ),
  tour1t: t("Sprache", "Язык", "Мова", "اللغة"),
  tour1: t(
    "Oben rechts. Die App merkt sich die Wahl auf diesem Gerät.",
    "Справа сверху. Приложение запомнит выбор на этом устройстве.",
    "Справа згори. Застосунок запам’ятає вибір на цьому пристрої.",
    "أعلى اليمين. يتذكر التطبيق اختيارك على هذا الجهاز.",
  ),
  tour2t: t("Stadt", "Город", "Місто", "المدينة"),
  tour2: t(
    "Danach suchen wir Termin und Beratung für genau diesen Ort.",
    "Потом ищем запись и консультацию именно для этого места.",
    "Потім шукаємо запис і консультацію саме для цього місця.",
    "بعدها نبحث عن الموعد والاستشارة لهذا المكان.",
  ),
  tour3t: t("Aufgabe", "Задача", "Задача", "المهمة"),
  tour3: t(
    "Eine Karte öffnen. Papier antippen, wenn Sie es schon haben. Dann die nummerierten Schritte.",
    "Откройте карточку. Нажмите документ, если он уже есть. Дальше — шаги по номерам.",
    "Відкрийте картку. Натисніть документ, якщо він уже є. Далі — кроки за номерами.",
    "افتح بطاقة. اضغط الوثيقة إذا كانت لديك. ثم اتبع الخطوات المرقمة.",
  ),
  tour4t: t("Unten drei weitere Seiten", "Внизу ещё три раздела", "Внизу ще три розділи", "في الأسفل ثلاثة أقسام"),
  tour4: t(
    "Brief: fotografieren, dann erklären wir ihn kurz. Notizen: Fristen und Fotos, nur hier. Hilfe: kostenlose Beratung.",
    "Письмо: сфотографируйте его, и мы объясним коротко. Заметки: сроки и фото, только здесь. Помощь: бесплатная консультация.",
    "Лист: слова з листа установи. Нотатки: строки і фото, лише тут. Допомога: безкоштовна консультація.",
    "رسالة: كلمات من رسالة المكتب. ملاحظاتي: المهل والصور هنا فقط. مساعدة: استشارة مجانية.",
  ),
  tourCity: t("Stadt wählen", "Выбрать город", "Обрати місто", "اختر المدينة"),
  tourSkip: t("Ich schaue mich um", "Сначала посмотрю", "Спочатку подивлюся", "سأستكشف أولًا"),
  tourClose: t("Schließen", "Закрыть", "Закрити", "إغلاق"),
  tourAgain: t("Kurzanleitung", "Как пользоваться", "Як користуватися", "كيف تستخدمه"),
  serviceTip: t(
    "Grün heißt: das Papier ist dabei. Tippen wechselt die Farbe. Danach folgen die Schritte.",
    "Зелёный значит: бумага уже с вами. Нажмите, чтобы отметить. Дальше идут шаги.",
    "Зелений означає: папір уже з вами. Натисніть, щоб позначити. Далі йдуть кроки.",
    "الأخضر يعني أن الورقة معك. اضغط للتحديد. ثم تأتي الخطوات.",
  ),
  tipOk: t("Verstanden", "Понятно", "Зрозуміло", "فهمت"),
  concern: t("Womit fangen wir an?", "С чего начнём?", "З чого почнемо?", "من أين نبدأ؟"),
  justMoved: t(
    "Ich bin neu hier oder ziehe um",
    "Я здесь впервые или переезжаю",
    "Я тут уперше або переїжджаю",
    "أنا جديد هنا أو أنتقل",
  ),
  gotLetter: t(
    "Ich habe einen Brief bekommen",
    "Мне пришло письмо",
    "Мені надійшов лист",
    "وصلني خطاب",
  ),
  otherTask: t("Etwas anderes", "Другое дело", "Інша справа", "أمر آخر"),
  whichMove: t(
    "Erste Anmeldung oder nur neue Adresse?",
    "Первая регистрация или только новый адрес?",
    "Перша реєстрація чи лише нова адреса?",
    "تسجيل أول أم عنوان جديد فقط؟",
  ),
  readLetter: t("Brief erklären", "Объяснить письмо", "Пояснити лист", "اشرح الخطاب"),
  writeLetter: t("Brief schreiben", "Написать письмо", "Написати лист", "كتابة خطاب"),
  copy: t("Text kopieren", "Скопировать текст", "Скопіювати текст", "نسخ النص"),
  copied: t("Kopiert", "Скопировано", "Скопійовано", "تم النسخ"),
  yourName: t("Ihr Name", "Ваше имя", "Ваше ім’я", "اسمك"),
  yourStreet: t("Straße und Hausnummer", "Улица и номер дома", "Вулиця і номер будинку", "الشارع ورقم المنزل"),
  fileNo: t("Aktenzeichen, falls vorhanden", "Номер дела, если есть", "Номер справи, якщо є", "رقم الملف إن وُجد"),
  extraLine: t("Kurzer Grund", "Короткая причина", "Коротка причина", "سبب قصير"),
  letterDraft: t(
    "Entwurf auf Deutsch. Namen und Datum prüfen. Keine Rechtsberatung.",
    "Черновик по-немецки. Проверьте имя и дату. Это не консультация юриста.",
    "Чернетка німецькою. Перевірте ім’я і дату. Це не консультація юриста.",
    "مسودة بالألمانية. راجع الاسم والتاريخ. هذه ليست استشارة قانونية.",
  ),
  showPhrases: t("Sätze für das Amt zeigen", "Показать фразы для ведомства", "Показати фрази для установи", "أظهر جمل المكتب"),
  hidePhrases: t("Sätze verbergen", "Скрыть фразы", "Сховати фрази", "أخفِ الجمل"),
  showWords: t("Alle Wörter zeigen", "Показать все слова", "Показати всі слова", "أظهر كل الكلمات"),
  tryLetter: t("Beispiel einsetzen", "Показать на примере", "Показати на прикладі", "اعرض مثالًا"),
  exampleLetter: t(
    "Bitte kommen Sie zum Termin. Die Frist endet am 12. Mai. Legen Sie einen Nachweis vor. Gegen den Bescheid können Sie Widerspruch einlegen. Die Gebühr beträgt 20 Euro.",
    "Bitte kommen Sie zum Termin. Die Frist endet am 12. Mai. Legen Sie einen Nachweis vor. Gegen den Bescheid können Sie Widerspruch einlegen. Die Gebühr beträgt 20 Euro.",
    "Bitte kommen Sie zum Termin. Die Frist endet am 12. Mai. Legen Sie einen Nachweis vor. Gegen den Bescheid können Sie Widerspruch einlegen. Die Gebühr beträgt 20 Euro.",
    "Bitte kommen Sie zum Termin. Die Frist endet am 12. Mai. Legen Sie einen Nachweis vor. Gegen den Bescheid können Sie Widerspruch einlegen. Die Gebühr beträgt 20 Euro.",
  ),
  services: t("Was brauchen Sie?", "Что вам нужно?", "Що вам потрібно?", "ماذا تحتاج؟"),
  city: t("Ihre Stadt", "Ваш город", "Ваше місто", "مدينتك"),
  pickCity: t(
    "Stadt, PLZ oder Name in Ihrer Sprache",
    "Город, индекс или название на своём языке",
    "Місто, індекс або назва своєю мовою",
    "المدينة أو الرمز أو الاسم بلغتك",
  ),
  empty: t("Nichts gefunden", "Ничего не найдено", "Нічого не знайдено", "لا توجد نتائج"),
  change: t("Andere Stadt", "Другой город", "Інше місто", "مدينة أخرى"),
  have: t("Habe ich", "Есть", "Є", "لدي"),
  need: t("Brauche ich", "Нужно", "Потрібно", "مطلوب"),
  where: t("So bekommen Sie es", "Где взять", "Де взяти", "كيف تحصل عليه"),
  ready: t("Unterlagen beisammen", "Документы собраны", "Документи зібрані", "الوثائق جاهزة"),
  readyText: t("Nehmen Sie die Originale mit.", "Возьмите оригиналы с собой.", "Візьміть оригінали з собою.", "أحضر الأصول معك."),
  missing: t("Noch offen", "Ещё нужно собрать", "Ще треба зібрати", "ما زال ناقصًا"),
  book: t("Termin suchen", "Искать запись", "Шукати запис", "ابحث عن موعد"),
  site: t("Website der Stadt", "Сайт города", "Сайт міста", "موقع المدينة"),
  listen: t("Vorlesen", "Послушать", "Послухати", "استماع"),
  phrases: t("Sätze auf Deutsch", "Фразы по-немецки", "Фрази німецькою", "جمل بالألمانية"),
  letter: t("Brief", "Письмо", "Лист", "رسالة"),
  letterTitle: t("Brief vom Amt erklären", "Объяснить письмо", "Пояснити лист", "اشرح الخطاب"),
  letterHelp: t(
    "Fotografieren Sie den Brief oder wählen Sie ein Foto aus der Galerie oder aus Dateien. Der Text wird auf Ihrem Gerät gelesen, wichtige Wörter werden markiert. Wenn möglich, kommt danach eine kurze Erklärung. Das ist keine Rechtsberatung.",
    "Сфотографируйте письмо или выберите фото из галереи или из файлов. Текст прочитается на вашем устройстве, важные слова подсветятся. Если получится, добавим короткий пересказ. Это не консультация юриста.",
    "Сфотографуйте лист або виберіть фото з галереї чи з файлів. Текст прочитається на вашому пристрої, важливі слова підсвітяться. Якщо вийде, додамо короткий переказ. Це не консультація юриста.",
    "صوّر الخطاب أو اختر صورة من المعرض أو من الملفات. يُقرأ النص على جهازك وتُعلَّم الكلمات المهمة. وإذا أمكن نضيف شرحًا قصيرًا. هذه ليست استشارة قانونية.",
  ),
  photoLetter: t("Brief fotografieren", "Сфотографировать письмо", "Сфотографувати лист", "صوّر الخطاب"),
  photoPick: t("Aus Galerie oder Dateien", "Из галереи или файлов", "З галереї або файлів", "من المعرض أو الملفات"),
  reading: t(
    "Text wird vom Foto gelesen …",
    "Читаем текст с фото…",
    "Читаємо текст із фото…",
    "نقرأ النص من الصورة…",
  ),
  explaining: t("Wir erklären kurz …", "Объясняем коротко…", "Пояснюємо коротко…", "نشرح باختصار…"),
  photoOnce: t(
    "Der Text wird auf Ihrem Gerät gelesen. Das Foto wird nur gesendet, wenn die kurze Erklärung verfügbar ist, und nicht gespeichert.",
    "Текст читается на вашем устройстве. Фото отправляется только если короткий пересказ доступен, и не сохраняется.",
    "Текст читається на вашому пристрої. Фото надсилається лише якщо короткий переказ доступний, і не зберігається.",
    "يُقرأ النص على جهازك. تُرسل الصورة فقط إذا كان الشرح القصير متاحًا ولا تُحفظ.",
  ),
  explainOff: t(
    "Der kurze Nachsatz ist gerade nicht erreichbar. Der Text steht unten, wichtige Wörter sind markiert.",
    "Короткий пересказ сейчас недоступен. Текст уже ниже, важные слова подсвечены.",
    "Короткий переказ зараз недоступний. Текст уже нижче, важливі слова підсвічені.",
    "الشرح القصير غير متاح الآن. النص في الأسفل والكلمات المهمة معلَّمة.",
  ),
  explainFail: t(
    "Das Foto war nicht lesbar. Bitte näher und bei Licht noch einmal fotografieren.",
    "Фото не удалось прочитать. Снимите ближе и при свете ещё раз.",
    "Фото не вдалося прочитати. Зніміть ближче і при світлі ще раз.",
    "تعذرت قراءة الصورة. صوّر من أقرب وفي الضوء مرة أخرى.",
  ),
  placeholder: t("Text des Briefes hier einfügen", "Вставьте текст письма", "Вставте текст листа", "الصق نص الرسالة هنا"),
  found: t("Gefundene Wörter", "Найденные слова", "Знайдені слова", "كلمات وُجدت"),
  none: t("Keine der wichtigen Wörter gefunden. Eine Frist bitte trotzdem prüfen.", "Таких слов в тексте нет. Срок всё же стоит проверить.", "Таких слів у тексті немає. Строк усе ж варто перевірити.", "لا توجد هذه الكلمات في النص. يُستحسن مراجعة المهلة."),
  mail: t("In E-Mail öffnen", "Открыть в почте", "Відкрити в пошті", "فتح في البريد"),
  words: t("Wichtige Wörter", "Важные слова", "Важливі слова", "كلمات مهمة"),
  warn: t(
    "Erklärung, keine Rechtsberatung. Bei wichtigen Briefen zur Migrationsberatung.",
    "Это объяснение, не консультация юриста. Важные письма — в Migrationsberatung.",
    "Це пояснення, не консультація юриста. Важливі листи — до Migrationsberatung.",
    "هذا شرح وليس استشارة قانونية. للرسائل المهمة توجه إلى استشارة الهجرة.",
  ),
  notes: t("Meine Notizen", "Мои заметки", "Мої нотатки", "ملاحظاتي"),
  notesHelp: t(
    "Hier Fristen, Aktenzeichen und Fotos von Papieren. Bleibt nur auf diesem Gerät.",
    "Сюда сроки, номера дел и фото бумаг. Только на этом устройстве.",
    "Сюди строки, номери справ і фото паперів. Лише на цьому пристрої.",
    "هنا المهل وأرقام الملفات وصور الأوراق. تبقى على هذا الجهاز فقط.",
  ),
  noteTitle: t("Überschrift", "Заголовок", "Заголовок", "عنوان"),
  noteBody: t("Notiz", "Заметка", "Нотатка", "ملاحظة"),
  add: t("Speichern", "Сохранить", "Зберегти", "حفظ"),
  photoAdd: t("Foto hinzufügen", "Добавить фото", "Додати фото", "إضافة صورة"),
  photoBig: t("Foto ist zu groß (max. 400 KB).", "Фото слишком большое (макс. 400 КБ).", "Фото завелике (макс. 400 КБ).", "الصورة كبيرة جدًا (400 ك.ب كحد أقصى)."),
  del: t("Löschen", "Удалить", "Видалити", "حذف"),
  help: t("Hilfe", "Помощь", "Допомога", "مساعدة"),
  helpText: t(
    "Kostenlose Migrationsberatung: Caritas, Diakonie, AWO und andere. Suchen Sie mit Ihrer Stadt.",
    "Бесплатная Migrationsberatung: Caritas, Diakonie, AWO и другие. Ищите со своим городом.",
    "Безкоштовна Migrationsberatung: Caritas, Diakonie, AWO та інші. Шукайте зі своїм містом.",
    "استشارة هجرة مجانية: Caritas وDiakonie وAWO وغيرها. ابحث مع اسم مدينتك.",
  ),
  advice: t("Beratung suchen", "Искать консультацию", "Шукати консультацію", "ابحث عن استشارة"),
  move: t("Einzugsdatum", "Дата переезда", "Дата переїзду", "تاريخ الانتقال"),
  remind: t("Frist 14 Tage", "Срок 14 дней", "Строк 14 днів", "مهلة 14 يومًا"),
  remindPhone: t(
    "In den Kalender. Das Telefon erinnert 2 Tage vorher, auch wenn die App zu ist.",
    "В календарь. Телефон напомнит за 2 дня, даже если приложение закрыто.",
    "У календар. Телефон нагадає за 2 дні, навіть якщо застосунок закритий.",
    "إلى التقويم. يذكّرك الهاتف قبل يومين حتى لو كان التطبيق مغلقًا.",
  ),
  counterTitle: t("Am Schalter", "У окна", "Біля вікна", "عند الشباك"),
  formWohn: t(
    "Formular für den Vermieter (Potsdam)",
    "Бланк для арендодателя (Потсдам)",
    "Бланк для орендодавця (Потсдам)",
    "نموذج المؤجر (بوتسدام)",
  ),
  formWohnFind: t(
    "Formular der Stadt suchen",
    "Найти бланк города",
    "Знайти бланк міста",
    "ابحث عن نموذج المدينة",
  ),
  formKg: t("Antrag Kindergeld (KG1)", "Заявление Kindergeld (KG1)", "Заява Kindergeld (KG1)", "طلب Kindergeld (KG1)"),
  formKgChild: t("Anlage Kind", "Приложение на ребёнка", "Додаток на дитину", "ملحق الطفل"),
  formKgOnline: t("Online beantragen", "Подать онлайн", "Подати онлайн", "تقديم عبر الإنترنت"),
  notesAccount: t(
    "Mit Konto erscheinen Notizen und Fotos auch auf einem anderen Telefon.",
    "С аккаунтом заметки и фото появятся и на другом телефоне.",
    "З обліковим записом нотатки і фото з’являться і на іншому телефоні.",
    "مع الحساب تظهر الملاحظات والصور على هاتف آخر أيضًا.",
  ),
  notesSynced: t(
    "Dieses Konto speichert Notizen für Ihre anderen Geräte.",
    "Этот аккаунт хранит заметки для других ваших устройств.",
    "Цей обліковий запис зберігає нотатки для інших ваших пристроїв.",
    "هذا الحساب يحفظ الملاحظات لأجهزتك الأخرى.",
  ),
  daysLeft: t("Tage bis zum Stichtag", "дней до даты", "днів до дати", "أيام حتى الموعد"),
  late: t("Der übliche Zeitraum ist vorbei. Trotzdem zum Amt.", "Обычный срок прошёл. Всё равно идите в ведомство.", "Звичайний строк минув. Все одно йдіть до установи.", "انتهت المدة المعتادة. اذهب إلى المكتب رغم ذلك."),
  today: t("Heute ist der Stichtag.", "Сегодня контрольная дата.", "Сьогодні контрольна дата.", "اليوم هو الموعد."),
  size: t("Schrift", "Шрифт", "Шрифт", "الخط"),
  theme: t("Darstellung", "Вид", "Вигляд", "المظهر"),
  light: t("Hell", "Светлая", "Світла", "فاتح"),
  dark: t("Dunkel", "Тёмная", "Темна", "داكن"),
  contrast: t("Kontrast", "Контраст", "Контраст", "تباين"),
  home: t("Start", "Старт", "Старт", "البداية"),
  back: t("Zurück", "Назад", "Назад", "رجوع"),
  frameNote: t(
    "Öffnet die bestehende Website in Ihrem Browser.",
    "Открывает существующий сайт в вашем браузере.",
    "Відкриває наявний сайт у вашому браузері.",
    "يفتح الموقع الموجود في متصفحك.",
  ),
  account: t("Konto", "Аккаунт", "Обліковий запис", "الحساب"),
  privacy: t("Datenschutz", "Конфиденциальность", "Конфіденційність", "الخصوصية"),
  terms: t("Nutzungsbedingungen", "Пользовательское соглашение", "Угода користувача", "شروط الاستخدام"),
  imprint: t("Impressum", "Выходные данные", "Вихідні дані", "بيانات الناشر"),
  cookies: t("Cookies", "Файлы cookie", "Файли cookie", "ملفات تعريف الارتباط"),
  unverified: t(
    "Telefon und genaue Adresse stehen auf der Stadtseite. Wir erfinden sie nicht.",
    "Телефон и точный адрес — на сайте города. Мы их не выдумываем.",
    "Телефон і точна адреса — на сайті міста. Ми їх не вигадуємо.",
    "الهاتف والعنوان الدقيق على موقع المدينة. نحن لا نخترعهما.",
  ),
  kreis: t("Landkreis", "Район", "Район", "المحافظة"),
  all: t("Alle Kreise", "Все районы", "Усі райони", "كل المحافظات"),
  count: t("Orte", "населённых пунктов", "населених пунктів", "أماكن"),
  clear: t("Fortschritt der Liste löschen", "Сбросить отметки", "Скинути позначки", "مسح علامات القائمة"),
  noNotes: t(
    "Noch nichts. Zum Beispiel: „Jobcenter, Frist 3. Juni“.",
    "Пока пусто. Например: «Jobcenter, срок 3 июня».",
    "Поки порожньо. Наприклад: «Jobcenter, строк 3 червня».",
    "لا شيء بعد. مثال: «مركز العمل، المهلة 3 يونيو».",
  ),
  disclaimer: t(
    "Texte in anderen Sprachen sind Hilfen, keine amtliche Übersetzung.",
    "Тексты на других языках — подсказка, не официальный перевод.",
    "Тексти іншими мовами — підказка, не офіційний переклад.",
    "النصوص باللغات الأخرى مساعدة وليست ترجمة رسمية.",
  ),
};
