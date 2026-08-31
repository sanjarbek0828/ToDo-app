/**
 * Internationalization (i18n) Module
 * Supports English (en), Uzbek (uz), and Russian (ru)
 */

export const translations = {
  en: {
    app_title: "TaskFlow",
    app_tagline: "Stay focused, get things done",
    search_placeholder: "Search tasks...",
    filter_all: "All",
    filter_active: "Active",
    filter_completed: "Done",
    filter_overdue: "Overdue",
    filter_today: "Today",
    filter_this_week: "This Week",
    filter_priority: "Priority",
    sort_due_date: "Sort: Due Date",
    sort_priority: "Sort: Priority",
    sort_alphabetical: "Sort: Alphabetical",
    sort_created: "Sort: Created",
    streak_label: "day streak",
    today_progress: "Today's Progress",
    stats_tasks_completed: "tasks completed",
    stats_keep_going: "Keep the momentum going!",
    stats_all_done: "All tasks completed! Great job! 🎉",
    stats_no_tasks_today: "No tasks scheduled for today.",
    nav_home: "Tasks",
    nav_categories: "Categories",
    nav_stats: "Stats",
    nav_settings: "Settings",
    category_all: "All",
    category_work: "Work",
    category_personal: "Personal",
    category_study: "Study",
    category_home: "Home",
    category_add: "+ New",
    priority_urgent: "Urgent",
    priority_high: "High",
    priority_medium: "Medium",
    priority_low: "Low",
    btn_new_task: "New Task",
    modal_new_task_title: "Create New Task",
    modal_edit_task_title: "Edit Task",
    modal_category_title: "Create Category",
    label_task_title: "Task Title",
    placeholder_task_title: "What needs to be done?",
    label_task_desc: "Description (Optional)",
    placeholder_task_desc: "Add details, notes or links...",
    label_category: "Category",
    label_priority: "Priority Level",
    label_due_date: "Due Date & Time",
    label_reminder: "Reminder Notification",
    reminder_none: "No reminder",
    reminder_at_due: "At due time",
    reminder_5m: "5 minutes before",
    reminder_15m: "15 minutes before",
    reminder_1h: "1 hour before",
    reminder_1d: "1 day before",
    label_recurring: "Recurring Repeat",
    recurring_none: "Does not repeat",
    recurring_daily: "Daily",
    recurring_weekly: "Weekly",
    recurring_monthly: "Monthly",
    label_subtasks: "Subtasks Checklist",
    placeholder_add_subtask: "Add subtask...",
    btn_add_subtask: "Add",
    btn_save: "Save Task",
    btn_cancel: "Cancel",
    btn_delete: "Delete",
    btn_update: "Update",
    empty_no_tasks: "No tasks found",
    empty_no_tasks_desc: "Tap the '+' button below to add your first task.",
    empty_no_match: "No matching tasks",
    empty_no_match_desc: "Try searching with a different keyword or filter.",
    empty_all_completed: "All caught up!",
    empty_all_completed_desc: "You have completed all your tasks in this view.",
    stats_overview_title: "Statistics & Insights",
    stats_total_tasks: "Total Tasks",
    stats_completed_rate: "Completion Rate",
    stats_current_streak: "Current Streak",
    stats_best_streak: "Best Streak",
    stats_weekly_activity: "Weekly Activity",
    settings_title: "Preferences & Settings",
    settings_appearance: "Appearance",
    settings_theme_label: "Theme Mode",
    settings_theme_system: "Auto",
    settings_theme_dark: "Dark",
    settings_theme_light: "Light",
    settings_language_label: "Language",
    settings_haptics_label: "Haptic Feedback",
    settings_haptics_desc: "Vibrate on button taps & completion",
    settings_notifications_label: "Notifications",
    settings_notifications_desc: "Allow task reminders & alarms",
    settings_data_management: "Data Management",
    settings_export_label: "Backup Data (JSON)",
    settings_export_desc: "Export all tasks and categories",
    settings_export_btn: "Export Backup",
    settings_import_label: "Restore Data (JSON)",
    settings_import_desc: "Import backup file to restore tasks",
    settings_import_btn: "Import File",
    settings_clear_label: "Reset All Data",
    settings_clear_desc: "Permanently delete all tasks & categories",
    settings_clear_btn: "Clear Everything",
    confirm_delete_task: "Are you sure you want to delete this task?",
    confirm_clear_all: "Warning: This will permanently delete all tasks, categories, and statistics. Proceed?",
    toast_task_created: "Task created successfully!",
    toast_task_updated: "Task updated!",
    toast_task_deleted: "Task deleted.",
    toast_task_completed: "Task completed! 🎉",
    toast_backup_exported: "Backup downloaded successfully!",
    toast_backup_imported: "Backup restored successfully!",
    toast_error_import: "Invalid backup file format.",
    toast_category_added: "Category created!",
    toast_notif_enabled: "Notifications enabled!",
    toast_notif_blocked: "Notification permission was blocked.",
    overdue_tag: "Overdue",
    today_tag: "Today",
    tomorrow_tag: "Tomorrow",
    days_short: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
  },
  uz: {
    app_title: "TaskFlow",
    app_tagline: "Diqqatingizni jamlang, rejalarni bajaring",
    search_placeholder: "Vazifalarni qidirish...",
    filter_all: "Barchasi",
    filter_active: "Faol",
    filter_completed: "Bajarilgan",
    filter_overdue: "Muddati o'tgan",
    filter_today: "Bugun",
    filter_this_week: "Shu hafta",
    filter_priority: "Muhimlik",
    sort_due_date: "Tartib: Muddat",
    sort_priority: "Tartib: Muhimlik",
    sort_alphabetical: "Tartib: Alifbo",
    sort_created: "Tartib: Yaratilgan",
    streak_label: "kunlik seriya",
    today_progress: "Bugungi natija",
    stats_tasks_completed: "vazifa bajarildi",
    stats_keep_going: "Shu zaylda davom eting!",
    stats_all_done: "Barcha vazifalar bajarildi! Ajoyib! 🎉",
    stats_no_tasks_today: "Bugun uchun vazifalar rejalashtirilmagan.",
    nav_home: "Vazifalar",
    nav_categories: "Kategoriyalar",
    nav_stats: "Statistika",
    nav_settings: "Sozlamalar",
    category_all: "Barchasi",
    category_work: "Ish",
    category_personal: "Shaxsiy",
    category_study: "O'qish",
    category_home: "Uy",
    category_add: "+ Yangi",
    priority_urgent: "Shoshilinch",
    priority_high: "Yuqori",
    priority_medium: "O'rta",
    priority_low: "Past",
    btn_new_task: "Yangi vazifa",
    modal_new_task_title: "Yangi vazifa yaratish",
    modal_edit_task_title: "Vazifani tahrirlash",
    modal_category_title: "Kategoriya yaratish",
    label_task_title: "Vazifa nomi",
    placeholder_task_title: "Nima qilish kerak?",
    label_task_desc: "Tavsif (ixtiyoriy)",
    placeholder_task_desc: "Tafsilotlar, eslatmalar...",
    label_category: "Kategoriya",
    label_priority: "Muhimlik darajasi",
    label_due_date: "Muddat va vaqt",
    label_reminder: "Eslatma bildirishnomasi",
    reminder_none: "Eslatmasiz",
    reminder_at_due: "Belgilangan vaqtda",
    reminder_5m: "5 daqiqa oldin",
    reminder_15m: "15 daqiqa oldin",
    reminder_1h: "1 soat oldin",
    reminder_1d: "1 kun oldin",
    label_recurring: "Takrorlanish",
    recurring_none: "Takrorlanmaydi",
    recurring_daily: "Har kuni",
    recurring_weekly: "Har hafta",
    recurring_monthly: "Har oy",
    label_subtasks: "Kichik vazifalar ro'yxati",
    placeholder_add_subtask: "Kichik vazifa qo'shish...",
    btn_add_subtask: "Qo'shish",
    btn_save: "Saqlash",
    btn_cancel: "Bekor qilish",
    btn_delete: "O'chirish",
    btn_update: "Yangilash",
    empty_no_tasks: "Vazifalar yo'q",
    empty_no_tasks_desc: "Yangi vazifa qo'shish uchun pastdagi '+' tugmasini bosing.",
    empty_no_match: "Mos vazifa topilmadi",
    empty_no_match_desc: "Boshqa so'z yoki filtr bilan qidiring.",
    empty_all_completed: "Barchasi tayyor!",
    empty_all_completed_desc: "Ushbu bo'limdagi hamma vazifalar bajarildi.",
    stats_overview_title: "Statistika va Tahlil",
    stats_total_tasks: "Jami vazifalar",
    stats_completed_rate: "Bajarish foizi",
    stats_current_streak: "Joriy seriya",
    stats_best_streak: "Eng yaxshi rekord",
    stats_weekly_activity: "Haftalik faollik",
    settings_title: "Sozlamalar",
    settings_appearance: "Ko'rinish",
    settings_theme_label: "Mavzu",
    settings_theme_system: "Avto",
    settings_theme_dark: "Qorong'i",
    settings_theme_light: "Yorug'",
    settings_language_label: "Til",
    settings_haptics_label: "Tebranish (Haptic)",
    settings_haptics_desc: "Tugmalar bosilganda tebranish",
    settings_notifications_label: "Bildirishnomalar",
    settings_notifications_desc: "Vazifalar eslatmalariga ruxsat",
    settings_data_management: "Ma'lumotlarni boshqarish",
    settings_export_label: "Zaxira nusxa olish (JSON)",
    settings_export_desc: "Barcha ma'lumotlarni yuklab olish",
    settings_export_btn: "Nusxa olish",
    settings_import_label: "Nusxadan tiklash (JSON)",
    settings_import_desc: "Zaxira faylni yuklab tiklash",
    settings_import_btn: "Faylni tiklash",
    settings_clear_label: "Barcha ma'lumotlarni tozalash",
    settings_clear_desc: "Barcha vazifa va kategoriyalarni o'chirish",
    settings_clear_btn: "Hammasini o'chirish",
    confirm_delete_task: "Bu vazifani o'chirmoqchimisiz?",
    confirm_clear_all: "Diqqat: barcha ma'lumotlar o'chiriladi. Davom etasizmi?",
    toast_task_created: "Vazifa muvaffaqiyatli yaratildi!",
    toast_task_updated: "Vazifa yangilandi!",
    toast_task_deleted: "Vazifa o'chirildi.",
    toast_task_completed: "Vazifa bajarildi! 🎉",
    toast_backup_exported: "Zaxira fayl yuklab olindi!",
    toast_backup_imported: "Ma'lumotlar tiklandi!",
    toast_error_import: "Noto'g'ri zaxira fayl formati.",
    toast_category_added: "Kategoriya yaratildi!",
    toast_notif_enabled: "Bildirishnomalar yoqildi!",
    toast_notif_blocked: "Bildirishnomalarga ruxsat berilmadi.",
    overdue_tag: "Muddati o'tgan",
    today_tag: "Bugun",
    tomorrow_tag: "Ertaga",
    days_short: ["Yak", "Dush", "Sesh", "Chor", "Pay", "Jum", "Shan"]
  },
  ru: {
    app_title: "TaskFlow",
    app_tagline: "Фокусируйтесь и достигайте целей",
    search_placeholder: "Поиск задач...",
    filter_all: "Все",
    filter_active: "Активные",
    filter_completed: "Готово",
    filter_overdue: "Просроченные",
    filter_today: "Сегодня",
    filter_this_week: "На этой неделе",
    filter_priority: "Приоритет",
    sort_due_date: "Сортировка: Срок",
    sort_priority: "Сортировка: Приоритет",
    sort_alphabetical: "Сортировка: По алфавиту",
    sort_created: "Сортировка: Дата создания",
    streak_label: "дней подряд",
    today_progress: "Прогресс за сегодня",
    stats_tasks_completed: "задач выполнено",
    stats_keep_going: "Так держать!",
    stats_all_done: "Все задачи на сегодня выполнены! 🎉",
    stats_no_tasks_today: "На сегодня задач нет.",
    nav_home: "Задачи",
    nav_categories: "Категории",
    nav_stats: "Статистика",
    nav_settings: "Настройки",
    category_all: "Все",
    category_work: "Работа",
    category_personal: "Личное",
    category_study: "Учеба",
    category_home: "Дом",
    category_add: "+ Создать",
    priority_urgent: "Срочно",
    priority_high: "Высокий",
    priority_medium: "Средний",
    priority_low: "Низкий",
    btn_new_task: "Новая задача",
    modal_new_task_title: "Создать задачу",
    modal_edit_task_title: "Редактировать задачу",
    modal_category_title: "Создать категорию",
    label_task_title: "Название задачи",
    placeholder_task_title: "Что нужно сделать?",
    label_task_desc: "Описание (необязательно)",
    placeholder_task_desc: "Добавьте детали, заметки...",
    label_category: "Категория",
    label_priority: "Приоритет",
    label_due_date: "Срок и время",
    label_reminder: "Напоминание",
    reminder_none: "Без напоминания",
    reminder_at_due: "В момент срока",
    reminder_5m: "За 5 минут",
    reminder_15m: "За 15 минут",
    reminder_1h: "За 1 час",
    reminder_1d: "За 1 день",
    label_recurring: "Повторение",
    recurring_none: "Не повторять",
    recurring_daily: "Каждый день",
    recurring_weekly: "Каждую неделю",
    recurring_monthly: "Каждый месяц",
    label_subtasks: "Список подзадач",
    placeholder_add_subtask: "Добавить подзадачу...",
    btn_add_subtask: "Добавить",
    btn_save: "Сохранить",
    btn_cancel: "Отмена",
    btn_delete: "Удалить",
    btn_update: "Обновить",
    empty_no_tasks: "Задач пока нет",
    empty_no_tasks_desc: "Нажмите кнопку '+' ниже, чтобы создать первую задачу.",
    empty_no_match: "Ничего не найдено",
    empty_no_match_desc: "Попробуйте изменить поисковый запрос или фильтр.",
    empty_all_completed: "Все сделано!",
    empty_all_completed_desc: "Все задачи в этом списке завершены.",
    stats_overview_title: "Статистика и аналитика",
    stats_total_tasks: "Всего задач",
    stats_completed_rate: "Процент выполнения",
    stats_current_streak: "Текущая серия",
    stats_best_streak: "Лучший рекорд",
    stats_weekly_activity: "Активность за неделю",
    settings_title: "Настройки",
    settings_appearance: "Оформление",
    settings_theme_label: "Тема",
    settings_theme_system: "Авто",
    settings_theme_dark: "Темная",
    settings_theme_light: "Светлая",
    settings_language_label: "Язык",
    settings_haptics_label: "Вибрация (Haptic)",
    settings_haptics_desc: "Тактильный отклик при нажатии",
    settings_notifications_label: "Уведомления",
    settings_notifications_desc: "Напоминания о задачах",
    settings_data_management: "Управление данными",
    settings_export_label: "Экспорт данных (JSON)",
    settings_export_desc: "Сохранить резервную копию",
    settings_export_btn: "Скачать копию",
    settings_import_label: "Импорт данных (JSON)",
    settings_import_desc: "Восстановить из файла",
    settings_import_btn: "Выбрать файл",
    settings_clear_label: "Сброс всех данных",
    settings_clear_desc: "Удалить все задачи и категории навсегда",
    settings_clear_btn: "Очистить все",
    confirm_delete_task: "Вы уверены, что хотите удалить эту задачу?",
    confirm_clear_all: "Внимание: все задачи, категории и статистика будут удалены безвозвратно. Продолжить?",
    toast_task_created: "Задача успешно создана!",
    toast_task_updated: "Задача обновлена!",
    toast_task_deleted: "Задача удалена.",
    toast_task_completed: "Задача выполнена! 🎉",
    toast_backup_exported: "Резервная копия сохранена!",
    toast_backup_imported: "Данные успешно восстановлены!",
    toast_error_import: "Неверный формат файла резервной копии.",
    toast_category_added: "Категория создана!",
    toast_notif_enabled: "Уведомления включены!",
    toast_notif_blocked: "Разрешение на уведомления отклонено.",
    overdue_tag: "Просрочено",
    today_tag: "Сегодня",
    tomorrow_tag: "Завтра",
    days_short: ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"]
  }
};

let currentLanguage = 'en';

export function initI18n(savedLang) {
  if (savedLang && translations[savedLang]) {
    currentLanguage = savedLang;
  } else {
    // Detect system browser language
    const sysLang = typeof navigator !== 'undefined' && navigator.language ? navigator.language.slice(0, 2).toLowerCase() : 'en';
    if (translations[sysLang]) {
      currentLanguage = sysLang;
    } else {
      currentLanguage = 'en';
    }
  }
  if (typeof document !== 'undefined') {
    applyTranslations();
  }
  return currentLanguage;
}

export function setLanguage(lang) {
  if (translations[lang]) {
    currentLanguage = lang;
    if (typeof document !== 'undefined') {
      applyTranslations();
    }
    return true;
  }
  return false;
}

export function getLanguage() {
  return currentLanguage;
}

export function t(key, params = {}) {
  const dict = translations[currentLanguage] || translations.en;
  let text = dict[key] || translations.en[key] || key;
  for (const [paramKey, paramVal] of Object.entries(params)) {
    text = text.replace(new RegExp(`{${paramKey}}`, 'g'), paramVal);
  }
  return text;
}

export function applyTranslations() {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = currentLanguage;
  
  // Elements with data-i18n attribute
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (key) {
      el.textContent = t(key);
    }
  });

  // Elements with data-i18n-placeholder
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (key) {
      el.setAttribute('placeholder', t(key));
    }
  });

  // Elements with data-i18n-title
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const key = el.getAttribute('data-i18n-title');
    if (key) {
      el.setAttribute('title', t(key));
    }
  });
}
