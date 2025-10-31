import { Dimensions } from 'react-native';

const { width: WINDOW_WIDTH, height: WINDOW_HEIGHT } = Dimensions.get('window');

export const BREAKPOINTS = {
  SMALL: 375,
  MEDIUM: 414,
  LARGE: 768,
};

export const isSmallDevice = WINDOW_WIDTH < BREAKPOINTS.SMALL;
export const isMediumDevice = WINDOW_WIDTH >= BREAKPOINTS.SMALL && WINDOW_WIDTH < BREAKPOINTS.MEDIUM;
export const isLargeDevice = WINDOW_WIDTH >= BREAKPOINTS.LARGE;

export const getResponsiveValue = (small, medium = null, large = null) => {
  if (isSmallDevice) return small;
  if (isLargeDevice && large !== null) return large;
  if (isMediumDevice && medium !== null) return medium;
  return small;
};

export const getResponsiveSize = (baseSize, smallMultiplier = 0.875) => {
  return isSmallDevice ? baseSize * smallMultiplier : baseSize;
};

export const getResponsivePadding = (basePadding, smallMultiplier = 0.75) => {
  return isSmallDevice ? Math.round(basePadding * smallMultiplier) : basePadding;
};

export const getResponsiveFontSize = (baseSize, smallMultiplier = 0.875) => {
  return isSmallDevice ? Math.round(baseSize * smallMultiplier) : baseSize;
};

export const width = WINDOW_WIDTH;
export const height = WINDOW_HEIGHT;

export const scale = (size) => (WINDOW_WIDTH / BREAKPOINTS.SMALL) * size;

export const verticalScale = (size) => (WINDOW_HEIGHT / 667) * size;

export const moderateScale = (size, factor = 0.5) => size + (scale(size) - size) * factor;

