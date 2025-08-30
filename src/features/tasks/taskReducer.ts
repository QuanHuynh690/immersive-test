import type { Task } from "types/task";

type Action =
  | { type: "SET_TASKS"; payload: Task[] }
  | { type: "TOGGLE_TASK"; payload: { id: number; completed: boolean } }
  | { type: "ADD_TASK"; payload: Task };

export const taskReducer = (state: Task[], action: Action): Task[] => {
  switch (action.type) {
    case "SET_TASKS":
      return action.payload;
    case "TOGGLE_TASK":
      return state.map((task) =>
        task.id === action.payload.id
          ? { ...task, completed: action.payload.completed }
          : task
      );
    case "ADD_TASK":
      return [action.payload, ...state];
    default:
      return state;
  }
};
