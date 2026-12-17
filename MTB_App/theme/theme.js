// Shared design tokens for the app. Import from here instead of hardcoding
// colors/spacing per screen, so the whole app stays visually consistent.

export const colors = {
  primary: '#2F6FED',
  primaryDark: '#1E4FB0',
  primarySoft: '#EAF1FE', // tinted backgrounds, chips

  bg: '#F4F6FA', // app background
  surface: '#FFFFFF', // cards
  border: '#E6E9F0',

  text: '#1F2937', // near-black
  textMuted: '#6B7280', // secondary text
  textFaint: '#9AA3B2', // placeholders, hints

  success: '#16A34A',
  danger: '#DC2626',
  warning: '#F59E0B',

  white: '#FFFFFF',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  pill: 999,
};

export const typography = {
  h1: { fontSize: 26, fontWeight: '700', color: colors.text },
  h2: { fontSize: 20, fontWeight: '700', color: colors.text },
  h3: { fontSize: 16, fontWeight: '600', color: colors.text },
  body: { fontSize: 15, color: colors.text },
  muted: { fontSize: 14, color: colors.textMuted },
  caption: { fontSize: 12, color: colors.textMuted },
};

// A soft, consistent card/elevation shadow (iOS + Android).
export const shadow = {
  shadowColor: '#0B1220',
  shadowOpacity: 0.08,
  shadowRadius: 12,
  shadowOffset: { width: 0, height: 4 },
  elevation: 3,
};

export default { colors, spacing, radius, typography, shadow };
