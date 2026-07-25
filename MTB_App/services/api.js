import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import { API_URL } from './config';

export const TOKENS = {
  access: 'accessToken',
  refresh: 'refreshToken',
  user: 'user',
};

const api = axios.create({ baseURL: API_URL });

// Attach the Bearer access token (from encrypted secure storage) to every request.
api.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync(TOKENS.access);
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// On 401, try to refresh once using the stored refresh token, then retry.
let isRefreshing = false;
let queue = [];
const flush = (error, token) => {
  queue.forEach(({ resolve, reject, config }) => {
    if (error) return reject(error);
    config.headers.Authorization = `Bearer ${token}`;
    resolve(api(config));
  });
  queue = [];
};

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;
    const status = error.response && error.response.status;
    const url = original && original.url;
    const isAuthCall = url && (url.includes('/user/login') || url.includes('/user/refreshtoken'));

    if (status !== 401 || !original || original._retry || isAuthCall) {
      return Promise.reject(error);
    }

    if (isRefreshing) {
      return new Promise((resolve, reject) => queue.push({ resolve, reject, config: original }));
    }

    original._retry = true;
    isRefreshing = true;
    try {
      const refreshToken = await SecureStore.getItemAsync(TOKENS.refresh);
      if (!refreshToken) throw new Error('no refresh token');

      // Bare axios to avoid the interceptor recursing on itself.
      const { data } = await axios.post(`${API_URL}/user/refreshtoken`, { token: refreshToken });
      await SecureStore.setItemAsync(TOKENS.access, data.accessToken);
      await SecureStore.setItemAsync(TOKENS.refresh, data.refreshToken);

      flush(null, data.accessToken);
      original.headers.Authorization = `Bearer ${data.accessToken}`;
      return api(original);
    } catch (e) {
      flush(e, null);
      await SecureStore.deleteItemAsync(TOKENS.access);
      await SecureStore.deleteItemAsync(TOKENS.refresh);
      await SecureStore.deleteItemAsync(TOKENS.user);
      return Promise.reject(e);
    } finally {
      isRefreshing = false;
    }
  }
);

export default api;
