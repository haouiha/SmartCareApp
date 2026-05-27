import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAppSelector } from '../core/store/hooks';
import AuthNavigator from './AuthNavigator';
import SmartCareNavigator from '../features/smartCare/navigation/SmartCareNavigator';

const Stack = createNativeStackNavigator();

const RootNavigator = () => {
  const identifier = useAppSelector(state => state.auth.identifier);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {identifier == null ? (
          <Stack.Screen name='Auth' component={AuthNavigator} />
        ) : (
          <Stack.Screen name='SmartCare' component={SmartCareNavigator} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;
