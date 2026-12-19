import React, { useState, useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';
import { TravelProvider } from './context/TravelContext';
import { CustomerApp } from './CustomerApp';
import { AdminApp } from './AdminApp';

function RootRouter() {
  const [currentPath, setCurrentPath] = useState(() => window.location.pathname || '/');

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const appType = import.meta.env.VITE_APP_TYPE as string | undefined;
  const isAdminPath =
    currentPath === '/admin' ||
    currentPath.startsWith('/admin/') ||
    currentPath.startsWith('/admin?');

  // Route to Admin Panel if explicitly on /admin URL or standalone admin app
  if (isAdminPath || appType === 'admin') {
    return <AdminApp />;
  }

  // Default to Customer Facing Website
  return <CustomerApp />;
}

export default function App() {
  return (
    <AuthProvider>
      <TravelProvider>
        <RootRouter />
      </TravelProvider>
    </AuthProvider>
  );
}
