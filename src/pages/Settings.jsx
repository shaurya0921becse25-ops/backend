import React from 'react';
import { useTripContext } from '../store/TripContext';

export default function Settings() {
  const { userProfile, setUserProfile } = useTripContext();

  const handleChange = (e) => {
    setUserProfile({ ...userProfile, [e.target.name]: e.target.value });
  };

  return (
    <div className="p-8 pt-24 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Settings</h1>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Default Budget Range</label>
            <select name="budgetRange" value={userProfile.budgetRange} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-blue bg-white">
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Dietary Preferences</label>
            <select name="dietaryPreference" value={userProfile.dietaryPreference} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-blue bg-white">
              <option>None</option>
              <option>Vegetarian</option>
              <option>Vegan</option>
              <option>Halal</option>
            </select>
          </div>
          <button className="px-6 py-2 bg-brand-blue text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
            Save Preferences
          </button>
        </div>
      </div>
    </div>
  );
}
