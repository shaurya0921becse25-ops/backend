import React from 'react';
import { Sun, Globe, User, ChevronDown } from 'lucide-react';

export default function TopBar() {
  return (
    <header className="absolute top-0 right-0 p-6 flex items-center justify-end gap-6 z-50">
      <button className="text-gray-700 hover:text-brand-dark transition-colors">
        <Sun className="w-5 h-5" />
      </button>
      
      <button className="flex items-center gap-1.5 text-sm font-medium text-gray-700 hover:text-brand-dark transition-colors">
        <Globe className="w-5 h-5" />
        EN
        <ChevronDown className="w-4 h-4 text-gray-400" />
      </button>

      <button className="flex items-center justify-center w-9 h-9 rounded-full bg-blue-100 text-brand-blue hover:bg-blue-200 transition-colors">
        <User className="w-5 h-5" />
      </button>
    </header>
  );
}
