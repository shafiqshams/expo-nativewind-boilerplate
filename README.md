![Expo](https://img.shields.io/badge/Expo-000000?style=flat&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![NativeWind](https://img.shields.io/badge/NativeWind-Tailwind%20for%20React%20Native-38BDF8)
![License](https://img.shields.io/badge/License-MIT-green)


# Expo NativeWind Boilerplate

A ready-to-use **React Native Expo + NativeWind (Tailwind CSS)** boilerplate — so you can skip the painful setup and start building immediately.

---

## 📱 Preview
<!-- PLACEHOLDER FOR SCREENSHOT -->
<!-- ![Home Screen Preview](assets/screenshot.png) -->
<img width="250" alt="App Home Screen Preview" src="https://github.com/user-attachments/assets/e5cc3a0f-b0a7-41c9-ab54-7bb0054a903a" />



Setting up NativeWind correctly in an Expo project can be frustrating:
- Babel config
- Tailwind config
- Metro issues
- Expo + NativeWind compatibility warnings
- Cache problems
- Repeated trial & error

This boilerplate solves all of that once and for all.

---

## 🚀 What’s Included

- ✅ Expo SDK 54 (TypeScript)
- ✅ Expo Router v6 (File-based Routing)
- ✅ NativeWind v4 (Tailwind CSS) fully configured
- ✅ Metro + Babel setup done
- ✅ Elegant layout structure (`app/_layout.tsx` & `app/index.tsx`)
- ✅ Rename script (auto-updates app name & slug)
- ✅ Clean cache behavior (reset scripts)
- ✅ Ready to run on **Expo Go**, Android, and iOS
- ✅ Zero manual NativeWind setup
- ✅ Works immediately with Expo Go

You clone → install → run.  
That’s it.

---

## 📦 Requirements

- Node.js (LTS recommended)
- Yarn (recommended)
- Expo Go app (for running on a real device) or use Android Studio or Xcode. 
- **Expo CLI is used via `npx` / `yarn` and does not need to be installed globally.**
---

## 🧪 Quick Start (Recommended Workflow)

Use **degit** to download the boilerplate **without git history** and replace **app-name** with your project name:

```bash
npx degit shafiqshams/expo-nativewind-boilerplate my-app
cd my-app
yarn setup or yarn install
```
That’s it.
Your app is installed, renamed, and running 🚀

#### What happens during yarn setup?
- Installs dependencies
- Automatically renames:
  - package.json
  - Expo app name
  - Expo slug
- Uses the folder name (my-app) as the base
- No manual changes needed.

#### Why degit?
It:
- copies files only
- removes all Git metadata
- gives a **clean starting point**
- avoids inheriting commit history.

**Because there is no Git initialised, you must:**
```bash
git init
git add .
git commit -m "Initial commit"
```
**This project becomes yours with a clean Git history, ready for development.**

---

## 🏃 Running the App
```bash
yarn start      # Expo Go
yarn android    # Android emulator
yarn ios        # iOS simulator (macOS)
```
---

## 🎨 NativeWind & Expo Router Usage Example

### Root Layout (`app/_layout.tsx`)
```tsx
import { Stack } from "expo-router";
import "../global.css";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
    </Stack>
  );
}
```

### Home Screen (`app/index.tsx`)
```tsx
import React from "react";
import { View, Text } from "react-native";

export default function HomeScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-indigo-600">
      <Text className="text-white text-xl font-bold">
        NativeWind & Expo Router are working 🚀
      </Text>
    </View>
  );
}
```
---

### 🛠 Scripts
```
yarn setup        # Install dependencies, auto-rename app, and start Expo
yarn start        # Start the Expo development server
yarn android      # Run the app on Android emulator/device
yarn ios          # Run the app on iOS simulator (macOS only)
yarn clean        # Remove node_modules and Expo cache folders
yarn reinstall    # Clean project and reinstall dependencies
yarn reset        # Deep clean caches and reinstall dependencies
yarn start:clean  # Start Expo with a clean cache
```
---

### 🤔 Why this boilerplate?

Setting up **Expo + NativeWind** from scratch is doable — but in practice it often:

- Takes more time than expected
- Breaks due to version or config mismatches
- Produces unclear or confusing error messages
- Repeats the same setup work for every new project

**This boilerplate is meant to remove that overhead and give you a ready-to-use starting point in minutes.**

---

### ⭐ Final Note

If this boilerplate saved you time, consider starring the repo⭐

It helps other developers find it too.

**Happy coding! 🚀**
