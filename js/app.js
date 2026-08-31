/**
 * Main Application Orchestrator
 * Connects Tasks, Storage, UI, Notifications, and i18n modules.
 */

import { TaskManager } from './tasks.js';
import { Storage } from './storage.js';
import { Notifications } from './notifications.js';
import { initI18n, setLanguage, getLanguage, t, applyTranslations } from './i18n.js';
import { UI, ICONS } from './ui.js';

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
