import {
  Bell,
  Search,
  Settings,
  Moon,
  Sun,
} from "lucide-react";

import { useTheme } from "../../context/ThemeContext";

import { Link } from "react-router-dom";
import { useProfile } from "../../context/ProfileContext";
import profileImage from "../../assets/profile.jpg"
const Navbar = () => {
  const {
    theme,
    toggleTheme,
  } = useTheme();
const { profileImage } =
  useProfile();
  return (
    <div className="bg-white dark:bg-gray-800 shadow px-6 py-4 flex items-center justify-between sticky top-0 z-50">
      {/* LEFT SIDE */}

      <div className="flex items-center gap-4">
        <h1 className="text-2xl font-bold dark:text-white">
          Productivity Dashboard
        </h1>
      </div>

      {/* RIGHT SIDE */}

      <div className="flex items-center gap-5">
        {/* SEARCH */}

        <div className="hidden md:flex items-center bg-gray-100 dark:bg-gray-700 px-4 py-2 rounded-xl">
          <Search
            size={18}
            className="text-gray-500"
          />

          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none ml-2 dark:text-white"
          />
        </div>

        {/* THEME BUTTON */}

        <button
          onClick={toggleTheme}
          className="bg-gray-100 dark:bg-gray-700 p-3 rounded-full"
        >
          <button
  onClick={toggleTheme}
  className="bg-gray-200 dark:bg-gray-700 p-3 rounded-full"
>
  {theme === "dark" ? (
    <Sun className="text-yellow-400" />
  ) : (
    <Moon className="text-black" />
  )}
</button>
        </button>

        {/* NOTIFICATION */}

        {/* <button className="bg-gray-100 dark:bg-gray-700 p-3 rounded-full">
          <Bell
            size={20}
            className="dark:text-white"
          />
        </button> */}

        {/* SETTINGS */}

        <Link
          to="/settings"
          className="bg-gray-100 dark:bg-gray-700 p-3 rounded-full"
        >
          <Settings
            size={20}
            className="dark:text-white"
          />
        </Link>

        {/* USER */}

        <img
  src={profileImage}
  alt="Profile"
  className="w-10 h-10 rounded-full object-cover border-2 border-blue-500"
/>
        </div>
      </div>
   
  );
};

export default Navbar;