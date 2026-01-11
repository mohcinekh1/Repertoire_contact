import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';
import { ContactsProvider } from './src/context/ContactsContext';
import { UserProfileProvider } from './src/context/UserProfileContext';

export default function App() {
  return (
    <UserProfileProvider>
      <ContactsProvider>
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </ContactsProvider>
    </UserProfileProvider>
  );
}