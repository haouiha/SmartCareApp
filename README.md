# SmartCare

A React Native app for managing care requests. Built with Redux Toolkit, React Navigation, and styled-components.

## Screens

<p float="left">
  <img src="docs/screenshots/login.png" width="23%" />
  <img src="docs/screenshots/main.png" width="23%" />
  <img src="docs/screenshots/add-request.png" width="23%" />
  <img src="docs/screenshots/request-detail.png" width="23%" />
</p>

- **Login** — sign in with a 13-digit national ID or 10-digit phone number
- **Main** — browse and search Smart Care requests
- **Add Request** — submit a new care request with title and description
- **Request Detail** — view full details of a request

## Tech Stack

- React Native 0.85 · TypeScript
- Redux Toolkit + redux-persist
- React Navigation (native-stack)
- styled-components
- react-hook-form + Yup

## Prerequisites

- Node >= 22.11.0
- Yarn
- **Android:** Android Studio with an emulator configured
- **iOS:** macOS with Xcode 15+ and CocoaPods installed

Full environment setup guide: [reactnative.dev/docs/set-up-your-environment](https://reactnative.dev/docs/set-up-your-environment)

## Getting Started

### 1. Install dependencies

```sh
yarn install
```

### 2. iOS only — install CocoaPods

```sh
bundle install
bundle exec pod install --project-directory=ios
```

### 3. Start Metro

```sh
yarn start
```

### 4. Run on device / simulator

#### Android

```sh
yarn android
```

#### iOS

```sh
yarn ios
```

## Other Commands

```sh
yarn test          # run tests
yarn lint          # lint check
yarn format        # auto-format source files
```

## Troubleshooting

- **Android:** ensure the emulator is running before `yarn android`.
  If Gradle fails, try `cd android && ./gradlew clean`.
- **iOS:** if the build fails after updating dependencies,
  re-run `bundle exec pod install --project-directory=ios`.
- Press `R` twice (Android) or `R` in the simulator (iOS) to reload.
  `Ctrl + M` / `Cmd + M` opens the Dev Menu.
