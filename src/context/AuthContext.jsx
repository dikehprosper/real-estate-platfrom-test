'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const router = useRouter();
  const pathname = usePathname(); // current route
  const [user, setUser] = useState(null);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserAndProperties = async () => {
      try {
        const res = await fetch('/api/me', { credentials: 'include' });
        if (res.ok) {
          const data = await res.json();
          setUser(data.user || null);
          setProperties(data.properties || []);

          if (data.user && (pathname === '/' || pathname === '/login' || pathname === '/signup' || pathname.startsWith("properties"))) {
            router.push('/dashboard');
          }

          if (!data.user && pathname.startsWith('/dashboard')) {
            router.push('/');
          }
        } else {
          setUser(null);
          setProperties([]);
          if (pathname.startsWith('/dashboard')) router.push('/');
        }
      } catch (err) {
        setUser(null);
        setProperties([]);
        if (pathname.startsWith('/dashboard')) router.push('/');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchUserAndProperties();
  }, [pathname, router]);

  const logout = async () => {
    await fetch('/api/auth/logout', { credentials: 'include' });
    setUser(null);
    router.push('/');
  };

  return (
    <AuthContext.Provider value={{ user, setUser, properties, setProperties, loading, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
