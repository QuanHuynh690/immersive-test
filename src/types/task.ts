export type Task = {
  id: number;
  title: string;
  userId?: null | number;
  completed: boolean;
  createdAt: string;
};

export type Filter = "all" | "completed" | "incompleted";
