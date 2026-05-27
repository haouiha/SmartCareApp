import React from 'react';
import { render } from '@testing-library/react-native';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { ThemeProvider } from 'styled-components/native';
import { theme } from '../core/theme/theme';
import authReducer from '../features/auth/store/authSlice';
import smartCareReducer from '../features/smartCare/store/smartCareSlice';
type PreloadedState = {
  auth?: ReturnType<typeof authReducer>;
  smartCare?: ReturnType<typeof smartCareReducer>;
};

const reducerMap = { auth: authReducer, smartCare: smartCareReducer };

export const createTestStore = (preloadedState: PreloadedState = {}) =>
  configureStore({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    reducer: reducerMap as any,
    preloadedState,
  });

type TestStore = ReturnType<typeof createTestStore>;

interface RenderOptions {
  store?: TestStore;
}

const Wrapper =
  (store: TestStore) =>
  ({ children }: { children: React.ReactNode }) => (
    <Provider store={store}>
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </Provider>
  );

export const renderWithProviders = (
  ui: React.ReactElement,
  { store = createTestStore() }: RenderOptions = {},
) => ({ ...render(ui, { wrapper: Wrapper(store) }), store });

export const mockNavigation = (overrides: Record<string, unknown> = {}) => ({
  navigate: jest.fn(),
  goBack: jest.fn(),
  dispatch: jest.fn(),
  reset: jest.fn(),
  setOptions: jest.fn(),
  addListener: jest.fn(() => jest.fn()),
  removeListener: jest.fn(),
  isFocused: jest.fn(() => true),
  canGoBack: jest.fn(() => true),
  getParent: jest.fn(),
  getState: jest.fn(),
  ...overrides,
});

export const mockRoute = <T extends Record<string, unknown>>(params?: T) => ({
  key: 'test-route-key',
  name: 'TestScreen',
  params,
});
