import { useEffect, useReducer, useState } from "react";

import { createTask, updateTask } from "api/task";
import Button from "components/button/button";
import Loading from "components/loading/loading";
import Modal from "components/modal/modal";
import TaskCard from "features/tasks/components/task-card/task-card";
import { taskReducer } from "features/tasks/taskReducer";
import type { Filter, Task } from "types/task";
import type { User } from "types/user";

interface TaskListProps {
  tasks: Task[];
  users: User[];
  filter: Filter;
  setFilter: React.Dispatch<React.SetStateAction<Filter>>;
  loading: boolean;
}
const TaskList = ({
  tasks,
  users,
  filter,
  loading,
  setFilter,
}: TaskListProps) => {
  const [openModal, setOpenModal] = useState(false);
  const [taskList, dispatch] = useReducer(taskReducer, tasks);

  useEffect(() => {
    dispatch({ type: "SET_TASKS", payload: tasks });
  }, [tasks]);

  const handleAddTask = async (title: string) => {
    const today = new Date();
    const newTask = {
      title: title,
      completed: false,
      createdAt: today.toLocaleDateString("en-GB"),
    };
    const res = await createTask(newTask);

    dispatch({ type: "ADD_TASK", payload: res.data });
  };
  const handleUpdateStatus = async (id: number, completed: boolean) => {
    await updateTask(id, { completed });
    dispatch({ type: "TOGGLE_TASK", payload: { id, completed } });
  };

  return (
    <div className=" bg-white px-8 py-6">
      <div className="flex flex-row items-base justify-between">
        <h2 className="text-xl font-bold mb-4">Tasks</h2>

        <Button title="Add new task" onClick={() => setOpenModal(true)} />
      </div>
      <div className="m-auto mt-6 items-center flex flex-col">
        <div className="w-4xl xs:w-80 sm:w-xl md:w-2xl lg:w-2xl xl:w-4xl">
          <div className="space-x-2 mb-4">
            <Button
              title="All"
              onClick={() => setFilter("all")}
              active={filter === "all"}
            />
            <Button
              title="Completed"
              onClick={() => setFilter("completed")}
              active={filter === "completed"}
            />
            <Button
              title="Uncompleted"
              onClick={() => setFilter("incompleted")}
              active={filter === "incompleted"}
            />
          </div>
          {loading ? (
            <Loading />
          ) : (
            <>
              {taskList.length > 0 ? (
                <ul className="space-y-3 ">
                  {taskList?.map((task: Task) => (
                    <li key={task.id}>
                      <TaskCard
                        {...task}
                        assigneeName={
                          users?.find((i) => i.id === task.userId)?.name
                        }
                        toggleStatus={handleUpdateStatus}
                      />
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="flex h-44 justify-center items-center">
                  There is no ticket! Please add one!
                </div>
              )}
            </>
          )}
        </div>
      </div>
      <Modal
        isOpen={openModal}
        setIsOpen={setOpenModal}
        buttonAction={handleAddTask}
      />
    </div>
  );
};
export default TaskList;
