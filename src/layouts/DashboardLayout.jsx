import Sidebar from "../components/dashboard/Sidebar";

import Navbar from "../components/dashboard/Navbar";

import { useTheme } from "../context/ThemeContext";

const DashboardLayout = ({
  children,
}) => {
  const { theme } = useTheme();

  return (
    <div
      className={`flex min-h-screen transition-all duration-300 ${
        theme === "dark"
          ? "bg-gray-900 text-white"
          : "bg-gray-100 text-black"
      }`}
    >
      {/* SIDEBAR */}

      <div
        className={`fixed left-0 top-0 h-screen w-64 shadow-lg ${
          theme === "dark"
            ? "bg-gray-800 text-white"
            : "bg-white text-black"
        }`}
      >
        <Sidebar />
      </div>

      {/* MAIN AREA */}

      <div className="flex-1 ml-64">
        {/* NAVBAR */}

        <div
          className={`sticky top-0 z-50 shadow ${
            theme === "dark"
              ? "bg-gray-800 text-white"
              : "bg-white text-black"
          }`}
        >
          <Navbar />
        </div>

        {/* PAGE CONTENT */}

        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;