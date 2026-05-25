import NotificationCard from "./NotificationCard";

const NotificationList = () => {
  const notifications = [
    {
      id: 1,
      type: "Reminder",
      title: "Task Reminder",
      message:
        "Complete React dashboard UI today.",
      time: "10 mins ago",
    },

    {
      id: 2,
      type: "Deadline",
      title: "Project Deadline",
      message:
        "Task management module due tomorrow.",
      time: "30 mins ago",
    },

    {
      id: 3,
      type: "Alert",
      title:
        "Productivity Alert",
      message:
        "Your productivity dropped this week.",
      time: "1 hour ago",
    },

    {
      id: 4,
      type: "Reminder",
      title: "Meeting Reminder",
      message:
        "Team meeting starts at 5 PM.",
      time: "2 hours ago",
    },
  ];

  return (
    <div className="space-y-5">
      {notifications.map(
        (notification) => (
          <NotificationCard
            key={
              notification.id
            }
            notification={
              notification
            }
          />
        )
      )}
    </div>
  );
};

export default NotificationList;