'use client';

import Link from 'next/link';
import ThemeToggle from './ThemeToggle';
import { useAuth } from '@/context/AuthContext';

export default function Header() {
  const { user, logout, loading } = useAuth();

const avatars = {
    mary: 'https://i.pravatar.cc/150?img=5',
    john: 'https://i.pravatar.cc/150?img=15',
    peter: 'https://i.pravatar.cc/150?img=25',
};


  return (
    loading ? null : !user ? (
      <header className="flex items-center fixed top-0 left-0 right-0 bg-white dark:bg-gray-900 justify-between px-10 py-4 border-b border-gray-200 dark:border-gray-700">
        <Link href="/" className="text-2xl font-bold">
          RealEstateHub
        </Link>

        <div className="flex items-center gap-4">
          <ThemeToggle />
        <Link href="/" className="text-blue-600 font-bold">
            Home
          </Link>
          <Link href="/login" className="text-blue-600 font-bold">
            Login
          </Link>
          <Link href="/signup" className="text-white px-3 py-1 rounded-md bg-blue-600 font-bold">
            Signup
          </Link>
        </div>
      </header>
    ) :
      (
        <header className="flex items-center fixed top-0 left-0 right-0 bg-white dark:bg-gray-900 justify-between px-10 py-4 border-b border-gray-200 dark:border-gray-700">
          <Link href="" className="text-2xl font-bold">
            RealEstateHub
          </Link>

          <div className="flex items-center gap-4">
            <ThemeToggle />

             <div className="flex items-center gap-3 border-r-[1px] pr-5">
          <img
           src={avatars[user.name?.toLowerCase()] || 'https://i.pravatar.cc/150?img=1'}
            alt={user.name}
            className="w-6 h-6 rounded-full object-cover"
          />
          <span className="font-bold text-black/90 dark:text-white/90">
            {user.name.split(' ')[0]} ({user.role})
          </span>
        </div>
            <button onClick={logout} className="text-white px-3 py-1 rounded-md bg-blue-600 font-bold">
              Logout 
            </button>
          </div>
        </header>
      )
  );
}
 