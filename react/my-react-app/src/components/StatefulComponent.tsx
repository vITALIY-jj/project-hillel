
import { useState, type FormEvent } from "react";
import StatelessComponent from "./StatelessComponent";

interface Task {
  id: number;
  title: string;
  description: string;
}

function StatefulComponent() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const addTask = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!title.trim() || !description.trim()) return;

    const newTask: Task = {
      id: Date.now(),
      title,
      description,
    };

    setTasks((previousTasks) => [...previousTasks, newTask]);

    setTitle("");
    setDescription("");
  };

  const removeTask = (id: number) => {
    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== id)
    );
  };

  return (
    <section className="stateful-section">
      <h2>Stateful Component</h2>
      <p>Manage your tasks using React useState.</p>

      <form onSubmit={addTask} className="task-form">
        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />

        <input
          type="text"
          placeholder="Task description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />

        <button type="submit">Add task</button>
      </form>

      <div className="tasks-list">
        {tasks.length === 0 ? (
          <p>No tasks yet. Add your first task!</p>
        ) : (
          tasks.map((task) => (
            <div key={task.id}>
              <StatelessComponent
                title={task.title}
                description={task.description}
              />

              <button
                className="delete-button"
                onClick={() => removeTask(task.id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>

      <p>Total tasks: {tasks.length}</p>
    </section>
  );
}

export default StatefulComponent;
