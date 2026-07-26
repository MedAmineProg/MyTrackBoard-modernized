import Constants from 'expo-constants';

// Backend base URL.
//
// In Expo Go / a dev build, Metro serves the JS bundle from your machine's LAN
// IP. We reuse that same host for the API so the app "just works" on a physical
// device or emulator without hardcoding an IP or setting an env var — the #1
// cause of "can't reach the server / login fails" on a phone.
//
// Resolution order:
//   1. EXPO_PUBLIC_API_URL   (explicit override; use for production builds)
//   2. the Metro host IP      (auto-detected in Expo Go / dev)
//   3. http://localhost:5000  (last resort — only correct on the same machine)

const API_PORT = 5000;

function inferHostFromMetro() {
  // Different Expo versions expose the host in different places.
  const hostUri =
    Constants.expoConfig?.hostUri ||
    Constants.expoGoConfig?.debuggerHost ||
    Constants.manifest2?.extra?.expoGo?.debuggerHost ||
    Constants.manifest?.debuggerHost;

  if (!hostUri) return null;
  const host = hostUri.split(':')[0]; // strip the ":8081" Metro port
  if (!host || host === 'localhost' || host === '127.0.0.1') return null;
  return host;
}

const inferredHost = inferHostFromMetro();

export const API_URL =
  process.env.EXPO_PUBLIC_API_URL ||
  (inferredHost ? `http://${inferredHost}:${API_PORT}` : 'http://localhost:5000');
