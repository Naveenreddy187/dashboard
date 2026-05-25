import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  {
    day: "Mon",
    productivity: 30,
  },

  {
    day: "Tue",
    productivity: 45,
  },

  {
    day: "Wed",
    productivity: 60,
  },

  {
    day: "Thu",
    productivity: 50,
  },

  {
    day: "Fri",
    productivity: 80,
  },

  {
    day: "Sat",
    productivity: 70,
  },

  {
    day: "Sun",
    productivity: 90,
  },
];

const ProductivityChart = () => {
  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h2 className="text-2xl font-bold mb-5">
        Weekly Productivity
      </h2>

      <ResponsiveContainer
        width="100%"
        height={300}
      >
        <LineChart data={data}>
          <XAxis dataKey="day" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="productivity"
            stroke="#2563eb"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ProductivityChart;