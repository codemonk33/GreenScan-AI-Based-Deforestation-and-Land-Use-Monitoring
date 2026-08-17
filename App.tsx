/**
 * GreenScanAI – Root Application Navigation
 *
 * Screen Navigation Stack:
 *  - Login ↔ Signup (Authentication)
 *  - Dashboard (Home Screen - Screen 1)
 *  - FieldDetails (Field Analytics - Screen 2)
 *  - AgriMonitor (Satellite Map - Screen 3)
 *  - SoilAdvisor (Soil & "What to Grow" AI - Pillar 4)
 */
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AgriMonitorScreen } from './src/screens/AgriMonitorScreen';
import { DashboardScreen } from './src/screens/DashboardScreen';
import { FieldDetailsScreen } from './src/screens/FieldDetailsScreen';
import { LoginScreen } from './src/screens/LoginScreen';
import { SignupScreen } from './src/screens/SignupScreen';
import { SoilAdvisorScreen } from './src/screens/SoilAdvisorScreen';

export type RootStackParamList = {
  Login: undefined;
  Signup: undefined;
  Dashboard: undefined;
  FieldDetails: { fieldId?: string } | undefined;
  AgriMonitor: undefined;
  SoilAdvisor: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function App(): React.JSX.Element {
  return (
    <SafeAreaProvider>
      <StatusBar
        barStyle="light-content"
        backgroundColor="transparent"
        translucent
      />
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Dashboard"
          screenOptions={{ headerShown: false, animation: 'fade_from_bottom' }}
        >
          {/* Main AgriTech Platform Screens */}
          <Stack.Screen name="Dashboard" component={DashboardScreen} />
          <Stack.Screen name="FieldDetails" component={FieldDetailsScreen} />
          <Stack.Screen name="AgriMonitor" component={AgriMonitorScreen} />
          <Stack.Screen name="SoilAdvisor" component={SoilAdvisorScreen} />

          {/* Auth Flow */}
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Signup" component={SignupScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;
