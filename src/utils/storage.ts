import type { TasksState } from "../features/tasks/types";

const KEY = "task_challenge_state_v1";

export function loadState(): TasksState | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    return JSON.parse(raw) as TasksState;
  } catch {
    return null;
  }
}

export function saveState(state: TasksState) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
  }
}
