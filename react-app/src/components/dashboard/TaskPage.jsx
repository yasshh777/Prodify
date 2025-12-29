import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function TaskPage() {
  const { id: userId } = useParams();

  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editedText, setEditedText] = useState("");
  const [rating, setRating] = useState(null);

  const today = new Date().toISOString().split("T")[0];

  // Load tasks and rating on mount
  useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem(`tasks-${userId}`)) || [];
    setTasks(storedTasks);

    const storedRatings = JSON.parse(localStorage.getItem("dailyRatings")) || {};
    if (storedRatings[today]) {
      setRating(storedRatings[today]);
    }
  }, [userId]);

  // Save tasks to localStorage
  const saveTasks = (updated) => {
    setTasks(updated);
    localStorage.setItem(`tasks-${userId}`, JSON.stringify(updated));
  };

  const handleAddTask = () => {
    if (task.trim() === "") return;
    const newTask = {
      id: Date.now(),
      text: task.trim(),
      completed: false,
    };
    const updatedTasks = [newTask, ...tasks];
    saveTasks(updatedTasks);
    setTask("");
  };

  const handleDelete = (id) => {
    const updated = tasks.filter((t) => t.id !== id);
    saveTasks(updated);
  };

  const handleEdit = (id, text) => {
    setEditingId(id);
    setEditedText(text);
  };

  const handleSave = (id) => {
    const updated = tasks.map((t) =>
      t.id === id ? { ...t, text: editedText } : t
    );
    saveTasks(updated);
    setEditingId(null);
    setEditedText("");
  };

  const toggleComplete = (id) => {
    const updated = tasks.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    saveTasks(updated);
  };

  const handleRating = (value) => {
    setRating(value);
    const stored = JSON.parse(localStorage.getItem("dailyRatings")) || {};
    stored[today] = value;
    localStorage.setItem("dailyRatings", JSON.stringify(stored));
  };

  return (
    <div className="p-5 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-primary-700 mb-8 flex justify-center">
        Plan your day
      </h1>

      {/* Input */}
      <div className="flex gap-3 mb-5 items-center">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Write a task..."
          className="flex-1 p-2 border rounded-lg"
        />
        <button
          onClick={handleAddTask}
          className="py-2 bg-primary-700 text-white px-4 rounded-lg hover:scale-105 transition-transform duration-500 font-brand"
        >
          Add Task
        </button>
      </div>

      {/* Task List */}
      <div className="space-y-3 mb-8">
        {tasks.map((t) => (
          <div
            key={t.id}
            className="group bg-primary-100 p-3 rounded-lg shadow-sm flex items-center justify-between"
          >
            <input
              type="checkbox"
              checked={t.completed}
              onChange={() => toggleComplete(t.id)}
              className="mr-3 h-5 w-5 accent-primary-700 cursor-pointer"
            />
            {editingId === t.id ? (
              <input
                value={editedText}
                onChange={(e) => setEditedText(e.target.value)}
                className="flex-1 mr-2 p-1 rounded border"
              />
            ) : (
              <span
                className={`flex-1 text-brand text-lg ${
                  t.completed ? "line-through opacity-50" : ""
                }`}
              >
                {t.text}
              </span>
            )}

            <div
              className={`space-x-2 ${
                editingId === t.id ? "flex" : "hidden group-hover:flex"
              }`}
            >
              {editingId === t.id ? (
                <button
                  onClick={() => handleSave(t.id)}
                  className="bg-primary-700 text-white px-2 py-1 rounded hover:scale-105 transition-transform duration-500"
                >
                  Save
                </button>
              ) : (
                <button
                  onClick={() => handleEdit(t.id, t.text)}
                  className="bg-primary-500 text-white px-2 py-1 rounded hover:scale-105 transition-transform duration-500"
                >
                  Edit
                </button>
              )}
              <button
                onClick={() => handleDelete(t.id)}
                className="bg-primary-700 text-white px-2 py-1 rounded hover:scale-105 transition-transform duration-500"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Rating */}
      <div className="mt-10">
        <h2 className="text-lg font-semibold mb-3 text-primary-700">
          Rate your day:
        </h2>
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((num) => (
            <button
              key={num}
              onClick={() => handleRating(num)}
              className={`px-4 py-2 rounded font-bold shadow ${
                rating === num
                  ? "bg-primary-700 text-white"
                  : "bg-primary-100 text-primary-800"
              } hover:scale-105 transition-transform`}
            >
              {num}
            </button>
          ))}
        </div>
        {rating && (
          <p className="mt-4 text-sm text-gray-600">
            You rated this day: <span className="font-bold">{rating}</span>/5
          </p>
        )}
      </div>
    </div>
  );
}
