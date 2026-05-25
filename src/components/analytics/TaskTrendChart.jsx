import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  {
    week: "Week 1",
    completed: 4,
  },

  {
    week: "Week 2",
    completed: 7,
  },

  {
    week: "Week 3",
    completed: 10,
  },

  {
    week: "Week 4",
    completed: 15,
  },
];

const TaskTrendChart = () => {
  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h2 className="text-2xl font-bold mb-5">
        Task Completion Trend
      </h2>

      <ResponsiveContainer
        width="100%"
        height={300}
      >
        <BarChart data={data}>
          <XAxis dataKey="week" />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="completed"
            fill="#16a34a"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TaskTrendChart;