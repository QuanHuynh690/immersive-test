import React from "react";
import StatusBadge from "features/tasks/components/status-badge/status-badge";
import type { Task } from "types/task";

export interface TaskCardProps extends Task {
  assigneeName?: string;
  toggleStatus: (id: number, completed: boolean) => void;
}

const TaskCard = (props: TaskCardProps): React.ReactElement => {
  const { id, title, completed, assigneeName, createdAt, toggleStatus } = props;

  return (
    <div className="p-4 md:text-base xs:text-xs w-4xl xs:w-80 sm:w-xl md:w-2xl lg:w-2xl xl:w-4xl bg-white rounded-lg shadow hover:bg-gray-50 transition-colors duration-500">
      <div className="flex flex-row justify-between items-base">
        <p className="text-gray-800 mb-2">{title}</p>
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center md:text-sm xs:text-xs font-semibold text-gray-700">
            {assigneeName?.charAt(0) || "U"}
          </div>
          <span className="md:text-sm xs:text-xs text-gray-700">
            {assigneeName || "Unassigned"}
          </span>
        </div>
      </div>
      <span className="text-primary text-xs font-semibold">TICKET-{id}</span>
      <div className="flex justify-between items-end">
        <div className="flex items-center mt-4 space-x-2">
          <input
            type="checkbox"
            className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500 accent-green-600"
            checked={completed}
            onChange={(e) => {
              toggleStatus(id, e.target.checked);
            }}
          />
          <StatusBadge isComplete={completed} />
        </div>
        <div className="text-xs">Created at {createdAt}</div>
      </div>
    </div>
  );
};

export default TaskCard;
