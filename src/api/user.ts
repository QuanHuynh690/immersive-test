import type { User } from "types/user";
import api from "./task";

export const getUsers = () => api.get<User[]>(`/users`).then((res) => res.data);

export default api;
