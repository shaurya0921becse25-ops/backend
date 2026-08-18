import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopBar from './TopBar';

export default function MainLayout() {
  return (
    <div className="flex min-h-screen bg-brand-gray font-sans text-brand-dark">
      <Sidebar />
      <div className="flex-1 ml-[240px] relative">
        <TopBar />
        <main className="min-h-screen w-full pb-20">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
