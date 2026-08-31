/**
 * Tasks Logic & Data Management Engine
 * Handles Task CRUD, Recurring Rules, Subtasks, Filtering, Sorting, and Streak Calculations.
 */

import { Storage } from './storage.js';
import { Notifications } from './notifications.js';

export class TaskManager {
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
