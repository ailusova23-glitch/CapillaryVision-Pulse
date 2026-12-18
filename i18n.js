window.CV_I18N = (() => {
  const BASE = {
    uk: {
      appName: "CapillaryVision Pulse",
      splashDesc: "Інтелектуальна екосистема превентивного самоконтролю мікроциркуляції та відновлення.",
      disclaimer: "<strong>Медичне застереження:</strong> Платформа для превентивного самоконтролю; результати не є діагнозом.",
      gdprAgree: "Погоджуюся з умовами обробки даних (GDPR).",
      installBtn: "Встановити на пристрій", enterBtn: "Увійти в екосистему",
      helpTitle: "Довідка та зв’язок з командою",
      helpDesc: "Навігація відкривається через меню ☰. Звернення зберігаються локально.",
      writeTeam: "Написати команді проєкту",
      topicIdea: "Побажання або ідея", topicBug: "Повідомити про помилку", topicCollab: "Співпраця / експертиза",
      replyContactPh: "Ваш контакт для відповіді", messagePh: "Опишіть повідомлення...",
      sendBtn: "Надіслати", copyBtn: "Скопіювати", copiedMsg: "Текст скопійовано.", ticketSavedMsg: "Звернення збережено.",
      restTitle: "Режим дбайливого відновлення",
      restStep1: "Опустіть плечі вниз, розслабте шию та розкрийте кисті.",
      restStep2: "Дихання: вдих 4 с, видих 6 с.",
      goAudio: "Аудіорелакс", closeRest: "Завершити паузу",
      menuLabel: "Розділи", launchesLabel: "Лічильник запусків", profileBtn: "Профіль",
      restBtn: "Режим відпочинку", notifsTitle: "Сповіщення", clearBtn: "Очистити",
      camHint: "Увімкніть камеру або використайте тест-результат.",
      chk1: "1. Макролінза Slider-Clip зафіксована", chk2: "2. Палець стабільно у фокусі",
      camBtn: "Камера", startScanBtn: "30-с аналіз", simScanBtn: "Тест-результат",
      gamesTitle: "Когнітивна пауза", gameSudoku: "Судоку 4×4", gameOdd: "Виділи зайве", gameRhythm: "Влови ритм",
      checkBtn: "Перевірити", nextBoardBtn: "Наступна дошка", startBtn: "Старт", tapBtn: "У ритм!",
      moodTitle: "Як ви почуваєтеся?",
      moodCalm: "😌 Спокійно", moodEnergy: "⚡ Енергійно", moodStress: "🌪️ Напружено", moodTired: "🌧️ Втома",
      factTitle: "Факт дня", nextBtn: "Далі",
      bioAgeLabel: "БІО-ВІК", toneLabel: "ТОНУС", spasmLabel: "СПАЗМ",
      forecastLabel: "Прогноз відновлення (міс.):",
      allCountries: "Усі країни", allSpecs: "Усі напрямки",
      specCardio: "Кардіологія та УЗД", specPhleb: "Флебологія",
      specPsych: "Психологія та психотерапія", specNeuro: "Неврологія", specGym: "Тренажерні зали / велнес",
      cityFilterPh: "Місто (Харків, Краків...)",
      addBtn: "Додати", reminderToggle: "Нагадування про звички", testReminderBtn: "Перевірити",
      toneBtn: "Частота", natureBtn: "Природа", stopAudioBtn: "Стоп", connectBtn: "Запит на чат",
      ecoPaper: "ПАПІР", ecoScans: "СКАНУВАНЬ", namePh: "Ім'я / ПІБ", saveBtn: "Зберегти", savedMsg: "Збережено.",
      themeBurgundy: "Бордова", themeNavy: "Dark Navy", themeLight: "Світла",
      exportBtn: "Експорт JSON", deleteAllBtn: "Видалити все",
      gateReady: "Готово", gateWait: "Очікування",
      statusOk: "Норма", statusWarn: "Підвищений", statusCrit: "Критичний",
      badgeScan: "Перший скринінг", badgeCode: "Захищений зв'язок", badgeEco: "Еко-внесок",
      unlockedLabel: "Відкрито", lockedLabel: "Заблоковано",
      nav_scan: "Сканування", nav_history: "Історія сканувань", nav_diagnostics: "Діагностика судин",
      nav_clinics: "Лікарні та сервіси", nav_tasks: "Завдання", nav_habits: "Трекер звичок",
      nav_calendar: "Календар самоконтролю", nav_audio: "Аудіорелакс", nav_messenger: "Клінічний месенджер",
      nav_progress: "Прогрес & Еко-вплив", nav_rewards: "Нагороди", nav_settings: "Профіль та налаштування"
    },
    en: {
      appName: "CapillaryVision Pulse", splashDesc: "Preventive microcirculation self-monitoring and recovery ecosystem.",
      disclaimer: "<strong>Medical Disclaimer:</strong> For preventive wellness; not a medical diagnosis.",
      gdprAgree: "I agree to GDPR data terms.", installBtn: "Install App", enterBtn: "Enter Ecosystem",
      helpTitle: "Help & Team Contact", helpDesc: "Use ☰ for navigation. Requests are saved locally.",
      writeTeam: "Message the team", topicIdea: "Idea or suggestion", topicBug: "Report a bug", topicCollab: "Collaboration / optics",
      replyContactPh: "Your reply contact", messagePh: "Describe your message...",
      sendBtn: "Send", copyBtn: "Copy", copiedMsg: "Copied.", ticketSavedMsg: "Request saved.",
      restTitle: "Gentle Recovery Mode", restStep1: "Drop shoulders, relax neck, open hands.", restStep2: "Breathing: 4s inhale, 6s exhale.",
      goAudio: "Audio Relax", closeRest: "Finish pause", menuLabel: "Sections", launchesLabel: "Launch counter",
      profileBtn: "Profile", restBtn: "Rest Mode", notifsTitle: "Notifications", clearBtn: "Clear",
      camHint: "Enable camera or use a test scan.", chk1: "1. Slider-Clip lens fixed", chk2: "2. Finger steady in focus",
      camBtn: "Camera", startScanBtn: "30s Scan", simScanBtn: "Test Scan", gamesTitle: "Cognitive Break",
      gameSudoku: "Sudoku 4×4", gameOdd: "Odd One Out", gameRhythm: "Rhythm", checkBtn: "Check",
      nextBoardBtn: "Next Board", startBtn: "Start", tapBtn: "On Beat!", moodTitle: "How do you feel?",
      moodCalm: "😌 Calm", moodEnergy: "⚡ Energized", moodStress: "🌪️ Tense", moodTired: "🌧️ Tired",
      factTitle: "Fact of the Day", nextBtn: "Next", bioAgeLabel: "BIO AGE", toneLabel: "TONE", spasmLabel: "SPASM",
      forecastLabel: "Recovery forecast (mo.):", allCountries: "All countries", allSpecs: "All specialties",
      specCardio: "Cardiology & US", specPhleb: "Phlebology", specPsych: "Psychology & Therapy",
      specNeuro: "Neurology", specGym: "Gyms & Wellness", cityFilterPh: "City (Kharkiv, Krakow...)",
      addBtn: "Add", reminderToggle: "Habit reminders", testReminderBtn: "Test", toneBtn: "Frequency",
      natureBtn: "Nature", stopAudioBtn: "Stop", connectBtn: "Chat Request", ecoPaper: "PAPER", ecoScans: "SCANS",
      namePh: "Full Name", saveBtn: "Save", savedMsg: "Saved.", themeBurgundy: "Burgundy", themeNavy: "Dark Navy",
      themeLight: "Light", exportBtn: "Export JSON", deleteAllBtn: "Delete All", gateReady: "Ready", gateWait: "Waiting",
      statusOk: "Normal", statusWarn: "Elevated", statusCrit: "Critical",
      badgeScan: "First scan", badgeCode: "Linked code", badgeEco: "Eco impact",
      unlockedLabel: "Unlocked", lockedLabel: "Locked",
      nav_scan: "Scan", nav_history: "Scan History", nav_diagnostics: "Vessel Diagnostics", nav_clinics: "Clinics & Services",
      nav_tasks: "Tasks", nav_habits: "Habit Tracker", nav_calendar: "Self-Check Calendar", nav_audio: "Audio Relax",
      nav_messenger: "Clinical Messenger", nav_progress: "Progress & Eco", nav_rewards: "Rewards", nav_settings: "Profile & Settings"
    },
    ru: {
      appName: "CapillaryVision Pulse", splashDesc: "Экосистема превентивного самоконтроля микроциркуляции и восстановления.",
      disclaimer: "<strong>Дисклеймер:</strong> Для превентивного самоконтроля; не является диагнозом.",
      gdprAgree: "Согласен с условиями обработки данных (GDPR).", installBtn: "Установить", enterBtn: "Войти",
      helpTitle: "Справка и связь с командой", helpDesc: "Меню разделов открывается по кнопке ☰.",
      writeTeam: "Написать команде", topicIdea: "Идея или пожелание", topicBug: "Сообщить об ошибке", topicCollab: "Сотрудничество / оптика",
      replyContactPh: "Контакт для ответа", messagePh: "Опишите сообщение...", sendBtn: "Отправить", copyBtn: "Копировать",
      copiedMsg: "Скопировано.", ticketSavedMsg: "Обращение сохранено.",
      restTitle: "Режим восстановления", restStep1: "Опустите плечи, расслабьте шею и кисти.", restStep2: "Дыхание: вдох 4 с, выдох 6 с.",
      goAudio: "Аудиорелакс", closeRest: "Завершить", menuLabel: "Разделы", launchesLabel: "Счётчик запусков",
      profileBtn: "Профиль", restBtn: "Отдых", notifsTitle: "Уведомления", clearBtn: "Очистить",
      camHint: "Включите камеру или тест-результат.", chk1: "1. Линза Slider-Clip зафиксирована", chk2: "2. Палец в фокусе",
      camBtn: "Камера", startScanBtn: "30-с анализ", simScanBtn: "Тест-скан", gamesTitle: "Когнитивная пауза",
      gameSudoku: "Судоку 4×4", gameOdd: "Найди лишнее", gameRhythm: "Ритм", checkBtn: "Проверить",
      nextBoardBtn: "Следующая", startBtn: "Старт", tapBtn: "В ритм!", moodTitle: "Как вы себя чувствуете?",
      moodCalm: "😌 Спокойно", moodEnergy: "⚡ Бодро", moodStress: "🌪️ Напряжение", moodTired: "🌧️ Усталость",
      factTitle: "Факт дня", nextBtn: "Далее", bioAgeLabel: "БИО-ВОЗРАСТ", toneLabel: "ТОНУС", spasmLabel: "СПАЗМ",
      forecastLabel: "Прогноз (мес.):", allCountries: "Все страны", allSpecs: "Все направления",
      specCardio: "Кардиология и УЗИ", specPhleb: "Флебология", specPsych: "Психология и терапия",
      specNeuro: "Неврология", specGym: "Залы и велнес", cityFilterPh: "Город", addBtn: "Добавить",
      reminderToggle: "Напоминания о привычках", testReminderBtn: "Проверить", toneBtn: "Частота", natureBtn: "Природа",
      stopAudioBtn: "Стоп", connectBtn: "Запрос чата", ecoPaper: "БУМАГА", ecoScans: "СКАНОВ", namePh: "ФИО",
      saveBtn: "Сохранить", savedMsg: "Сохранено.", themeBurgundy: "Бордовая", themeNavy: "Dark Navy", themeLight: "Светлая",
      exportBtn: "Экспорт JSON", deleteAllBtn: "Удалить всё", gateReady: "Готово", gateWait: "Ожидание",
      statusOk: "Норма", statusWarn: "Повышен", statusCrit: "Критичный",
      badgeScan: "Первый скан", badgeCode: "Связь по коду", badgeEco: "Эко-вклад",
      unlockedLabel: "Открыто", lockedLabel: "Закрыто",
      nav_scan: "Сканирование", nav_history: "История", nav_diagnostics: "Диагностика", nav_clinics: "Клиники и сервисы",
      nav_tasks: "Задачи", nav_habits: "Привычки", nav_calendar: "Календарь", nav_audio: "Аудиорелакс",
      nav_messenger: "Мессенджер", nav_progress: "Прогресс и эко", nav_rewards: "Награды", nav_settings: "Профиль и настройки"
    },
    de: {
      ...{}, installBtn: "Installieren", enterBtn: "Starten", helpTitle: "Hilfe & Kontakt", sendBtn: "Senden",
      copyBtn: "Kopieren", saveBtn: "Speichern", savedMsg: "Gespeichert.", clearBtn: "Leeren", addBtn: "Hinzufügen",
      checkBtn: "Prüfen", startBtn: "Start", stopAudioBtn: "Stopp", exportBtn: "JSON Export", deleteAllBtn: "Alles löschen",
      nav_scan: "Scan", nav_history: "Verlauf", nav_diagnostics: "Gefäße", nav_clinics: "Kliniken & Services",
      nav_tasks: "Aufgaben", nav_habits: "Gewohnheiten", nav_calendar: "Kalender", nav_audio: "Audio Relax",
      nav_messenger: "Messenger", nav_progress: "Fortschritt & Öko", nav_rewards: "Auszeichnungen", nav_settings: "Profil & Einstellungen"
    },
    es: {
      installBtn: "Instalar", enterBtn: "Entrar", helpTitle: "Ayuda y contacto", sendBtn: "Enviar",
      copyBtn: "Copiar", saveBtn: "Guardar", savedMsg: "Guardado.", clearBtn: "Limpiar", addBtn: "Añadir",
      checkBtn: "Comprobar", startBtn: "Iniciar", stopAudioBtn: "Detener", exportBtn: "Exportar JSON", deleteAllBtn: "Borrar todo",
      nav_scan: "Escaneo", nav_history: "Historial", nav_diagnostics: "Diagnóstico", nav_clinics: "Clínicas y servicios",
      nav_tasks: "Tareas", nav_habits: "Hábitos", nav_calendar: "Calendario", nav_audio: "Audio Relax",
      nav_messenger: "Mensajería", nav_progress: "Progreso y eco", nav_rewards: "Logros", nav_settings: "Perfil y ajustes"
    },
    fr: {
      installBtn: "Installer", enterBtn: "Entrer", helpTitle: "Aide et contact", sendBtn: "Envoyer",
      copyBtn: "Copier", saveBtn: "Enregistrer", savedMsg: "Enregistré.", clearBtn: "Effacer", addBtn: "Ajouter",
      checkBtn: "Vérifier", startBtn: "Démarrer", stopAudioBtn: "Stop", exportBtn: "Export JSON", deleteAllBtn: "Tout supprimer",
      nav_scan: "Scan", nav_history: "Historique", nav_diagnostics: "Diagnostic", nav_clinics: "Cliniques & services",
      nav_tasks: "Tâches", nav_habits: "Habitudes", nav_calendar: "Calendrier", nav_audio: "Audio Relax",
      nav_messenger: "Messagerie", nav_progress: "Progrès & éco", nav_rewards: "Récompenses", nav_settings: "Profil & paramètres"
    },
    it: {
      installBtn: "Installa", enterBtn: "Entra", helpTitle: "Aiuto e contatti", sendBtn: "Invia",
      copyBtn: "Copia", saveBtn: "Salva", savedMsg: "Salvato.", clearBtn: "Pulisci", addBtn: "Aggiungi",
      checkBtn: "Verifica", startBtn: "Avvia", stopAudioBtn: "Stop", exportBtn: "Esporta JSON", deleteAllBtn: "Elimina tutto",
      nav_scan: "Scansione", nav_history: "Cronologia", nav_diagnostics: "Diagnostica", nav_clinics: "Cliniche e servizi",
      nav_tasks: "Attività", nav_habits: "Abitudini", nav_calendar: "Calendario", nav_audio: "Audio Relax",
      nav_messenger: "Messenger", nav_progress: "Progressi ed eco", nav_rewards: "Premi", nav_settings: "Profilo e impostazioni"
    },
    pl: {
      installBtn: "Zainstaluj", enterBtn: "Wejdź", helpTitle: "Pomoc i kontakt", sendBtn: "Wyślij",
      copyBtn: "Kopiuj", saveBtn: "Zapisz", savedMsg: "Zapisano.", clearBtn: "Wyczyść", addBtn: "Dodaj",
      checkBtn: "Sprawdź", startBtn: "Start", stopAudioBtn: "Stop", exportBtn: "Eksport JSON", deleteAllBtn: "Usuń wszystko",
      nav_scan: "Skanowanie", nav_history: "Historia", nav_diagnostics: "Diagnostyka", nav_clinics: "Placówki i usługi",
      nav_tasks: "Zadania", nav_habits: "Nawyki", nav_calendar: "Kalendarz", nav_audio: "Audio Relaks",
      nav_messenger: "Komunikator", nav_progress: "Postęp i eko", nav_rewards: "Nagrody", nav_settings: "Profil i ustawienia"
    },
    pt: {
      installBtn: "Instalar", enterBtn: "Entrar", helpTitle: "Ajuda e contato", sendBtn: "Enviar",
      copyBtn: "Copiar", saveBtn: "Salvar", savedMsg: "Salvo.", clearBtn: "Limpar", addBtn: "Adicionar",
      checkBtn: "Verificar", startBtn: "Iniciar", stopAudioBtn: "Parar", exportBtn: "Exportar JSON", deleteAllBtn: "Excluir tudo",
      nav_scan: "Escaneamento", nav_history: "Histórico", nav_diagnostics: "Diagnóstico", nav_clinics: "Clínicas e serviços",
      nav_tasks: "Tarefas", nav_habits: "Hábitos", nav_calendar: "Calendário", nav_audio: "Áudio Relax",
      nav_messenger: "Mensagens", nav_progress: "Progresso e eco", nav_rewards: "Recompensas", nav_settings: "Perfil e ajustes"
    },
    tr: {
      installBtn: "Yükle", enterBtn: "Giriş", helpTitle: "Yardım ve iletişim", sendBtn: "Gönder",
      copyBtn: "Kopyala", saveBtn: "Kaydet", savedMsg: "Kaydedildi.", clearBtn: "Temizle", addBtn: "Ekle",
      checkBtn: "Kontrol", startBtn: "Başlat", stopAudioBtn: "Durdur", exportBtn: "JSON Dışa Aktar", deleteAllBtn: "Tümünü sil",
      nav_scan: "Tarama", nav_history: "Geçmiş", nav_diagnostics: "Analiz", nav_clinics: "Klinikler ve hizmetler",
      nav_tasks: "Görevler", nav_habits: "Alışkanlıklar", nav_calendar: "Takvim", nav_audio: "Sesli Rahatlama",
      nav_messenger: "Mesajlaşma", nav_progress: "İlerleme ve eko", nav_rewards: "Ödüller", nav_settings: "Profil ve ayarlar"
    },
    ar: {
      installBtn: "تثبيت", enterBtn: "دخول", helpTitle: "المساعدة والتواصل", sendBtn: "إرسال",
      copyBtn: "نسخ", saveBtn: "حفظ", savedMsg: "تم الحفظ.", clearBtn: "مسح", addBtn: "إضافة",
      checkBtn: "تحقق", startBtn: "ابدأ", stopAudioBtn: "إيقاف", exportBtn: "تصدير JSON", deleteAllBtn: "حذف الكل",
      nav_scan: "الفحص", nav_history: "السجل", nav_diagnostics: "التشخيص", nav_clinics: "العيادات والخدمات",
      nav_tasks: "المهام", nav_habits: "العادات", nav_calendar: "التقويم", nav_audio: "استرخاء صوتي",
      nav_messenger: "المراسلة", nav_progress: "التقدم والبيئة", nav_rewards: "المكافآت", nav_settings: "الملف والإعدادات"
    },
    hi: {
      installBtn: "इंस्टॉल करें", enterBtn: "प्रवेश करें", helpTitle: "सहायता और संपर्क", sendBtn: "भेजें",
      copyBtn: "कॉपी करें", saveBtn: "सहेजें", savedMsg: "सहेजा गया।", clearBtn: "साफ़ करें", addBtn: "जोड़ें",
      checkBtn: "जांचें", startBtn: "शुरू", stopAudioBtn: "रोकें", exportBtn: "JSON निर्यात", deleteAllBtn: "सब हटाएं",
      nav_scan: "स्कैन", nav_history: "इतिहास", nav_diagnostics: "जांच", nav_clinics: "क्लिनिक और सेवाएं",
      nav_tasks: "कार्य", nav_habits: "आदतें", nav_calendar: "कैलेंडर", nav_audio: "ऑडियो रिलैक्स",
      nav_messenger: "संदेश", nav_progress: "प्रगति और ईको", nav_rewards: "पुरस्कार", nav_settings: "प्रोफ़ाइल और सेटिंग्स"
    },
    zh: {
      installBtn: "安装", enterBtn: "进入", helpTitle: "帮助与联系", sendBtn: "发送",
      copyBtn: "复制", saveBtn: "保存", savedMsg: "已保存。", clearBtn: "清除", addBtn: "添加",
      checkBtn: "检查", startBtn: "开始", stopAudioBtn: "停止", exportBtn: "导出 JSON", deleteAllBtn: "全部删除",
      nav_scan: "扫描", nav_history: "历史", nav_diagnostics: "诊断", nav_clinics: "医院与服务",
      nav_tasks: "任务", nav_habits: "习惯", nav_calendar: "日历", nav_audio: "音频放松",
      nav_messenger: "消息", nav_progress: "进度与环保", nav_rewards: "奖励", nav_settings: "资料与设置"
    },
    ja: {
      installBtn: "インストール", enterBtn: "開始", helpTitle: "ヘルプとお問い合わせ", sendBtn: "送信",
      copyBtn: "コピー", saveBtn: "保存", savedMsg: "保存しました。", clearBtn: "クリア", addBtn: "追加",
      checkBtn: "確認", startBtn: "開始", stopAudioBtn: "停止", exportBtn: "JSON出力", deleteAllBtn: "すべて削除",
      nav_scan: "スキャン", nav_history: "履歴", nav_diagnostics: "診断", nav_clinics: "病院とサービス",
      nav_tasks: "タスク", nav_habits: "習慣", nav_calendar: "カレンダー", nav_audio: "オーディオリラックス",
      nav_messenger: "メッセンジャー", nav_progress: "進捗とエコ", nav_rewards: "報酬", nav_settings: "プロフィールと設定"
    },
    ko: {
      installBtn: "설치", enterBtn: "시작", helpTitle: "도움말 및 문의", sendBtn: "보내기",
      copyBtn: "복사", saveBtn: "저장", savedMsg: "저장됨.", clearBtn: "지우기", addBtn: "추가",
      checkBtn: "확인", startBtn: "시작", stopAudioBtn: "정지", exportBtn: "JSON 내보내기", deleteAllBtn: "모두 삭제",
      nav_scan: "스캔", nav_history: "기록", nav_diagnostics: "진단", nav_clinics: "병원 및 서비스",
      nav_tasks: "할 일", nav_habits: "습관", nav_calendar: "캘린더", nav_audio: "오디오 릴랙스",
      nav_messenger: "메신저", nav_progress: "진행 및 에코", nav_rewards: "보상", nav_settings: "프로필 및 설정"
    }
  };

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
