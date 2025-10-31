import React from 'react';
import { TextInput, StyleSheet, View } from 'react-native';
import { getTheme } from '../../styles/theme';
import useTaskStore from '../../store/taskStore';
import { getResponsivePadding, getResponsiveFontSize } from '../../utils/responsive';

const InputText = ({
  placeholder,
  value,
  onChangeText,
  onSubmitEditing,
  multiline = false,
  numberOfLines = 1,
  style,
  ...props
}) => {
  const isDarkMode = useTaskStore((state) => state.isDarkMode);
  const theme = getTheme(isDarkMode);

  return (
    <View style={styles.container}>
      <TextInput
        style={[
          styles.input,
          {
            padding: getResponsivePadding(16),
            fontSize: getResponsiveFontSize(16),
            color: theme.text,
            borderColor: theme.border,
            backgroundColor: isDarkMode ? theme.surfaceElevated : theme.background,
            fontFamily: theme.fontFamily.regular,
          },
          style,
        ]}
        placeholder={placeholder}
        placeholderTextColor={theme.textSecondary}
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmitEditing}
        multiline={multiline}
        numberOfLines={numberOfLines}
        returnKeyType={multiline ? 'default' : 'done'}
        {...props}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  input: {
    borderWidth: 1.5,
    borderRadius: 12,
    fontWeight: '400',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
});

export default InputText;

