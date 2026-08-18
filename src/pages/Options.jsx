import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTripContext } from '../store/TripContext';
import { MapPin, Calendar, Users, Wallet, ChevronLeft, Search, Check, Plus, X, CheckCircle2, ChevronRight } from 'lucide-react';

export default function Options() {
  const navigate = useNavigate();
  const { pendingTripRequest, options, selectedPlaces, setSelectedPlaces, setPendingTripRequest } = useTripContext();
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  if (!pendingTripRequest || !options) {
    return (
      <div className="p-8 text-center pt-24">
        <h2 className="text-xl font-bold mb-4">No active trip session</h2>
        <button onClick={() => navigate('/')} className="text-brand-blue hover:underline">Go back home</button>
      </div>
    );
  }

  const togglePlace = (place) => {
    if (selectedPlaces.find(p => p.id === place.id)) {
      setSelectedPlaces(selectedPlaces.filter(p => p.id !== place.id));
    } else {
      setSelectedPlaces([...selectedPlaces, place]);
    }
  };

  const handleCreateItinerary = () => {
    navigate('/loading/itinerary');
  };

  const categories = ['All', 'Nature', 'Adventure', 'Culture', 'Religious', 'Shopping', 'Food', 'Family Friendly'];

  const filteredOptions = options.filter(o => {
    const matchesFilter = filter === 'All' || o.categories.includes(filter) || o.tags.includes(filter);
    const matchesSearch = o.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          o.categories.some(c => c.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="p-6 md:p-8 pt-24 max-w-[1400px] mx-auto flex flex-col lg:flex-row gap-8">
      {/* Left Content */}
      <div className="flex-1">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-brand-dark mb-6">
          <ChevronLeft className="w-4 h-4" /> Back
        </button>
        
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-brand-dark mb-2">Choose places for your trip</h1>
          <p className="text-gray-500">Select the places you want to visit. WanderWise will use them to build your best itinerary.</p>
        </div>

        {/* Trip Summary Bar */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-wrap gap-6 items-center mb-8 text-sm">
          <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-brand-blue" /> <span className="font-semibold">{pendingTripRequest.destination}</span></div>
          <div className="flex items-center gap-2"><Calendar className="w-4 h-4 text-brand-blue" /> 
            <div>
              <span className="font-semibold">{new Date(pendingTripRequest.startDate).toLocaleDateString()} - {new Date(pendingTripRequest.endDate).toLocaleDateString()}</span>
            </div>
          </div>
          <div className="flex items-center gap-2"><Users className="w-4 h-4 text-brand-blue" /> <span className="font-semibold">{pendingTripRequest.travellers}</span></div>
          <div className="flex items-center gap-2"><Wallet className="w-4 h-4 text-brand-blue" /> 
            <div>
              <div className="font-semibold">₹{pendingTripRequest.budget}</div>
              <div className="text-[10px] text-gray-500 capitalize">{pendingTripRequest.budgetRange}</div>
            </div>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
          <div className="relative w-full md:w-1/2">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search places by name, category..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-brand-blue" />
          </div>
          <div className="flex items-center gap-2 w-full md:w-auto">
            <span className="text-sm text-gray-500">Sort by:</span>
            <select className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm font-medium focus:outline-none">
              <option>Recommended</option>
              <option>Rating (High to Low)</option>
              <option>Price (Low to High)</option>
            </select>
          </div>
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-4 hide-scrollbar mb-4 items-center justify-between">
          <div className="flex gap-2">
            {categories.map(cat => (
              <button 
                key={cat} 
                onClick={() => setFilter(cat)}
                className={`px-4 py-1.5 rounded-full text-sm whitespace-nowrap transition-colors ${filter === cat ? 'bg-brand-blue text-white font-medium' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}
              >
                {cat}
              </button>
            ))}
          </div>
          <span className="text-sm text-gray-400 whitespace-nowrap hidden lg:block">{filteredOptions.length} places found</span>
        </div>

        {/* Place Cards List */}
        <div className="space-y-4">
          {filteredOptions.map(place => {
            const isSelected = !!selectedPlaces.find(p => p.id === place.id);
            return (
              <div 
                key={place.id} 
                onClick={() => togglePlace(place)}
                className={`bg-white rounded-xl border p-4 md:p-5 flex gap-4 md:gap-6 items-center transition-all cursor-pointer ${isSelected ? 'border-brand-blue ring-1 ring-brand-blue shadow-sm' : 'border-gray-200 hover:border-gray-300'}`}
              >
                {/* Checkbox */}
                <div className="flex-shrink-0">
                  <div className={`w-6 h-6 rounded flex items-center justify-center border ${isSelected ? 'bg-[#2563eb] border-[#2563eb]' : 'border-gray-300 bg-white'}`}>
                    {isSelected && <Check className="w-4 h-4 text-white" />}
                  </div>
                </div>

                {/* Left Side Details */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-bold text-lg text-gray-900">{place.name}</h3>
                    {place.recommended && <span className="bg-green-50 text-green-700 text-[10px] px-2 py-0.5 rounded-md font-semibold flex items-center gap-1"><StarIcon className="w-3 h-3 fill-green-600 text-green-600" /> Recommended</span>}
                  </div>
                  
                  <div className="text-xs font-medium text-gray-500 mb-4 flex gap-2">
                    {place.categories.join(' • ')}
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-6 md:gap-8 text-sm">
                    <div className="flex flex-col">
                      <span className="flex items-center gap-1 font-bold text-gray-900"><StarIcon className="w-4 h-4 fill-yellow-400 text-yellow-400" /> {place.rating}</span>
                      <span className="text-[10px] text-gray-500">({(place.reviewCount/1000).toFixed(1)}K reviews)</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="flex items-center gap-1 font-bold text-gray-900"><svg className="w-4 h-4 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20"/></svg> ₹{place.price}</span>
                      <span className="text-[10px] text-gray-500">Entry Fee</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="flex items-center gap-1 font-bold text-gray-900"><ClockIcon className="w-4 h-4 text-gray-500" /> {place.visitDurationMinutes >= 60 ? `${Math.floor(place.visitDurationMinutes/60)} hrs` : `${place.visitDurationMinutes} mins`}</span>
                      <span className="text-[10px] text-gray-500">Visit Duration</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="flex items-center gap-1 font-bold text-gray-900"><MapPinIcon className="w-4 h-4 text-gray-500" /> {place.distanceFromCenterKm} km</span>
                      <span className="text-[10px] text-gray-500">From Center</span>
                    </div>
                  </div>
                </div>

                {/* Vertical divider */}
                <div className="w-px h-24 bg-gray-100 hidden lg:block mx-2"></div>

                {/* Right Side */}
                <div className="flex-[0.9] hidden lg:flex flex-col justify-between self-stretch py-1">
                  <div className="flex justify-between items-start">
                    <div className="pr-4">
                      <div className="flex items-center gap-1.5 text-sm font-bold text-gray-900 mb-1">
                        <ClockIcon className="w-4 h-4 text-green-600" /> 8:00 AM - 6:00 PM
                      </div>
                      <div className="text-[11px] font-medium text-gray-500 pl-5 mb-2">Open today</div>
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2 leading-relaxed">
                        {place.description || `Famous attraction offering a peaceful cultural experience in ${pendingTripRequest?.destination || 'the area'}.`}
                      </p>
                      
                      <div className="flex gap-2">
                        {place.tags?.slice(0,3).map(tag => (
                          <span key={tag} className="px-3 py-1 bg-white border border-gray-200 text-gray-600 text-xs font-semibold rounded-full">
                            {tag}
                          </span>
                        ))}
                        {(!place.tags || place.tags.length === 0) && ['Culture', 'History', 'Nature'].map(tag => (
                           <span key={tag} className="px-3 py-1 bg-white border border-gray-200 text-gray-600 text-xs font-semibold rounded-full">
                             {tag}
                           </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex flex-col items-end gap-2 flex-shrink-0 ml-2">
                       <button 
                         className={`w-[120px] py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors ${isSelected ? 'bg-[#2563eb] text-white hover:bg-blue-700' : 'bg-white border border-gray-200 text-[#2563eb] hover:bg-blue-50'}`}
                       >
                         {isSelected ? <><CheckCircle2 className="w-4 h-4" /> Selected</> : <><Plus className="w-4 h-4" /> Select</>}
                       </button>
                       <button className="text-xs text-[#2563eb] font-semibold flex items-center gap-1 hover:underline mt-2">
                         View Details <ChevronRight className="w-3.5 h-3.5" />
                       </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Sidebar - Your Selection */}
      <div className="w-full lg:w-[320px] flex-shrink-0">
        <div className="bg-white rounded-2xl shadow-xl shadow-blue-900/5 border border-gray-100 p-6 sticky top-24">
           <div className="flex justify-between items-center mb-6">
             <h3 className="font-bold text-lg">Your Selection</h3>
             <span className="text-xs font-semibold text-brand-blue bg-blue-50 px-2 py-1 rounded-full">{selectedPlaces.length} Places</span>
           </div>

           <div className="space-y-3 mb-8">
             {selectedPlaces.map((place, index) => (
               <div key={place.id} className="flex justify-between items-center text-sm font-medium">
                 <div className="flex items-center gap-3">
                   <span className="w-6 h-6 rounded-full bg-green-500 text-white flex items-center justify-center text-xs">{index + 1}</span>
                   <span className="text-gray-800">{place.name}</span>
                 </div>
                 <button onClick={() => togglePlace(place)} className="text-gray-400 hover:text-red-500"><X className="w-4 h-4" /></button>
               </div>
             ))}
             {selectedPlaces.length === 0 && (
               <p className="text-sm text-gray-400 text-center py-4">No places selected yet.</p>
             )}
           </div>

           <div className="space-y-4 mb-8">
             <div className="flex items-start gap-3">
               <div className="p-1.5 bg-gray-50 rounded text-gray-500"><ClockIcon /></div>
               <div>
                 <div className="text-xs text-gray-500">Estimated Visit Time</div>
                 <div className="font-bold text-brand-dark">
                   {/* Simple total duration calculation */}
                   {(() => {
                     const totalMins = selectedPlaces.reduce((sum, p) => sum + p.visitDurationMinutes, 0);
                     const hrs = Math.floor(totalMins / 60);
                     const mins = totalMins % 60;
                     return `${hrs}h ${mins}m`;
                   })()}
                 </div>
               </div>
             </div>
             
             <div className="flex items-start gap-3">
               <div className="p-1.5 bg-gray-50 rounded text-gray-500"><WalletIcon /></div>
               <div>
                 <div className="text-xs text-gray-500">Estimated Activity Cost</div>
                 <div className="font-bold text-brand-dark">
                   ₹{selectedPlaces.reduce((sum, p) => sum + (p.price || 0), 0).toLocaleString()}
                 </div>
               </div>
             </div>
           </div>

           <div className="bg-green-50 border border-green-100 rounded-xl p-4 mb-6">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-sm font-semibold text-green-800">All places are within your budget</div>
                  <div className="text-xs text-green-600 mt-1">Great choice! You're all set.</div>
                </div>
              </div>
           </div>

           <button 
             onClick={handleCreateItinerary}
             disabled={selectedPlaces.length === 0}
             className="w-full bg-brand-blue hover:bg-blue-700 disabled:bg-gray-300 text-white font-medium py-3 rounded-xl transition-colors flex items-center justify-center gap-2 mb-3"
           >
             Create Itinerary →
           </button>
           
           <button onClick={handleCreateItinerary} disabled={selectedPlaces.length === 0} className="w-full bg-white hover:bg-gray-50 border border-gray-200 text-brand-blue font-medium py-3 rounded-xl transition-colors flex items-center justify-center gap-2">
             Save Selection
           </button>
        </div>
      </div>
    </div>
  );
}

// Inline Mini Icons for UI
function StarIcon() { return <svg className="w-4 h-4 fill-yellow-400 text-yellow-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>; }
function ClockIcon() { return <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>; }
function MapPinIcon() { return <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>; }
function WalletIcon() { return <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"></path><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"></path><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"></path></svg>; }
