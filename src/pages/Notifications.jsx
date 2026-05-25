import DashboardLayout from "../layouts/DashboardLayout";

import NotificationList from "../components/notifications/NotificationList";

const Notifications = () => {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* TITLE */}

        <div>
          <h1 className="text-3xl font-bold dark:text-white">
            Notifications
          </h1>

          <p className="text-gray-500 dark:text-gray-300 mt-2">
            Stay updated with reminders and alerts
          </p>
        </div>

        {/* LIST */}

        <NotificationList />
      </div>
    </DashboardLayout>
  );
};

export default Notifications;