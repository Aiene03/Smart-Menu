import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { registerUser, loginUser, migrateUserTable } from '../services/sqlite';

export type AuthScreenMode = 'login' | 'register';

const LoginScreen = ({ onAuthSuccess }: { onAuthSuccess: (username: string) => void }) => {
  const [mode, setMode] = useState<AuthScreenMode>('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  React.useEffect(() => {
    const init = async () => {
      try {
        await migrateUserTable();
      } catch (error) {
        console.error('Failed to initialize database:', error);
      }
    };
    init();
  }, []);

  const handleLogin = async () => {
    setLoading(true);
    if (!username || !password) {
      Alert.alert('Error', 'Please enter both username and password.');
      setLoading(false);
      return;
    }
    const result = await loginUser(username.trim(), password);
    setLoading(false);
    if (result === 'ok') {
      onAuthSuccess(username.trim());
    } else if (result === 'invalid') {
      Alert.alert('Login Failed', 'Invalid username or password.');
    } else {
      Alert.alert('Error', 'Something went wrong.');
    }
  };

  const handleRegister = async () => {
    setLoading(true);
    if (!username || !password || !confirmPassword) {
      Alert.alert('Error', 'Please fill out all fields.');
      setLoading(false);
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match.');
      setLoading(false);
      return;
    }
    const result = await registerUser(username.trim(), password);
    setLoading(false);
    if (result === 'ok') {
      Alert.alert('Success', 'Account created! You can now log in.');
      setMode('login');
      setPassword('');
      setConfirmPassword('');
    } else if (result === 'duplicate') {
      Alert.alert('Registration Failed', 'Username already exists.');
    } else {
      Alert.alert('Error', 'Something went wrong.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{mode === 'login' ? 'Login' : 'Register'}</Text>
      <TextInput
        style={styles.input}
        placeholder='Username'
        autoCapitalize='none'
        value={username}
        onChangeText={setUsername}
      />
      <TextInput
        style={styles.input}
        placeholder='Password'
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      {mode === 'register' && (
        <TextInput
          style={styles.input}
          placeholder='Confirm Password'
          secureTextEntry
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />
      )}
      <TouchableOpacity
        style={styles.button}
        onPress={mode === 'login' ? handleLogin : handleRegister}
        disabled={loading}
      >
        <Text style={styles.buttonText}>{loading ? 'Loading...' : (mode === 'login' ? 'Login' : 'Register')}</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.switch}
        onPress={() => setMode(mode === 'login' ? 'register' : 'login')}
        disabled={loading}
      >
        <Text style={styles.switchText}>
          {mode === 'login' ? "Don't have an account? Register" : 'Already have an account? Login'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#EA580C',
    marginBottom: 20,
  },
  input: {
    width: '100%',
    height: 48,
    borderColor: '#F97316',
    borderWidth: 1.5,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    marginBottom: 12,
    backgroundColor: '#FFF5EE',
  },
  button: {
    width: '100%',
    height: 48,
    backgroundColor: '#F97316',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    marginBottom: 12,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },
  switch: {
    marginTop: 6,
  },
  switchText: {
    color: '#EA580C',
    fontSize: 14,
  },
});

export default LoginScreen;

