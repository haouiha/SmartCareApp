import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { stackScreenOptions } from '../../../navigation/sharedScreenOptions';
import MainScreen from '../screens/MainScreen';
import AddRequestScreen from '../screens/AddRequestScreen';
import RequestDetailScreen from '../screens/RequestDetailScreen';
import { SMART_CARE_ROUTES, type SmartCareStackParamList } from './routes';

const Stack = createNativeStackNavigator<SmartCareStackParamList>();

const SmartCareNavigator = () => (
  <Stack.Navigator screenOptions={stackScreenOptions}>
    <Stack.Screen
      name={SMART_CARE_ROUTES.MAIN}
      component={MainScreen}
      options={{ title: 'SmartCare' }}
    />
    <Stack.Screen
      name={SMART_CARE_ROUTES.ADD_REQUEST}
      component={AddRequestScreen}
      options={{ title: 'Add Request' }}
    />
    <Stack.Screen
      name={SMART_CARE_ROUTES.REQUEST_DETAIL}
      component={RequestDetailScreen}
      options={{ title: 'Request Detail' }}
    />
  </Stack.Navigator>
);

export default SmartCareNavigator;
