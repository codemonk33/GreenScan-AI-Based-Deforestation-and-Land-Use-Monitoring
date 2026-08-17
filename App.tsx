/**
 * GreenScanAI – Root Application Navigation
 *
 * Screen Navigation Stack:
 *  - Login ↔ Signup (Authentication) → Auth Context wired
 *  - Dashboard (Home Screen - Screen 1)
 *  - FieldDetails (Field Analytics - Screen 2)
 *  - AgriMonitor (Satellite Map - Screen 3)
 *  - SoilAdvisor (Soil & "What to Grow" AI - Pillar 4)
 *  - Profile (Farmer Profile & Settings)
 */
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/context/AuthContext';
import { AgriMonitorScreen } from './src/screens/AgriMonitorScreen';
import { DashboardScreen } from './src/screens/DashboardScreen';
import { FieldDetailsScreen } from './src/screens/FieldDetailsScreen';
import { LoginScreen } from './src/screens/LoginScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { SignupScreen } from './src/screens/SignupScreen';
import { SoilAdvisorScreen } from './src/screens/SoilAdvisorScreen';

export type RootStackParamList = {
  Login: undefined;
  Signup: undefined;
  Dashboard: undefined;
  FieldDetails: { fieldId?: string } | undefined;
  AgriMonitor: undefined;
  SoilAdvisor: undefined;
  Profile: undefined;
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
      <AuthProvider>
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName="Login"
            screenOptions={{ headerShown: false, animation: 'fade_from_bottom' }}
          >
            {/* Auth Flow */}
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Signup" component={SignupScreen} />

            {/* Main AgriTech Platform Screens */}
            <Stack.Screen name="Dashboard" component={DashboardScreen} />
            <Stack.Screen name="FieldDetails" component={FieldDetailsScreen} />
            <Stack.Screen name="AgriMonitor" component={AgriMonitorScreen} />
            <Stack.Screen name="SoilAdvisor" component={SoilAdvisorScreen} />

            {/* Farmer Profile */}
            <Stack.Screen name="Profile" component={ProfileScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </AuthProvider>
    </SafeAreaProvider>
  );
}

export default App;
