import { useState } from "react";
import TaskCard from "./components/TaskCard";
import type { Task } from "./types/task";

const tasks: Task[] = [
  { id: 1, title: "Fix login bug", priority: "High" },
  { id: 2, title: "Design dashboard", priority: "Medium" },
  { id: 3, title: "Update documentation", priority: "Low" },
  { id: 4, title: "Write unit tests", priority: "High" },
];

function App() {
  const [showTasks, setShowTasks] = useState(true);

  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="mb-6 text-3xl font-bold text-blue-600">
        DevTrack Task Manager
      </h1>

      <div className="mb-6 flex items-center justify-between">
        <p className="text-slate-600">Total Tasks: {tasks.length}</p>

        <button
          onClick={() => setShowTasks(!showTasks)}
          className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          {showTasks ? "Hide Tasks" : "Show Tasks"}
        </button>
      </div>

      {showTasks && (
        <div className="space-y-3">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      )}
    </main>
  );
}

export default App;
