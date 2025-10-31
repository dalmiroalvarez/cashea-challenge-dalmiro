import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { getTheme } from '../../styles/theme';
import useTaskStore from '../../store/taskStore';
import { isSmallDevice, getResponsivePadding, getResponsiveFontSize } from '../../utils/responsive';

const Button = ({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  style,
  textStyle,
  size = 'medium',
  ...props
}) => {
  const isDarkMode = useTaskStore((state) => state.isDarkMode);
  const theme = getTheme(isDarkMode);

  const getButtonStyle = () => {
    const baseStyle = [styles.button, styles[size]];
    
    if (variant === 'primary') {
      return [
        ...baseStyle,
        {
          backgroundColor: disabled || loading ? theme.border : theme.primary,
        },
      ];
    }
    
    if (variant === 'secondary') {
      return [
        ...baseStyle,
        {
          backgroundColor: theme.surface,
          borderWidth: 1.5,
          borderColor: theme.border,
        },
      ];
    }
    
    if (variant === 'ghost') {
      return [
        ...baseStyle,
        {
          backgroundColor: 'transparent',
        },
      ];
    }
    
    return baseStyle;
  };

  const getTextStyle = () => {
    const baseTextStyle = [styles.text, styles[`text${size.charAt(0).toUpperCase() + size.slice(1)}`]];
    
    if (variant === 'primary') {
      return [
        ...baseTextStyle,
        {
          color: disabled || loading
            ? theme.textSecondary
            : isDarkMode
            ? '#000000'
            : '#FFFFFF',
          fontFamily: theme.fontFamily.semibold,
        },
      ];
    }
    
    return [
      ...baseTextStyle,
      {
        color: disabled || loading ? theme.textSecondary : theme.text,
        fontFamily: theme.fontFamily.semibold,
      },
    ];
  };

  const buttonStyle = [getButtonStyle(), disabled || loading ? styles.disabled : null];
  buttonStyle.push(style);

  return (
    <TouchableOpacity
      style={buttonStyle}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
      {...props}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'primary' ? (isDarkMode ? '#000000' : '#FFFFFF') : theme.text}
        />
      ) : (
        <Text style={[getTextStyle(), textStyle]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const smallVerticalPadding = getResponsivePadding(10);
const smallHorizontalPadding = getResponsivePadding(16);
const mediumVerticalPadding = getResponsivePadding(14);
const mediumHorizontalPadding = getResponsivePadding(20);
const largeVerticalPadding = getResponsivePadding(16);
const largeHorizontalPadding = getResponsivePadding(24);
const textSmallSize = getResponsiveFontSize(14);
const textMediumSize = getResponsiveFontSize(16);
const textLargeSize = getResponsiveFontSize(18);

const styles = StyleSheet.create({
  button: {
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  small: {
    paddingVertical: smallVerticalPadding,
    paddingHorizontal: smallHorizontalPadding,
  },
  medium: {
    paddingVertical: mediumVerticalPadding,
    paddingHorizontal: mediumHorizontalPadding,
  },
  large: {
    paddingVertical: largeVerticalPadding,
    paddingHorizontal: largeHorizontalPadding,
  },
  text: {
    letterSpacing: 0.3,
  },
  textSmall: {
    fontSize: textSmallSize,
  },
  textMedium: {
    fontSize: textMediumSize,
  },
  textLarge: {
    fontSize: textLargeSize,
  },
  disabled: {
    opacity: 0.6,
  },
});

export default Button;

