import React from 'react';
import { Shield, Clock, Wallet, Map } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Safe Travels',
    description: 'Find hospitals, police stations, embassies & more nearby.'
  },
  {
    icon: Clock,
    title: 'Real-time Info',
    description: 'Get live updates on weather, routes, and place timings.'
  },
  {
    icon: Wallet,
    title: 'Budget Control',
    description: 'Plan your trip within budget and track your expenses.'
  },
  {
    icon: Map,
    title: 'Explore with Map',
    description: 'Visualize your itinerary on interactive maps.'
  }
];

export default function FeatureSection() {
  return (
    <div className="max-w-[1200px] mx-auto px-8 mb-20 border-t border-gray-200 pt-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feature, idx) => (
          <div key={idx} className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-brand-blue mb-4">
              <feature.icon className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">{feature.title}</h3>
            <p className="text-sm text-gray-500 leading-relaxed max-w-[200px]">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
