import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTripContext } from '../../store/TripContext';
import { generateMockItinerary } from '../../utils/generateMockItinerary';
import LoadingState from '../shared/LoadingState';
import DestinationAutocomplete from '../shared/DestinationAutocomplete';
import { Search, Crosshair, Calendar, Users, Wallet, Mountain, Tent, Building, Utensils, ShoppingBag, Coffee, Sparkles } from 'lucide-react';

export default function TripPlanner() {
  const navigate = useNavigate();
  const { setPendingTripRequest } = useTripContext();
  
  const [destination, setDestination] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [travellers, setTravellers] = useState('2 Adults');
  const [budget, setBudget] = useState('');
  const [budgetRange, setBudgetRange] = useState('medium');
  const [interests, setInterests] = useState([]);
  
  const [error, setError] = useState('');

  const toggleInterest = (interest) => {
    if (interests.includes(interest)) {
      setInterests(interests.filter(i => i !== interest));
    } else {
      setInterests([...interests, interest]);
    }
  };

  const handleLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setDestination("Current Location");
        },
        () => {
          setError("Location access denied.");
        }
      );
    }
  };

  const handleGenerate = () => {
    setError('');
    
    // Validation
    if (!destination) return setError("Please select a destination.");
    if (!startDate) return setError("Please select a start date.");
    if (!endDate) return setError("Please select an end date.");
    if (new Date(startDate) > new Date(endDate)) return setError("End date must be after start date.");
    if (!budget || isNaN(budget) || Number(budget) <= 0) return setError("Please enter a valid budget.");

    const tripRequest = { id: crypto.randomUUID(), destination, startDate, endDate, travellers, budget, budgetRange, interests };
    setPendingTripRequest(tripRequest);
    
    navigate('/loading/options');
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl shadow-blue-900/10 p-8 mb-16 max-w-5xl mx-auto">
      <h2 className="text-xl font-bold mb-6">Where do you want to go?</h2>
      
      {error && (
        <div className="mb-6 p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm">
          {error}
        </div>
      )}
      
      {/* Destination Search */}
      <div className="relative mb-6">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none z-10">
          <Search className="w-5 h-5 text-gray-400" />
        </div>
        
        <DestinationAutocomplete 
           value={destination}
           onChange={setDestination}
           onSelect={(place) => setDestination(place.name)}
        />
        
        <div className="absolute inset-y-0 right-2 flex items-center">
          <button onClick={handleLocation} className="flex items-center gap-1.5 text-brand-blue text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-blue-50 transition-colors">
            <Crosshair className="w-4 h-4" />
            Use my location
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {/* Start Date */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Start Date</label>
          <div className="relative">
            <input type="date" className="block w-full pl-3 pr-10 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-blue outline-none" value={startDate} onChange={e => setStartDate(e.target.value)} />
            <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
        </div>
        
        {/* End Date */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">End Date</label>
          <div className="relative">
            <input type="date" className="block w-full pl-3 pr-10 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-blue outline-none" value={endDate} onChange={e => setEndDate(e.target.value)} />
            <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Travellers */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Travellers</label>
          <div className="relative">
            <select className="block w-full pl-10 pr-10 py-2.5 border border-gray-200 rounded-xl text-sm appearance-none focus:ring-2 focus:ring-brand-blue outline-none bg-white" value={travellers} onChange={e => setTravellers(e.target.value)}>
              <option>1 Adult</option>
              <option>2 Adults</option>
              <option>3 Adults</option>
              <option>4 Adults</option>
              <option>5 Adults</option>
              <option>6+ Adults</option>
            </select>
            <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Budget */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Budget (₹)</label>
          <div className="relative">
            <input type="number" placeholder="e.g. 20,000" className="block w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-blue outline-none" value={budget} onChange={e => setBudget(e.target.value)} />
            <Wallet className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8 items-start md:items-end">
        {/* Budget Range */}
        <div className="w-full md:w-1/3">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Budget Range</label>
          <div className="flex gap-2">
            <button onClick={() => setBudgetRange('low')} className={`flex-1 flex flex-col items-center justify-center py-2 px-1 rounded-xl border text-xs ${budgetRange === 'low' ? 'border-brand-blue bg-blue-50 text-brand-blue' : 'border-gray-200 text-gray-600 hover:border-gray-300'}`}>
              <span className="font-semibold">Low</span>
              <span className="text-[10px] text-gray-500">(&lt; ₹10,000)</span>
            </button>
            <button onClick={() => setBudgetRange('medium')} className={`flex-1 flex flex-col items-center justify-center py-2 px-1 rounded-xl border text-xs ${budgetRange === 'medium' ? 'border-brand-blue bg-blue-50 text-brand-blue' : 'border-gray-200 text-gray-600 hover:border-gray-300'}`}>
              <span className="font-semibold">Medium</span>
              <span className="text-[10px] text-gray-500">(₹10,000 - ₹30,000)</span>
            </button>
            <button onClick={() => setBudgetRange('high')} className={`flex-1 flex flex-col items-center justify-center py-2 px-1 rounded-xl border text-xs ${budgetRange === 'high' ? 'border-brand-blue bg-blue-50 text-brand-blue' : 'border-gray-200 text-gray-600 hover:border-gray-300'}`}>
              <span className="font-semibold">High</span>
              <span className="text-[10px] text-gray-500">(&gt; ₹30,000)</span>
            </button>
          </div>
        </div>

        {/* Travel Interests & Generate Button */}
        <div className="w-full md:w-2/3 flex flex-col gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Travel Interests <span className="font-normal text-gray-400">(Select any)</span></label>
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'nature', label: 'Nature', icon: Mountain },
                { id: 'adventure', label: 'Adventure', icon: Tent },
                { id: 'culture', label: 'Culture', icon: Building },
                { id: 'food', label: 'Food', icon: Utensils },
                { id: 'shopping', label: 'Shopping', icon: ShoppingBag },
                { id: 'relaxation', label: 'Relaxation', icon: Coffee }
              ].map(interest => (
                <button
                  key={interest.id}
                  onClick={() => toggleInterest(interest.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm transition-colors ${interests.includes(interest.id) ? 'border-brand-blue bg-blue-50 text-brand-blue' : 'border-gray-200 text-gray-600 hover:border-gray-300 bg-gray-50'}`}
                >
                  <interest.icon className="w-4 h-4" />
                  {interest.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-8 flex justify-end">
        <button 
          onClick={handleGenerate}
          className="bg-brand-blue hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-xl flex items-center gap-2 transition-colors w-full md:w-auto justify-center"
        >
          <Sparkles className="w-5 h-5" />
          Generate Itinerary
        </button>
      </div>
    </div>
  );
}
