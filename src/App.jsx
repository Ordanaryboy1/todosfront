import { useEffect, useState } from "react";
import React from "react";

const API_BASE = "http://65.0.6.101:5000";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("MEDIUM");

  const fetchTodos = async () => {
    const res = await fetch(`${API_BASE}/view`);
    const data = await res.json();
    setTodos(data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async () => {
    if (!title.trim()) return;

    await fetch(`${API_BASE}/add`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, priority }),
    });

    setTitle("");
    setPriority("MEDIUM");
    fetchTodos();
  };

  const completeTodo = async (id) => {
    await fetch(`${API_BASE}/todos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "COMPLETED" }),
    });
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await fetch(`${API_BASE}/update/${id}`, {
      method: "DELETE",
    });
    fetchTodos();
  };

  const priorityStyle = {
    LOW: "bg-green-100 text-green-700",
    MEDIUM: "bg-yellow-100 text-yellow-700",
    HIGH: "bg-red-100 text-red-700",
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center px-4">
      <div className="w-full max-w-lg bg-white rounded-lg shadow-md p-6">

        
        <h1 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
          Todo Management
        </h1>

        {/* ADD TODO */}
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="Enter task title"
            className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <select
            className="border border-gray-300 rounded-md px-3 py-2 bg-white"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option>LOW</option>
            <option>MEDIUM</option>
            <option>HIGH</option>
          </select>
        </div>

        <button
          onClick={addTodo}
          className="w-full bg-blue-600 text-white py-2 rounded-md font-medium hover:bg-blue-700 transition"
        >
          Add Todo
        </button>

        
        <div className="mt-6 border rounded-md">
          {todos.length === 0 && (
            <p className="text-center text-gray-500 py-6">
              No todos available
            </p>
          )}

          {todos.map((todo) => (
            <div
              key={todo.id}
              className="flex justify-between items-center px-4 py-3 border-b last:border-b-0"
            >
              <div>
                <p
                  className={`font-medium ${
                    todo.status === "COMPLETED"
                      ? "line-through text-gray-400"
                      : "text-gray-800"
                  }`}
                >
                  {todo.title}
                </p>

                <div className="flex gap-2 mt-1 text-xs">
                  <span
                    className={`px-2 py-0.5 rounded ${priorityStyle[todo.priority]}`}
                  >
                    {todo.priority}
                  </span>

                  <span className="px-2 py-0.5 rounded bg-gray-200 text-gray-700">
                    {todo.status}
                  </span>
                </div>
              </div>

              <div className="flex gap-3">
                {todo.status !== "COMPLETED" && (
                  <button
                    onClick={() => completeTodo(todo.id)}
                    className="text-blue-600 hover:underline text-sm"
                  >
                    Complete
                  </button>
                )}

                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="text-red-600 hover:underline text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
