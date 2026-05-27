import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../features/auth/screens/LoginScreen';

const AUTH_ROUTES = {
  LOGIN: 'Login',
} as const;

type AuthStackParamList = {
  [AUTH_ROUTES.LOGIN]: undefined;
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

const AuthNavigator = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name={AUTH_ROUTES.LOGIN} component={LoginScreen} />
  </Stack.Navigator>
);

export default AuthNavigator;
