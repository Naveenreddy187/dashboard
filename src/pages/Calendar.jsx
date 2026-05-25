import DashboardLayout from "../layouts/DashboardLayout";

import CalendarView from "../components/calendar/CalendarView";

import UpcomingTasks from "../components/calendar/UpcomingTasks";

const Calendar = () => {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">
            Calendar
          </h1>

          <p className="text-gray-500 mt-2">
            Track task deadlines
          </p>
        </div>

        <CalendarView />

        <UpcomingTasks />
      </div>
    </DashboardLayout>
  );
};

export default Calendar;