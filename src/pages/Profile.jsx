import React from 'react';
import { useTripContext } from '../store/TripContext';

export default function Profile() {
  const { userProfile, setUserProfile } = useTripContext();

  const handleChange = (e) => {
    setUserProfile({ ...userProfile, [e.target.name]: e.target.value });
  };

  return (
    <div className="p-8 pt-24 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Profile</h1>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Name</label>
            <input type="text" name="name" value={userProfile.name} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-blue" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Preferred Travel Style</label>
            <select name="preferredTravelStyle" value={userProfile.preferredTravelStyle} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-blue bg-white">
              <option>Balanced</option>
              <option>Fast-Paced</option>
              <option>Relaxed</option>
            </select>
          </div>
          <button className="px-6 py-2 bg-brand-blue text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
