import {
  Moon,
  Sun,
} from "lucide-react";

import { useTheme } from "../../context/ThemeContext";

const ThemeToggle = () => {
  const {
    theme,
    toggleTheme,
  } = useTheme();

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow p-6 flex items-center justify-between">
      <div>
        <h2 className="text-2xl font-bold dark:text-white">
          Theme Mode
        </h2>

        <p className="text-gray-500 dark:text-gray-300 mt-2">
          Switch dark/light mode
        </p>
      </div>

      <button
        onClick={toggleTheme}
        className="bg-blue-600 text-white p-4 rounded-full"
      >
        {theme === "dark" ? (
          <Sun size={22} />
        ) : (
          <Moon size={22} />
        )}
      </button>
    </div>
  );
};

export default ThemeToggle;