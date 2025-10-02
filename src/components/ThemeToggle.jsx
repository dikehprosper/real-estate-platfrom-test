'use client';

import { useEffect, useState } from 'react';
import {Moon, Sun} from 'lucide-react'
export default function ThemeToggle() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      document.documentElement.classList.add('dark');
      setDarkMode(true);
    }
  }, []);

  const toggleTheme = () => {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    setDarkMode(isDark);
  };

  return (
    <button
      onClick={toggleTheme}
      className="text-black dark:text-white px-3 py-1 rounded"
    >

      {darkMode ? (
        <Sun className="h-[18px] w-[18px] text-white" />
      ) : (
        <Moon className="h-[18px] w-[18px] text-black" />
      )}

    </button>
  );
}
