import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import useTaskStore from '../../store/taskStore';
import { PRIORITIES, PRIORITY_LABELS } from '../../constants/priorities';
import { getTheme } from '../../styles/theme';
import TaskCounter from './TaskCounter';
import { isSmallDevice, getResponsivePadding, getResponsiveFontSize, getResponsiveValue } from '../../utils/responsive';

const FilterBar = () => {
  const statusFilter = useTaskStore((state) => state.statusFilter);
  const priorityFilter = useTaskStore((state) => state.priorityFilter);
  const setStatusFilter = useTaskStore((state) => state.setStatusFilter);
  const setPriorityFilter = useTaskStore((state) => state.setPriorityFilter);
  const isDarkMode = useTaskStore((state) => state.isDarkMode);
  const theme = getTheme(isDarkMode);

  const statusFilters = [
    { key: 'ALL', label: 'All' },
    { key: 'PENDING', label: 'Pending' },
    { key: 'COMPLETED', label: 'Completed' },
  ];

  const priorityFilters = [
    { key: 'ALL', label: 'All' },
    ...Object.values(PRIORITIES).map((p) => ({ key: p, label: PRIORITY_LABELS[p] })),
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View
        style={[
          styles.card,
          {
            backgroundColor: theme.surface,
            borderColor: theme.border,
          },
        ]}
      >
        <View style={styles.statusContainer}>
          {statusFilters.map((filter) => (
            <TouchableOpacity
              key={filter.key}
              style={[
                styles.filterButton,
                {
                  backgroundColor: statusFilter === filter.key ? theme.primary : theme.background,
                  borderColor: statusFilter === filter.key ? theme.primary : theme.border,
                },
              ]}
              onPress={() => setStatusFilter(filter.key)}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.filterText,
                  {
                    fontSize: getResponsiveFontSize(13),
                    color: statusFilter === filter.key
                      ? isDarkMode
                        ? '#000000'
                        : '#FFFFFF'
                      : isDarkMode
                      ? '#fdfa3d'
                      : theme.text,
                    fontFamily: theme.fontFamily.semibold,
                  },
                ]}
              >
                {filter.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <View style={styles.priorityRow}>
          {priorityFilters.map((filter) => (
            <TouchableOpacity
              key={filter.key}
              style={[
                styles.priorityFilterButton,
                {
                  backgroundColor: priorityFilter === filter.key ? theme.primary : theme.background,
                  borderColor: priorityFilter === filter.key ? theme.primary : theme.border,
                },
              ]}
              onPress={() => setPriorityFilter(filter.key)}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.priorityFilterText,
                  {
                    fontSize: getResponsiveFontSize(11),
                    color: priorityFilter === filter.key
                      ? isDarkMode
                        ? '#000000'
                        : '#FFFFFF'
                      : isDarkMode
                      ? '#fdfa3d'
                      : theme.text,
                    fontFamily: theme.fontFamily.semibold,
                  },
                ]}
              >
                {filter.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
      <TaskCounter />
    </View>
  );
};

const containerPadding = getResponsivePadding(20);
const containerTopPadding = getResponsivePadding(20);
const containerGap = getResponsiveValue(12, 16);
const cardPadding = getResponsivePadding(16);
const cardGap = getResponsiveValue(12, 14);

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: containerPadding,
    paddingTop: containerTopPadding,
    gap: containerGap,
  },
  card: {
    padding: cardPadding,
    borderRadius: 12,
    borderWidth: 1,
    gap: cardGap,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  statusContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  filterButton: {
    flex: 1,
    paddingVertical: 9,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1.5,
    alignItems: 'center',
  },
  filterText: {
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  priorityRow: {
    flexDirection: 'row',
    gap: 8,
  },
  priorityFilterButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 10,
    borderWidth: 1.5,
    alignItems: 'center',
  },
  priorityFilterText: {
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});

export default FilterBar;

