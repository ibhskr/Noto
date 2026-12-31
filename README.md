# Noto

### Your thoughts, beautifully organized.

Noto is a minimal, aesthetic note-taking application designed to make capturing ideas and managing everyday tasks simple and enjoyable.

Inspired by modern Liquid Glass design, Noto combines a clean interface, customizable appearance, and local-first data storage in one lightweight mobile experience.

## ✨ Features

- **Notes Management** — Create, view, edit, and organize notes.
- **Built-in Tasks** — Add individual tasks and checklists inside your notes.
- **Task Management** — Keep track of your tasks in a dedicated section.
- **Pinned Notes** — Keep important notes easily accessible.
- **Customizable Themes** — Choose between light, dark, and system appearance.
- **Accent Colors** — Personalize the app with primary and secondary colors.
- **Offline Storage** — Store notes and tasks locally using SQLite.
- **Minimal Interface** — Enjoy a clean, modern interface inspired by Liquid Glass aesthetics.

## 🛠️ Tech Stack

| Technology                   | Purpose                        |
| ---------------------------- | ------------------------------ |
| React Native                 | Mobile application development |
| Expo                         | Development and build tooling  |
| Expo Router                  | File-based navigation          |
| TypeScript                   | Type-safe development          |
| Expo SQLite                  | Local database and persistence |
| React Native Reanimated      | UI animations                  |
| React Native Gesture Handler | Gesture interactions           |

## 📱 Screenshots

Screenshots and application previews will be added here.

Add screenshots after capturing the application.

<!-- ![Noto Home Screen](screenshots/img1.jpeg)
![Noto Drawer](screenshots/img2.jpeg)
![Noto Note Editor](screenshots/img3.jpeg)
![Noto Settings](screenshots/img4.jpeg)
![Noto Settings](screenshots/img5.jpeg) -->
<p align="center">
  <img src="screenshots/img1.jpeg" width="200" />
  <img src="screenshots/img2.jpeg" width="200" />
    <img src="screenshots/img3.jpeg" width="200" />
    <img src="screenshots/img4.jpeg" width="200" />
    <img src="screenshots/img5.jpeg" width="200" />
  <img src="screenshots/img6.jpeg" width="200" />
  <img src="screenshots/img7.jpeg" width="200" />
</p>

## 📥 Download

<p align="center">
  <a href="https://github.com/ibhskr/noto/releases/latest">
    <img src="https://img.shields.io/badge/Download-Noto%20for%20Android-2ea44f?style=for-the-badge&logo=android&logoColor=white" alt="Download Noto APK" />
  </a>
</p>

# 🧑‍💻👨‍💻👩‍💻 Developer Guide

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js (LTS recommended)
- npm
- Android Studio (for Android development)
- Expo development environment

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/noto.git
```

### 2. Navigate to the project

```bash
cd noto
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npx expo start
```

### 5. Run on Android

For a native Android development build:

```bash
npx expo run:android
```

**Note:** If you add or change native dependencies, rebuild the development application before testing those changes.

## 🗂️ Project Structure

```text
noto/
├── src/
│   ├── app/
│   │   ├── _layout.tsx
│   │   ├── index.tsx
│   │   ├── tasks.tsx
│   │   ├── pinned.tsx
│   │   ├── settings.tsx
│   │   └── note/
│   │       └── [id].tsx
│   ├── components/
│   ├── db/
│   └── theme/
├── assets/
├── app.json
├── package.json
└── tsconfig.json
```

_The structure above is illustrative; adjust it to match the actual repository._

## 💾 Data Storage

Noto uses SQLite for local persistence.

Notes, associated tasks, and application preferences are stored locally on the device.

The application is designed around an offline-first experience. Cloud synchronization and account-based storage are not currently advertised features.

## 🎨 Design Philosophy

Noto focuses on three principles:

- **Simplicity:** Keep the interface clean and distraction-free.
- **Personalization:** Let users customize their visual experience.
- **Privacy-minded storage:** Keep everyday notes available locally without requiring an online account.

## 🛣️ Roadmap

- [ ] Improve note organization and search.
- [ ] Add additional note customization options.
- [ ] Improve animations and transitions.
- [ ] Add export and import functionality.
- [ ] Add backup and restore functionality.
- [ ] Refine accessibility and responsive layouts.
- [ ] Publish production-ready Android builds.

## 🤝 Contributing

Contributions, ideas, bug reports, and feature suggestions are welcome.

1. Fork this repository.
2. Create a feature branch.
3. Make your changes.
4. Submit a pull request with a clear explanation.

For major changes, open an issue first to discuss the proposed improvement.

## 🐛 Bug Reports

Found a bug or have an idea?

Open a GitHub issue with:

- A clear description of the problem.
- Steps to reproduce it.
- Expected and actual behavior.
- Screenshots or error logs, if applicable.

## 📄 License

This project is intended to be open source. A license will be added to the repository.

## 👨‍💻 Author

**Bhaskar Roy**

Computer Science & Engineering

- GitHub: [@ibhskr](https://github.com/ibhskr)
- Website: [ibhskr.github.io](https://ibhskr.github.io)

---

<p align="center">
  Made with ❤️ and a passion for building useful software.
</p>

<p align="center">
  <b>Noto — Capture your thoughts. Organize your life.</b>
</p>
