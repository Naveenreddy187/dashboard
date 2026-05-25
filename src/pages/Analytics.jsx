import DashboardLayout from "../layouts/DashboardLayout";

import AnalyticsCard from "../components/analytics/AnalyticsCard";

import ProductivityChart from "../components/analytics/ProductivityChart";

import TaskTrendChart from "../components/analytics/TaskTrendChart";

import CategoryPieChart from "../components/analytics/CategoryPieChart";

import { useTasks } from "../context/TaskContext";

const Analytics = () => {
  const { tasks } = useTasks();

  const completedTasks =
    tasks.filter(
      (task) =>
        task.status === "Completed"
    ).length;

  const totalTasks =
    tasks.length;

  const productivityScore =
    totalTasks === 0
      ? 0
      : Math.round(
          (completedTasks /
            totalTasks) *
            100
        );

  const weeklyStreak =
    completedTasks;

  const taskEfficiency =
    productivityScore;

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">
            Analytics
          </h1>

          <p className="text-gray-500 mt-2">
            Productivity insights
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <AnalyticsCard
            title="Total Productivity Score"
            value={`${productivityScore}%`}
          />

          <AnalyticsCard
            title="Weekly Streak"
            value={weeklyStreak}
          />

          <AnalyticsCard
            title="Task Efficiency"
            value={`${taskEfficiency}%`}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ProductivityChart />

          <TaskTrendChart />
        </div>

        <CategoryPieChart />
      </div>
    </DashboardLayout>
  );
};

export default Analytics;