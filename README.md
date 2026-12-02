# 🧠 MindQuest: Brain Challenge Game

![Expo](https://img.shields.io/badge/Expo-React%20Native-000020?logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-Auth%20%2B%20Firestore-FFCA28?logo=firebase&logoColor=black)
![Platform](https://img.shields.io/badge/Platform-Android-3DDC84?logo=android&logoColor=white)

**MindQuest** is a cross-platform brain-training mobile game built with **React Native (Expo)** and **Firebase**. Players log in, train their **memory**, **logic** and **speed** with two mini-games, earn points, and compete on a global leaderboard.



---

## 📱 Download the App

| Option | Link |
|---|---|
| **Android APK (GitHub Release)** | [Download v1.0.0 APK](https://github.com/hashii2002/AMD-CourseWork/releases/tag/v1.0.0) |
| **Android build (Expo / EAS)** | [Open the build page](https://expo.dev/accounts/hashi2002/projects/mindquest/builds/809651b9-84ca-45e1-a7ed-908ee15799d7) |

Open the link on an Android phone, download the APK and install it (allow *Install unknown apps* for your browser if Android asks). The app connects to the author's Firebase project, so **no setup is needed to try it**.

---

## 📸 Screenshots

| Login | Home | Memory Match |
|:---:|:---:|:---:|
| ![Login](docs/login.jpeg) | ![Home](docs/home.jpeg) | ![Memory Match](docs/memory.jpeg) |

| Number Challenge | History | Profile |
|:---:|:---:|:---:|
| ![Number Challenge](docs/number.jpeg) | ![History](docs/history.jpeg) | ![Profile](docs/profile.jpeg) |

---

## ✨ Features

### Games
- **Memory Match**: flip cards and find all pairs.
  - **Easy**: 6 pairs, no limits.
  - **Medium**: 8 pairs, 3-second preview, limited **lives**, 3 stages (fewer lives each stage).
  - **Hard**: 10 pairs, 3-second preview, **countdown timer**, 3 stages (shorter time each stage).
  - Animated card flips, level and stage progression.
- **Number Challenge**: spot the pattern and pick the missing number.
  - Randomly generated sequences (arithmetic, geometric, squares, cubes, growing gaps, Fibonacci, alternating, double-and-add).
  - Timer per question, lives, **combo streak multiplier**, and the rule is explained after every answer.

### App features
- 🔐 **Authentication**: register, login, logout with a persistent session.
- 👤 **Profile**: edit player name, delete account (password re-authentication required).
- 🏆 **Leaderboard**: top 10 per game and level (each player's best score only).
- 📜 **History**: all your wins, filterable by level.
- 📊 **Home stats**: best score, total wins and day streak from real data.
- 📳 **Haptic feedback** and 🔊 **sound effects** with on/off switches (saved on the device).
- 📤 **Share score** using the phone's native share sheet.
- 🌙 Dark, game-style UI with pull-to-refresh, loading and error states.

---

## ✅ Requirements Coverage

| Requirement | How it is implemented |
|---|---|
| **Frontend** | React Native with Expo (TypeScript) and Expo Router |
| **Backend** | Firebase Authentication + Cloud Firestore (BaaS) |
| **State management** | React Context API + `useReducer`, with loading and error handling |
| **Authentication** | Firebase Email/Password, session persisted with AsyncStorage |
| **CRUD** | **Create**: register a player, save a score after a win. **Read**: home stats, history, leaderboard. **Update**: edit player name. **Delete**: delete account (with re-authentication) |
| **Navigation** | Stack navigation (games, auth) + Tab navigation (Home, Leaderboard, History, Profile) |
| **UI/UX** | Consistent dark theme, reusable components, responsive card grid, animations |
| **Build** | Android APK built with EAS Build |
| **Creativity** | Haptics (native API), sound effects, share sheet, preview/lives/countdown mechanics, stages, combo scoring |

---

## 🛠 Tech Stack

| Area | Technology |
|---|---|
| Framework | React Native, Expo, Expo Router, TypeScript |
| Backend | Firebase Authentication, Cloud Firestore |
| State | React Context + `useReducer` |
| Native APIs | `expo-haptics`, `expo-audio`, React Native `Share` |
| UI | `expo-linear-gradient`, `@expo/vector-icons`, `Animated` API |
| Storage | `@react-native-async-storage/async-storage` |
| Build | EAS Build |

---

## 🧱 Architecture

```
src/
├── app/                    # Screens (Expo Router, file-based navigation)
│   ├── _layout.tsx         # Providers + route protection (auth guard)
│   ├── (auth)/             # login, register
│   ├── (tabs)/             # index (home), leaderboard, history, profile
│   └── games/              # memory-match, number-challenge
├── components/             # Reusable UI (auth, common, home, memory, number, leaderboard, history)
├── constants/              # Theme (colors, difficulty colors)
├── context/                # Global state: Auth, Scores, Settings, MemoryGame, NumberGame (+ reducers)
├── hooks/                  # useLeaderboard, useGameFeedback, useHaptics
├── services/               # firebase.ts, scoreService.ts (all Firestore access)
├── types/                  # TypeScript types
└── utils/                  # Pure game logic, scoring, helpers, error mapping
assets/
├── images/games/           # Game card images
└── sounds/                 # Sound effects
firestore.rules             # Firestore security rules
firestore.indexes.json      # Composite index used by the leaderboard
```

### Key design decisions
- **Game logic is separated from the UI.** Deck creation, question generation, and scoring are pure functions in `utils/`, and game rules live in reducers. Screens only render state.
- **One reducer per game** (`useReducer`) keeps every rule (flip, match, timer, lives, stage) in one place. Level settings come from a config object, so rules are not hard-coded in the reducer.
- **Two contexts per game** (state and actions): action functions never change, so buttons don't re-render on every timer tick.
- **`memo` on list and card components** prevents unnecessary re-renders (cards, leaderboard and history rows).
- **All Firestore calls go through `services/`**, so UI code never talks to the database directly.
- **Route protection** with `Stack.Protected`: logged-out users only see login and register.

---

## 🎯 Scoring

### Memory Match
```
score = (pairs × 100 − extra moves × 10 − seconds × 2) × level multiplier × stage multiplier
```
| Level | Pairs | Preview | Rule | Level multiplier |
|---|---|---|---|---|
| Easy | 6 | none | no limit | ×1 |
| Medium | 8 | 3 s | 10 → 8 → 6 lives (stages 1-3) | ×1.5 |
| Hard | 10 | 3 s | 35 → 30 → 25 s countdown (stages 1-3) | ×2 |

`extra moves = moves − pairs`. Stage multiplier: ×1, ×1.25, ×1.5. The minimum score for a win is 10.

### Number Challenge
```
points per question = (100 + seconds left × 5) × combo × level multiplier
combo = 1 + 0.25 × (correct streak − 1), maximum ×2
```
| Level | Questions | Time each | Lives | Multiplier |
|---|---|---|---|---|
| Easy | 8 | 15 s | 5 | ×1 |
| Medium | 10 | 12 s | 4 | ×1.5 |
| Hard | 12 | 10 s | 3 | ×2 |

Only **wins** are saved to Firestore.

---

## 🗄 Data Model

Collection: `scores`

| Field | Type | Description |
|---|---|---|
| `uid` | string | Firebase user id of the player |
| `playerName` | string | Player name at the time of the win |
| `game` | string | `memory-match` or `number-challenge` |
| `difficulty` | string | `easy`, `medium` or `hard` |
| `score` | number | Final score |
| `moves` | number | Moves (Memory Match) or correct answers (Number Challenge) |
| `seconds` | number | Time spent |
| `createdAt` | timestamp | Server timestamp |

### Reliability and error handling
- Every Firestore call uses `try/catch/finally` with friendly error messages.
- A request **timeout** helper stops the UI from waiting forever when the phone is offline. The score is queued by Firestore and synced later.
- Each score gets its id **before** saving, so **Retry never creates duplicates**.
- Responses that arrive after the user logs out or changes a filter are ignored (**race protection**).
- Security rules: any logged-in user can read scores, but can only create their own, and scores cannot be edited.

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org) (LTS) and npm
- [Git](https://git-scm.com)
- **Expo Go** app on an Android phone (same Wi-Fi as the computer)
- A free [Firebase](https://console.firebase.google.com) account

### 1. Clone and install
```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/MindQuest.git
cd MindQuest
npm install
```

### 2. Create the Firebase project
1. In the Firebase console, create a project and register a **Web app** (`</>`). Copy the `firebaseConfig` values.
2. **Authentication → Sign-in method → Email/Password → Enable**.
3. **Firestore Database → Create database**.
4. **Firestore → Rules**: paste the contents of [`firestore.rules`](firestore.rules) and **Publish**.
5. **Firestore → Indexes → Composite → Add index** (needed by the leaderboard):
   - Collection: `scores`
   - Fields: `game` (Ascending), `difficulty` (Ascending), `score` (Descending)
   - Query scope: Collection

   (The same definition is in [`firestore.indexes.json`](firestore.indexes.json).)

### 3. Environment variables
Copy `.env.example` to `.env` and fill in your Firebase values:

```bash
cp .env.example .env      # on Windows PowerShell: copy .env.example .env
```

| Variable | Firebase config field |
|---|---|
| `EXPO_PUBLIC_FIREBASE_API_KEY` | `apiKey` |
| `EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN` | `authDomain` |
| `EXPO_PUBLIC_FIREBASE_PROJECT_ID` | `projectId` |
| `EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET` | `storageBucket` |
| `EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | `messagingSenderId` |
| `EXPO_PUBLIC_FIREBASE_APP_ID` | `appId` |

> `.env` is in `.gitignore` and is never committed. A Firebase web config is not a secret; data is protected by Firestore security rules and Firebase Authentication.

### 4. Run the app
```bash
npx expo start -c
```
Scan the QR code with **Expo Go** on your Android phone.

### Useful checks
```bash
npx tsc --noEmit                 # type check
npx expo export --platform web   # verify the bundle compiles
```

---

## 📦 Build the Android APK (EAS)

```bash
npm install -g eas-cli
eas login
```

Add the six Firebase variables above to the EAS `preview` environment (the `.env` file is not uploaded to EAS):

```bash
eas env:set --name EXPO_PUBLIC_FIREBASE_API_KEY --value "<value>" --environment preview --visibility plaintext
# repeat for the other five variables
```

Then build:

```bash
eas build -p android --profile preview
```

The `preview` profile in [`eas.json`](eas.json) uses `buildType: "apk"`, so the result can be installed directly on a phone.

---

## 🧪 Manual Testing Done

- Register, login, logout, session persistence after closing the app
- Edit name and delete account (wrong and correct password)
- All Memory Match levels and stages: preview, lives, countdown, win and fail popups, restart, next stage/level
- Number Challenge: correct, wrong and timeout answers, combo streaks, win and fail popups
- Score saving, retry on failure, offline behaviour
- Leaderboard filters, history filters, pull-to-refresh
- Haptics and sound switches (saved after restarting the app), share sheet
- Installed and tested the final APK on a real Android phone

---

## ⚠️ Known Limitations

- Android build only (the code is cross-platform, but no iOS build was made).
- The player name on a leaderboard entry is the name at the time of the win. Renaming the profile later does not change old entries (a design trade-off to avoid extra reads).
- Users cannot delete individual scores from the history.

---

## 🎨 Credits

- **Sound effects** were generated programmatically for this project (no third-party audio).
- **Game card images:** `ADD THE SOURCE AND LICENSE OF YOUR IMAGES HERE`
- Icons from [Ionicons](https://ionic.io/ionicons) via `@expo/vector-icons`.

---

## 📄 License

Created for academic purposes as part of the ITS 2127 coursework.
