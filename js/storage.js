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

export const Storage = {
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
