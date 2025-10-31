import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import useTaskStore from '../../store/taskStore';
import { PRIORITIES, PRIORITY_COLORS, PRIORITY_LABELS } from '../../constants/priorities';
import { getTheme } from '../../styles/theme';
import { CheckIcon, TrashIcon, EditIcon } from '../../utils/SVGLibrary';
import InputText from '../common/InputText';
import Button from '../common/Button';
import { isSmallDevice, getResponsivePadding, getResponsiveFontSize, getResponsiveSize, getResponsiveValue } from '../../utils/responsive';

const TaskItem = ({ task }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);
  const [editPriority, setEditPriority] = useState(task.priority);

  const toggleTask = useTaskStore((state) => state.toggleTask);
  const deleteTask = useTaskStore((state) => state.deleteTask);
  const updateTask = useTaskStore((state) => state.updateTask);
  const isDarkMode = useTaskStore((state) => state.isDarkMode);
  const theme = getTheme(isDarkMode);

  const handleSave = async () => {
    if (editText.trim().length === 0) {
      setIsEditing(false);
      return;
    }
    await updateTask(task.id, editText, editPriority);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditText(task.text);
    setEditPriority(task.priority);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <View style={[styles.editContainer, { backgroundColor: theme.surfaceElevated }]}>
        <InputText
          value={editText}
          onChangeText={setEditText}
          autoFocus
          placeholder="Task description"
        />
        <View style={styles.editPriorityContainer}>
          {Object.values(PRIORITIES).map((p) => (
            <TouchableOpacity
              key={p}
              style={[
                styles.editPriorityButton,
                {
                  backgroundColor: editPriority === p ? PRIORITY_COLORS[p] : theme.background,
                  borderColor: editPriority === p ? PRIORITY_COLORS[p] : theme.border,
                },
              ]}
              onPress={() => setEditPriority(p)}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.editPriorityText,
                  {
                    fontSize: getResponsiveFontSize(12),
                    color: editPriority === p
                      ? '#FFFFFF'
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
        <View style={styles.editActions}>
          <Button
            title="Cancel"
            onPress={handleCancel}
            variant="secondary"
            size="medium"
            style={styles.actionButton}
          />
          <Button
            title="Save"
            onPress={handleSave}
            variant="primary"
            size="medium"
            style={styles.actionButton}
          />
        </View>
      </View>
    );
  }

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.surface,
          borderColor: theme.border,
          opacity: task.completed ? 0.7 : 1,
        },
      ]}
    >
      <TouchableOpacity
        style={styles.checkboxContainer}
        onPress={() => toggleTask(task.id)}
        activeOpacity={0.7}
      >
        <View
          style={[
            styles.checkbox,
            {
              backgroundColor: task.completed ? theme.primary : 'transparent',
              borderColor: task.completed ? theme.primary : theme.border,
            },
          ]}
        >
          {task.completed && <CheckIcon size={getResponsiveSize(14)} color="#FFFFFF" />}
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.content}
        onPress={() => setIsEditing(true)}
        activeOpacity={0.7}
      >
        <Text
          style={[
            styles.taskText,
            {
              fontSize: getResponsiveFontSize(16),
              lineHeight: getResponsiveFontSize(16) * 1.375,
              color: task.completed ? theme.completed : theme.text,
              textDecorationLine: task.completed ? 'line-through' : 'none',
              fontFamily: theme.fontFamily.medium,
            },
          ]}
        >
          {task.text}
        </Text>
        <View style={styles.metaRow}>
          <View
            style={[
              styles.priorityBadge,
              {
                backgroundColor: PRIORITY_COLORS[task.priority] + '15',
              },
            ]}
          >
            <View
              style={[
                styles.priorityDot,
                {
                  backgroundColor: PRIORITY_COLORS[task.priority],
                },
              ]}
            />
              <Text
                style={[
                  styles.priorityBadgeText,
                  {
                    fontSize: getResponsiveFontSize(11),
                    color: PRIORITY_COLORS[task.priority],
                    fontFamily: theme.fontFamily.semibold,
                  },
                ]}
              >
                {PRIORITY_LABELS[task.priority]}
              </Text>
          </View>
        </View>
      </TouchableOpacity>
      <View style={styles.actionsContainer}>
        <TouchableOpacity onPress={() => setIsEditing(true)} style={styles.actionIconButton}>
          <EditIcon size={getResponsiveSize(18)} color={theme.textSecondary} />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.actionIconButton}
          onPress={() => deleteTask(task.id)}
          activeOpacity={0.7}
        >
          <TrashIcon size={getResponsiveSize(18)} color={theme.error} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const itemPadding = getResponsivePadding(16);
const itemMarginHorizontal = getResponsivePadding(16);
const itemMarginVertical = getResponsiveValue(5, 6);
const editPadding = getResponsivePadding(16);
const editMarginHorizontal = getResponsivePadding(16);
const editMarginVertical = getResponsiveValue(5, 6);
const editPriorityGap = getResponsiveValue(8, 10);
const editPriorityMarginTop = getResponsivePadding(16);
const editPriorityMarginBottom = getResponsivePadding(14);
const taskTextMarginBottom = getResponsiveValue(6, 8);
const actionsGap = getResponsiveValue(6, 8);
const actionsMarginLeft = getResponsiveValue(6, 8);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: itemPadding,
    marginHorizontal: itemMarginHorizontal,
    marginVertical: itemMarginVertical,
    borderRadius: 12,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  checkboxContainer: {
    paddingTop: 2,
    marginRight: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
  },
  taskText: {
    marginBottom: taskTextMarginBottom,
    fontWeight: '500',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  priorityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 6,
  },
  priorityDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  priorityBadgeText: {
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  actionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: actionsGap,
    marginLeft: actionsMarginLeft,
    paddingTop: 2,
  },
  actionIconButton: {
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editContainer: {
    padding: editPadding,
    marginHorizontal: editMarginHorizontal,
    marginVertical: editMarginVertical,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  editPriorityContainer: {
    flexDirection: 'row',
    gap: editPriorityGap,
    marginTop: editPriorityMarginTop,
    marginBottom: editPriorityMarginBottom,
  },
  editPriorityButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1.5,
    alignItems: 'center',
  },
  editPriorityText: {
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  editActions: {
    flexDirection: 'row',
    gap: 10,
  },
  actionButton: {
    flex: 1,
  },
});

export default TaskItem;

