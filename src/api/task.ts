import axios from "axios";
import type { Task } from "types/task";

export const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 5000,
});

export const getTasks = (limit = 10, completed?: boolean) => {
  const params: Record<string, unknown> = { _limit: limit };
  if (completed !== undefined) params.completed = completed;

  return api.get<Task[]>("/todos", { params }).then((res) => {
    const modifiedData = res.data.map((item) => ({
      ...item,
      createdAt: "27/08/2025",
    }));
    return modifiedData;
  });
};

export const createTask = (data: {
  title: string;
  completed: boolean;
  createdAt: string;
}) => api.post("/todos", data);

export const updateTask = (
  id: number,
  data: { title?: string; completed?: boolean }
) => api.patch(`/todos/${id}`, data);

export default api;
