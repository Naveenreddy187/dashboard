const tasks = [
  {
    id: 1,
    title: "Design Dashboard UI",
    status: "Completed",
  },
  {
    id: 2,
    title: "Fix Authentication",
    status: "Pending",
  },
  {
    id: 3,
    title: "Build Notes Module",
    status: "In Progress",
  },
];

const RecentTasks = () => {
  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h2 className="text-2xl font-bold mb-6">
        Recent Tasks
      </h2>

      <div className="space-y-4">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="flex justify-between items-center border-b pb-3"
          >
            <h3 className="font-medium">
              {task.title}
            </h3>

            <span className="text-sm bg-blue-100 text-blue-600 px-3 py-1 rounded-full">
              {task.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentTasks;