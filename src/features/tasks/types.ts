export type Filter = "all" | "active" | "completed";

export type Task = {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: number;
  order: number;
};

export type TasksState = {
  tasks: Task[];
  filter: Filter;
};
