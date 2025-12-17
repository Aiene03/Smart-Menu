import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Crypto from 'expo-crypto';

const USERS_KEY = 'app_users';

interface StoredUser {
  id: number;
  username: string;
  password: string;
  salt: string;
}

async function getUsers(): Promise<StoredUser[]> {
  try {
    const data = await AsyncStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

async function saveUsers(users: StoredUser[]): Promise<void> {
  await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// Hash password using expo-crypto
async function hashPassword(password: string, salt: string): Promise<string> {
  const combined = password + salt;
  const hash = await Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    combined
  );
  return hash;
}

// Generate a random salt
async function generateSalt(): Promise<string> {
  const randomBytes = await Crypto.getRandomBytesAsync(16);
  return Array.from(randomBytes)
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}

// Run this at app start (no-op for AsyncStorage, but keeping for API compatibility)
export async function migrateUserTable(): Promise<void> {
  // No migration needed for AsyncStorage
}

export async function registerUser(username: string, password: string): Promise<'ok' | 'duplicate' | 'error'> {
  try {
    const users = await getUsers();
    const exists = users.some(u => u.username.toLowerCase() === username.toLowerCase());

    if (exists) {
      return 'duplicate';
    }

    const salt = await generateSalt();
    const hash = await hashPassword(password, salt);

    const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
    users.push({ id: newId, username, password: hash, salt });

    await saveUsers(users);
    return 'ok';
  } catch (error) {
    console.error('Register error:', error);
    return 'error';
  }
}

export async function loginUser(username: string, password: string): Promise<'ok' | 'invalid' | 'error'> {
  try {
    const users = await getUsers();
    const user = users.find(u => u.username.toLowerCase() === username.toLowerCase());

    if (!user) {
      return 'invalid';
    }

    const hash = await hashPassword(password, user.salt);
    if (hash === user.password) {
      return 'ok';
    }

    return 'invalid';
  } catch (error) {
    console.error('Login error:', error);
    return 'error';
  }
}

// User ingredients storage
export interface UserIngredient {
  id: string;
  name: string;
  category: string;
  emoji: string;
}

function getUserIngredientsKey(username: string): string {
  return `user_ingredients_${username.toLowerCase()}`;
}

export async function getUserIngredients(username: string): Promise<UserIngredient[]> {
  try {
    const key = getUserIngredientsKey(username);
    const data = await AsyncStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading user ingredients:', error);
    return [];
  }
}

export async function saveUserIngredients(username: string, ingredients: UserIngredient[]): Promise<void> {
  try {
    const key = getUserIngredientsKey(username);
    await AsyncStorage.setItem(key, JSON.stringify(ingredients));
  } catch (error) {
    console.error('Error saving user ingredients:', error);
  }
}

export async function addUserIngredient(username: string, ingredient: UserIngredient): Promise<void> {
  const ingredients = await getUserIngredients(username);
  ingredients.push(ingredient);
  await saveUserIngredients(username, ingredients);
}
