import React from 'react';
import { useTripContext } from '../store/TripContext';
import { MapPin, Calendar, Clock, DollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Itineraries() {
  const { currentItinerary } = useTripContext();

  return (
    <div className="p-8 pt-24 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Generated Itinerary</h1>
      
      {!currentItinerary ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
          <h2 className="text-xl font-semibold mb-2">No generated itineraries</h2>
          <p className="text-gray-500 mb-6">Generate an itinerary from the Plan My Trip page.</p>
          <Link to="/" className="inline-block bg-brand-blue text-white px-6 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors">
            Plan a Trip
          </Link>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h2 className="text-2xl font-bold text-brand-dark flex items-center gap-2 mb-2">
                <MapPin className="w-6 h-6 text-brand-blue" />
                {currentItinerary.destination}
              </h2>
              <div className="flex gap-4 text-sm text-gray-600">
                <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {currentItinerary.duration} Days</span>
                <span className="flex items-center gap-1"><DollarSign className="w-4 h-4" /> ₹{currentItinerary.budget}</span>
              </div>
            </div>
            <div className="px-4 py-2 bg-green-50 text-green-700 font-semibold rounded-lg border border-green-100 text-sm">
              Saved to My Trips
            </div>
          </div>

          <div className="space-y-6">
            {currentItinerary.days.map((day, idx) => (
              <div key={idx} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="bg-blue-50/50 px-6 py-4 border-b border-gray-100">
                  <h3 className="font-bold text-lg text-brand-dark">Day {day.day} - {day.date}</h3>
                </div>
                <div className="p-6">
                  <div className="relative border-l-2 border-blue-100 ml-3 space-y-8">
                    {day.activities.map((activity, actIdx) => (
                      <div key={actIdx} className="relative pl-6">
                        <div className="absolute w-3 h-3 bg-brand-blue rounded-full -left-[7px] top-1.5 border-2 border-white"></div>
                        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-2">
                          <h4 className="font-bold text-gray-900">{activity.title}</h4>
                          <span className="flex items-center gap-1 text-sm font-semibold text-brand-blue bg-blue-50 px-2 py-1 rounded">
                            <Clock className="w-3.5 h-3.5" />
                            {activity.time}
                          </span>
                        </div>
                        <p className="text-gray-600 text-sm mb-2">{activity.description}</p>
                        <div className="text-xs font-medium text-gray-500 bg-gray-50 inline-block px-2 py-1 rounded border border-gray-100">
                          Est. Cost: {activity.cost}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
