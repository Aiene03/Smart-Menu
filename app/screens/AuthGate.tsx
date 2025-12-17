import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import { useAuth } from '../context/AuthContext';
import LoginScreen from './LoginScreen';
import MainApp from '../MainApp';

export default function AuthGate() {
  const { user, login, isAuthLoading } = useAuth();

  // Show a loading indicator while authentication is being loaded from persistent state
  if (isAuthLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#F97316" />
      </View>
    );
  }

  if (!user) {
    return <LoginScreen onAuthSuccess={login} />;
  }

  return <MainApp />;
}

