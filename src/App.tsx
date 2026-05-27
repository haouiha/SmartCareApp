import React from 'react';
import { StatusBar } from 'react-native';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider } from 'styled-components/native';
import { store, persistor } from './core/store/index';
import { theme } from './core/theme/theme';
import RootNavigator from './navigation/RootNavigator';
import './core/lib/dayjs';

const App = () => (
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <SafeAreaProvider>
        <ThemeProvider theme={theme}>
          <StatusBar barStyle='dark-content' />
          <RootNavigator />
        </ThemeProvider>
      </SafeAreaProvider>
    </PersistGate>
  </Provider>
);

export default App;
