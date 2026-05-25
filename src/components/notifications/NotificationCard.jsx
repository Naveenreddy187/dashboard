import {
  Bell,
  Clock3,
  AlertTriangle,
} from "lucide-react";

const NotificationCard = ({
  notification,
}) => {
  const getIcon = () => {
    switch (
      notification.type
    ) {
      case "Reminder":
        return (
          <Bell
            size={22}
            className="text-blue-600"
          />
        );

      case "Deadline":
        return (
          <Clock3
            size={22}
            className="text-red-600"
          />
        );

      case "Alert":
        return (
          <AlertTriangle
            size={22}
            className="text-yellow-500"
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow p-5 flex items-start gap-4">
      <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded-full">
        {getIcon()}
      </div>

      <div className="flex-1">
        <h2 className="text-lg font-bold dark:text-white">
          {notification.title}
        </h2>

        <p className="text-gray-500 dark:text-gray-300 mt-1">
          {notification.message}
        </p>

        <span className="text-sm text-gray-400 mt-3 block">
          {notification.time}
        </span>
      </div>
    </div>
  );
};

export default NotificationCard;