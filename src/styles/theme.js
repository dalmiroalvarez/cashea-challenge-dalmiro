import { Platform } from 'react-native';

const fontFamily = {
  regular: Platform.select({
    ios: 'SF Pro Text',
    android: 'Roboto',
    default: 'System',
  }),
  medium: Platform.select({
    ios: 'SF Pro Text',
    android: 'Roboto',
    default: 'System',
  }),
  semibold: Platform.select({
    ios: 'SF Pro Display',
    android: 'Roboto',
    default: 'System',
  }),
  bold: Platform.select({
    ios: 'SF Pro Display',
    android: 'Roboto',
    default: 'System',
  }),
};

export const lightTheme = {
  background: '#F8F9FA',
  surface: '#FFFFFF',
  surfaceElevated: '#FFFFFF',
  text: '#1D1D1F',
  textSecondary: '#86868B',
  border: '#D2D2D7',
  primary: '#1A1A1A',
  primaryDark: '#000000',
  error: '#FF3B30',
  completed: '#8E8E93',
  shadow: 'rgba(0, 0, 0, 0.08)',
  shadowDark: 'rgba(0, 0, 0, 0.15)',
  fontFamily,
};

export const darkTheme = {
  background: '#0A0A0A',
  surface: '#1A1A1A',
  surfaceElevated: '#252525',
  text: '#FFFFFF',
  textSecondary: '#A8A8A8',
  border: '#2A2A2A',
  primary: '#FFFFFF',
  primaryDark: '#E0E0E0',
  error: '#FF453A',
  completed: '#808080',
  shadow: 'rgba(0, 0, 0, 0.4)',
  shadowDark: 'rgba(0, 0, 0, 0.6)',
  fontFamily,
};

export const getTheme = (isDark) => (isDark ? darkTheme : lightTheme);

