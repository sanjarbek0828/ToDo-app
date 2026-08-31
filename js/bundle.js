/**
 * TaskFlow Application Bundle (Pure Vanilla JS)
 * Runs directly on file:/// without CORS restrictions and in Capacitor Android WebViews.
 */
(function() {
  'use strict';


// ==================== i18n.js ====================
/**
 * Internationalization (i18n) Module
 * Supports English (en), Uzbek (uz), and Russian (ru)
 */

const translations = {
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

function initI18n(savedLang) {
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

function setLanguage(lang) {
  if (translations[lang]) {
    currentLanguage = lang;
    if (typeof document !== 'undefined') {
      applyTranslations();
    }
    return true;
  }
  return false;
}

function getLanguage() {
  return currentLanguage;
}

function t(key, params = {}) {
  const dict = translations[currentLanguage] || translations.en;
  let text = dict[key] || translations.en[key] || key;
  for (const [paramKey, paramVal] of Object.entries(params)) {
    text = text.replace(new RegExp(`{${paramKey}}`, 'g'), paramVal);
  }
  return text;
}

function applyTranslations() {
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


// ==================== storage.js ====================
/**
 * Storage Module - Offline-first LocalStorage & IndexedDB Data Layer
 * Handles data persistence, starter mock data, JSON Export/Import, and settings.
 */

const STORAGE_KEYS = {
  TASKS: 'taskflow_tasks_v1',
  CATEGORIES: 'taskflow_categories_v1',
  SETTINGS: 'taskflow_settings_v1',
  STATS: 'taskflow_stats_v1'
};

const DEFAULT_CATEGORIES = [
  { id: 'work', name: 'Work', color: '#6366f1', icon: 'briefcase', isDefault: true },
  { id: 'personal', name: 'Personal', color: '#06b6d4', icon: 'user', isDefault: true },
  { id: 'study', name: 'Study', color: '#10b981', icon: 'book-open', isDefault: true },
  { id: 'home', name: 'Home', color: '#f59e0b', icon: 'home', isDefault: true }
];

const DEFAULT_SETTINGS = {
  theme: 'system', // 'system' | 'dark' | 'light'
  language: 'en',  // 'en' | 'uz' | 'ru'
  hapticsEnabled: true,
  notificationsEnabled: true,
  soundEnabled: true
};

const DEFAULT_STATS = {
  streak: 1,
  bestStreak: 1,
  lastCompletedDate: null,
  history: {} // YYYY-MM-DD: count
};

/**
 * Returns initial sample tasks for first-time users.
 */
function getInitialSampleTasks() {
  const now = new Date();
  const todayDue = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 18, 0).toISOString();
  const tomorrowDue = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 12, 0).toISOString();

  return [
    {
      id: 'task_sample_1',
      title: 'Welcome to TaskFlow! 👋',
      description: 'Explore task priorities, drag & drop to reorder, and swipe to complete or delete.',
      category: 'personal',
      priority: 'high', // 'urgent' | 'high' | 'medium' | 'low'
      dueDate: todayDue,
      reminder: '15m',
      recurring: 'none',
      completed: false,
      completedAt: null,
      createdAt: new Date().toISOString(),
      order: 0,
      subtasks: [
        { id: 'sub_1_1', title: 'Tap checkbox to complete a task', completed: false },
        { id: 'sub_1_2', title: 'Swipe right to quickly complete', completed: false },
        { id: 'sub_1_3', title: 'Swipe left to quickly delete', completed: false }
      ]
    },
    {
      id: 'task_sample_2',
      title: 'Setup Custom Categories & Colors',
      description: 'Create unique tags with your preferred color palettes in the Categories tab.',
      category: 'work',
      priority: 'medium',
      dueDate: tomorrowDue,
      reminder: 'none',
      recurring: 'weekly',
      completed: false,
      completedAt: null,
      createdAt: new Date().toISOString(),
      order: 1,
      subtasks: []
    }
  ];
}

const Storage = {
  /**
   * Loads all tasks from storage.
   */
  getTasks() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.TASKS);
      if (!data) {
        const initial = getInitialSampleTasks();
        this.saveTasks(initial);
        return initial;
      }
      return JSON.parse(data) || [];
    } catch (e) {
      console.error('Failed to parse tasks from localStorage:', e);
      return [];
    }
  },

  /**
   * Saves task array to storage.
   */
  saveTasks(tasks) {
    try {
      localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
      return true;
    } catch (e) {
      console.error('Failed to save tasks to localStorage:', e);
      return false;
    }
  },

  /**
   * Loads categories from storage.
   */
  getCategories() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CATEGORIES);
      if (!data) {
        this.saveCategories(DEFAULT_CATEGORIES);
        return DEFAULT_CATEGORIES;
      }
      return JSON.parse(data) || DEFAULT_CATEGORIES;
    } catch (e) {
      console.error('Failed to load categories:', e);
      return DEFAULT_CATEGORIES;
    }
  },

  /**
   * Saves categories list.
   */
  saveCategories(categories) {
    try {
      localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
      return true;
    } catch (e) {
      console.error('Failed to save categories:', e);
      return false;
    }
  },

  /**
   * Loads settings with defaults fallback.
   */
  getSettings() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      if (!data) return { ...DEFAULT_SETTINGS };
      return { ...DEFAULT_SETTINGS, ...JSON.parse(data) };
    } catch (e) {
      return { ...DEFAULT_SETTINGS };
    }
  },

  /**
   * Saves settings object.
   */
  saveSettings(settings) {
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
      return true;
    } catch (e) {
      return false;
    }
  },

  /**
   * Loads statistics object.
   */
  getStats() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.STATS);
      if (!data) return { ...DEFAULT_STATS };
      return { ...DEFAULT_STATS, ...JSON.parse(data) };
    } catch (e) {
      return { ...DEFAULT_STATS };
    }
  },

  /**
   * Saves statistics object.
   */
  saveStats(stats) {
    try {
      localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(stats));
      return true;
    } catch (e) {
      return false;
    }
  },

  /**
   * Exports all app state into a JSON backup object and triggers browser download.
   */
  exportDataJSON() {
    const backup = {
      version: '1.0',
      exportedAt: new Date().toISOString(),
      tasks: this.getTasks(),
      categories: this.getCategories(),
      settings: this.getSettings(),
      stats: this.getStats()
    };

    const jsonStr = JSON.stringify(backup, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateStr = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `taskflow_backup_${dateStr}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    return true;
  },

  /**
   * Imports data from a JSON file content string.
   */
  importDataJSON(jsonString) {
    try {
      const parsed = JSON.parse(jsonString);
      if (!parsed || (!Array.isArray(parsed.tasks) && !Array.isArray(parsed.categories))) {
        throw new Error('Invalid structure');
      }

      if (Array.isArray(parsed.tasks)) {
        this.saveTasks(parsed.tasks);
      }
      if (Array.isArray(parsed.categories)) {
        this.saveCategories(parsed.categories);
      }
      if (parsed.settings) {
        this.saveSettings(parsed.settings);
      }
      if (parsed.stats) {
        this.saveStats(parsed.stats);
      }
      return true;
    } catch (e) {
      console.error('Import failed:', e);
      return false;
    }
  },

  /**
   * Resets all app storage to fresh state.
   */
  clearAll() {
    localStorage.removeItem(STORAGE_KEYS.TASKS);
    localStorage.removeItem(STORAGE_KEYS.CATEGORIES);
    localStorage.removeItem(STORAGE_KEYS.SETTINGS);
    localStorage.removeItem(STORAGE_KEYS.STATS);
  }
};


// ==================== notifications.js ====================
/**
 * Notifications & Haptics Engine
 * Provides Capacitor LocalNotifications & Haptics integration with browser fallbacks.
 */

// Capacitor Global Objects (available when running in native webview)
const Capacitor = typeof window !== 'undefined' ? window.Capacitor : undefined;
const LocalNotifications = Capacitor?.Plugins?.LocalNotifications;
const Haptics = Capacitor?.Plugins?.Haptics;

class NotificationService {
  constructor() {
    this.hasPermission = false;
    this.audioCtx = null;
  }

  /**
   * Initializes permission and notification channels.
   */
  async init() {
    if (LocalNotifications) {
      try {
        const permStatus = await LocalNotifications.checkPermissions();
        if (permStatus.display === 'granted') {
          this.hasPermission = true;
        } else {
          const req = await LocalNotifications.requestPermissions();
          this.hasPermission = req.display === 'granted';
        }

        // Create notification channel for Android 8.0+
        await LocalNotifications.createChannel({
          id: 'task_reminders',
          name: 'Task Reminders',
          description: 'Notifications for task due dates and reminders',
          importance: 4, // High
          visibility: 1, // Public
          vibration: true,
          sound: 'default'
        });
      } catch (e) {
        console.warn('Capacitor LocalNotifications init warning:', e);
      }
    } else if ('Notification' in window) {
      if (Notification.permission === 'granted') {
        this.hasPermission = true;
      }
    }
  }

  /**
   * Requests user permission for notifications.
   */
  async requestPermission() {
    if (LocalNotifications) {
      try {
        const req = await LocalNotifications.requestPermissions();
        this.hasPermission = req.display === 'granted';
        return this.hasPermission;
      } catch (e) {
        return false;
      }
    } else if ('Notification' in window) {
      try {
        const res = await Notification.requestPermission();
        this.hasPermission = res === 'granted';
        return this.hasPermission;
      } catch (e) {
        return false;
      }
    }
    return false;
  }

  /**
   * Calculates reminder trigger date.
   */
  getReminderTime(dueDateString, reminderType) {
    if (!dueDateString || !reminderType || reminderType === 'none') return null;
    const dueTime = new Date(dueDateString).getTime();
    if (isNaN(dueTime)) return null;

    let offsetMs = 0;
    switch (reminderType) {
      case '5m':  offsetMs = 5 * 60 * 1000; break;
      case '15m': offsetMs = 15 * 60 * 1000; break;
      case '1h':  offsetMs = 60 * 60 * 1000; break;
      case '1d':  offsetMs = 24 * 60 * 60 * 1000; break;
      case 'at_due':
      default:
        offsetMs = 0;
        break;
    }

    const triggerTime = dueTime - offsetMs;
    // Don't schedule for past times
    if (triggerTime <= Date.now()) return null;
    return new Date(triggerTime);
  }

  /**
   * Schedules a notification for a task.
   */
  async scheduleTask(task) {
    if (!task || task.completed) return;
    const triggerDate = this.getReminderTime(task.dueDate, task.reminder);
    if (!triggerDate) return;

    // Numerical hash for notification ID
    const notifId = Math.abs(this.hashCode(task.id)) % 2147483647;

    if (LocalNotifications && this.hasPermission) {
      try {
        await LocalNotifications.schedule({
          notifications: [
            {
              id: notifId,
              title: `Task Reminder: ${task.title}`,
              body: task.description || 'You have an upcoming task due soon!',
              schedule: { at: triggerDate },
              channelId: 'task_reminders',
              smallIcon: 'ic_stat_icon',
              iconColor: '#6366f1',
              actionTypeId: '',
              extra: { taskId: task.id }
            }
          ]
        });
      } catch (e) {
        console.warn('Failed to schedule local notification:', e);
      }
    } else {
      // In browser mode: fallback timer if within current session
      const delayMs = triggerDate.getTime() - Date.now();
      if (delayMs > 0 && delayMs < 86400000) { // schedule up to 24h in browser
        setTimeout(() => {
          this.triggerBrowserAlert(task);
        }, delayMs);
      }
    }
  }

  /**
   * Cancels a scheduled task notification.
   */
  async cancelTask(taskId) {
    if (!taskId) return;
    const notifId = Math.abs(this.hashCode(taskId)) % 2147483647;
    if (LocalNotifications) {
      try {
        await LocalNotifications.cancel({
          notifications: [{ id: notifId }]
        });
      } catch (e) {
        console.warn('Failed to cancel local notification:', e);
      }
    }
  }

  /**
   * Browser alert fallback with Web Notification + Audio Chime
   */
  triggerBrowserAlert(task) {
    this.playChimeSound();
    if ('Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification(`Task Reminder: ${task.title}`, {
          body: task.description || 'You have an upcoming task due now!',
          icon: './assets/icons/icon-192.png'
        });
      } catch (e) {}
    }
  }

  /**
   * Web Audio API 2-Tone Melodic Chime (Pure synthesized sound, 0 external files)
   */
  playChimeSound() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!this.audioCtx) {
        this.audioCtx = new AudioCtx();
      }
      if (this.audioCtx.state === 'suspended') {
        this.audioCtx.resume();
      }

      const now = this.audioCtx.currentTime;
      // Tone 1: 523.25 Hz (C5)
      const osc1 = this.audioCtx.createOscillator();
      const gain1 = this.audioCtx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(523.25, now);
      gain1.gain.setValueAtTime(0, now);
      gain1.gain.linearRampToValueAtTime(0.18, now + 0.04);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      osc1.connect(gain1);
      gain1.connect(this.audioCtx.destination);
      osc1.start(now);
      osc1.stop(now + 0.35);

      // Tone 2: 783.99 Hz (G5)
      const osc2 = this.audioCtx.createOscillator();
      const gain2 = this.audioCtx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(783.99, now + 0.12);
      gain2.gain.setValueAtTime(0, now + 0.12);
      gain2.gain.linearRampToValueAtTime(0.22, now + 0.16);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
      osc2.connect(gain2);
      gain2.connect(this.audioCtx.destination);
      osc2.start(now + 0.12);
      osc2.stop(now + 0.55);
    } catch (e) {
      console.warn('Audio chime error:', e);
    }
  }

  /**
   * Haptic vibration feedback for UI interactions.
   */
  async hapticImpact(style = 'light') {
    if (Haptics) {
      try {
        const impactStyle = style === 'medium' ? 'MEDIUM' : style === 'heavy' ? 'HEAVY' : 'LIGHT';
        await Haptics.impact({ style: impactStyle });
        return;
      } catch (e) {}
    }

    // Web Vibrate API fallback
    if ('vibrate' in navigator) {
      try {
        const duration = style === 'heavy' ? 40 : style === 'medium' ? 25 : 12;
        navigator.vibrate(duration);
      } catch (e) {}
    }
  }

  /**
   * Haptic celebration notification for task completion.
   */
  async hapticNotification(type = 'success') {
    if (Haptics) {
      try {
        await Haptics.notification({ type: type.toUpperCase() });
        return;
      } catch (e) {}
    }

    if ('vibrate' in navigator) {
      try {
        navigator.vibrate([15, 40, 20]);
      } catch (e) {}
    }
  }

  hashCode(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = (hash << 5) - hash + str.charCodeAt(i);
      hash |= 0;
    }
    return hash;
  }
}

const Notifications = new NotificationService();


// ==================== tasks.js ====================
/**
 * Tasks Logic & Data Management Engine
 * Handles Task CRUD, Recurring Rules, Subtasks, Filtering, Sorting, and Streak Calculations.
 */




class TaskManager {
  constructor() {
    this.tasks = Storage.getTasks();
    this.categories = Storage.getCategories();
    this.stats = Storage.getStats();
  }

  /**
   * Generates a unique task identifier.
   */
  generateId(prefix = 'task') {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).substr(2, 5)}`;
  }

  /**
   * Adds a new task.
   */
  addTask(taskData) {
    const newTask = {
      id: this.generateId('task'),
      title: taskData.title.trim(),
      description: (taskData.description || '').trim(),
      category: taskData.category || 'personal',
      priority: taskData.priority || 'medium', // urgent | high | medium | low
      dueDate: taskData.dueDate || null,
      reminder: taskData.reminder || 'none',
      recurring: taskData.recurring || 'none', // none | daily | weekly | monthly
      completed: false,
      completedAt: null,
      createdAt: new Date().toISOString(),
      order: this.tasks.length,
      subtasks: Array.isArray(taskData.subtasks)
        ? taskData.subtasks.map((st, i) => ({
            id: st.id || this.generateId('sub'),
            title: st.title.trim(),
            completed: Boolean(st.completed)
          }))
        : []
    };

    this.tasks.unshift(newTask);
    this.saveTasks();
    Notifications.scheduleTask(newTask);
    return newTask;
  }

  /**
   * Updates an existing task.
   */
  updateTask(id, updates) {
    const index = this.tasks.findIndex(t => t.id === id);
    if (index === -1) return null;

    const existing = this.tasks[index];
    const updated = {
      ...existing,
      ...updates,
      title: updates.title !== undefined ? updates.title.trim() : existing.title,
      description: updates.description !== undefined ? updates.description.trim() : existing.description,
      updatedAt: new Date().toISOString()
    };

    this.tasks[index] = updated;
    this.saveTasks();

    // Re-schedule notification
    Notifications.cancelTask(id);
    if (!updated.completed) {
      Notifications.scheduleTask(updated);
    }

    return updated;
  }

  /**
   * Deletes a task by ID.
   */
  deleteTask(id) {
    const index = this.tasks.findIndex(t => t.id === id);
    if (index === -1) return false;

    this.tasks.splice(index, 1);
    this.saveTasks();
    Notifications.cancelTask(id);
    return true;
  }

  /**
   * Toggles task completion state.
   * Handles recurring tasks and streak calculation.
   */
  toggleTask(id) {
    const task = this.tasks.find(t => t.id === id);
    if (!task) return null;

    task.completed = !task.completed;
    task.completedAt = task.completed ? new Date().toISOString() : null;

    if (task.completed) {
      // Mark all subtasks as completed too if parent completed
      if (task.subtasks && task.subtasks.length > 0) {
        task.subtasks.forEach(st => (st.completed = true));
      }

      this.recordTaskCompletion();
      Notifications.cancelTask(task.id);

      // Handle Recurring Tasks
      if (task.recurring && task.recurring !== 'none') {
        this.scheduleNextRecurringOccurrence(task);
      }
    }

    this.saveTasks();
    return task;
  }

  /**
   * Schedules the next occurrence of a recurring task.
   */
  scheduleNextRecurringOccurrence(task) {
    if (!task.dueDate) return;
    const currentDue = new Date(task.dueDate);
    const nextDue = new Date(currentDue);

    switch (task.recurring) {
      case 'daily':
        nextDue.setDate(nextDue.getDate() + 1);
        break;
      case 'weekly':
        nextDue.setDate(nextDue.getDate() + 7);
        break;
      case 'monthly':
        nextDue.setMonth(nextDue.getMonth() + 1);
        break;
      default:
        return;
    }

    // Reset subtasks for the new instance
    const freshSubtasks = (task.subtasks || []).map(st => ({
      id: this.generateId('sub'),
      title: st.title,
      completed: false
    }));

    const nextTask = {
      ...task,
      id: this.generateId('task'),
      dueDate: nextDue.toISOString(),
      completed: false,
      completedAt: null,
      createdAt: new Date().toISOString(),
      subtasks: freshSubtasks,
      order: this.tasks.length
    };

    this.tasks.unshift(nextTask);
    Notifications.scheduleTask(nextTask);
  }

  /**
   * Toggles a subtask's completion status.
   */
  toggleSubtask(taskId, subtaskId) {
    const task = this.tasks.find(t => t.id === taskId);
    if (!task || !task.subtasks) return null;

    const subtask = task.subtasks.find(s => s.id === subtaskId);
    if (!subtask) return null;

    subtask.completed = !subtask.completed;

    // If all subtasks completed, auto check task
    const allDone = task.subtasks.every(s => s.completed);
    if (allDone && !task.completed) {
      task.completed = true;
      task.completedAt = new Date().toISOString();
      this.recordTaskCompletion();
    } else if (!allDone && task.completed) {
      task.completed = false;
      task.completedAt = null;
    }

    this.saveTasks();
    return task;
  }

  /**
   * Reorders tasks via Drag and Drop.
   */
  reorderTasks(sourceId, targetId) {
    const srcIndex = this.tasks.findIndex(t => t.id === sourceId);
    const tgtIndex = this.tasks.findIndex(t => t.id === targetId);

    if (srcIndex === -1 || tgtIndex === -1 || srcIndex === tgtIndex) return;

    const [moved] = this.tasks.splice(srcIndex, 1);
    this.tasks.splice(tgtIndex, 0, moved);

    // Update order indices
    this.tasks.forEach((t, i) => (t.order = i));
    this.saveTasks();
  }

  /**
   * Filter and Sort tasks engine.
   */
  getFilteredTasks({ filter = 'all', category = 'all', searchQuery = '', sortBy = 'due_date' }) {
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const endOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999).getTime();
    const endOfWeek = new Date(now.getFullYear(), now.getMonth(), now.getDate() + (7 - now.getDay()), 23, 59, 59).getTime();

    return this.tasks.filter(task => {
      // Category filter
      if (category !== 'all' && task.category !== category) {
        return false;
      }

      // Search Query filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const inTitle = task.title.toLowerCase().includes(query);
        const inDesc = (task.description || '').toLowerCase().includes(query);
        const inSub = (task.subtasks || []).some(s => s.title.toLowerCase().includes(query));
        if (!inTitle && !inDesc && !inSub) return false;
      }

      const taskDue = task.dueDate ? new Date(task.dueDate).getTime() : null;

      // Status/Date View Filter
      switch (filter) {
        case 'active':
          return !task.completed;
        case 'completed':
          return task.completed;
        case 'overdue':
          return !task.completed && taskDue !== null && taskDue < startOfToday;
        case 'today':
          return taskDue !== null && taskDue >= startOfToday && taskDue <= endOfToday;
        case 'this_week':
          return taskDue !== null && taskDue >= startOfToday && taskDue <= endOfWeek;
        case 'priority':
          return !task.completed && (task.priority === 'urgent' || task.priority === 'high');
        case 'all':
        default:
          return true;
      }
    }).sort((a, b) => {
      // Sort logic
      switch (sortBy) {
        case 'priority': {
          const weights = { urgent: 4, high: 3, medium: 2, low: 1 };
          const pA = weights[a.priority] || 2;
          const pB = weights[b.priority] || 2;
          return pB - pA;
        }
        case 'alphabetical':
          return a.title.localeCompare(b.title);
        case 'created':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'due_date':
        default: {
          if (!a.dueDate && !b.dueDate) return (a.order || 0) - (b.order || 0);
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
        }
      }
    });
  }

  /**
   * Calculates completion streak & history.
   */
  recordTaskCompletion() {
    const today = new Date().toISOString().slice(0, 10);
    if (!this.stats.history) this.stats.history = {};

    this.stats.history[today] = (this.stats.history[today] || 0) + 1;

    // Check streak
    if (this.stats.lastCompletedDate !== today) {
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      if (this.stats.lastCompletedDate === yesterday) {
        this.stats.streak = (this.stats.streak || 0) + 1;
      } else if (!this.stats.lastCompletedDate) {
        this.stats.streak = 1;
      } else {
        // Reset streak if gap
        this.stats.streak = 1;
      }

      if (this.stats.streak > (this.stats.bestStreak || 0)) {
        this.stats.bestStreak = this.stats.streak;
      }
      this.stats.lastCompletedDate = today;
    }

    Storage.saveStats(this.stats);
  }

  /**
   * Calculates overall progress for today's tasks.
   */
  getTodayProgress() {
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const endOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999).getTime();

    const todayTasks = this.tasks.filter(t => {
      if (!t.dueDate) return false;
      const d = new Date(t.dueDate).getTime();
      return d >= startOfToday && d <= endOfToday;
    });

    if (todayTasks.length === 0) {
      const activeTotal = this.tasks.length;
      const completedTotal = this.tasks.filter(t => t.completed).length;
      const percent = activeTotal > 0 ? Math.round((completedTotal / activeTotal) * 100) : 0;
      return { total: activeTotal, completed: completedTotal, percent, isAllDayMode: true };
    }

    const completedToday = todayTasks.filter(t => t.completed).length;
    const percent = Math.round((completedToday / todayTasks.length) * 100);
    return { total: todayTasks.length, completed: completedToday, percent, isAllDayMode: false };
  }

  /**
   * Retrieves past 7 days completion activity.
   */
  getWeeklyActivity() {
    const days = [];
    const history = this.stats.history || {};

    for (let i = 6; i >= 0; i--) {
      const d = new Date(Date.now() - i * 86400000);
      const dateStr = d.toISOString().slice(0, 10);
      const dayIndex = d.getDay();
      const count = history[dateStr] || 0;
      days.push({
        date: dateStr,
        dayIndex,
        count,
        isToday: i === 0
      });
    }
    return days;
  }

  /**
   * Category Management
   */
  addCategory(name, color, icon = 'folder') {
    const id = name.toLowerCase().replace(/[^a-z0-9]/g, '_') + '_' + Date.now().toString(36).substr(2, 3);
    const newCategory = { id, name: name.trim(), color, icon, isDefault: false };
    this.categories.push(newCategory);
    Storage.saveCategories(this.categories);
    return newCategory;
  }

  deleteCategory(id) {
    this.categories = this.categories.filter(c => c.id !== id);
    Storage.saveCategories(this.categories);
  }

  saveTasks() {
    Storage.saveTasks(this.tasks);
  }
}


// ==================== ui.js ====================
/**
 * UI Rendering & Interaction Module
 * Handles DOM updates, Drag & Drop, Mobile Touch Swipe Gestures, Confetti & Modals.
 */




// Clean inline SVG icons helper
const ICONS = {
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`,
  edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>`,
  trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>`,
  clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`,
  calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>`,
  repeat: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"></polyline><path d="M3 11V9a4 4 0 0 1 4-4h14"></path><polyline points="7 23 3 19 7 15"></polyline><path d="M21 13v2a4 4 0 0 1-4 4H3"></path></svg>`,
  bell: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>`,
  drag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="5" r="1"></circle><circle cx="9" cy="12" r="1"></circle><circle cx="9" cy="19" r="1"></circle><circle cx="15" cy="5" r="1"></circle><circle cx="15" cy="12" r="1"></circle><circle cx="15" cy="19" r="1"></circle></svg>`,
  plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>`,
  chevronDown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>`,
  chevronUp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>`,
  x: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`,
  fire: `🔥`,
  inbox: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"></polyline><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"></path></svg>`
};

const UI = {
  /**
   * Formats relative date or readable string.
   */
  formatDueDate(dateString) {
    if (!dateString) return null;
    const due = new Date(dateString);
    if (isNaN(due.getTime())) return null;

    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const tomorrow = today + 86400000;
    const dueDay = new Date(due.getFullYear(), due.getMonth(), due.getDate()).getTime();

    const hours = due.getHours().toString().padStart(2, '0');
    const minutes = due.getMinutes().toString().padStart(2, '0');
    const timeStr = `${hours}:${minutes}`;

    let status = 'upcoming';
    let label = '';

    if (dueDay < today) {
      status = 'overdue';
      label = `${t('overdue_tag')} (${due.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })})`;
    } else if (dueDay === today) {
      status = 'today';
      label = `${t('today_tag')} ${timeStr}`;
    } else if (dueDay === tomorrow) {
      status = 'tomorrow';
      label = `${t('tomorrow_tag')} ${timeStr}`;
    } else {
      label = `${due.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} ${timeStr}`;
    }

    return { label, status };
  },

  /**
   * Renders the category filter chips bar.
   */
  renderCategoryChips(categories, activeCategoryId, taskList) {
    const container = document.getElementById('categoriesScroll');
    if (!container) return;

    // Calculate count per category
    const counts = { all: taskList.filter(t => !t.completed).length };
    categories.forEach(cat => {
      counts[cat.id] = taskList.filter(t => t.category === cat.id && !t.completed).length;
    });

    let html = `
      <button class="category-chip ${activeCategoryId === 'all' ? 'active' : ''}" data-category-id="all">
        <span class="chip-dot" style="background: var(--color-primary);"></span>
        <span>${t('category_all')}</span>
        <span class="chip-count">${counts.all || 0}</span>
      </button>
    `;

    categories.forEach(cat => {
      const isActive = cat.id === activeCategoryId;
      html += `
        <button class="category-chip ${isActive ? 'active' : ''}" data-category-id="${cat.id}">
          <span class="chip-dot" style="background: ${cat.color || 'var(--color-primary)'};"></span>
          <span>${cat.name}</span>
          <span class="chip-count">${counts[cat.id] || 0}</span>
        </button>
      `;
    });

    html += `
      <button class="category-chip add-category-chip" id="openCategoryModalBtn">
        ${ICONS.plus}
        <span>${t('category_add')}</span>
      </button>
    `;

    container.innerHTML = html;
  },

  /**
   * Renders the task cards list.
   */
  renderTaskList(tasks, categories, container, callbacks) {
    if (!container) return;

    if (tasks.length === 0) {
      container.innerHTML = `
        <div class="empty-state animate-fade-in">
          <div class="empty-state-icon">
            ${ICONS.inbox}
          </div>
          <h3>${t('empty_no_tasks')}</h3>
          <p>${t('empty_no_tasks_desc')}</p>
        </div>
      `;
      return;
    }

    const catMap = {};
    categories.forEach(c => (catMap[c.id] = c));

    let html = '';

    tasks.forEach(task => {
      const cat = catMap[task.category] || { name: task.category, color: '#6366f1' };
      const dueInfo = this.formatDueDate(task.dueDate);
      const isCompleted = task.completed;
      const subtasks = task.subtasks || [];
      const completedSubCount = subtasks.filter(s => s.completed).length;
      const subtaskPercent = subtasks.length > 0 ? Math.round((completedSubCount / subtasks.length) * 100) : 0;

      html += `
        <div class="task-item-wrapper animate-task-enter" data-task-id="${task.id}" draggable="true">
          <!-- Mobile Swipe Indicators -->
          <div class="swipe-action-bg complete">
            ${ICONS.check} <span>Done</span>
          </div>
          <div class="swipe-action-bg delete">
            <span>Delete</span> ${ICONS.trash}
          </div>

          <div class="task-card priority-${task.priority} ${isCompleted ? 'completed' : ''}">
            <div class="task-main-row">
              <div class="custom-checkbox ${isCompleted ? 'checked' : ''}" data-action="toggle-task" data-task-id="${task.id}" role="checkbox" aria-checked="${isCompleted}">
                ${ICONS.check}
              </div>

              <div class="task-content-group" data-action="edit-task" data-task-id="${task.id}">
                <div class="task-title">${this.escapeHTML(task.title)}</div>
                ${task.description ? `<div class="task-description">${this.escapeHTML(task.description)}</div>` : ''}
              </div>

              <div class="task-actions">
                <button class="task-action-btn edit-btn" data-action="edit-task" data-task-id="${task.id}" title="${t('btn_update')}">
                  ${ICONS.edit}
                </button>
                <button class="task-action-btn delete-btn" data-action="delete-task" data-task-id="${task.id}" title="${t('btn_delete')}">
                  ${ICONS.trash}
                </button>
                <div class="task-action-btn drag-handle" title="Drag to reorder">
                  ${ICONS.drag}
                </div>
              </div>
            </div>

            <!-- Task Meta Row -->
            <div class="task-meta-row">
              <div class="task-tags-group">
                <span class="badge badge-category" style="background: ${cat.color}22; color: ${cat.color};">
                  ${this.escapeHTML(cat.name)}
                </span>
                <span class="badge badge-priority-${task.priority}">
                  ${t(`priority_${task.priority}`)}
                </span>
                ${dueInfo ? `
                  <span class="badge badge-due-date ${dueInfo.status}">
                    ${ICONS.clock} ${dueInfo.label}
                  </span>
                ` : ''}
                ${task.recurring && task.recurring !== 'none' ? `
                  <span class="badge badge-recurring" title="${t(`recurring_${task.recurring}`)}">
                    ${ICONS.repeat} ${t(`recurring_${task.recurring}`)}
                  </span>
                ` : ''}
                ${task.reminder && task.reminder !== 'none' ? `
                  <span class="badge badge-reminder" title="${t(`reminder_${task.reminder}`)}">
                    ${ICONS.bell}
                  </span>
                ` : ''}
              </div>
            </div>

            <!-- Subtasks Accordion -->
            ${subtasks.length > 0 ? `
              <div class="subtasks-section">
                <div class="subtasks-header" data-action="toggle-subtasks-view">
                  <span>${t('label_subtasks')} (${completedSubCount}/${subtasks.length})</span>
                  <span>${subtaskPercent}%</span>
                </div>
                <div class="subtask-progress-bar">
                  <div class="subtask-progress-fill" style="width: ${subtaskPercent}%;"></div>
                </div>
                <div class="subtasks-list">
                  ${subtasks.map(st => `
                    <div class="subtask-item ${st.completed ? 'completed' : ''}" data-action="toggle-subtask" data-task-id="${task.id}" data-subtask-id="${st.id}">
                      <div class="subtask-checkbox ${st.completed ? 'checked' : ''}">
                        ${ICONS.check}
                      </div>
                      <span>${this.escapeHTML(st.title)}</span>
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : ''}
          </div>
        </div>
      `;
    });

    container.innerHTML = html;
    this.attachTaskInteractions(container, callbacks);
  },

  /**
   * Attaches Touch Swipe Gestures & HTML5 Drag & Drop reordering.
   */
  attachTaskInteractions(container, callbacks) {
    const wrappers = container.querySelectorAll('.task-item-wrapper');

    wrappers.forEach(wrapper => {
      const taskId = wrapper.getAttribute('data-task-id');
      const card = wrapper.querySelector('.task-card');
      const swipeCompleteBg = wrapper.querySelector('.swipe-action-bg.complete');
      const swipeDeleteBg = wrapper.querySelector('.swipe-action-bg.delete');

      // --- 1. Touch Swipe Gestures for Mobile ---
      let startX = 0;
      let startY = 0;
      let currentX = 0;
      let isSwiping = false;

      wrapper.addEventListener('touchstart', (e) => {
        if (e.target.closest('.drag-handle')) return; // Don't swipe if touching drag handle
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        isSwiping = false;
      }, { passive: true });

      wrapper.addEventListener('touchmove', (e) => {
        if (e.target.closest('.drag-handle')) return;
        const touchX = e.touches[0].clientX;
        const touchY = e.touches[0].clientY;
        const deltaX = touchX - startX;
        const deltaY = touchY - startY;

        // Detect horizontal swipe vs vertical scroll
        if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 10) {
          isSwiping = true;
          currentX = deltaX;
          card.style.transform = `translateX(${deltaX}px)`;

          if (deltaX > 20) {
            swipeCompleteBg.style.opacity = Math.min(1, deltaX / 80);
            swipeDeleteBg.style.opacity = 0;
          } else if (deltaX < -20) {
            swipeDeleteBg.style.opacity = Math.min(1, Math.abs(deltaX) / 80);
            swipeCompleteBg.style.opacity = 0;
          }
        }
      }, { passive: true });

      wrapper.addEventListener('touchend', () => {
        if (!isSwiping) return;
        card.style.transition = 'transform 0.25s ease';

        if (currentX > 85) {
          // Trigger complete action
          Notifications.hapticNotification('success');
          callbacks.onToggleTask(taskId);
        } else if (currentX < -85) {
          // Trigger delete action
          Notifications.hapticImpact('heavy');
          callbacks.onDeleteTask(taskId);
        }

        // Reset positions
        card.style.transform = 'translateX(0)';
        setTimeout(() => {
          card.style.transition = '';
          swipeCompleteBg.style.opacity = 0;
          swipeDeleteBg.style.opacity = 0;
        }, 250);

        isSwiping = false;
        currentX = 0;
      });

      // --- 2. HTML5 Drag & Drop for Task Reordering ---
      wrapper.addEventListener('dragstart', (e) => {
        wrapper.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', taskId);
        Notifications.hapticImpact('light');
      });

      wrapper.addEventListener('dragend', () => {
        wrapper.classList.remove('dragging');
        wrappers.forEach(w => w.classList.remove('drag-over'));
      });

      wrapper.addEventListener('dragover', (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        wrapper.classList.add('drag-over');
      });

      wrapper.addEventListener('dragleave', () => {
        wrapper.classList.remove('drag-over');
      });

      wrapper.addEventListener('drop', (e) => {
        e.preventDefault();
        wrapper.classList.remove('drag-over');
        const sourceId = e.dataTransfer.getData('text/plain');
        if (sourceId && sourceId !== taskId) {
          Notifications.hapticImpact('medium');
          callbacks.onReorderTasks(sourceId, taskId);
        }
      });
    });
  },

  /**
   * Updates the circular progress ring and motivational overview text.
   */
  updateProgressCard(progress, streak) {
    const ringCircle = document.getElementById('progressRingCircle');
    const ringText = document.getElementById('progressRingText');
    const headline = document.getElementById('statsHeadline');
    const subtext = document.getElementById('statsSubtext');
    const streakCountEl = document.getElementById('streakCount');

    if (streakCountEl) {
      streakCountEl.textContent = `${streak || 1} ${t('streak_label')}`;
    }

    if (ringCircle && ringText) {
      const radius = 26;
      const circumference = 2 * Math.PI * radius;
      const offset = circumference - (progress.percent / 100) * circumference;
      ringCircle.style.strokeDashoffset = offset;
      ringText.textContent = `${progress.percent}%`;
    }

    if (headline && subtext) {
      if (progress.total === 0) {
        headline.textContent = t('stats_no_tasks_today');
        subtext.textContent = t('empty_no_tasks_desc');
      } else if (progress.percent === 100) {
        headline.textContent = t('stats_all_done');
        subtext.textContent = `${progress.completed}/${progress.total} ${t('stats_tasks_completed')}`;
      } else {
        headline.textContent = `${progress.completed} / ${progress.total} ${t('stats_tasks_completed')}`;
        subtext.textContent = t('stats_keep_going');
      }
    }
  },

  /**
   * Renders the weekly activity bar chart.
   */
  renderWeeklyChart(activityDays) {
    const container = document.getElementById('weeklyBarsContainer');
    if (!container) return;

    const maxCount = Math.max(...activityDays.map(d => d.count), 4);
    const dayNames = t('days_short');

    let html = '';
    activityDays.forEach(d => {
      const heightPercent = Math.min(100, Math.max(8, Math.round((d.count / maxCount) * 100)));
      const dayLabel = dayNames[d.dayIndex] || '';

      html += `
        <div class="chart-col">
          <div class="chart-bar-wrap" title="${d.date}: ${d.count} completed">
            <div class="chart-bar-fill" style="height: ${heightPercent}%;"></div>
          </div>
          <span class="chart-day-label ${d.isToday ? 'today' : ''}">${dayLabel}</span>
        </div>
      `;
    });

    container.innerHTML = html;
  },

  /**
   * Shows a Toast alert banner.
   */
  showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
      <span>${type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'}</span>
      <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(-10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  },

  /**
   * Celebration Confetti Particle Burst.
   */
  launchConfetti() {
    const container = document.getElementById('confettiContainer');
    if (!container) return;

    const colors = ['#6366f1', '#06b6d4', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'];
    const particleCount = 45;

    for (let i = 0; i < particleCount; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}vw`;
      piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      piece.style.transform = `scale(${0.5 + Math.random() * 0.8})`;
      piece.style.animationDelay = `${Math.random() * 0.4}s`;
      piece.style.animationDuration = `${1.8 + Math.random() * 1.2}s`;
      container.appendChild(piece);

      setTimeout(() => piece.remove(), 3000);
    }
  },

  escapeHTML(str) {
    if (!str) return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
};


// ==================== app.js ====================
/**
 * Main Application Orchestrator
 * Connects Tasks, Storage, UI, Notifications, and i18n modules.
 */







class App {
  constructor() {
    this.taskManager = new TaskManager();
    this.settings = Storage.getSettings();
    this.activeFilter = 'all';
    this.activeCategory = 'all';
    this.activeSort = 'due_date';
    this.searchQuery = '';
    this.editingTaskId = null;
    this.activeTab = 'home';
  }

  async init() {
    // 1. Initialize i18n
    initI18n(this.settings.language);

    // 2. Initialize Theme
    this.applyTheme(this.settings.theme);

    // 3. Initialize Notifications
    await Notifications.init();

    // 4. Bind UI Event Listeners
    this.bindEvents();

    // 5. Initial Render
    this.render();

    console.log('TaskFlow App Initialized successfully.');
  }

  /**
   * Applies Light/Dark theme to document.
   */
  applyTheme(theme) {
    this.settings.theme = theme;
    Storage.saveSettings(this.settings);

    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else if (theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }

    // Sync Capacitor Status Bar if available
    if (window.Capacitor?.Plugins?.StatusBar) {
      try {
        const isDark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
        window.Capacitor.Plugins.StatusBar.setStyle({ style: isDark ? 'DARK' : 'LIGHT' });
        window.Capacitor.Plugins.StatusBar.setBackgroundColor({ color: isDark ? '#0f172a' : '#ffffff' });
      } catch (e) {}
    }

    // Update settings UI segmented buttons
    document.querySelectorAll('[data-theme-choice]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-theme-choice') === theme);
    });
  }

  /**
   * Main render method.
   */
  render() {
    // Filter and Sort Tasks
    const filteredTasks = this.taskManager.getFilteredTasks({
      filter: this.activeFilter,
      category: this.activeCategory,
      searchQuery: this.searchQuery,
      sortBy: this.activeSort
    });

    const tasksContainer = document.getElementById('tasksContainer');
    UI.renderTaskList(filteredTasks, this.taskManager.categories, tasksContainer, {
      onToggleTask: (taskId) => this.handleToggleTask(taskId),
      onDeleteTask: (taskId) => this.handleDeleteTask(taskId),
      onReorderTasks: (srcId, tgtId) => this.handleReorderTasks(srcId, tgtId)
    });

    // Render Category Chips
    UI.renderCategoryChips(this.taskManager.categories, this.activeCategory, this.taskManager.tasks);

    // Update Today's Progress Card & Streak
    const progress = this.taskManager.getTodayProgress();
    UI.updateProgressCard(progress, this.taskManager.stats.streak);

    // Populate Category Dropdown in Task Modal
    this.populateCategorySelect();
  }

  /**
   * Binds all DOM interactive events.
   */
  bindEvents() {
    // Header Actions
    document.getElementById('openStatsBtn')?.addEventListener('click', () => this.openStatsModal());
    document.getElementById('openSettingsBtn')?.addEventListener('click', () => this.openSettingsModal());
    document.getElementById('statsCardOverview')?.addEventListener('click', () => this.openStatsModal());

    // Search Input with Debounce
    const searchInput = document.getElementById('searchInput');
    const searchClear = document.getElementById('searchClearBtn');

    searchInput?.addEventListener('input', (e) => {
      this.searchQuery = e.target.value;
      if (searchClear) searchClear.classList.toggle('visible', this.searchQuery.length > 0);
      this.render();
    });

    searchClear?.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      this.searchQuery = '';
      searchClear.classList.remove('visible');
      this.render();
      searchInput?.focus();
    });

    // Category Click Delegation
    document.getElementById('categoriesScroll')?.addEventListener('click', (e) => {
      const chip = e.target.closest('.category-chip');
      if (!chip) return;

      if (chip.id === 'openCategoryModalBtn') {
        this.openCategoryModal();
        return;
      }

      const catId = chip.getAttribute('data-category-id');
      if (catId) {
        Notifications.hapticImpact('light');
        this.activeCategory = catId;
        this.render();
      }
    });

    // Filter Buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        Notifications.hapticImpact('light');
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.activeFilter = btn.getAttribute('data-filter');
        this.render();
      });
    });

    // Sort Dropdown
    document.getElementById('sortSelect')?.addEventListener('change', (e) => {
      this.activeSort = e.target.value;
      this.render();
    });

    // Task Actions Delegation (Check, Edit, Delete, Subtask)
    document.getElementById('tasksContainer')?.addEventListener('click', (e) => {
      const target = e.target.closest('[data-action]');
      if (!target) return;

      const action = target.getAttribute('data-action');
      const taskId = target.getAttribute('data-task-id');
      const subtaskId = target.getAttribute('data-subtask-id');

      if (action === 'toggle-task' && taskId) {
        e.stopPropagation();
        this.handleToggleTask(taskId);
      } else if (action === 'edit-task' && taskId) {
        this.openTaskModal(taskId);
      } else if (action === 'delete-task' && taskId) {
        e.stopPropagation();
        this.handleDeleteTask(taskId);
      } else if (action === 'toggle-subtask' && taskId && subtaskId) {
        e.stopPropagation();
        this.handleToggleSubtask(taskId, subtaskId);
      }
    });

    // Floating Action Button
    document.getElementById('fabBtn')?.addEventListener('click', () => {
      Notifications.hapticImpact('medium');
      this.openTaskModal();
    });

    // Bottom Navigation Items
    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', () => {
        const tab = item.getAttribute('data-tab');
        Notifications.hapticImpact('light');
        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
        item.classList.add('active');

        if (tab === 'stats') this.openStatsModal();
        else if (tab === 'settings') this.openSettingsModal();
        else if (tab === 'categories') this.openCategoryModal();
        else {
          this.activeCategory = 'all';
          this.render();
        }
      });
    });

    // --- MODAL CONTROLS ---
    this.bindModalEvents();

    // --- KEYBOARD SHORTCUTS ---
    window.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'n') {
        e.preventDefault();
        this.openTaskModal();
      } else if (e.key === 'Escape') {
        this.closeAllModals();
      } else if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault();
        searchInput?.focus();
      }
    });
  }

  /**
   * Binds modal form submissions and button clicks.
   */
  bindModalEvents() {
    // Modal Overlay Close Triggers
    document.querySelectorAll('.modal-overlay').forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) this.closeModal(modal.id);
      });
    });

    document.querySelectorAll('.modal-close-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const modal = btn.closest('.modal-overlay');
        if (modal) this.closeModal(modal.id);
      });
    });

    // Priority Pills Selection
    document.querySelectorAll('.priority-pill-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.priority-pill-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        Notifications.hapticImpact('light');
      });
    });

    // Subtask Builder in Task Modal
    const addSubtaskBtn = document.getElementById('modalAddSubtaskBtn');
    const newSubtaskInput = document.getElementById('modalNewSubtaskInput');
    const subtaskBuilderList = document.getElementById('modalSubtaskList');

    const handleAddSubtask = () => {
      const val = newSubtaskInput?.value.trim();
      if (!val) return;

      const item = document.createElement('div');
      item.className = 'subtask-builder-item';
      item.innerHTML = `
        <span style="color: var(--color-primary);">•</span>
        <input type="text" value="${UI.escapeHTML(val)}" />
        <button type="button" class="icon-btn" style="width:24px;height:24px;" title="Remove">✕</button>
      `;

      item.querySelector('button').addEventListener('click', () => item.remove());
      subtaskBuilderList?.appendChild(item);
      newSubtaskInput.value = '';
      newSubtaskInput.focus();
    };

    addSubtaskBtn?.addEventListener('click', handleAddSubtask);
    newSubtaskInput?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleAddSubtask();
      }
    });

    // Task Form Submit
    document.getElementById('taskForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleSaveTask();
    });

    // Category Form Submit
    document.getElementById('categoryForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleSaveCategory();
    });

    // Settings Controls
    document.querySelectorAll('[data-theme-choice]').forEach(btn => {
      btn.addEventListener('click', () => {
        const choice = btn.getAttribute('data-theme-choice');
        this.applyTheme(choice);
        Notifications.hapticImpact('light');
      });
    });

    document.querySelectorAll('[data-lang-choice]').forEach(btn => {
      btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang-choice');
        this.settings.language = lang;
        Storage.saveSettings(this.settings);
        setLanguage(lang);
        Notifications.hapticImpact('light');
        document.querySelectorAll('[data-lang-choice]').forEach(b => b.classList.toggle('active', b.getAttribute('data-lang-choice') === lang));
        this.render();
      });
    });

    // Data Export / Import / Clear
    document.getElementById('exportDataBtn')?.addEventListener('click', () => {
      Storage.exportDataJSON();
      UI.showToast(t('toast_backup_exported'), 'success');
      Notifications.hapticNotification('success');
    });

    document.getElementById('importDataFile')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        const success = Storage.importDataJSON(event.target.result);
        if (success) {
          this.taskManager = new TaskManager();
          this.render();
          UI.showToast(t('toast_backup_imported'), 'success');
          Notifications.hapticNotification('success');
          this.closeModal('settingsModal');
        } else {
          UI.showToast(t('toast_error_import'), 'error');
        }
      };
      reader.readAsText(file);
    });

    document.getElementById('clearDataBtn')?.addEventListener('click', () => {
      if (confirm(t('confirm_clear_all'))) {
        Storage.clearAll();
        this.taskManager = new TaskManager();
        this.render();
        this.closeModal('settingsModal');
        UI.showToast('All data cleared.', 'info');
      }
    });
  }

  /**
   * Opens Task Creation or Edit Modal.
   */
  openTaskModal(taskId = null) {
    this.editingTaskId = taskId;
    const modalTitle = document.getElementById('taskModalTitle');
    const titleInput = document.getElementById('taskTitleInput');
    const descInput = document.getElementById('taskDescInput');
    const categorySelect = document.getElementById('taskCategorySelect');
    const dueDateInput = document.getElementById('taskDueDateInput');
    const reminderSelect = document.getElementById('taskReminderSelect');
    const recurringSelect = document.getElementById('taskRecurringSelect');
    const subtaskList = document.getElementById('modalSubtaskList');

    if (subtaskList) subtaskList.innerHTML = '';

    if (taskId) {
      const task = this.taskManager.tasks.find(t => t.id === taskId);
      if (!task) return;

      if (modalTitle) modalTitle.textContent = t('modal_edit_task_title');
      if (titleInput) titleInput.value = task.title;
      if (descInput) descInput.value = task.description || '';
      if (categorySelect) categorySelect.value = task.category;
      if (dueDateInput && task.dueDate) {
        // Format ISO to datetime-local (YYYY-MM-DDTHH:mm)
        const d = new Date(task.dueDate);
        const pad = (n) => n.toString().padStart(2, '0');
        dueDateInput.value = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
      } else if (dueDateInput) {
        dueDateInput.value = '';
      }

      if (reminderSelect) reminderSelect.value = task.reminder || 'none';
      if (recurringSelect) recurringSelect.value = task.recurring || 'none';

      // Set Priority Pill
      document.querySelectorAll('.priority-pill-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-priority') === task.priority);
      });

      // Load Subtasks
      if (subtaskList && task.subtasks) {
        task.subtasks.forEach(st => {
          const item = document.createElement('div');
          item.className = 'subtask-builder-item';
          item.innerHTML = `
            <span style="color: var(--color-primary);">•</span>
            <input type="text" value="${UI.escapeHTML(st.title)}" data-subtask-id="${st.id}" data-completed="${st.completed}" />
            <button type="button" class="icon-btn" style="width:24px;height:24px;" title="Remove">✕</button>
          `;
          item.querySelector('button').addEventListener('click', () => item.remove());
          subtaskList.appendChild(item);
        });
      }
    } else {
      if (modalTitle) modalTitle.textContent = t('modal_new_task_title');
      if (titleInput) titleInput.value = '';
      if (descInput) descInput.value = '';
      if (dueDateInput) dueDateInput.value = '';
      if (reminderSelect) reminderSelect.value = 'none';
      if (recurringSelect) recurringSelect.value = 'none';

      document.querySelectorAll('.priority-pill-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-priority') === 'medium');
      });
    }

    this.openModal('taskModal');
    setTimeout(() => titleInput?.focus(), 150);
  }

  /**
   * Saves Task from Modal form.
   */
  handleSaveTask() {
    const titleInput = document.getElementById('taskTitleInput');
    const descInput = document.getElementById('taskDescInput');
    const categorySelect = document.getElementById('taskCategorySelect');
    const dueDateInput = document.getElementById('taskDueDateInput');
    const reminderSelect = document.getElementById('taskReminderSelect');
    const recurringSelect = document.getElementById('taskRecurringSelect');
    const activePriorityBtn = document.querySelector('.priority-pill-btn.active');

    const title = titleInput?.value.trim();
    if (!title) return;

    const subtasks = [];
    document.querySelectorAll('#modalSubtaskList .subtask-builder-item input').forEach(inp => {
      const val = inp.value.trim();
      if (val) {
        subtasks.push({
          id: inp.getAttribute('data-subtask-id') || undefined,
          title: val,
          completed: inp.getAttribute('data-completed') === 'true'
        });
      }
    });

    const taskData = {
      title,
      description: descInput?.value.trim(),
      category: categorySelect?.value || 'personal',
      priority: activePriorityBtn?.getAttribute('data-priority') || 'medium',
      dueDate: dueDateInput?.value ? new Date(dueDateInput.value).toISOString() : null,
      reminder: reminderSelect?.value || 'none',
      recurring: recurringSelect?.value || 'none',
      subtasks
    };

    if (this.editingTaskId) {
      this.taskManager.updateTask(this.editingTaskId, taskData);
      UI.showToast(t('toast_task_updated'), 'success');
    } else {
      this.taskManager.addTask(taskData);
      UI.showToast(t('toast_task_created'), 'success');
    }

    Notifications.hapticNotification('success');
    this.closeModal('taskModal');
    this.render();
  }

  /**
   * Toggles task completion.
   */
  handleToggleTask(taskId) {
    const updated = this.taskManager.toggleTask(taskId);
    if (!updated) return;

    if (updated.completed) {
      Notifications.hapticNotification('success');
      Notifications.playChimeSound();
      UI.showToast(t('toast_task_completed'), 'success');

      // Check if all today's tasks completed for confetti celebration!
      const progress = this.taskManager.getTodayProgress();
      if (progress.total > 0 && progress.percent === 100) {
        UI.launchConfetti();
      }
    } else {
      Notifications.hapticImpact('light');
    }

    this.render();
  }

  /**
   * Deletes task.
   */
  handleDeleteTask(taskId) {
    if (confirm(t('confirm_delete_task'))) {
      this.taskManager.deleteTask(taskId);
      UI.showToast(t('toast_task_deleted'), 'info');
      Notifications.hapticImpact('medium');
      this.render();
    }
  }

  /**
   * Toggles Subtask completion.
   */
  handleToggleSubtask(taskId, subtaskId) {
    const task = this.taskManager.toggleSubtask(taskId, subtaskId);
    if (task) {
      Notifications.hapticImpact('light');
      this.render();
    }
  }

  /**
   * Reorders tasks via Drag and Drop.
   */
  handleReorderTasks(srcId, tgtId) {
    this.taskManager.reorderTasks(srcId, tgtId);
    this.render();
  }

  /**
   * Category Management
   */
  openCategoryModal() {
    const nameInput = document.getElementById('categoryNameInput');
    if (nameInput) nameInput.value = '';
    this.openModal('categoryModal');
  }

  handleSaveCategory() {
    const nameInput = document.getElementById('categoryNameInput');
    const colorInput = document.getElementById('categoryColorInput');
    const name = nameInput?.value.trim();
    const color = colorInput?.value || '#6366f1';

    if (!name) return;

    this.taskManager.addCategory(name, color);
    UI.showToast(t('toast_category_added'), 'success');
    Notifications.hapticNotification('success');
    this.closeModal('categoryModal');
    this.render();
  }

  populateCategorySelect() {
    const select = document.getElementById('taskCategorySelect');
    if (!select) return;

    select.innerHTML = this.taskManager.categories.map(cat => `
      <option value="${cat.id}">${UI.escapeHTML(cat.name)}</option>
    `).join('');
  }

  /**
   * Statistics Modal
   */
  openStatsModal() {
    const stats = this.taskManager.stats;
    const tasks = this.taskManager.tasks;
    const totalCount = tasks.length;
    const completedCount = tasks.filter(t => t.completed).length;
    const rate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

    const totalEl = document.getElementById('statsTotalTasksVal');
    const rateEl = document.getElementById('statsRateVal');
    const streakEl = document.getElementById('statsStreakVal');
    const bestStreakEl = document.getElementById('statsBestStreakVal');

    if (totalEl) totalEl.textContent = totalCount;
    if (rateEl) rateEl.textContent = `${rate}%`;
    if (streakEl) streakEl.textContent = `${stats.streak || 1} 🔥`;
    if (bestStreakEl) bestStreakEl.textContent = `${stats.bestStreak || 1} 🔥`;

    // Render Weekly Activity Bar Chart
    const weeklyData = this.taskManager.getWeeklyActivity();
    UI.renderWeeklyChart(weeklyData);

    this.openModal('statsModal');
  }

  /**
   * Settings Modal
   */
  openSettingsModal() {
    // Sync current lang button
    document.querySelectorAll('[data-lang-choice]').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-lang-choice') === getLanguage());
    });

    this.openModal('settingsModal');
  }

  openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  closeAllModals() {
    document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('active'));
    document.body.style.overflow = '';
  }
}

// Instantiate on DOM load
window.addEventListener('DOMContentLoaded', () => {
  const app = new App();
  app.init();
});


})();
