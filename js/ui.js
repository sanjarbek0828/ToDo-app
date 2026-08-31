/**
 * UI Rendering & Interaction Module
 * Handles DOM updates, Drag & Drop, Mobile Touch Swipe Gestures, Confetti & Modals.
 */

import { t, getLanguage } from './i18n.js';
import { Notifications } from './notifications.js';

// Clean inline SVG icons helper
export const ICONS = {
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

export const UI = {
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
