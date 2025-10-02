'use client';
import SignUpForm from '@/components/molecules/SignUpForm';
import { useAuth } from '@/context/AuthContext';

export default function SignupPage() {
   const { loading } = useAuth(); 
  return (
    <div className="max-w-md mx-auto py-10">
     {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600 dark:border-blue-400"></div>
          <p className="mt-4 text-lg text-gray-700 dark:text-gray-300">Loading...</p>
        </div>
      ) : (
        <SignUpForm />
      )}
    </div>
  );
}