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
- Android Studio with an emulator configured ([setup guide](https://reactnative.dev/docs/set-up-your-environment))

## Getting Started

### 1. Install dependencies

```sh
yarn install
```

### 2. Start Metro

```sh
yarn start
```

### 3. Run on Android emulator

Open a new terminal and run:

```sh
yarn android
```

The app will build and launch in your Android emulator automatically.

## Other Commands

```sh
yarn test          # run tests
yarn lint          # lint check
yarn format        # auto-format source files
```

## Troubleshooting

- If the build fails with a Gradle error, make sure your emulator is running before executing `yarn android`.
- Press `R` twice in the emulator to reload, or `Ctrl + M` to open the Dev Menu.
