import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, 
  Map, 
  MapPin, 
  User, 
  Settings, 
  ShieldAlert,
  Menu,
  ChevronLeft
} from 'lucide-react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const navItems = [
  { name: 'Plan My Trip', path: '/', icon: Home },
  { name: 'My Trips', path: '/my-trips', icon: Map },
  { name: 'Itineraries', path: '/itineraries', icon: MapPin },
  { name: 'Profile', path: '/profile', icon: User },
  { name: 'Settings', path: '/settings', icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-[240px] bg-white border-r border-gray-100 flex flex-col justify-between p-4 z-50">
      <div>
        <NavLink to="/" className="flex items-center gap-3 mb-8 px-2 mt-4 w-full hover:opacity-90 transition-opacity">
           <img src="/assets/wanderwise-logo.png" alt="WanderWise Icon" className="h-10 w-10 object-contain shrink-0" />
           <span className="text-2xl font-bold text-brand-dark tracking-tight">WanderWise</span>
        </NavLink>

        <nav className="flex flex-col gap-2">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-sm font-medium",
                  isActive 
                    ? "bg-blue-50 text-brand-blue" 
                    : "text-gray-600 hover:bg-gray-50 hover:text-brand-dark"
                )
              }
            >
              <item.icon className="w-5 h-5" />
              {item.name}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="mt-auto">
        <div className="bg-blue-50/50 p-4 rounded-2xl mb-4 border border-blue-50">
          <h4 className="font-semibold text-brand-dark text-sm mb-1">Need Help?</h4>
          <p className="text-xs text-gray-500 mb-3">
            Emergency contacts and travel support at your fingertips.
          </p>
          <button className="w-full flex items-center justify-center gap-2 bg-white border border-blue-100 text-brand-blue px-4 py-2 rounded-lg text-xs font-semibold hover:bg-blue-50 transition-colors">
            <ShieldAlert className="w-4 h-4" />
            View Safety Info
          </button>
        </div>
        <div className="flex justify-between items-center text-gray-400 px-2 cursor-pointer hover:text-gray-600">
           <ChevronLeft className="w-5 h-5" />
        </div>
      </div>
    </aside>
  );
}
