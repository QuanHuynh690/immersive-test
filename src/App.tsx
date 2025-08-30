import { useEffect, useReducer, useState } from "react";

import Header from "components/header/header";
import TaskList from "features/tasks/components/tasks/tasks";
import { getTasks } from "api/task";
import { getUsers } from "api/user";
import { taskReducer } from "features/tasks/taskReducer";
import type { Filter } from "types/task";
import type { User } from "types/user";

import "./App.css";

function App() {
  const [taskList, dispatch] = useReducer(taskReducer, []);
  const [userList, setUserList] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<Filter>("all");
  const [searchInput, setSearchInput] = useState("");
  const [searchTerm, setSearchTerm] = useState("");


  useEffect(() => {
    setLoading(true);
    const completed =
      filter === "completed"
        ? true
        : filter === "incompleted"
        ? false
        : undefined;

    getTasks(10, completed)
      .then((data) =>
        dispatch({
          type: "SET_TASKS",
          payload: data.filter((task) =>
            task.title.toLowerCase().includes(searchTerm.toLowerCase())
          ),
        })
      )
      .catch((err) => console.error("Error fetching tasks:", err))
      .finally(() => setLoading(false));
  }, [filter, searchTerm]);

  useEffect(() => {
    getUsers()
      .then((data) => setUserList(data))
      .catch((err) => console.error("Error fetching tasks:", err))
      .finally(() => setLoading(false));
  }, []);
  return (
    <>
      <Header
        searchInput={searchInput}
        setSearchInput={setSearchInput}
        setSearchTerm={setSearchTerm}
      />
      <div className="mt-20 w-full">
        <TaskList
          loading={loading}
          tasks={taskList}
          users={userList}
          setFilter={setFilter}
          filter={filter}
        />
      </div>
    </>
  );
}

export default App;
