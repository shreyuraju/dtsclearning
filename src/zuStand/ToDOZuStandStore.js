import { create } from "zustand";

let nextId = 0;

const useToDoStore = create((set, get) => ({
  input: "",
  toDoList: [],
  setInput: (value) => set({ input: value }),
  addTask: () => {
    const input = get().input.trim();
    if (!input) return;
    const newTask = {
      id: ++nextId,
      task: input,
      taskStatus: "pending",
    };

    set((state) => ({
      toDoList: [...state.toDoList, newTask],
      input: "",
    }));
  },

  updateTaskStatus: (id, newStatus) =>
    set((state) => ({
      toDoList: state.toDoList.map((task) =>
        task.id === id ? { ...task, taskStatus: newStatus } : task
      ),
    })),

  deleteTask: (id) =>
    set((state) => ({
      toDoList: state.toDoList.filter((task) => task.id !== id),
    })),
  taskCounts: () => {
    const tasks = get().toDoList;
    return {
      pending: tasks.filter((t) => t.taskStatus === "pending").length,
      ongoing: tasks.filter((t) => t.taskStatus === "ongoing").length,
      completed: tasks.filter((t) => t.taskStatus === "completed").length,
    };
  },
}));

export default useToDoStore;
