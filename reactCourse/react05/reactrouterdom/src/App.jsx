import { useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(true);

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen flex flex-col items-center justify-center transition-colors duration-300 bg-white text-black dark:bg-gray-900 dark:text-white">
        <h1 className="text-2xl font-bold mb-4">Tailwind Dark/Light Mode</h1>
        <button
          onClick={() => setDark(prev=>!prev)}
          className="px-4 py-2 rounded-lg bg-indigo-600 text-white dark:bg-yellow-400 dark:text-black"
        >
          Toggle Theme
        </button>
      </div>
    </div>
  );
}
