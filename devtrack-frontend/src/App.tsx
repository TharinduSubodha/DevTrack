import { useEffect, useState } from "react";
import TaskCard from "./components/TaskCard";
import type { Task } from "./types/task";
import { getTasks } from "./api/tasks";

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showTasks, setShowTasks] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadTasks() {
      try {
        const data = await getTasks(controller.signal);
        setTasks(data);
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err instanceof Error ? err.message : "Unable to load tasks");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadTasks();

    return () => controller.abort();
  }, []);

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

      {loading && <p>Loading tasks...</p>}

      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && showTasks && (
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
