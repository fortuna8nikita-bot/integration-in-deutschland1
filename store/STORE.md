# Store listing (pilot 0.2.0)

Status: Entwurf für die Karte. Screenshots 6,7"/5,5"/1080×1920 müssen auf Geräten erzeugt werden — hier nicht als Platzhaltergrafik.

Kategorie: Bildung / Nachschlagewerke  
Alter: 4+ / PEGI 3  
Support-URL: nach DE-Hosting eintragen (Impressum)  
Marketing-URL: dieselbe öffentliche Startseite

## DE (max. 4000)

Brandenburg Helfer ist ein Pilot für Anmeldung, Ummeldung und Behördengänge im Land Brandenburg. Keine Rechtsberatung, nicht produktiv.

Die App zeigt für zehn Städte Bürgeramt-Adresse, Sprechzeiten, Terminlink und eine Migrationsberatungsstelle mit Telefon. Checkliste, Notizen und hochgeladene Schreiben bleiben auf dem Gerät. Ohne Netz bleiben Stadtangaben und Notrufe (110, 112, 116117) aus dem Zwischenspeicher lesbar.

Übersetzung von Brieftext läuft nur nach Einwilligung über MyMemory und braucht Internet. Die Schrift kommt vom Gerät. Deutsche Briefvorlagen lassen sich kopieren oder in der Mail öffnen. Das ist kein amtliches Schreiben und keine Rechtsberatung.

Sprachen der Oberfläche: Deutsch, Englisch, Russisch, Ukrainisch, Arabisch.

## EN (max. 4000)

Brandenburg Helfer is a pilot for registration, re-registration and authority visits in the state of Brandenburg. Not legal advice, not a production service.

For ten cities it shows the Bürgeramt address, hours, an appointment link and a migration counselling office with a phone number. Checklists, notes and uploaded letters stay on the device. Offline, cached city facts and emergency numbers (110, 112, 116117) remain available.

Letter translation runs only after consent via MyMemory and needs the internet. Type comes from the device. German letter templates can be copied or opened in mail. This is not an official letter and not legal advice.

UI languages: German, English, Russian, Ukrainian, Arabic.

## Keywords

Brandenburg, Anmeldung, Ummeldung, Bürgeramt, Termin, Migration, Integration, Behörde, Checkliste

## Privacy labels / Data safety (honest)

- Local storage: language, city, checklist, notes, documents (on device, not sold)
- Optional: MyMemory (api.mymemory.translated.net) — extracted letter text after consent
- OCR language data may load from jsDelivr when a scan runs on the device
- No analytics SDK, no advertising ID, no webfont host
- Camera: letter scan, stays on device unless translation is consented
- Notifications: local deadline reminders only

## RU

Brandenburg Helfer — пилот для регистрации и перерегистрации в земле Бранденбург. Это не официальное приложение ведомств и не юридическая консультация.

Десять городов: адрес ведомства, часы, ссылка на запись и телефон консультации с открытых сайтов, без телефонной проверки. Списки, заметки и документы остаются на устройстве. Без сети остаются данные выбранного города и номера 110, 112, 116117. Немецкие шаблоны писем можно скопировать. Перевод текста письма — только после согласия, через MyMemory.

## UK

Brandenburg Helfer — пілот для реєстрації та перереєстрації в землі Бранденбург. Це не офіційний застосунок установ і не юридична консультація.

Десять міст: адреса, години, посилання на запис і телефон консультації з відкритих сайтів, без телефонної перевірки. Списки, нотатки й документи лишаються на пристрої. Без мережі доступні дані обраного міста та номери 110, 112, 116117. Німецькі шаблони листів можна скопіювати. Переклад тексту листа — лише після згоди, через MyMemory.

## AR

Brandenburg Helfer نسخة تجريبية للتسجيل وتغيير العنوان في ولاية براندنبورغ. ليس تطبيقًا رسميًا للجهات وليس استشارة قانونية.

عشر مدن: العنوان والساعات ورابط الموعد وهاتف الاستشارة من مواقع عامة دون تحقق هاتفي. القوائم والملاحظات والمستندات تبقى على الجهاز. دون شبكة تبقى بيانات المدينة المختارة وأرقام 110 و112 و116117. يمكن نسخ قوالب الرسائل الألمانية. ترجمة نص الرسالة تتم فقط بعد الموافقة عبر MyMemory.

## Reviewer notes (Apple)

This is not a website wrapper. The native shell keeps city offices and emergency numbers without a network, stores checklist/notes on device, opens the camera for letter capture, and schedules local notifications for the 14-day registration deadline. Test city: Potsdam (`/city/potsdam`).
