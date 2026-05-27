module.exports = {
  preset: '@react-native/jest-preset',
  setupFiles: ['<rootDir>/jest.setup-early.js'],
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  transformIgnorePatterns: [
    'node_modules/(?!(react-native|@react-native|@react-navigation|styled-components|react-native-safe-area-context|react-native-screens|react-native-vector-icons|react-redux|@reduxjs/toolkit|immer)/)',
  ],
};
