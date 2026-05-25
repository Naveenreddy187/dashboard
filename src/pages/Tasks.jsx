import DashboardLayout from "../layouts/DashboardLayout";

import TaskForm from "../components/tasks/TaskForm";

import TaskList from "../components/tasks/TaskList";

import { useTasks } from "../context/TaskContext";

const Tasks = () => {
  const { tasks } = useTasks();

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">
          Task Manager
        </h1>

        <TaskForm />

        <TaskList tasks={tasks} />
      </div>
    </DashboardLayout>
  );
};

export default Tasks;