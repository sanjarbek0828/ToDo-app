# 🎯 TaskFlow — Modern ToDo Application

A modern, high-performance, offline-first task management and productivity application built with **pure Vanilla HTML5, CSS3, and ES6+ JavaScript** (zero frontend frameworks), packaged for Android with **Capacitor**, and built automatically via **GitHub Actions CI/CD**.

---

## 📱 Features

### 1. Core Task Management (CRUD)
- **Full CRUD**: Create, view, edit, and delete tasks with instant reactive UI updates.
- **Priority Levels**: Visual color-coded indicators for `Urgent` (🔴), `High` (🟠), `Medium` (🔵), and `Low` (🟢).
- **Subtasks & Checklist**: Interactive subtasks inside each task with animated progress bar and completion percentage.
- **Due Date & Time**: Time-aware status tags (`Overdue`, `Today`, `Tomorrow`, or custom scheduled date/time).
- **Custom Categories**: Built-in categories (Work, Personal, Study, Home) plus create unlimited custom categories with color pickers.
- **Recurring Tasks**: Automatic rescheduling for `Daily`, `Weekly`, and `Monthly` recurring tasks on completion.
- **Reminders**: Schedule reminders at due time, 5 min, 15 min, 1 hour, or 1 day prior.

### 2. Organization, Search & Filtering
- **Real-Time Search**: Instant search filtering across task titles, descriptions, and subtasks.
- **Filter Views**: `All`, `Active`, `Today`, `This Week`, `Priority`, `Overdue`, and `Done`.
- **Sorting Modes**: Sort by Due Date, Priority Level, Alphabetical, or Created Date.
- **Category Filter Chips**: Quick single-tap horizontal scrolling filter carousel with live task counters.
- **Drag & Drop Reordering**: Mobile touch-friendly and mouse drag-and-drop task reordering.

### 3. Motivation & Statistics
- **Daily Progress Ring**: Animated SVG circular progress ring tracking completion percentage for today's tasks.
- **Streak Tracker**: Consecutive day streak counter with animated flame icon (`🔥`).
- **Weekly Activity Chart**: Visual 7-day activity bar chart in the Insights modal.
- **Confetti Celebration**: Multi-color particle burst when completing all tasks for the day.

### 4. UI/UX & Native Mobile Polish
- **Glassmorphism Design**: High-contrast, blur-backed modern cards with polished typography (`Outfit` + `Inter`).
- **Dark & Light Mode**: Auto-follows system theme or allows manual toggle.
- **Swipe Gestures**:
  - **Swipe Right**: Mark task complete (with green visual hint & success haptic feedback).
  - **Swipe Left**: Delete task (with red visual hint & warning haptic feedback).
- **Haptic Feedback**: Integrated with `@capacitor/haptics` and Web Vibration API.
- **Melodic Audio Chimes**: Web Audio synthesized 2-tone melodic notification chimes (0 external audio assets).
- **Multi-Language (i18n)**: English (default), Uzbek (`O'zbekcha`), and Russian (`Русский`).
- **Offline-First & Backup**: Persistent `localStorage` engine with JSON Export & Import (Backup / Restore).

---

## 📁 Project File Structure

```
todo-app/
├── index.html                    # Semantic HTML5 app shell & modals
├── css/
│   ├── style.css                 # Layout, glassmorphism, responsive cards, FAB, bottom nav
│   ├── themes.css                # Color variables, light/dark themes, priority tokens
│   └── animations.css            # 60fps keyframes, swipe feedback, confetti, streak flame
├── js/
│   ├── app.js                    # Main controller, event bindings, keyboard shortcuts
│   ├── storage.js                # Offline localStorage persistence & JSON backup/restore
│   ├── tasks.js                  # Task CRUD, recurring engine, subtasks, streak calculations
│   ├── notifications.js          # Capacitor local notifications + Web Audio chime fallbacks
│   ├── ui.js                     # DOM rendering, touch swipe gestures, drag & drop, charts
│   └── i18n.js                   # Multilingual dictionaries (EN, UZ, RU)
├── assets/
│   ├── icon.svg                  # Vector master icon
│   ├── icon.png                  # 1024x1024 master icon for Capacitor Assets
│   └── icons/                    # App icons (192x192, 512x512)
├── scripts/
│   └── generate-icons.js         # Pure Node.js icon generator script
├── capacitor.config.json         # Capacitor Android configuration
├── package.json                  # Scripts & dependencies
├── README.md                     # Documentation
└── .github/
    └── workflows/
        └── build-apk.yml         # GitHub Actions Android APK automated build workflow
```

---

## 🚀 Quick Start (Local Web Development)

Run a local development server without needing Android Studio:

```bash
# 1. Install dependencies
npm install

# 2. Start local web server
npm run dev
```

Open your browser at `http://localhost:3000`.

---

## 📱 Capacitor Android Setup & Commands

### Prerequisites
- Node.js (v18 or v20+)
- [Android Studio](https://developer.android.com/studio) (with Android SDK & Build Tools)
- Java JDK 17

### 1. Install Capacitor Packages
```bash
npm install @capacitor/core @capacitor/cli @capacitor/android
npm install @capacitor/local-notifications @capacitor/haptics @capacitor/status-bar @capacitor/splash-screen
```

### 2. Initialize and Add Android Platform
```bash
# Initialize Capacitor configuration (already configured in capacitor.config.json)
npx cap init "ToDo App" "com.example.todoapp" --web-dir "."

# Add Android native platform
npx cap add android
```

### 3. Generate Android App Icons & Splash Screens
Use `@capacitor/assets` to automatically generate all Android mipmap icons and splash screens from `assets/icon.png`:
```bash
npx @capacitor/assets generate --android
```

### 4. Synchronize Web Code to Android Native Project
Run this command whenever you modify HTML, CSS, or JS files:
```bash
npx cap sync android
```

### 5. Open Project in Android Studio
```bash
npx cap open android
```
From Android Studio, click **Run (▶)** to run the app on a connected Android phone or emulator.

---

## 🤖 GitHub Actions Automated APK Builds

Every time you push to the `main` branch or push a Git release tag (`v*`), GitHub Actions builds the Android APK automatically.

### Triggering a Release Build
```bash
git tag v1.0.0
git push origin v1.0.0
```

The workflow will:
1. Check out code and set up Node.js 20 & JDK 17.
2. Install dependencies and run `npx cap sync android`.
3. Compile the debug APK using Gradle (`./gradlew assembleDebug`).
4. Upload `app-debug.apk` to GitHub Artifacts.
5. Create a GitHub Release with the `.apk` attached.

### (Optional) Signed Release APK Configuration
To generate a cryptographically signed production release APK:
1. Generate a keystore file:
   ```bash
   keytool -genkey -v -keystore release-key.jks -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000
   ```
2. Convert keystore to Base64:
   ```bash
   base64 -w 0 release-key.jks > keystore_base64.txt
   ```
3. Add the following repository secrets in GitHub:
   - `KEYSTORE_BASE64`: Contents of `keystore_base64.txt`
   - `KEYSTORE_PASSWORD`: Keystore password
   - `KEY_ALIAS`: Keystore alias name
   - `KEY_PASSWORD`: Key password

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| `Ctrl + N` / `Cmd + N` | Open New Task modal |
| `/` | Focus search bar |
| `Escape` | Close any open modal |

---

## 🌐 Supported Languages

- **English** (`en`) — Default
- **O'zbekcha** (`uz`) — Uzbek
- **Русский** (`ru`) — Russian

Languages can be switched dynamically inside **Settings ⚙️** without reloading the page.

---

## 📄 License
MIT License. Free to use, modify, and distribute.
