window.CV_I18N = (() => {
  const BASE = {
    uk: {
      appName: "CapillaryVision Pulse",
      splashDesc: "Інтелектуальна DeepTech-екосистема превентивного самоконтролю мікроциркуляції та відновлення. Сканування зберігаються лише на вашому пристрої, а хмарний канал забезпечує зв'язок за індивідуальним кодом.",
      splashDisclaimer: "<strong>GDPR та медичне застереження:</strong> Платформа створена для превентивного самоконтролю та велнесу й не є остаточним діагнозом. Дані сканувань зберігаються локально на пристрої; ви можете експортувати їх у JSON або видалити.",
      gdprAgree: "Я погоджуюся з умовами обробки даних (GDPR) та розумію превентивний характер додатку.",
      installBtn: "Встановити на пристрій", enterBtn: "Увійти в екосистему",
      disclaimer: "<strong>Медичне застереження:</strong> Платформа розроблена для превентивного самоконтролю тонусу мікроциркуляції та велнесу. Сканування зберігаються лише локально на пристрої; результати не є остаточним медичним діагнозом.",
      menuLabel: "Розділи", profileBtn: "Профіль", restBtn: "Режим відпочинку",
      helpTitle: "Довідка та зв’язок з командою",
      helpDesc: "Навігація відкривається через меню ☰. Звернення зберігаються локально на пристрої та готуються до надсилання команді без показу адреси пошти.",
      writeTeam: "Написати команді проєкту",
      topicIdea: "Побажання або ідея", topicBug: "Скарга / зауваження", topicCollab: "Запитання / співпраця",
      replyContactPh: "Ваш контакт для відповіді (пошта або месенджер)...",
      messagePh: "Опишіть скаргу, побажання або питання...",
      sendBtn: "Надіслати звернення", copyBtn: "Скопіювати текст",
      copiedMsg: "Текст скопійовано.", ticketSavedMsg: "Звернення збережено та підготовлено для надсилання.",
      restTitle: "🌿 Режим дбайливого відновлення",
      restStep1: "Зніміть напругу з плечей, шиї та кистей, відведіть погляд від екрана.",
      restStep2: "Зробіть 4 повільні цикли дихання: вдих на 4 сек, спокійний видих на 6 сек.",
      restStep3: "Випийте склянку води та увімкніть частоту або звук природи в Аудіорелаксі.",
      goAudio: "Перейти в Аудіорелакс", closeRest: "Завершити паузу",
      notifsTitle: "📥 Зібрані сповіщення та запити на чат", clearBtn: "Очистити список", collapseBtn: "Згорнути",
      scanHeading: "Мікроциркуляторний скринінг", scanSubtitle: "Аналіз доступний після підтвердження обох умов зйомки.",
      camHint: "Увімкніть камеру або використайте тест-результат.",
      chk1: "1. Макролінза Slider-Clip та підсвітка зафіксовані", chk2: "2. Палець стабільно у фокусі без руху",
      camBtn: "Увімкнути камеру", camOffBtn: "Вимкнути камеру", startScanBtn: "Запустити 30-с аналіз", simScanBtn: "Тест-результат",
      gateReady: "Умови виконано — доступ відкрито", gateWait: "Умови не виконано",
      gamesHeading: "Когнітивна пауза (на вибір)", gameSudoku: "Серія Судоку (4x4, 3 рівні)", gameOdd: "Виділи зайве (з поясненням)", gameRhythm: "Влови ритм",
      checkBtn: "Перевірити судоку", resetBtn: "Очистити", nextBoardBtn: "Наступна дошка", startBtn: "Старт ритму", tapBtn: "У ритм!",
      moodHeading: "Як ви почуваєтеся зараз?",
      moodCalm: "Спокійно", moodEnergy: "Енергійно", moodStress: "Напружено", moodTired: "Втома / спазм",
      factHeading: "Клінічний факт дня", nextBtn: "Наступний факт",
      historyHeading: "Історія сканувань та вимірювань", historySubtitle: "Зберігається лише на цьому пристрої.",
      filterAll: "Усі сеанси", filterNormal: "Стабільний тонус", filterElevated: "Підвищений / спазм",
      chartTitle: "Динаміка тонусу капілярів",
      diagHeading: "Морфологічний та функціональний аналіз капілярів", diagSubtitle: "Показники формуються локально після кожного сканування.",
      bioAgeLabel: "СУДИННИЙ БІО-ВІК", toneLabel: "ТОНУС КАПІЛЯРІВ", spasmLabel: "РІВЕНЬ СПАЗМУ",
      forecastTitle: "Симулятор прогнозу біо-віку", forecastLabel: "Період гідратації, руху та відпочинку:",
      clinicsHeading: "Медичні заклади та сервіси (Україна та сусідні країни)",
      clinicsSubtitle: "Оберіть країну, місто, напрямок, вид установи, запис та критерій сортування.",
      copyReportBtn: "Скопіювати мій звіт для прийому", searchCriteriaBtn: "Знайти за всіма критеріями",
      allCountries: "Усі країни", allCities: "Усі міста", allSpecs: "Усі напрямки",
      specCardio: "Кардіологія та УЗД", specPhleb: "Флебологія", specPsych: "Психологія та психотерапія",
      specNeuro: "Неврологія", specGym: "Тренажерні зали / велнес",
      ownerAll: "Усі види установ", ownerPublic: "Державні / комунальні / інститути", ownerPrivate: "Приватні медичні центри",
      bookAll: "Неважливо", bookYes: "Є попередній / онлайн-запис", bookNo: "Лише реєстратура",
      cityFilterPh: "Пошук за містом (Харків, Краків...)",
      tasksHeading: "Корисні щоденні завдання", resetTasksBtn: "Скинути відмітки", addBtn: "Додати",
      habitsHeading: "Трекер звичок для судинного тонусу", reminderToggle: "Увімкнути нагадування про звички",
      testReminderBtn: "Перевірити сповіщення звички зараз",
      calendarHeading: "Календар самоконтролю",
      audioHeading: "Аудіорелаксація, частоти та звуки природи",
      toneBtn: "Увімкнути частоту", toneOffBtn: "Вимкнути частоту", natureBtn: "Увімкнути природу", natureOffBtn: "Вимкнути природу",
      stopAudioBtn: "Зупинити таймер і весь звук", startTimerBtn: "Запустити таймер",
      messengerHeading: "Клінічний месенджер", connectBtn: "Надіслати запит на чат", sendChatBtn: "Надіслати", reportBtn: "Сформувати звіт",
      progressHeading: "Особистий прогрес та екологічний внесок", ecoPaper: "ЗБЕРЕЖЕНО ПАПЕРУ", ecoScans: "ВИКОНАНО СКАНУВАНЬ",
      baselineTitle: "Початкові дані та скарги", saveBaselineBtn: "Зберегти початковий стан",
      rewardsHeading: "🏆 Нагороди та серії (Streak)",
      settingsHeading: "Профіль та налаштування",
      settingsSubtitle: "Спочатку заповніть і збережіть дані профілю — після цього відкриється ваш персональний код із цифр і літер для зв'язку.",
      saveProfileBtn: "Зберегти профіль та отримати код", copyCodeBtn: "Скопіювати код",
      themeBurgundy: "Бордова (CapillaryVision Pulse)", themeNavy: "Dark Navy (Medical)", themeLight: "Світла денна",
      exportBtn: "Завантажити дані (JSON)", deleteAllBtn: "Видалити всі дані",
      voiceLabel: "Голосовий супровід для сліпих і слабозорих (озвучування ключових подій)",
      statusOk: "Низький", statusWarn: "Підвищений", statusCrit: "Критичний",
      nav_scan: "Сканування", nav_history: "Історія сканувань", nav_diagnostics: "Діагностика судин",
      nav_clinics: "Лікарні та сервіси", nav_tasks: "Завдання", nav_habits: "Трекер звичок",
      nav_calendar: "Календар самоконтролю", nav_audio: "Аудіорелакс", nav_messenger: "Клінічний месенджер",
      nav_progress: "Прогрес & Еко-вплив", nav_rewards: "Нагороди", nav_settings: "Профіль та налаштування"
    },
    en: {
      appName: "CapillaryVision Pulse",
      splashDesc: "DeepTech ecosystem for preventive microcirculation self-monitoring and recovery. Scans stay on your device; cloud relay links contacts by code.",
      splashDisclaimer: "<strong>GDPR & Medical Disclaimer:</strong> Built for preventive wellness, not a medical diagnosis. Scans stay local; export to JSON or delete anytime.",
      gdprAgree: "I agree to GDPR data processing terms and understand this app is preventive.",
      installBtn: "Install App", enterBtn: "Enter Ecosystem",
      disclaimer: "<strong>Medical Disclaimer:</strong> Built for preventive microcirculation self-monitoring and wellness. Scans stay local; not a medical diagnosis.",
      menuLabel: "Sections", profileBtn: "Profile", restBtn: "Rest Mode",
      helpTitle: "Help & Team Contact",
      helpDesc: "Use ☰ for navigation. Requests stay in your local log and prepare a message without exposing email in the UI.",
      writeTeam: "Message the project team",
      topicIdea: "Idea or suggestion", topicBug: "Complaint / issue", topicCollab: "Question / collaboration",
      replyContactPh: "Your reply contact (email or messenger)...",
      messagePh: "Describe your issue, idea, or question...",
      sendBtn: "Send request", copyBtn: "Copy text",
      copiedMsg: "Text copied.", ticketSavedMsg: "Request saved and prepared.",
      restTitle: "🌿 Gentle Recovery Mode",
      restStep1: "Release tension in shoulders, neck, and hands; look away from the screen.",
      restStep2: "Take 4 slow breathing cycles: 4s inhale, 6s calm exhale.",
      restStep3: "Drink water and play a frequency or nature sound in Audio Relax.",
      goAudio: "Go to Audio Relax", closeRest: "Finish pause",
      notifsTitle: "📥 Collected Notifications & Chat Requests", clearBtn: "Clear list", collapseBtn: "Collapse",
      scanHeading: "Microcirculatory Screening", scanSubtitle: "Analysis starts once both capture conditions are confirmed.",
      camHint: "Enable camera or use a test scan.",
      chk1: "1. Slider-Clip macro lens & lighting fixed", chk2: "2. Finger steady in focus without movement",
      camBtn: "Enable camera", camOffBtn: "Disable camera", startScanBtn: "Start 30s analysis", simScanBtn: "Test scan",
      gateReady: "Conditions met — ready", gateWait: "Conditions not met",
      gamesHeading: "Cognitive Break", gameSudoku: "Sudoku Series (4x4, 3 levels)", gameOdd: "Odd One Out (with explanation)", gameRhythm: "Catch the Rhythm",
      checkBtn: "Check sudoku", resetBtn: "Clear", nextBoardBtn: "Next board", startBtn: "Start rhythm", tapBtn: "On beat!",
      moodHeading: "How are you feeling right now?",
      moodCalm: "Calm", moodEnergy: "Energized", moodStress: "Tense", moodTired: "Fatigue / spasm",
      factHeading: "Clinical Fact of the Day", nextBtn: "Next fact",
      historyHeading: "Scan & Measurement History", historySubtitle: "Stored locally on this device.",
      filterAll: "All sessions", filterNormal: "Stable tone", filterElevated: "Elevated / spasm",
      chartTitle: "Capillary Tone Trend",
      diagHeading: "Morphological & Functional Capillary Analysis", diagSubtitle: "Computed locally after each scan.",
      bioAgeLabel: "VASCULAR BIO AGE", toneLabel: "CAPILLARY TONE", spasmLabel: "SPASM LEVEL",
      forecastTitle: "Bio-Age Forecast Simulator", forecastLabel: "Hydration, movement & rest period:",
      clinicsHeading: "Medical Centers & Services (Ukraine & Neighboring Countries)",
      clinicsSubtitle: "Filter by country, city, specialty, facility type, booking, and sort order.",
      copyReportBtn: "Copy report for visit", searchCriteriaBtn: "Find by all criteria",
      allCountries: "All countries", allCities: "All cities", allSpecs: "All specialties",
      specCardio: "Cardiology & US", specPhleb: "Phlebology", specPsych: "Psychology & Therapy",
      specNeuro: "Neurology", specGym: "Gyms & Wellness",
      ownerAll: "All facility types", ownerPublic: "Public / institutes", ownerPrivate: "Private clinics",
      bookAll: "Any", bookYes: "Advance / online booking", bookNo: "Reception only",
      cityFilterPh: "Filter by city (Kharkiv, Krakow...)",
      tasksHeading: "Daily Wellness Tasks", resetTasksBtn: "Reset checks", addBtn: "Add",
      habitsHeading: "Habit Tracker for Vascular Tone", reminderToggle: "Enable habit reminders",
      testReminderBtn: "Test habit alert now",
      calendarHeading: "Self-Check Calendar",
      audioHeading: "Audio Relaxation, Frequencies & Nature Sounds",
      toneBtn: "Enable tone", toneOffBtn: "Disable tone", natureBtn: "Enable nature", natureOffBtn: "Disable nature",
      stopAudioBtn: "Stop timer & all audio", startTimerBtn: "Start timer",
      messengerHeading: "Clinical Messenger", connectBtn: "Send chat request", sendChatBtn: "Send", reportBtn: "Send report",
      progressHeading: "Personal Progress & Eco Impact", ecoPaper: "PAPER SAVED", ecoScans: "SCANS COMPLETED",
      baselineTitle: "Baseline Notes & Symptoms", saveBaselineBtn: "Save baseline",
      rewardsHeading: "🏆 Rewards & Streaks",
      settingsHeading: "Profile & Settings",
      settingsSubtitle: "Fill and save your profile first to unlock your personal connection code.",
      saveProfileBtn: "Save profile & get code", copyCodeBtn: "Copy code",
      themeBurgundy: "Burgundy (CapillaryVision Pulse)", themeNavy: "Dark Navy (Medical)", themeLight: "Light Day",
      exportBtn: "Download data (JSON)", deleteAllBtn: "Delete all data",
      voiceLabel: "Voice assist for blind & low-vision users",
      statusOk: "Low", statusWarn: "Elevated", statusCrit: "Critical",
      nav_scan: "Scan", nav_history: "Scan History", nav_diagnostics: "Vessel Diagnostics",
      nav_clinics: "Clinics & Services", nav_tasks: "Tasks", nav_habits: "Habit Tracker",
      nav_calendar: "Self-Check Calendar", nav_audio: "Audio Relax", nav_messenger: "Clinical Messenger",
      nav_progress: "Progress & Eco", nav_rewards: "Rewards", nav_settings: "Profile & Settings"
    },
    ru: {
      appName: "CapillaryVision Pulse",
      splashDesc: "DeepTech-экосистема превентивного самоконтроля микроциркуляции и восстановления. Сканы хранятся локально на устройстве.",
      splashDisclaimer: "<strong>GDPR и дисклеймер:</strong> Платформа для превентивного самоконтроля, не является медицинским диагнозом.",
      gdprAgree: "Я согласен с условиями обработки данных (GDPR) и понимаю превентивный характер приложения.",
      installBtn: "Установить на устройство", enterBtn: "Войти в экосистему",
      disclaimer: "<strong>Медицинский дисклеймер:</strong> Платформа для превентивного самоконтроля и велнеса; не является диагнозом.",
      menuLabel: "Разделы", profileBtn: "Профиль", restBtn: "Режим отдыха",
      helpTitle: "Справка и связь с командой",
      helpDesc: "Навигация открывается через меню ☰. Обращения сохраняются локально без показа почты в интерфейсе.",
      writeTeam: "Написать команде проекта",
      topicIdea: "Пожелание или идея", topicBug: "Жалоба / замечание", topicCollab: "Вопрос / сотрудничество",
      replyContactPh: "Контакт для ответа (почта или мессенджер)...",
      messagePh: "Опишите жалобу, идею или вопрос...",
      sendBtn: "Отправить обращение", copyBtn: "Скопировать текст",
      copiedMsg: "Текст скопирован.", ticketSavedMsg: "Обращение сохранено и подготовлено.",
      restTitle: "🌿 Режим бережного восстановления",
      restStep1: "Снимите напряжение с плеч, шеи и кистей, отведите взгляд от экрана.",
      restStep2: "Сделайте 4 медленных цикла дыхания: вдох 4 сек, выдох 6 сек.",
      restStep3: "Выпейте воды и включите частоту или звук природы в Аудиорелаксе.",
      goAudio: "Перейти в Аудиорелакс", closeRest: "Завершить паузу",
      notifsTitle: "📥 Собранные уведомления и запросы чата", clearBtn: "Очистить список", collapseBtn: "Свернуть",
      scanHeading: "Микроциркуляторный скрининг", scanSubtitle: "Анализ доступен после подтверждения обоих условий съёмки.",
      camHint: "Включите камеру или используйте тест-результат.",
      chk1: "1. Макролинза Slider-Clip и подсветка зафиксированы", chk2: "2. Палец стабильно в фокусе без движения",
      camBtn: "Включить камеру", camOffBtn: "Выключить камеру", startScanBtn: "Запустить 30-с анализ", simScanBtn: "Тест-результат",
      gateReady: "Условия выполнены", gateWait: "Условия не выполнены",
      gamesHeading: "Когнитивная пауза", gameSudoku: "Судоку (4x4, 3 уровня)", gameOdd: "Найди лишнее", gameRhythm: "Поймай ритм",
      checkBtn: "Проверить судоку", resetBtn: "Очистить", nextBoardBtn: "Следующая доска", startBtn: "Старт ритма", tapBtn: "В ритм!",
      moodHeading: "Как вы себя чувствуете?",
      moodCalm: "Спокойно", moodEnergy: "Бодро", moodStress: "Напряжение", moodTired: "Усталость / спазм",
      factHeading: "Клинический факт дня", nextBtn: "Следующий факт",
      historyHeading: "История сканирований", historySubtitle: "Хранится только на этом устройстве.",
      filterAll: "Все сеансы", filterNormal: "Стабильный тонус", filterElevated: "Повышенный / спазм",
      chartTitle: "Динамика тонуса капилляров",
      diagHeading: "Анализ капилляров", diagSubtitle: "Показатели формируются локально.",
      bioAgeLabel: "БИО-ВОЗРАСТ", toneLabel: "ТОНУС КАПИЛЛЯРОВ", spasmLabel: "УРОВЕНЬ СПАЗМА",
      forecastTitle: "Прогноз био-возраста", forecastLabel: "Период восстановления:",
      clinicsHeading: "Клиники и сервисы (Украина и соседние страны)",
      clinicsSubtitle: "Выберите страну, город, направление, тип учреждения и сортировку.",
      copyReportBtn: "Скопировать отчёт для приёма", searchCriteriaBtn: "Найти по критериям",
      allCountries: "Все страны", allCities: "Все города", allSpecs: "Все направления",
      specCardio: "Кардиология и УЗИ", specPhleb: "Флебология", specPsych: "Психология и терапия",
      specNeuro: "Неврология", specGym: "Тренажёрные залы / велнес",
      ownerAll: "Все типы", ownerPublic: "Государственные / институты", ownerPrivate: "Частные центры",
      bookAll: "Неважно", bookYes: "Предварительная запись", bookNo: "Только регистратура",
      cityFilterPh: "Город (Харьков, Краков...)",
      tasksHeading: "Ежедневные задачи", resetTasksBtn: "Сбросить отметки", addBtn: "Добавить",
      habitsHeading: "Трекер привычек", reminderToggle: "Включить напоминания о привычках",
      testReminderBtn: "Проверить уведомление сейчас",
      calendarHeading: "Календарь самоконтроля",
      audioHeading: "Аудиорелаксация, частоты и звуки природы",
      toneBtn: "Включить частоту", toneOffBtn: "Выключить частоту", natureBtn: "Включить природу", natureOffBtn: "Выключить природу",
      stopAudioBtn: "Остановить таймер и звук", startTimerBtn: "Запустить таймер",
      messengerHeading: "Клинический мессенджер", connectBtn: "Отправить запрос на чат", sendChatBtn: "Отправить", reportBtn: "Сформировать отчёт",
      progressHeading: "Прогресс и эко-вклад", ecoPaper: "СОХРАНЕНО БУМАГИ", ecoScans: "СКАНОВ ВЫПОЛНЕНО",
      baselineTitle: "Начальные данные и жалобы", saveBaselineBtn: "Сохранить начальное состояние",
      rewardsHeading: "🏆 Награды и серии (Streak)",
      settingsHeading: "Профиль и настройки",
      settingsSubtitle: "Сохраните профиль, чтобы открыть персональный код связи.",
      saveProfileBtn: "Сохранить профиль и получить код", copyCodeBtn: "Скопировать код",
      themeBurgundy: "Бордовая (CapillaryVision Pulse)", themeNavy: "Dark Navy (Medical)", themeLight: "Светлая дневная",
      exportBtn: "Скачать данные (JSON)", deleteAllBtn: "Удалить все данные",
      voiceLabel: "Голосовое сопровождение",
      statusOk: "Низкий", statusWarn: "Повышенный", statusCrit: "Критичный",
      nav_scan: "Сканирование", nav_history: "История сканирований", nav_diagnostics: "Диагностика сосудов",
      nav_clinics: "Клиники и сервисы", nav_tasks: "Задачи", nav_habits: "Трекер привычек",
      nav_calendar: "Календарь самоконтроля", nav_audio: "Аудиорелакс", nav_messenger: "Клинический мессенджер",
      nav_progress: "Прогресс & Эко-вклад", nav_rewards: "Нагороди", nav_settings: "Профіль та налаштування"
    }
  };

  ["de","es","fr","it","pl","pt","tr","ar","hi","zh","ja","ko"].forEach(code => {
    BASE[code] = { ...BASE.en };
  });
  BASE.ru.nav_rewards = "Награды";
  BASE.ru.nav_settings = "Профиль и настройки";
  BASE.de.nav_clinics = "Kliniken & Services";
  BASE.es.nav_clinics = "Clínicas y servicios";
  BASE.fr.nav_clinics = "Cliniques & services";
  BASE.it.nav_clinics = "Cliniche e servizi";
  BASE.pl.nav_clinics = "Placówki i usługi";
  BASE.pt.nav_clinics = "Clínicas e serviços";
  BASE.tr.nav_clinics = "Klinikler ve hizmetler";
  BASE.ar.nav_clinics = "العيادات والخدمات";
  BASE.hi.nav_clinics = "क्लिनिक और सेवाएं";
  BASE.zh.nav_clinics = "医院与服务";
  BASE.ja.nav_clinics = "病院とサービス";
  BASE.ko.nav_clinics = "병원 및 서비스";

  function get(lang, key) {
    const code = BASE[lang] ? lang : "uk";
    return BASE[code][key] ?? BASE.en[key] ?? BASE.uk[key] ?? key;
  }

  function applyDom(lang) {
    const code = BASE[lang] ? lang : "uk";
    document.documentElement.lang = code;
    document.documentElement.dir = code === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const val = get(code, el.dataset.i18n);
      if (val.includes("<")) el.innerHTML = val;
      else el.textContent = val;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      el.placeholder = get(code, el.dataset.i18nPlaceholder);
    });
  }

  return { get, applyDom, codes: Object.keys(BASE) };
})();
