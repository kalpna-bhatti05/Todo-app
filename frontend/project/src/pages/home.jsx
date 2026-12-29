
import { Link } from "react-router-dom";
import "./home.css";
import { AiOutlineHdd } from "react-icons/ai";
import { useState, useEffect } from "react";

function Home() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  // Edit states
  const [editId, setEditId] = useState(null);
  const [editTask, setEditTask] = useState("");

  // GET API - Get all tasks
  async function getTasks() {
    try {
      const response = await fetch("http://localhost:5000/api/tasks/get");
      const data = await response.json();

      if (response.ok) {
        setTasks(data.tasks);
      }
    } catch (error) {
      console.log("Error fetching tasks:", error);
    }
  }

  useEffect(() => {
    getTasks();
  }, []);

  // POST API - Add task
  async function addTask() {
    if (task.trim() === "") {
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/tasks/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ task: task }),
      });

      const data = await response.json();

      if (response.ok) {
        setTask("");
        getTasks();
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.log("Error adding task:", error);
    }
  }

  // DELETE API - Delete task
  async function deleteTask(id) {
    try {
      const response = await fetch(
        `http://localhost:5000/api/tasks/delete/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert(data.message);
        getTasks();
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.log("Error deleting task:", error);
    }
  }

  // PUT API - Update task
  async function updateTask() {
    if (editTask.trim() === "") {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/tasks/update/${editId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ task: editTask }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setEditId(null);
        setEditTask("");
        getTasks();
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.log("Error updating task:", error);
    }
  }

  return (
    <div className="home-container">
      <div className="navbar">
        <div className="logo">
          <AiOutlineHdd size={30} color="#6c4ce8" />
          <h2>To-Do List</h2>
        </div>

        <div className="nav-link">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>
      </div>

      <section className="hero">
        <h1>MY TO-DO LIST</h1>
        <p>Plan your tasks, get you done!</p>
      </section>

      <section className="to-do section">
        <h2>My task</h2>
      </section>

      <input
        type="text"
        placeholder="Enter your task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}>ADD TASKS</button>

      <ul>
        {tasks.map((item) => (
          <li key={item._id}>
            {editId === item._id ? (
              <>
                <input
                  type="text"
                  value={editTask}
                  onChange={(e) => setEditTask(e.target.value)}
                />

                <button onClick={updateTask}>Update</button>

                <button
                  onClick={() => {
                    setEditId(null);
                    setEditTask("");
                  }}
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                {item.task}

                <button
                  onClick={() => {
                    setEditId(item._id);
                    setEditTask(item.task);
                  }}
                >
                  Edit
                </button>

                <button onClick={() => deleteTask(item._id)}>
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Home;
