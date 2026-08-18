import React from 'react';
import { CheckCircle2, Clock, Wallet, Shield } from 'lucide-react';
import TripPlanner from '../components/home/TripPlanner';
import PopularDestinations from '../components/home/PopularDestinations';
import FeatureSection from '../components/home/FeatureSection';

export default function PlanTrip() {
  return (
    <div className="relative w-full">
      {/* Hero Background */}
      <div className="h-[450px] w-full bg-cover bg-center bg-no-repeat absolute top-0 left-0 z-0" 
           style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070&auto=format&fit=crop")' }}>
        <div className="absolute inset-0 bg-blue-50/20 backdrop-blur-[1px]"></div>
        {/* Added a subtle gradient overlay to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-transparent to-brand-gray/90"></div>
      </div>

      <div className="relative z-10 pt-24 px-8 max-w-[1200px] mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold tracking-tight mb-4 text-brand-dark">
            Plan <span className="text-brand-blue">smarter.</span> Travel better.
          </h1>
          <p className="text-gray-800 font-medium max-w-2xl mx-auto">
            AI-powered itineraries tailored to your preferences and real-time conditions.
          </p>
        </div>

        {/* Feature Badges */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm text-sm font-medium text-gray-700">
            <div className="bg-blue-100 text-blue-600 p-1 rounded-full"><CheckCircle2 className="w-4 h-4" /></div>
            Smart Itinerary
          </div>
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm text-sm font-medium text-gray-700">
            <div className="bg-green-100 text-green-600 p-1 rounded-full"><Clock className="w-4 h-4" /></div>
            Real-time Updates
          </div>
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm text-sm font-medium text-gray-700">
            <div className="bg-purple-100 text-purple-600 p-1 rounded-full"><Wallet className="w-4 h-4" /></div>
            Budget Friendly
          </div>
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm text-sm font-medium text-gray-700">
            <div className="bg-orange-100 text-orange-600 p-1 rounded-full"><Shield className="w-4 h-4" /></div>
            Safety First
          </div>
        </div>

        <TripPlanner />
      </div>

      <PopularDestinations />
      <FeatureSection />
    </div>
  );
}
