// Backend base URL.
//
// NOTE on reaching the backend from a device/emulator:
//   - iOS simulator:      http://localhost:5000 works
//   - Android emulator:   use http://10.0.2.2:5000 (localhost maps to the emulator itself)
//   - Physical device:    use your machine's LAN IP, e.g. http://192.168.1.20:5000
//
// Override via the EXPO_PUBLIC_API_URL env var (Expo inlines EXPO_PUBLIC_* at build time).
export const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:5000';
