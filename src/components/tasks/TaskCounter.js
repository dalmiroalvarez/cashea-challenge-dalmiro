import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import useTaskStore from '../../store/taskStore';
import { getTheme } from '../../styles/theme';

const TaskCounter = () => {
  const tasks = useTaskStore((state) => state.tasks);
  const isDarkMode = useTaskStore((state) => state.isDarkMode);
  const theme = getTheme(isDarkMode);
  
  const pendingCount = tasks.filter((task) => !task.completed).length;

  if (pendingCount === 0) {
    return null;
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.primary }]}>
      <Text
        style={[
          styles.text,
          {
            fontFamily: theme.fontFamily.bold,
            color: isDarkMode ? '#000000' : '#FFFFFF',
          },
        ]}
      >
        {pendingCount} {pendingCount === 1 ? 'task' : 'tasks'}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
    alignSelf: 'flex-start',
    marginLeft: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  text: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});

export default TaskCounter;

