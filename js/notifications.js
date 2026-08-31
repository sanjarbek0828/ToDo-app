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

export const Notifications = new NotificationService();
