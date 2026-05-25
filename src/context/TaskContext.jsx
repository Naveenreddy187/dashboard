import {
  createContext,
  useContext,
  useState,
} from "react";

const TaskContext = createContext();

export const TaskProvider = ({
  children,
}) => {
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) ||
      []
  );

  const saveTasks = (updatedTasks) => {
    setTasks(updatedTasks);

    localStorage.setItem(
      "tasks",
      JSON.stringify(updatedTasks)
    );
  };

  const addTask = (task) => {
    const updatedTasks = [
      ...tasks,
      task,
    ];

    saveTasks(updatedTasks);
  };

  const deleteTask = (id) => {
    const updatedTasks = tasks.filter(
      (task) => task.id !== id
    );

    saveTasks(updatedTasks);
  };

  const toggleComplete = (id) => {
    const updatedTasks = tasks.map(
      (task) =>
        task.id === id
          ? {
              ...task,
              status:
                task.status === "Completed"
                  ? "Pending"
                  : "Completed",
            }
          : task
    );

    saveTasks(updatedTasks);
  };

  const editTask = (updatedTask) => {
    const updatedTasks = tasks.map(
      (task) =>
        task.id === updatedTask.id
          ? updatedTask
          : task
    );

    saveTasks(updatedTasks);
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        deleteTask,
        toggleComplete,
        editTask,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () =>
  useContext(TaskContext);