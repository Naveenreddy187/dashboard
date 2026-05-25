import {
  LayoutDashboard,
  CheckSquare,
  StickyNote,
  BarChart3,
  CalendarDays,
  Bell,
  Settings,
  User,
} from "lucide-react";

import { Link } from "react-router-dom";

const Sidebar = () => {
  const menus = [
    {
      title: "Dashboard",
      icon: <LayoutDashboard size={20} />,
      path: "/dashboard",
    },

    {
      title: "Tasks",
      icon: <CheckSquare size={20} />,
      path: "/tasks",
    },

    {
      title: "Notes",
      icon: <StickyNote size={20} />,
      path: "/notes",
    },

    {
      title: "Analytics",
      icon: <BarChart3 size={20} />,
      path: "/analytics",
    },

    {
      title: "Calendar",
      icon: <CalendarDays size={20} />,
      path: "/calendar",
    },

    {
      title: "Notifications",
      icon: <Bell size={20} />,
      path: "/notifications",
    },

    {
      title: "Profile",
      icon: <User size={20} />,
      path: "/profile",
    },

    {
      title: "Settings",
      icon: <Settings size={20} />,
      path: "/settings",
    },
  ];

  return (
    <div className="w-64 bg-gray-900 text-white fixed h-screen p-5">
      <h1 className="text-3xl font-bold mb-10">
        Productivity
      </h1>

      <div className="space-y-3">
        {menus.map((menu) => (
          <Link
            key={menu.title}
            to={menu.path}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-700 transition"
          >
            {menu.icon}

            {menu.title}
          </Link>
          
        ))}
        <Link
  to="/profile"
  className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-100 dark:hover:bg-gray-700 dark:text-white"
>
  <User />

  Profile
</Link>
      </div>
    </div>
  );
};

export default Sidebar;