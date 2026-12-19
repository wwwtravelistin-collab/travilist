import { createRoot } from 'react-dom/client';
import { AuthProvider } from './context/AuthContext';
import { TravelProvider } from './context/TravelContext';
import { AdminApp } from './AdminApp';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <AuthProvider>
    <TravelProvider>
      <AdminApp />
    </TravelProvider>
  </AuthProvider>
);
