import { useTasks } from "../../context/TaskContext";

const UpcomingTasks = () => {
  const { tasks } = useTasks();

  const upcomingTasks = tasks
    .filter(
      (task) =>
        task.status !==
        "Completed"
    )
    .slice(0, 5);

  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h2 className="text-2xl font-bold mb-6">
        Upcoming Tasks
      </h2>

      {upcomingTasks.length === 0 ? (
        <p className="text-gray-500">
          No upcoming tasks
        </p>
      ) : (
        <div className="space-y-4">
          {upcomingTasks.map((task) => (
            <div
              key={task.id}
              className="border rounded-xl p-4"
            >
              <h3 className="font-bold text-lg">
                {task.title}
              </h3>

              <p className="text-gray-500">
                Due: {task.dueDate}
              </p>

              <span className="inline-block mt-2 bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">
                {task.priority}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UpcomingTasks;