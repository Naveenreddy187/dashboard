import { useTasks } from "../../context/TaskContext";

const CalendarView = () => {
  const { tasks } = useTasks();

  const days = Array.from(
    { length: 31 },
    (_, i) => i + 1
  );

  const currentMonth =
    new Date().getMonth();

  const currentYear =
    new Date().getFullYear();

  const hasTask = (day) => {
    return tasks.some((task) => {
      const taskDate = new Date(
        task.dueDate
      );

      return (
        taskDate.getDate() === day &&
        taskDate.getMonth() ===
          currentMonth &&
        taskDate.getFullYear() ===
          currentYear
      );
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h2 className="text-2xl font-bold mb-6">
        Monthly Calendar
      </h2>

      <div className="grid grid-cols-7 gap-4">
        {days.map((day) => (
          <div
            key={day}
            className={`h-24 rounded-xl flex items-start justify-end p-3 border text-lg font-semibold ${
              hasTask(day)
                ? "bg-blue-500 text-white"
                : "bg-gray-100"
            }`}
          >
            {day}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CalendarView;