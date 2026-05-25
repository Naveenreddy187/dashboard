import {
  Trash2,
  Pencil,
  CheckCircle,
  Save,
} from "lucide-react";

import { useState } from "react";

import { useTasks } from "../../context/TaskContext";

const TaskCard = ({ task }) => {
  const {
    deleteTask,
    toggleComplete,
    editTask,
  } = useTasks();

  const [editing, setEditing] =
    useState(false);

  const [formData, setFormData] =
    useState({
      title: task.title,
      description: task.description,
      priority: task.priority,
      dueDate: task.dueDate,
      category: task.category,
      status: task.status,
    });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSave = () => {
    const updatedTask = {
      ...task,
      ...formData,
    };

    editTask(updatedTask);

    setEditing(false);
  };

  return (
    <div className="bg-white rounded-2xl shadow p-5">
      {editing ? (
        <div className="space-y-4">
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Title"
            className="w-full border p-3 rounded-lg"
          />

          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Description"
            className="w-full border p-3 rounded-lg"
          />

          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          >
            <option>
              Low
            </option>

            <option>
              Medium
            </option>

            <option>
              High
            </option>
          </select>

          <input
            type="date"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
            placeholder="Category"
            className="w-full border p-3 rounded-lg"
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          >
            <option>
              Pending
            </option>

            <option>
              Completed
            </option>
          </select>

          <button
            onClick={handleSave}
            className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-lg"
          >
            <Save size={18} />
            Save
          </button>
        </div>
      ) : (
        <>
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold">
                {task.title}
              </h2>

              <p className="text-gray-500 mt-2">
                {task.description}
              </p>
            </div>

            <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">
              {task.priority}
            </span>
          </div>

          <div className="mt-4 space-y-2 text-gray-500">
            <p>
              <span className="font-semibold">
                Due:
              </span>{" "}
              {task.dueDate}
            </p>

            <p>
              <span className="font-semibold">
                Category:
              </span>{" "}
              {task.category}
            </p>

            <p>
              <span className="font-semibold">
                Status:
              </span>{" "}
              {task.status}
            </p>

            <p>
              <span className="font-semibold">
                Created:
              </span>{" "}
              {task.createdAt}
            </p>
          </div>

          <div className="flex gap-3 mt-5">
            <button
              onClick={() =>
                toggleComplete(
                  task.id
                )
              }
              className="bg-green-100 text-green-600 p-2 rounded-lg"
            >
              <CheckCircle size={18} />
            </button>

            <button
              onClick={() =>
                setEditing(true)
              }
              className="bg-yellow-100 text-yellow-600 p-2 rounded-lg"
            >
              <Pencil size={18} />
            </button>

            <button
              onClick={() =>
                deleteTask(task.id)
              }
              className="bg-red-100 text-red-600 p-2 rounded-lg"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default TaskCard;