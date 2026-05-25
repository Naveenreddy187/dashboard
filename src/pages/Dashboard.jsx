import DashboardLayout from "../layouts/DashboardLayout";

import WelcomeBanner from "../components/dashboard/WelcomeBanner";

import StatsCard from "../components/dashboard/StatsCard";

import ActivityChart from "../components/dashboard/ActivityChart";

import RecentTasks from "../components/dashboard/RecentTasks";

import ProductivitySummary from "../components/dashboard/ProductivitySummary";

import { useTasks } from "../context/TaskContext";

import { useNotes } from "../context/NoteContext";

const Dashboard = () => {
  const { tasks } = useTasks();

  const { notes } = useNotes();

  const completedTasks =
    tasks.filter(
      (task) =>
        task.status === "Completed"
    ).length;

  const pendingTasks =
    tasks.filter(
      (task) =>
        task.status === "Pending"
    ).length;

  const notesCreated =
    notes.length;

  const focusHours =
    completedTasks * 2;

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <WelcomeBanner />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Tasks Completed"
            value={completedTasks}
          />

          <StatsCard
            title="Pending Tasks"
            value={pendingTasks}
          />

          <StatsCard
            title="Focus Hours"
            value={focusHours}
          />

          <StatsCard
            title="Notes Created"
            value={notesCreated}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ActivityChart />

          <ProductivitySummary />
        </div>

        <RecentTasks />
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;