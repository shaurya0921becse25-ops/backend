import React from 'react';
import { Loader2 } from 'lucide-react';

export default function LoadingState({ message = "Loading...", subtext }) {
  return (
    <div className="flex flex-col items-center justify-center p-12 w-full h-full min-h-[300px]">
      <Loader2 className="w-12 h-12 text-brand-blue animate-spin mb-4" />
      <h3 className="text-xl font-bold text-gray-900 mb-2">{message}</h3>
      {subtext && <p className="text-gray-500 text-center max-w-sm">{subtext}</p>}
    </div>
  );
}
