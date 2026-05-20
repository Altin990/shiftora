import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import BottomNav from './BottomNav';
import ToastContainer, { useToast } from './Toast';
import { locations } from '../data/mockData';

export default function Layout() {
  const { toasts, addToast } = useToast();
  const [location, setLocation] = useState(locations[0].id);

  return (
    <div className="flex min-h-screen bg-[#0a0a0a]">
      <Sidebar />
      <main className="flex-1 min-w-0 pb-16 md:pb-0">
        <Outlet context={{ addToast, location, setLocation }} />
      </main>
      <BottomNav />
      <ToastContainer toasts={toasts} />
    </div>
  );
}
