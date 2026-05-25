import { useState } from "react";

import { useTasks } from "../../context/TaskContext";

const TaskForm = () => {
  const { addTask } = useTasks();

  const [title, setTitle] =
    useState("");

  const [description, setDescription] =
    useState("");

  const [priority, setPriority] =
    useState("Medium");

  const [dueDate, setDueDate] =
    useState("");

  const [category, setCategory] =
    useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !title ||
      !description ||
      !dueDate ||
      !category
    ) {
      alert("Fill all fields");
      return;
    }

    const newTask = {
      id: Date.now(),

      title: title,

      description: description,

      priority: priority,

      dueDate: dueDate,

      category: category,

      status: "Pending",

      createdAt:
        new Date().toLocaleDateString(),
    };

    addTask(newTask);

    setTitle("");
    setDescription("");
    setPriority("Medium");
    setDueDate("");
    setCategory("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-2xl shadow space-y-4"
    >
      <h2 className="text-2xl font-bold">
        Add Task
      </h2>

      <input
        type="text"
        placeholder="Task Title"
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
        className="w-full border p-3 rounded-lg"
      />

      <textarea
        placeholder="Task Description"
        value={description}
        onChange={(e) =>
          setDescription(
            e.target.value
          )
        }
        className="w-full border p-3 rounded-lg"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <select
          value={priority}
          onChange={(e) =>
            setPriority(e.target.value)
          }
          className="border p-3 rounded-lg"
        >
          <option value="Low">
            Low
          </option>

          <option value="Medium">
            Medium
          </option>

          <option value="High">
            High
          </option>
        </select>

        <input
          type="date"
          value={dueDate}
          onChange={(e) =>
            setDueDate(e.target.value)
          }
          className="border p-3 rounded-lg"
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
          className="border p-3 rounded-lg"
        />
      </div>

      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
      >
        Add Task
      </button>
    </form>
  );
};

export default TaskForm;