import type { Lang } from "@/data/content";

export type LegalSlug = "datenschutz" | "nutzung" | "impressum";

type Section = { h: string; body: string };

const copy = (de: string, en: string, ru: string, uk: string, ar: string): Record<Lang, string> => ({
  de,
  en,
  ru,
  uk,
  ar,
});

export const LEGAL_UI = {
  cookieTitle: copy(
    "Cookies und Speicher",
    "Cookies and storage",
    "Файлы cookie и память",
    "Файли cookie і пам’ять",
    "ملفات تعريف الارتباط والتخزين",
  ),
  cookieBody: copy(
    "Auf diesem Gerät speichern wir Sprache, Stadt, Listen und Notizen. Ein Sitzungs-Cookie gibt es nur, wenn Sie ein Konto anlegen. Werbe-Cookies setzen wir nicht. Beide Tasten lassen nur diese notwendigen Daten zu.",
    "On this device we store language, town, lists and notes. A session cookie exists only if you create an account. We do not set advertising cookies. Both buttons keep only this necessary data.",
    "На этом устройстве мы храним язык, город, списки и заметки. Сессионный cookie появляется только если вы создаёте аккаунт. Рекламных cookie нет. Обе кнопки оставляют только эти необходимые данные.",
    "На цьому пристрої ми зберігаємо мову, місто, списки й нотатки. Сесійний cookie з’являється лише якщо ви створюєте обліковий запис. Рекламних cookie немає. Обидві кнопки лишають лише ці необхідні дані.",
    "على هذا الجهاز نحفظ اللغة والمدينة والقوائم والملاحظات. ملف جلسة يظهر فقط إذا أنشأت حسابًا. لا نضع ملفات إعلانية. الزران يُبقيان هذه البيانات الضرورية فقط.",
  ),
  necessary: copy(
    "Nur notwendige",
    "Necessary only",
    "Только необходимые",
    "Лише необхідні",
    "الضروري فقط",
  ),
  understood: copy("Verstanden", "Understood", "Понятно", "Зрозуміло", "فهمت"),
  signIn: copy("Anmelden", "Sign in", "Войти", "Увійти", "تسجيل الدخول"),
  signUp: copy("Registrieren", "Create account", "Регистрация", "Реєстрація", "إنشاء حساب"),
  email: copy("E-Mail", "Email", "Эл. почта", "Ел. пошта", "البريد"),
  password: copy("Passwort", "Password", "Пароль", "Пароль", "كلمة المرور"),
  name: copy("Name", "Name", "Имя", "Ім’я", "الاسم"),
  with: copy("Weiter mit", "Continue with", "Продолжить через", "Продовжити через", "المتابعة عبر"),
  orEmail: copy("oder mit E-Mail", "or with email", "или по почте", "або поштою", "أو بالبريد"),
  needTerms: copy(
    "Bitte die Nutzungsbedingungen akzeptieren. Das Feld darf nicht vorausgewählt sein.",
    "Please accept the terms. The box must not be pre-ticked.",
    "Примите пользовательское соглашение. Галочка не стоит заранее.",
    "Прийміть угоду користувача. Позначка не стоїть заздалегідь.",
    "يرجى قبول شروط الاستخدام. لا يكون المربع محددًا مسبقًا.",
  ),
  accept: copy(
    "Ich akzeptiere die Nutzungsbedingungen und habe den Datenschutz gelesen.",
    "I accept the terms of use and have read the privacy notice.",
    "Я принимаю пользовательское соглашение и прочитал политику конфиденциальности.",
    "Я приймаю угоду користувача і прочитав політику конфіденційності.",
    "أقبل شروط الاستخدام واطّلعت على بيان الخصوصية.",
  ),
  methods: copy(
    "Konto mit Google, X oder E-Mail und Passwort. Die Listen gehen auch ohne Konto.",
    "Account with Google, X, or email and password. The lists also work without an account.",
    "Аккаунт через Google, X или почту и пароль. Списки работают и без аккаунта.",
    "Обліковий запис через Google, X або пошту й пароль. Списки працюють і без облікового запису.",
    "حساب عبر Google أو X أو البريد وكلمة المرور. القوائم تعمل أيضًا بلا حساب.",
  ),
  passwordHint: copy(
    "Mindestens 8 Zeichen.",
    "At least 8 characters.",
    "Не меньше 8 символов.",
    "Щонайменше 8 символів.",
    "8 أحرف على الأقل.",
  ),
  haveAccount: copy("Ich habe schon ein Konto", "I already have an account", "У меня уже есть аккаунт", "У мене вже є обліковий запис", "لدي حساب"),
  newAccount: copy("Neues Konto", "New account", "Новый аккаунт", "Новий обліковий запис", "حساب جديد"),
  authOff: copy(
    "Die Anmeldung ist in dieser Sitzung noch nicht aktiv.",
    "Sign-in is not active in this session yet.",
    "Вход в этом сеансе ещё не включён.",
    "Вхід у цьому сеансі ще не ввімкнено.",
    "تسجيل الدخول غير مفعّل في هذه الجلسة بعد.",
  ),
  backHome: copy("Zur App", "Back to the app", "К приложению", "До застосунку", "إلى التطبيق"),
};

const privacy: Record<Lang, Section[]> = {
  de: [
    {
      h: "Wer ist verantwortlich?",
      body: "Brandenburg Helfer ist eine private, nicht amtliche Orientierung. Die Anwendung ist keine Behörde und kein Angebot des Landes Brandenburg. Name und ladungsfähige Anschrift der verantwortlichen Person liegen hier nicht vor und werden nicht erfunden. Sobald eine natürliche Person die Anwendung veröffentlicht, muss sie diese Angaben im Impressum ergänzen.",
    },
    {
      h: "Welche Daten?",
      body: "Auf Ihrem Gerät, im lokalen Speicher: Sprache, Schrift, Stadt, abgehakte Punkte, Einzugsdatum und Notizen einschließlich Fotos, die Sie selbst hinzufügen. Diese Daten verlassen das Gerät nicht durch uns. Der Text eines fotografierten Briefes wird auf Ihrem Gerät gelesen. Das Foto wird nur gesendet, wenn Sie die kurze Erklärung nutzen, und wird nicht gespeichert.\n\nWenn Sie ein Konto anlegen: Name, E-Mail-Adresse und ein Passwort, das nur als Prüfwert gespeichert wird, sowie ein notwendiges Sitzungs-Cookie. Wählen Sie Google oder X, erhalten wir von diesem Anbieter den Namen und die E-Mail-Adresse, die der Anbieter für die Anmeldung freigibt.",
    },
    {
      h: "Warum und auf welcher Grundlage?",
      body: "Der lokale Speicher dient dazu, dass Ihre Liste nach dem Schließen noch da ist (Art. 6 Abs. 1 lit. f DSGVO, berechtigtes Interesse an einer benutzbaren Hilfe; Sie können ihn im Browser löschen).\n\nDas Konto dient der Anmeldung, die Sie selbst starten (Art. 6 Abs. 1 lit. b DSGVO). Google und X nur, wenn Sie den jeweiligen Button drücken (Art. 6 Abs. 1 lit. a DSGVO). Es gibt keine Werbung und keine Weitergabe zu Werbezwecken.",
    },
    {
      h: "Cookies",
      body: "Notwendig: ein Sitzungs-Cookie nur nach der Anmeldung, damit das Konto erkannt wird. Dazu der lokale Speicher für Ihre Einstellungen und die von Ihnen gewählte Cookie-Auswahl. Nicht verwendet: Statistik-, Marketing- oder Tracking-Cookies Dritter. Die Auswahl „Nur notwendige“ und „Verstanden“ bewirken deshalb dasselbe.",
    },
    {
      h: "Empfänger",
      body: "Der Betreiber der Website, auf der die Anwendung läuft, verarbeitet die Verbindung technisch. Google oder X nur im Moment der von Ihnen gewählten Anmeldung. Behörden- und Beratungsseiten öffnen sich in Ihrem Browser; dort gilt deren eigene Datenschutzerklärung, nicht diese.",
    },
    {
      h: "Dauer und Ihre Rechte",
      body: "Lokale Daten bleiben, bis Sie sie in der Anwendung oder im Browser löschen. Kontodaten bleiben, bis das Konto gelöscht wird.\n\nSie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch sowie das Recht, eine Einwilligung zu widerrufen. Beschwerde: Die Landesbeauftragte für den Datenschutz und für das Recht auf Informationszugang Brandenburg, https://www.lda.brandenburg.de/ . Es gibt keine automatisierte Entscheidung mit Rechtswirkung.",
    },
  ],
  en: [
    {
      h: "Who is responsible?",
      body: "Brandenburg Helfer is a private, unofficial guide. It is not an authority and not a service of the state of Brandenburg. The name and service address of the responsible person are not held here and are not invented. Whoever publishes the app must add those details to the legal notice.",
    },
    {
      h: "Which data?",
      body: "On your device, in local storage: language, text size, town, ticked items, move-in date and notes, including photos you add. We do not send that data off the device. The text of a photographed letter is read on your device. The photo is sent only when you use the short explanation, and it is not saved.\n\nIf you create an account: name, email and a password stored only as a check value, plus a necessary session cookie. If you choose Google or X, we receive the name and email that provider releases for sign-in.",
    },
    {
      h: "Why, and on what basis?",
      body: "Local storage keeps your list after you close the app (GDPR Art. 6 (1) (f)). You can delete it in the browser.\n\nThe account exists because you start sign-in (Art. 6 (1) (b)). Google and X are used only when you press that button (Art. 6 (1) (a)). There is no advertising and no sale of data.",
    },
    {
      h: "Cookies",
      body: "Necessary: a session cookie only after sign-in, so the account is recognised, plus local storage for settings and your cookie choice. Not used: statistics, marketing or third-party tracking cookies. “Necessary only” and “Understood” therefore do the same thing.",
    },
    {
      h: "Recipients",
      body: "The host of the website processes the connection technically. Google or X only at the moment you choose that sign-in. Office and advice sites open in your browser under their own privacy notices.",
    },
    {
      h: "How long, and your rights",
      body: "Local data stays until you delete it in the app or the browser. Account data stays until the account is deleted.\n\nYou can ask for access, correction, deletion, restriction, portability and objection, and you can withdraw consent. Complaint: the Brandenburg state data protection officer, https://www.lda.brandenburg.de/ . There is no automated decision with legal effect.",
    },
  ],
  ru: [
    {
      h: "Кто отвечает?",
      body: "Brandenburg Helfer — частная неофициальная подсказка. Это не ведомство и не служба земли Бранденбург. Имя и адрес ответственного лица здесь нет, и мы их не выдумываем. Кто публикует приложение, должен вписать эти данные в выходные сведения.",
    },
    {
      h: "Какие данные?",
      body: "На вашем устройстве: язык, размер шрифта, город, отметки, дата переезда и заметки, включая фото, которые вы добавляете. Мы не отправляем это с устройства. Текст сфотографированного письма читается на вашем устройстве. Фото отправляется только если вы пользуетесь коротким пересказом, и не сохраняется.\n\nЕсли вы создаёте аккаунт: имя, почта и пароль только в виде проверочного значения, плюс необходимый сессионный cookie. Если вы выбираете Google или X, мы получаем имя и почту, которые сервис отдаёт для входа.",
    },
    {
      h: "Зачем и на каком основании?",
      body: "Локальная память нужна, чтобы список оставался после закрытия (ст. 6 (1) (f) GDPR). Её можно стереть в браузере.\n\nАккаунт создаётся, потому что вход начинаете вы (ст. 6 (1) (b)). Google и X — только если вы нажимаете эту кнопку (ст. 6 (1) (a)). Рекламы и продажи данных нет.",
    },
    {
      h: "Файлы cookie",
      body: "Необходимые: сессионный cookie только после входа и локальная память для настроек и вашего выбора. Статистических, рекламных и сторонних следящих cookie нет. Поэтому «Только необходимые» и «Понятно» делают одно и то же.",
    },
    {
      h: "Кому передаётся?",
      body: "Хостинг сайта технически обрабатывает соединение. Google или X — только в момент выбранного вами входа. Сайты ведомств и консультаций открываются в вашем браузере по их собственным правилам.",
    },
    {
      h: "Срок и ваши права",
      body: "Локальные данные лежат, пока вы их не удалите. Данные аккаунта — пока аккаунт не удалён.\n\nВы можете запросить доступ, исправление, удаление, ограничение, перенос и возражение, а также отозвать согласие. Жалоба: уполномоченная по защите данных земли Бранденбург, https://www.lda.brandenburg.de/ . Автоматических решений с правовыми последствиями нет.",
    },
  ],
  uk: [
    {
      h: "Хто відповідає?",
      body: "Brandenburg Helfer — приватна неофіційна підказка. Це не установа і не служба землі Бранденбург. Імені та адреси відповідальної особи тут немає, і ми їх не вигадуємо. Хто публікує застосунок, має додати ці дані у вихідні відомості.",
    },
    {
      h: "Які дані?",
      body: "На вашому пристрої: мова, розмір шрифту, місто, позначки, дата переїзду й нотатки, включно з фото, які ви додаєте. Ми не надсилаємо це з пристрою. Текст сфотографованого листа читається на вашому пристрої. Фото надсилається лише якщо ви користуєтесь коротким переказом, і не зберігається.\n\nЯкщо ви створюєте обліковий запис: ім’я, пошта і пароль лише як перевіркове значення, плюс необхідний сесійний cookie. Якщо ви обираєте Google або X, ми отримуємо ім’я і пошту, які сервіс віддає для входу.",
    },
    {
      h: "Навіщо і на якій підставі?",
      body: "Локальна пам’ять потрібна, щоб список лишався після закриття (ст. 6 (1) (f) GDPR). Її можна стерти в браузері.\n\nОбліковий запис з’являється, бо вхід починаєте ви (ст. 6 (1) (b)). Google і X — лише якщо ви натискаєте цю кнопку (ст. 6 (1) (a)). Реклами і продажу даних немає.",
    },
    {
      h: "Файли cookie",
      body: "Необхідні: сесійний cookie лише після входу і локальна пам’ять для налаштувань та вашого вибору. Статистичних, рекламних і сторонніх стежних cookie немає. Тому «Лише необхідні» і «Зрозуміло» роблять одне й те саме.",
    },
    {
      h: "Кому передається?",
      body: "Хостинг сайту технічно обробляє з’єднання. Google або X — лише в момент обраного вами входу. Сайти установ і консультацій відкриваються у вашому браузері за їхніми правилами.",
    },
    {
      h: "Строк і ваші права",
      body: "Локальні дані лежать, доки ви їх не видалите. Дані облікового запису — доки його не видалено.\n\nВи можете вимагати доступ, виправлення, видалення, обмеження, перенесення і заперечення, а також відкликати згоду. Скарга: уповноважена із захисту даних землі Бранденбург, https://www.lda.brandenburg.de/ . Автоматичних рішень із правовими наслідками немає.",
    },
  ],
  ar: [
    {
      h: "من المسؤول؟",
      body: "Brandenburg Helfer دليل خاص وغير رسمي. ليس جهة حكومية ولا خدمة لولاية براندنبورغ. اسم المسؤول وعنوانه غير موجودين هنا ولا نخترعهما. من ينشر التطبيق يضيف هذه البيانات في صفحة الناشر.",
    },
    {
      h: "أي بيانات؟",
      body: "على جهازك: اللغة وحجم الخط والمدينة والعلامات وتاريخ الانتقال والملاحظات بما فيها الصور التي تضيفها. لا نرسل ذلك خارج الجهاز. نص الخطاب المصوَّر يُقرأ على جهازك. تُرسل الصورة فقط عند استخدام الشرح القصير ولا تُحفظ.\n\nإذا أنشأت حسابًا: الاسم والبريد وكلمة مرور محفوظة كقيمة تحقق فقط، مع ملف جلسة ضروري. إذا اخترت Google أو X نحصل على الاسم والبريد اللذين تتيحهما الخدمة للدخول.",
    },
    {
      h: "لماذا وعلى أي أساس؟",
      body: "التخزين المحلي يُبقي قائمتك بعد الإغلاق (المادة 6 (1) (و) من اللائحة الأوروبية). يمكنك حذفه من المتصفح.\n\nالحساب موجود لأنك تبدأ الدخول (المادة 6 (1) (ب)). Google وX فقط إذا ضغطت الزر (المادة 6 (1) (أ)). لا إعلانات ولا بيع للبيانات.",
    },
    {
      h: "ملفات تعريف الارتباط",
      body: "الضروري: ملف جلسة فقط بعد الدخول، وتخزين محلي للإعدادات ولاختيارك. لا ملفات إحصاء أو إعلان أو تتبع من طرف ثالث. لذلك «الضروري فقط» و«فهمت» يفعلان الشيء نفسه.",
    },
    {
      h: "من يستلم البيانات؟",
      body: "مستضيف الموقع يعالج الاتصال تقنيًا. Google أو X فقط لحظة الدخول الذي تختاره. مواقع المكاتب والاستشارة تفتح في متصفحك وفق بياناتها هي.",
    },
    {
      h: "المدة وحقوقك",
      body: "البيانات المحلية تبقى حتى تحذفها. بيانات الحساب تبقى حتى حذف الحساب.\n\nلك حق الاطلاع والتصحيح والحذف والتقييد والنقل والاعتراض وسحب الموافقة. الشكوى: مفوضة حماية البيانات في براندنبورغ، https://www.lda.brandenburg.de/ . لا قرار آلي ذا أثر قانوني.",
    },
  ],
};

const terms: Record<Lang, Section[]> = {
  de: [
    {
      h: "Was diese Anwendung ist",
      body: "Brandenburg Helfer erklärt Behördengänge in einfacher Sprache. Das ist keine Rechtsberatung, keine amtliche Auskunft und kein Ersatz für das Schreiben einer Behörde. Fristen, Formulare und Adressen prüfen Sie auf der Seite, die sich in Ihrem Browser öffnet.",
    },
    {
      h: "Konto",
      body: "Ein Konto ist freiwillig. Sie können die Listen ohne Konto nutzen; sie bleiben dann nur auf diesem Gerät. Für ein Konto akzeptieren Sie diese Bedingungen in einem eigenen Feld, das nicht vorausgewählt ist. Die Anmeldung läuft über Google, X oder E-Mail und Passwort.",
    },
    {
      h: "Ihre Inhalte",
      body: "Notizen und Fotos geben Sie selbst ein. Stellen Sie keine Daten anderer Personen ein, ohne dass Sie das dürfen. Wir lesen Ihre Notizen nicht mit.",
    },
    {
      h: "Links",
      body: "Buttons öffnen bestehende Websites der Städte, des Landes Brandenburg, des Bundes oder der Beratungsstellen in Ihrem Browser. Für deren Inhalt sind diese Stellen verantwortlich.",
    },
    {
      h: "Haftung",
      body: "Die Texte sind eine Hilfe. Für Vollständigkeit und aktuelle Geltung gibt es keine Gewähr. Schäden aus der Nutzung sind ausgeschlossen, soweit das Gesetz das zulässt. Das gilt nicht bei Vorsatz, grober Fahrlässigkeit oder Verletzung von Leben, Körper oder Gesundheit.",
    },
    {
      h: "Recht und Streit",
      body: "Es gilt das Recht der Bundesrepublik Deutschland, zwingende Verbraucherrechte an Ihrem Wohnsitz bleiben. Wir sind nicht verpflichtet und nicht bereit, an einem Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.",
    },
  ],
  en: [
    {
      h: "What this app is",
      body: "Brandenburg Helfer explains office visits in plain language. It is not legal advice, not an official answer and not a substitute for a letter from an authority. Check deadlines, forms and addresses on the site that opens in your browser.",
    },
    {
      h: "Account",
      body: "An account is optional. You can use the lists without one; they then stay only on this device. Creating an account requires accepting these terms in a box that is not pre-ticked. Sign-in is Google, X, or email and password.",
    },
    {
      h: "Your content",
      body: "You type notes and photos yourself. Do not store other people’s data unless you are allowed to. We do not read your notes.",
    },
    {
      h: "Links",
      body: "Buttons open existing websites of towns, the state of Brandenburg, the federal government or advice centres in your browser. Those organisations are responsible for their pages.",
    },
    {
      h: "Liability",
      body: "The texts are a help. There is no warranty that they are complete or current. Liability for use is excluded as far as the law allows. That does not apply to intent, gross negligence, or injury to life, body or health.",
    },
    {
      h: "Law and disputes",
      body: "The law of the Federal Republic of Germany applies. Mandatory consumer rights at your home stay in place. We are not obliged and not willing to take part in a consumer arbitration procedure.",
    },
  ],
  ru: [
    {
      h: "Что это за приложение",
      body: "Brandenburg Helfer объясняет походы в ведомства простым языком. Это не юридическая консультация, не официальный ответ и не замена письму ведомства. Сроки, бланки и адреса проверяйте на сайте, который откроется в браузере.",
    },
    {
      h: "Аккаунт",
      body: "Аккаунт необязателен. Списки можно вести без него: тогда они остаются только на этом устройстве. Для аккаунта нужно принять эти условия в отдельном поле, которое не отмечено заранее. Вход — через Google, X или почту и пароль.",
    },
    {
      h: "Ваши записи",
      body: "Заметки и фото вводите вы. Не сохраняйте данные других людей, если вам это не разрешено. Мы не читаем ваши заметки.",
    },
    {
      h: "Ссылки",
      body: "Кнопки открывают существующие сайты городов, земли Бранденбург, федерации или консультаций в вашем браузере. За их страницы отвечают эти организации.",
    },
    {
      h: "Ответственность",
      body: "Тексты — помощь. Полноту и актуальность мы не гарантируем. Ущерб от использования исключается, насколько это позволяет закон. Это не касается умысла, грубой неосторожности и вреда жизни, телу или здоровью.",
    },
    {
      h: "Право и споры",
      body: "Действует право Федеративной Республики Германия. Обязательные права потребителя по месту жительства сохраняются. Мы не обязаны и не готовы участвовать в процедуре потребительского примирения.",
    },
  ],
  uk: [
    {
      h: "Що це за застосунок",
      body: "Brandenburg Helfer пояснює візити до установ простою мовою. Це не юридична консультація, не офіційна відповідь і не заміна листу установи. Строки, бланки й адреси перевіряйте на сайті, який відкриється в браузері.",
    },
    {
      h: "Обліковий запис",
      body: "Обліковий запис необов’язковий. Списки можна вести без нього: тоді вони лишаються лише на цьому пристрої. Для облікового запису треба прийняти ці умови в окремому полі, яке не позначене заздалегідь. Вхід — через Google, X або пошту й пароль.",
    },
    {
      h: "Ваші записи",
      body: "Нотатки і фото вводите ви. Не зберігайте дані інших людей, якщо вам це не дозволено. Ми не читаємо ваші нотатки.",
    },
    {
      h: "Посилання",
      body: "Кнопки відкривають наявні сайти міст, землі Бранденбург, федерації або консультацій у вашому браузері. За їхні сторінки відповідають ці організації.",
    },
    {
      h: "Відповідальність",
      body: "Тексти — допомога. Повноту й актуальність ми не гарантуємо. Шкода від використання виключається, наскільки це дозволяє закон. Це не стосується умислу, грубої необережності і шкоди життю, тілу чи здоров’ю.",
    },
    {
      h: "Право і спори",
      body: "Діє право Федеративної Республіки Німеччина. Обов’язкові права споживача за місцем проживання зберігаються. Ми не зобов’язані і не готові брати участь у процедурі споживчого примирення.",
    },
  ],
  ar: [
    {
      h: "ما هذا التطبيق",
      body: "Brandenburg Helfer يشرح زيارات المكاتب بلغة بسيطة. ليس استشارة قانونية ولا جوابًا رسميًا ولا بديلًا عن رسالة الجهة. راجع المهل والنماذج والعناوين في الموقع الذي يفتح في متصفحك.",
    },
    {
      h: "الحساب",
      body: "الحساب اختياري. يمكنك استخدام القوائم بدونه وتبقى عندئذ على هذا الجهاز فقط. لإنشاء حساب تقبل هذه الشروط في مربع غير محدد مسبقًا. الدخول عبر Google أو X أو البريد وكلمة المرور.",
    },
    {
      h: "محتواك",
      body: "الملاحظات والصور تدخلها أنت. لا تحفظ بيانات أشخاص آخرين إلا إذا كان ذلك مسموحًا لك. نحن لا نقرأ ملاحظاتك.",
    },
    {
      h: "الروابط",
      body: "الأزرار تفتح مواقع موجودة للمدن أو ولاية براندنبورغ أو الاتحاد أو جهات الاستشارة في متصفحك. تلك الجهات مسؤولة عن صفحاتها.",
    },
    {
      h: "المسؤولية",
      body: "النصوص مساعدة. لا ضمان للاكتمال أو الحداثة. تُستبعد أضرار الاستخدام بالقدر الذي يسمح به القانون. لا يسري ذلك على العمد أو الإهمال الجسيم أو الإضرار بالحياة أو الجسم أو الصحة.",
    },
    {
      h: "القانون والنزاع",
      body: "يسري قانون جمهورية ألمانيا الاتحادية. تبقى حقوق المستهلك الإلزامية في محل إقامتك. لسنا ملزمين ولسنا مستعدين للمشاركة في إجراء تسوية نزاع استهلاكي.",
    },
  ],
};

const imprint: Record<Lang, Section[]> = {
  de: [
    {
      h: "Anbieter",
      body: "Brandenburg Helfer. Private Orientierungshilfe für Alltagsgänge bei Behörden in Brandenburg. Kein Angebot einer Behörde, keiner Stadt und des Landes Brandenburg.",
    },
    {
      h: "Angaben nach § 5 DDG",
      body: "Ein Impressum braucht den Namen und eine ladungsfähige Anschrift der verantwortlichen Person, dazu eine schnelle elektronische Kontaktmöglichkeit. Diese Angaben sind in der Anwendung nicht hinterlegt. Sie werden hier nicht durch einen Platzhalter ersetzt, weil eine erfundene Anschrift irreführend wäre. Wer die Anwendung öffentlich anbietet, trägt diese Angaben an dieser Stelle nach.",
    },
    {
      h: "Inhalt",
      body: "Texte in anderen Sprachen sind Hilfen, keine amtliche Übersetzung. Ämter, Termine und Beratung öffnen sich als bestehende Websites in Ihrem Browser.",
    },
    {
      h: "Streitbeilegung",
      body: "Wir sind nicht verpflichtet und nicht bereit, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.",
    },
  ],
  en: [
    {
      h: "Provider",
      body: "Brandenburg Helfer. A private guide for everyday visits to offices in Brandenburg. Not a service of an authority, a town, or the state of Brandenburg.",
    },
    {
      h: "Details required by German law",
      body: "A legal notice needs the name and a service address of the responsible person, plus a fast electronic contact. Those details are not stored in the app. They are not replaced with a placeholder, because an invented address would mislead. Whoever offers the app to the public adds them here.",
    },
    {
      h: "Content",
      body: "Text in other languages is a help, not an official translation. Offices, appointments and advice open as existing websites in your browser.",
    },
    {
      h: "Disputes",
      body: "We are not obliged and not willing to take part in a consumer arbitration procedure.",
    },
  ],
  ru: [
    {
      h: "Кто предлагает сервис",
      body: "Brandenburg Helfer. Частная подсказка для обычных визитов в ведомства Бранденбурга. Это не служба ведомства, города или земли.",
    },
    {
      h: "Данные по § 5 DDG",
      body: "Немецкие выходные данные требуют имя и адрес для вручения, а также быстрый электронный контакт ответственного лица. Этих сведений в приложении нет. Мы не подставляем вымышленный адрес: он вводил бы в заблуждение. Кто публикует приложение, вписывает их сюда.",
    },
    {
      h: "Содержание",
      body: "Тексты на других языках — подсказка, не официальный перевод. Ведомства, запись и консультации открываются как существующие сайты в вашем браузере.",
    },
    {
      h: "Споры",
      body: "Мы не обязаны и не готовы участвовать в процедуре потребительского примирения.",
    },
  ],
  uk: [
    {
      h: "Хто пропонує сервіс",
      body: "Brandenburg Helfer. Приватна підказка для звичайних візитів до установ Бранденбургу. Це не служба установи, міста чи землі.",
    },
    {
      h: "Дані за § 5 DDG",
      body: "Німецькі вихідні дані потребують ім’я й адресу для вручення, а також швидкий електронний контакт відповідальної особи. Цих відомостей у застосунку немає. Ми не підставляємо вигадану адресу: вона вводила б в оману. Хто публікує застосунок, вписує їх сюди.",
    },
    {
      h: "Зміст",
      body: "Тексти іншими мовами — підказка, не офіційний переклад. Установи, запис і консультації відкриваються як наявні сайти у вашому браузері.",
    },
    {
      h: "Спори",
      body: "Ми не зобов’язані і не готові брати участь у процедурі споживчого примирення.",
    },
  ],
  ar: [
    {
      h: "مقدّم الخدمة",
      body: "Brandenburg Helfer. دليل خاص للزيارات اليومية إلى مكاتب براندنبورغ. ليس خدمة لجهة أو مدينة أو الولاية.",
    },
    {
      h: "البيانات وفق القانون الألماني",
      body: "بيانات الناشر تتطلب الاسم وعنوان التبليغ ووسيلة اتصال إلكترونية سريعة للشخص المسؤول. هذه البيانات غير محفوظة في التطبيق. لا نضع عنوانًا وهميًا لأنه يضلّل. من ينشر التطبيق يضيفها هنا.",
    },
    {
      h: "المحتوى",
      body: "النصوص بلغات أخرى مساعدة وليست ترجمة رسمية. المكاتب والمواعيد والاستشارة تفتح كمواقع موجودة في متصفحك.",
    },
    {
      h: "النزاع",
      body: "لسنا ملزمين ولسنا مستعدين للمشاركة في إجراء تسوية نزاع استهلاكي.",
    },
  ],
};

export const LEGAL_PAGES: Record<LegalSlug, { title: Record<Lang, string>; sections: Record<Lang, Section[]> }> = {
  datenschutz: { title: copy("Datenschutz", "Privacy", "Конфиденциальность", "Конфіденційність", "الخصوصية"), sections: privacy },
  nutzung: { title: copy("Nutzungsbedingungen", "Terms of use", "Пользовательское соглашение", "Угода користувача", "شروط الاستخدام"), sections: terms },
  impressum: { title: copy("Impressum", "Legal notice", "Выходные данные", "Вихідні дані", "بيانات الناشر"), sections: imprint },
};
