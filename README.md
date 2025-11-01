# Lab 6: Two-Step Registration Demo

## 📄 Project Metadata
- **Author**: Harry Joseph
- **Created**: 2025-11-01
- **Platform**: Expo (React Native + TypeScript + Expo Router)
- **Package Manager**: npm
- **React Native Version**: 0.74.5
- **Routing**: File-based via `expo-router`

## 📌 Overview
A two-step registration flow demonstrating navigation and parameter passing in React Native using Expo Router. Users fill out a registration form (first name, last name, email) and receive a personalized confirmation message.

---

## 📦 Download

**Download the complete project:**

[![Download ZIP](https://img.shields.io/badge/Download-Lab6__ExpoSnack.zip-blue?style=for-the-badge&logo=github)](https://github.com/hjoseph777/Lab6_ExpoSnack/archive/refs/tags/v1.zip)

Or clone the repository:
```bash
git clone https://github.com/hjoseph777/Lab6_ExpoSnack.git
cd Lab6_ExpoSnack
git checkout v1
```

---

## 📥 Quick Start

### Prerequisites
- Node.js ≥ 18.x
- npm or yarn
- Expo Go app (for mobile testing)

---

## 📸 Screenshots

<div align="center">
  <table>
    <tr>
      <td align="center">
        <img src="./assets/images/placeholder1.png" alt="Home Screen" width="300"/>
        <br />
        <b>Home Screen</b>
      </td>
      <td align="center">
        <img src="./assets/images/placeholder2.png" alt="Registration Screen" width="300"/>
        <br />
        <b>Registration Screen</b>
      </td>
    </tr>
    <tr>
      <td align="center">
        <img src="./assets/images/placeholder3.png" alt="Confirmation Screen" width="300"/>
        <br />
        <b>Confirmation Screen</b>
      </td>
      <td align="center">
        <img src="./assets/images/placeholder4.png" alt="Explore Screen" width="300"/>
        <br />
        <b>Explore Screen</b>
      </td>
    </tr>
  </table>
</div>

---

## 📁 Project Structure

```
Lab6_ExpoSnack/
├── 📁 app/                          # File-based routing (Expo Router)
│   ├── 🧭 _layout.tsx               # Root layout & navigation setup
│   ├── 📝 registration.tsx          # Step 1: User registration form
│   ├── ✅ confirmation.tsx          # Step 2: Confirmation message
│   ├── 📄 modal.tsx                 # Modal screen
│   └── 📁 (tabs)/                   # Tab navigation group
│       ├── 🧭 _layout.tsx           # Tab layout configuration
│       ├── 🏠 index.tsx             # Home/landing screen
│       └── 🔍 explore.tsx           # Explore tab screen
│
├── 📁 components/                   # Reusable UI components
│   ├── external-link.tsx            # External link component
│   ├── hello-wave.tsx               # Animated wave component
│   ├── haptic-tab.tsx               # Tab with haptic feedback
│   ├── parallax-scroll-view.tsx     # Parallax scroll component
│   ├── themed-text.tsx              # Themed text component
│   ├── themed-view.tsx              # Themed view component
│   └── 📁 ui/                       # UI utility components
│       ├── collapsible.tsx          # Collapsible section
│       └── icon-symbol.tsx          # Icon symbol components
│
├── 📁 constants/                    # App-wide constants
│   └── 🎛️ theme.ts                 # Color palette & design tokens
│
├── 📁 hooks/                        # Custom React hooks
│   ├── use-color-scheme.ts          # Theme detection hook
│   ├── use-color-scheme.web.ts      # Web-specific theme hook
│   └── use-theme-color.ts           # Theme color hook
│
├── 📁 assets/                       # Static assets
│   └── 📁 images/                   # Image files & screenshots
│
├── 📁 scripts/                      # Utility scripts
│   └── reset-project.js             # Project reset script
│
├── ⚙️ app.json                      # Expo configuration
├── 📦 package.json                  # Dependencies & scripts
├── 🧾 tsconfig.json                 # TypeScript settings
├── 🔍 eslint.config.js              # Linting rules
└── 📝 README.md                     # You are here!
```

---

## 🔑 Key Files & Responsibilities

| ICON | TYPE | PATH | PURPOSE |
|------|------|------|---------|
| 🧭 | Layout | `app/_layout.tsx` | Root navigation & theme provider |
| 🏠 | Screen | [`app/(tabs)/index.tsx`](./app/(tabs)/index.tsx) | Home screen with demo entry point |
| 📝 | Screen | [`app/registration.tsx`](./app/registration.tsx) | Registration form (Step 1) |
| ✅ | Screen | [`app/confirmation.tsx`](./app/confirmation.tsx) | Confirmation message (Step 2) |
| 🔍 | Screen | [`app/(tabs)/explore.tsx`](./app/(tabs)/explore.tsx) | Explore tab screen |
| 🎛️ | Theme | `constants/theme.ts` | Design system & color tokens |
| 🌗 | Hook | `hooks/use-color-scheme.ts` | Custom theme detection |

---

## 🎯 Core Features

### Registration Flow
1. User enters first name, last name, and email on registration screen
2. Form data is passed via navigation parameters
3. Confirmation screen displays personalized message with user data

### Navigation
- File-based routing using Expo Router
- Tab navigation for main app screens
- Stack navigation for registration flow
- Parameter passing between screens

---

## 🛠️ Technologies

- **React Native**: 0.74.5
- **Expo**: ~51.0.0
- **TypeScript**: Latest
- **Expo Router**: File-based navigation
- **React**: 18.2.0
