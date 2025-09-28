import "./App.css";
import { useState, useEffect } from "react";
import Form from "./components/Form.jsx";
import Task from "./components/Task.jsx";

function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await fetch("http://localhost:8800/todos");
        const data = await res.json();
        setTasks(data.map((task) => ({ ...task, done: !!task.done })));
      } catch (err) {
        console.error("Error fetching todos:", err);
      }
    };
    fetchTasks();
  }, []);

  const addTask = async (title) => {
    if (!title.trim()) return;
    try {
      const res = await fetch("http://localhost:8800/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      });
      const newTask = await res.json();
      setTasks([{ ...newTask, done: !!newTask.done }, ...tasks]);
    } catch (err) {
      console.error("Error adding task:", err);
    }
  };

  const updateTask = async (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );

    const taskToUpdate = tasks.find((task) => task.id === id);
    if (!taskToUpdate) return;

    try {
      await fetch(`http://localhost:8800/todos/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ done: !taskToUpdate.done }),
      });
    } catch (err) {
      console.error(err);
    }
  };

  const deleteTask = async (id) => {
    try {
      await fetch(`http://localhost:8800/todos/${id}`, { method: "DELETE" });
      setTasks(tasks.filter((task) => task.id !== id));
    } catch (err) {
      console.error("Error deleting todo:", err);
    }
  };

  return (
    <div className="App">
      <h1 className="App-heading">Today's Tasks</h1>
      <Form onAdd={addTask}></Form>
      <div className="tasks-list">
        {tasks.map((task) => (
          <Task
            key={task.id}
            title={task.title}
            done={task.done}
            onToggle={() => updateTask(task.id)}
            onDelete={() => deleteTask(task.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
