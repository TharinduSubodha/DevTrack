import type { Task } from "../types/task";

export async function getTasks(signal?: AbortSignal): Promise<Task[]> {
  const response = await fetch("/api/tasks", { signal });

  if (!response.ok) {
    throw new Error(`Failed to load tasks: ${response.status}`);
  }

  return (await response.json()) as Task[];
}
