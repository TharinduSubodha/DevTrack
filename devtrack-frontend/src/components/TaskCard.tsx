import type { Task } from "../types/task";

type TaskCardProps = {
  task: Task;
};

function TaskCard({ task }: TaskCardProps) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="font-semibold text-slate-900">{task.title}</h3>

      <p className="mt-1 text-sm text-slate-500">Priority: {task.priority}</p>
    </div>
  );
}

export default TaskCard;
