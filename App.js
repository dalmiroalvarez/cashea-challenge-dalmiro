import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import useTaskStore from './src/store/taskStore';
import TaskInput from './src/components/tasks/TaskInput';
import TaskList from './src/components/tasks/TaskList';
import FilterBar from './src/components/tasks/FilterBar';
import { getTheme } from './src/styles/theme';
import { SunIcon, MoonIcon } from './src/utils/SVGLibrary';
import { isSmallDevice, getResponsiveSize, getResponsiveValue } from './src/utils/responsive';

export default function App() {
  const isDarkMode = useTaskStore((state) => state.isDarkMode);
  const toggleDarkMode = useTaskStore((state) => state.toggleDarkMode);
  const theme = getTheme(isDarkMode);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]} edges={['top', 'bottom']}>
        <StatusBar style={isDarkMode ? 'light' : 'dark'} />
        <View
          style={[
            styles.header,
            {
              backgroundColor: theme.background,
            },
          ]}
        >
          <View style={styles.headerContent}>
            <Text style={[styles.title, { fontSize: getResponsiveSize(32), color: theme.text, fontFamily: theme.fontFamily.bold }]}>Tasks</Text>
            <TouchableOpacity
              style={[styles.darkModeButton, { width: getResponsiveSize(44), height: getResponsiveSize(44), borderRadius: getResponsiveSize(44) / 2, backgroundColor: theme.surfaceElevated }]}
              onPress={toggleDarkMode}
              activeOpacity={0.7}
            >
              {isDarkMode ? (
                <SunIcon size={getResponsiveSize(20)} color={theme.text} />
              ) : (
                <MoonIcon size={getResponsiveSize(20)} color={theme.text} />
              )}
            </TouchableOpacity>
          </View>
        </View>
        <TaskInput />
        <FilterBar />
        <TaskList />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 8,
    paddingBottom: 16,
    paddingHorizontal: 20,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  darkModeButton: {
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
});
