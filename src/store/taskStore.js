import { create } from 'zustand';
import { saveTasks, loadTasks } from '../utils/storage';

const useTaskStore = create((set, get) => ({
  tasks: [],
  statusFilter: 'ALL',
  priorityFilter: 'ALL',
  isLoading: true,
  isDarkMode: false,

  initializeTasks: async () => {
    const loadedTasks = await loadTasks();
    set({ tasks: loadedTasks, isLoading: false });
  },

  addTask: async (text, priority) => {
    const newTask = {
      id: Date.now().toString(),
      text: text.trim(),
      completed: false,
      priority,
      createdAt: Date.now(),
    };
    const updatedTasks = [...get().tasks, newTask];
    set({ tasks: updatedTasks });
    await saveTasks(updatedTasks);
  },

  toggleTask: async (id) => {
    const updatedTasks = get().tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    set({ tasks: updatedTasks });
    await saveTasks(updatedTasks);
  },

  deleteTask: async (id) => {
    const updatedTasks = get().tasks.filter((task) => task.id !== id);
    set({ tasks: updatedTasks });
    await saveTasks(updatedTasks);
  },

  updateTask: async (id, text, priority) => {
    const updatedTasks = get().tasks.map((task) =>
      task.id === id ? { ...task, text: text.trim(), priority } : task
    );
    set({ tasks: updatedTasks });
    await saveTasks(updatedTasks);
  },

  setStatusFilter: (status) => set({ statusFilter: status }),

  setPriorityFilter: (priority) => set({ priorityFilter: priority }),

  toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
}));

export default useTaskStore;
