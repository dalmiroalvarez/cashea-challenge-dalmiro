import React, { useEffect, useMemo } from 'react';
import { FlatList, RefreshControl, StyleSheet, LayoutAnimation } from 'react-native';
import useTaskStore from '../../store/taskStore';
import TaskItem from './TaskItem';
import { getTheme } from '../../styles/theme';

const TaskList = () => {
  const tasks = useTaskStore((state) => state.tasks);
  const statusFilter = useTaskStore((state) => state.statusFilter);
  const priorityFilter = useTaskStore((state) => state.priorityFilter);
  const isLoading = useTaskStore((state) => state.isLoading);
  const initializeTasks = useTaskStore((state) => state.initializeTasks);
  const isDarkMode = useTaskStore((state) => state.isDarkMode);
  const theme = getTheme(isDarkMode);

  const filteredTasks = useMemo(() => {
    let filtered = [...tasks];

    if (statusFilter === 'COMPLETED') {
      filtered = filtered.filter((task) => task.completed);
    } else if (statusFilter === 'PENDING') {
      filtered = filtered.filter((task) => !task.completed);
    }

    if (priorityFilter !== 'ALL') {
      filtered = filtered.filter((task) => task.priority === priorityFilter);
    }

    return filtered.sort((a, b) => b.createdAt - a.createdAt);
  }, [tasks, statusFilter, priorityFilter]);

  useEffect(() => {
    initializeTasks();
  }, [initializeTasks]);

  useEffect(() => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
  }, [filteredTasks]);

  const handleRefresh = async () => {
    await initializeTasks();
  };

  return (
    <FlatList
      data={filteredTasks}
      renderItem={({ item }) => <TaskItem task={item} />}
      keyExtractor={(item) => item.id}
      style={[styles.list, { backgroundColor: theme.background }]}
      contentContainerStyle={
        filteredTasks.length === 0
          ? styles.emptyContainer
          : { paddingTop: 8, paddingBottom: 20 }
      }
      showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={isLoading} onRefresh={handleRefresh} tintColor={theme.primary} />}
      ListEmptyComponent={null}
    />
  );
};

const styles = StyleSheet.create({
  list: {
    flex: 1,
  },
  emptyContainer: {
    flexGrow: 1,
  },
});

export default TaskList;

