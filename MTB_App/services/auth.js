import * as SecureStore from 'expo-secure-store';
import api, { TOKENS } from './api';

// Login: authenticate, then persist tokens + profile in encrypted storage.
export async function login(email, password) {
  const { data } = await api.post('/user/login', { email, password });
  if (!data.accessToken || !data.refreshToken) {
    throw new Error('Login response did not include tokens');
  }
  await SecureStore.setItemAsync(TOKENS.access, data.accessToken);
  await SecureStore.setItemAsync(TOKENS.refresh, data.refreshToken);
  await SecureStore.setItemAsync(TOKENS.user, JSON.stringify(data.data || {}));
  return data.data;
}

export async function logout() {
  const refreshToken = await SecureStore.getItemAsync(TOKENS.refresh);
  try {
    await api.post('/user/logout', { token: refreshToken });
  } catch {
    // ignore network/logout errors — clear local session regardless
  }
  await SecureStore.deleteItemAsync(TOKENS.access);
  await SecureStore.deleteItemAsync(TOKENS.refresh);
  await SecureStore.deleteItemAsync(TOKENS.user);
}

export async function isAuthenticated() {
  const token = await SecureStore.getItemAsync(TOKENS.access);
  return !!token;
}

export async function getUser() {
  const raw = await SecureStore.getItemAsync(TOKENS.user);
  try {
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
