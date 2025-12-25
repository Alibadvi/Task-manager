import type { RootState } from "../../app/store";

export const selectTasksState = (s: RootState) => s.tasks;

export const selectAllTasks = (s: RootState) => {
  const { tasks } = s.tasks;
  return [...tasks].sort((a, b) => a.order - b.order);
};

export const selectFilter = (s: RootState) => s.tasks.filter;

export const selectVisibleTasks = (s: RootState) => {
  const tasks = selectAllTasks(s);
  const filter = selectFilter(s);

  if (filter === "completed") return tasks.filter((t) => t.completed);
  if (filter === "active") return tasks.filter((t) => !t.completed);
  return tasks;
};

export const selectStats = (s: RootState) => {
  const all = selectAllTasks(s);
  const completed = all.filter((t) => t.completed).length;
  return { total: all.length, completed, active: all.length - completed };
};
