import { useEffect, useState } from "react";
import { fetchTasks, createTask, updateTask } from "./api";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchTasks()
      .then(setTasks)
      .catch(() => setError("Could not load tasks. Is the API running?"))
      .finally(() => setLoading(false));
  }, []);

  async function handleAdd(e) {
    e.preventDefault();
    if (!title.trim()) return;
    const task = await createTask(title.trim());
    setTasks((prev) => [task, ...prev]);
    setTitle("");
  }

  async function toggle(task) {
    const updated = await updateTask(task.id, { completed: !task.completed });
    setTasks((prev) => prev.map((t) => (t.id === task.id ? updated : t)));
  }

  const visible = tasks.filter((t) =>
    filter === "all" ? true : filter === "completed" ? t.completed : !t.completed
  );

  return (
    <main className="app">
      <h1>Task Dashboard</h1>
      <form onSubmit={handleAdd} className="form">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="New task..." />
        <button type="submit">Add</button>
      </form>
      <div className="filters">
        {["all", "pending", "completed"].map((f) => (
          <button key={f} className={filter === f ? "active" : ""} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>
      {loading && <p>Loading tasks...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && visible.length === 0 && <p>No tasks here yet.</p>}
      <ul className="list">
        {visible.map((task) => (
          <li key={task.id} className={task.completed ? "done" : ""}>
            <label>
              <input type="checkbox" checked={task.completed} onChange={() => toggle(task)} />
              {task.title}
            </label>
          </li>
        ))}
      </ul>
    </main>
  );
}
