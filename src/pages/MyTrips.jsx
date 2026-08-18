import React from 'react';
import { useTripContext } from '../store/TripContext';
import { MapPin, Calendar, Users, Wallet, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function MyTrips() {
  const { savedTrips, deleteTrip } = useTripContext();

  return (
    <div className="p-8 pt-24 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">My Trips</h1>
      
      {savedTrips.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
          <h2 className="text-xl font-semibold mb-2">No trips yet</h2>
          <p className="text-gray-500 mb-6">Create your first trip to see it here.</p>
          <Link to="/" className="inline-block bg-brand-blue text-white px-6 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors">
            Plan a Trip
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedTrips.map(trip => (
            <div key={trip.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
              <div className="p-5 border-b border-gray-100 flex-1">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-bold text-lg text-brand-dark flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-brand-blue" />
                    {trip.destination}
                  </h3>
                  <span className="text-xs font-semibold px-2 py-1 bg-blue-50 text-brand-blue rounded-md">
                    {trip.duration} Days
                  </span>
                </div>
                
                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    {new Date(trip.startDate).toLocaleDateString()} - {new Date(trip.endDate).toLocaleDateString()}
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-gray-400" />
                    {trip.travellers}
                  </div>
                  <div className="flex items-center gap-2">
                    <Wallet className="w-4 h-4 text-gray-400" />
                    Budget: ₹{trip.budget} ({trip.budgetRange})
                  </div>
                </div>

                {trip.interests && trip.interests.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-3">
                    {trip.interests.map(interest => (
                      <span key={interest} className="text-xs px-2 py-1 bg-gray-50 border border-gray-200 rounded-md text-gray-600 capitalize">
                        {interest}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <div className="bg-gray-50 px-5 py-3 flex justify-between items-center">
                <Link to={`/itinerary/${trip.id}`} className="text-sm font-semibold text-brand-blue hover:underline">
                  View Details
                </Link>
                <button 
                  onClick={() => deleteTrip(trip.id)}
                  className="text-red-600 hover:text-red-700 text-sm font-medium transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
