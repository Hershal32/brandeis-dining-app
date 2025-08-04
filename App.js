
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import MainNavigator from './src/screens/MainNavigator';
import { AuthProvider } from './src/firebase/AuthContext';

export default function App() {
  return (
    <NavigationContainer>
      <AuthProvider>
        <MainNavigator />
      </AuthProvider>
    </NavigationContainer>
  );
}
