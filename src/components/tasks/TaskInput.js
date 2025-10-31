import React, { useState } from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import useTaskStore from '../../store/taskStore';
import { PRIORITIES, PRIORITY_LABELS } from '../../constants/priorities';
import { getTheme } from '../../styles/theme';
import InputText from '../common/InputText';
import Button from '../common/Button';
import { isSmallDevice, getResponsivePadding, getResponsiveFontSize, getResponsiveValue } from '../../utils/responsive';

const TaskInput = () => {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState(PRIORITIES.MEDIUM);
  const addTask = useTaskStore((state) => state.addTask);
  const isDarkMode = useTaskStore((state) => state.isDarkMode);
  const theme = getTheme(isDarkMode);

  const handleAdd = async () => {
    if (text.trim().length === 0) {
      return;
    }
    await addTask(text, priority);
    setText('');
  };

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
        <InputText
          placeholder="What needs to be done?"
          value={text}
          onChangeText={setText}
          onSubmitEditing={handleAdd}
        />
        <View style={styles.priorityContainer}>
          {Object.values(PRIORITIES).map((p) => (
            <TouchableOpacity
              key={p}
              style={[
                styles.priorityButton,
                {
                  backgroundColor: priority === p ? theme.primary : theme.background,
                  borderColor: priority === p ? theme.primary : theme.border,
                },
              ]}
              onPress={() => setPriority(p)}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.priorityText,
                  {
                    fontSize: getResponsiveFontSize(13),
                    color: priority === p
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
                {PRIORITY_LABELS[p]}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <Button
          title="Add Task"
          onPress={handleAdd}
          disabled={text.trim().length === 0}
          variant="primary"
          size="medium"
        />
      </View>
    </View>
  );
};

const containerPadding = getResponsivePadding(20);
const containerTopPadding = getResponsivePadding(24);
const containerBottomPadding = getResponsivePadding(12);
const cardPadding = getResponsivePadding(16);
const cardGap = getResponsiveValue(12, 14);

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: containerPadding,
    paddingTop: containerTopPadding,
    paddingBottom: containerBottomPadding,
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
  priorityContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  priorityButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1.5,
    alignItems: 'center',
  },
  priorityText: {
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});

export default TaskInput;

