const NotificationSettings = () => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow p-6">
      <h2 className="text-2xl font-bold dark:text-white mb-6">
        Notification Settings
      </h2>

      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <p className="dark:text-white">
            Email Notifications
          </p>

          <input type="checkbox" />
        </div>

        <div className="flex justify-between items-center">
          <p className="dark:text-white">
            Task Reminders
          </p>

          <input type="checkbox" />
        </div>

        <div className="flex justify-between items-center">
          <p className="dark:text-white">
            Productivity Alerts
          </p>

          <input type="checkbox" />
        </div>
      </div>
    </div>
  );
};

export default NotificationSettings;
