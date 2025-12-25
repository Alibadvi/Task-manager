import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Filter, Task, TasksState } from "./types";
import { arrayMove } from "@dnd-kit/sortable";

function makeId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `t_${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

const initialState: TasksState = {
  tasks: [],
  filter: "all",
};

type AddTaskPayload = { title: string; description: string };
type ReorderPayload = { activeId: string; overId: string };

function normalizeOrder(tasks: Task[]) {
  tasks.sort((a, b) => a.order - b.order);
  return tasks.map((t, idx) => ({ ...t, order: idx }));
}

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask(state, action: PayloadAction<AddTaskPayload>) {
      const title = action.payload.title.trim();
      const description = action.payload.description.trim();
      if (!title) return;

      const nextOrder = state.tasks.length;

      const task: Task = {
        id: makeId(),
        title,
        description,
        completed: false,
        createdAt: Date.now(),
        order: nextOrder,
      };

      state.tasks.push(task);
    },

    toggleTask(state, action: PayloadAction<string>) {
      const t = state.tasks.find((x) => x.id === action.payload);
      if (!t) return;
      t.completed = !t.completed;
    },

    setFilter(state, action: PayloadAction<Filter>) {
      state.filter = action.payload;
    },

    reorderTasks(state, action: PayloadAction<ReorderPayload>) {
      const { activeId, overId } = action.payload;
      if (activeId === overId) return;

      state.tasks = normalizeOrder(state.tasks);

      const oldIndex = state.tasks.findIndex((t) => t.id === activeId);
      const newIndex = state.tasks.findIndex((t) => t.id === overId);
      if (oldIndex < 0 || newIndex < 0) return;

      const moved = arrayMove(state.tasks, oldIndex, newIndex);
      state.tasks = moved.map((t, idx) => ({ ...t, order: idx }));
    },

    clearCompleted(state) {
      state.tasks = normalizeOrder(state.tasks.filter((t) => !t.completed));
    },

    clearAll(state) {
      state.tasks = [];
      state.filter = "all";
    },
  },
});

export const { addTask, toggleTask, setFilter, reorderTasks, clearAll, clearCompleted } =
  tasksSlice.actions;
export default tasksSlice.reducer;
