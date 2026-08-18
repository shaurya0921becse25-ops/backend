import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTripContext } from '../store/TripContext';
import { MapPin, Calendar, Users, Wallet, Clock, Moon, Cloud, Shield, Bell, ChevronLeft, Map, Share, Download, Edit2, Plus, Car, Circle, CheckCircle2 } from 'lucide-react';
import ErrorBoundary from '../components/shared/ErrorBoundary';
import MapComponent from '../components/shared/MapComponent';

function ItineraryDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentItinerary, savedTrips } = useTripContext();
  const [itinerary, setItinerary] = useState(null);
  const [activeTab, setActiveTab] = useState('Itinerary');

  useEffect(() => {
    // If we have an active itinerary matching the ID, use it.
    // Otherwise check saved trips.
    if (currentItinerary && String(currentItinerary.id) === String(id)) {
      setItinerary(currentItinerary);
    } else {
      const saved = savedTrips.find(t => String(t.id) === String(id));
      if (saved) {
        setItinerary(saved);
      } else {
        // Fallback if not found
        setItinerary("NOT_FOUND");
      }
    }
  }, [id, currentItinerary, savedTrips, navigate]);

  if (!itinerary) return null;

  if (itinerary === "NOT_FOUND") {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen pt-24 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Itinerary not found.</h2>
        <button onClick={() => navigate('/')} className="px-6 py-2 bg-brand-blue text-white rounded-lg">Return to My Trips</button>
      </div>
    );
  }

  // Normalize if Gemini returned a nested object
  const normalizedItinerary = itinerary.itinerary || itinerary.trip || itinerary;

  const safeDays = Array.isArray(normalizedItinerary.days) ? normalizedItinerary.days.map(day => ({
      ...day,
      activities: Array.isArray(day.activities) ? day.activities : []
  })) : [];



  const weather = normalizedItinerary.weather || { min: "--", max: "--", condition: "Unavailable" };
  const summary = normalizedItinerary.summary || { estimatedCost: normalizedItinerary.budget || 0, placesCovered: 0, totalTravelTime: "0h" };
  const safePlaces = Array.isArray(normalizedItinerary.selectedPlaces) ? normalizedItinerary.selectedPlaces : [];
  const safeInterests = Array.isArray(normalizedItinerary.interests) ? normalizedItinerary.interests : [];
  const safety = normalizedItinerary.safety || {
    hospital: `District Hospital ${normalizedItinerary.destination}`,
    hospitalPhone: '+91 1902 252 467',
    police: `${normalizedItinerary.destination} Police Station`,
    policePhone: '+91 1902 252 100',
    emergency: '112'
  };

  return (
    <div className="p-6 md:p-8 pt-24 max-w-[1400px] mx-auto flex flex-col lg:flex-row gap-8">
      {/* Left Main Content */}
      <div className="flex-1">
        {/* Header Section */}
        <div className="flex justify-between items-start mb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <h1 className="text-3xl font-bold text-brand-dark">{normalizedItinerary.destination} Trip</h1>
              <span className="text-2xl">🏔️</span>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 font-medium">
              <div className="flex items-center gap-1"><Clock className="w-4 h-4" /> {normalizedItinerary.duration || safeDays.length} Days</div>
              <div className="flex items-center gap-1"><Users className="w-4 h-4" /> {normalizedItinerary.travellers || '2'} People</div>
              <div className="flex items-center gap-1"><Wallet className="w-4 h-4" /> ₹{normalizedItinerary.budget || '0'} Budget</div>
              <div className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {safeInterests.join(', ')}</div>
            </div>
            <div className="flex items-center gap-4 text-sm text-gray-500 mt-2">
               <div className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {normalizedItinerary.startDate ? new Date(normalizedItinerary.startDate).toLocaleDateString() : '--'} - {normalizedItinerary.endDate ? new Date(normalizedItinerary.endDate).toLocaleDateString() : '--'}</div>
               <div className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {normalizedItinerary.destination}</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
             <button onClick={() => navigate('/')} className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 flex items-center gap-2">
               <Edit2 className="w-4 h-4" /> Edit Trip
             </button>
             <button onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                alert("Link copied to clipboard!");
             }} className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 flex items-center gap-2">
               <Share className="w-4 h-4" /> Share Trip
             </button>
             <button onClick={() => window.print()} className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 flex items-center gap-2">
               <Download className="w-4 h-4" /> Download PDF
             </button>
          </div>
        </div>

        {/* Top Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
           <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex gap-3 items-center">
             <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center flex-shrink-0"><Wallet className="w-5 h-5 text-green-600" /></div>
             <div>
               <div className="text-xs text-gray-500 font-medium">Total Budget</div>
               <div className="font-bold text-gray-900 text-lg">₹{summary.estimatedCost}</div>
               <div className="text-[10px] text-gray-400">of ₹{normalizedItinerary.budget || '0'}</div>
             </div>
           </div>
           
           <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex gap-3 items-center">
             <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0"><Clock className="w-5 h-5 text-brand-blue" /></div>
             <div>
               <div className="text-xs text-gray-500 font-medium">Travel Time</div>
               <div className="font-bold text-gray-900 text-lg">{summary.totalTravelTime || "12h"}</div>
               <div className="text-[10px] text-gray-400">Total</div>
             </div>
           </div>
           
           <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex gap-3 items-center">
             <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center flex-shrink-0"><MapPin className="w-5 h-5 text-purple-600" /></div>
             <div>
               <div className="text-xs text-gray-500 font-medium">Places Covered</div>
               <div className="font-bold text-gray-900 text-lg">{summary.placesCovered || "12"}</div>
               <div className="text-[10px] text-gray-400">Across {normalizedItinerary.duration || safeDays.length} Days</div>
             </div>
           </div>
           
           <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex gap-3 items-center">
             <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center flex-shrink-0"><Cloud className="w-5 h-5 text-orange-500" /></div>
             <div>
               <div className="text-xs text-gray-500 font-medium">Weather</div>
               <div className="font-bold text-gray-900 text-lg">{weather.min}°C - {weather.max}°C</div>
               <div className="text-[10px] text-gray-400">{weather.condition}</div>
             </div>
           </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 mb-6 overflow-x-auto hide-scrollbar">
           {['Itinerary', 'Map View', 'Budget', 'Safety', 'Trip Details'].map(tab => (
             <button 
               key={tab}
               onClick={() => setActiveTab(tab)}
               className={`px-6 py-3 font-semibold flex items-center gap-2 whitespace-nowrap transition-colors
                 ${activeTab === tab ? 'text-brand-blue border-b-2 border-brand-blue' : 'text-gray-500 hover:text-gray-700'}`}
             >
               {tab === 'Itinerary' && <MapPin className="w-4 h-4" />}
               {tab === 'Map View' && <Map className="w-4 h-4" />}
               {tab === 'Budget' && <Wallet className="w-4 h-4" />}
               {tab === 'Safety' && <Shield className="w-4 h-4" />}
               {tab === 'Trip Details' && <CheckCircle2 className="w-4 h-4" />}
               {tab}
             </button>
           ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'Itinerary' && (
          <div className="space-y-6">
            {safeDays.length === 0 && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center text-gray-500">
                No specific daily itinerary details were generated for this trip.
              </div>
            )}
            {safeDays.map((day, idx) => (
            <div key={idx} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden flex">
              {/* Day Badge */}
              <div className="w-24 bg-blue-50/50 flex flex-col items-center justify-start pt-6 border-r border-gray-100">
                <div className="bg-brand-blue text-white rounded-lg w-12 h-12 flex flex-col items-center justify-center font-bold">
                  <span className="text-[10px] leading-tight uppercase">Day</span>
                  <span className="text-xl leading-tight">{day.day}</span>
                </div>
                <div className="mt-2 text-xs font-semibold text-gray-500">{day.date}</div>
              </div>
              
              <div className="flex-1 p-6">
                 <div className="flex justify-between items-center mb-6">
                   <h3 className="font-bold text-lg text-brand-dark flex items-center gap-2">{day.activities[0]?.title || `Day ${day.day} Itinerary`}</h3>
                   <span className="text-sm font-medium text-gray-500">{day.activities.length} Places <ChevronLeft className="w-4 h-4 inline rotate-[-90deg]" /></span>
                 </div>
                 
                 <div className="relative border-l-2 border-gray-200 ml-4 space-y-6 pb-2">
                    {day.activities.map((activity, actIdx) => (
                      <div key={actIdx} className="relative pl-6 flex flex-col md:flex-row gap-4 md:items-start group">
                        <div className="absolute w-3 h-3 bg-white border-2 border-brand-blue rounded-full -left-[7px] top-1.5 group-hover:bg-brand-blue transition-colors"></div>
                        
                        <div className="w-24 flex-shrink-0 text-sm font-bold text-gray-900 mt-1">
                          {activity.time}
                        </div>
                        
                        <div className="flex-1">
                          <h4 className="font-bold text-gray-900 mb-1">{activity.title}</h4>
                          <p className="text-sm text-gray-600 mb-2">{activity.description}</p>
                          <div className="flex items-center gap-4 text-xs font-medium text-gray-500">
                            <span className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded"><Clock className="w-3.5 h-3.5" /> 1 hr</span>
                            <span className="text-brand-blue hover:underline cursor-pointer">View Details</span>
                          </div>
                        </div>

                        <div className="w-32 flex-shrink-0 text-right space-y-2">
                           <div className="text-sm font-semibold text-green-600">Est. Cost: {activity.cost}</div>
                           <div className="text-xs text-gray-500 flex items-center justify-end gap-1"><Car className="w-3.5 h-3.5" /> Travel: 1h 30m</div>
                           <div className="text-xs text-gray-500 flex items-center justify-end gap-1"><StarIcon /> Rating: 4.6</div>
                        </div>
                      </div>
                    ))}
                 </div>
              </div>
            </div>
          ))}
          
          <button onClick={() => alert("Add Extra Day feature is in development.")} className="w-full py-4 border border-dashed border-gray-300 rounded-xl text-brand-blue font-semibold flex items-center justify-center gap-2 hover:bg-blue-50 transition-colors">
            <Plus className="w-5 h-5" /> Add Extra Day
          </button>
        </div>
        )}

        {activeTab === 'Map View' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 h-[500px]">
            <MapComponent places={safePlaces} height="100%" />
          </div>
        )}

        {activeTab === 'Budget' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-xl mb-4">Detailed Budget Analysis</h3>
            <p className="text-gray-600 mb-4">Estimated total cost is ₹{summary.estimatedCost} out of your ₹{normalizedItinerary.budget || '0'} budget.</p>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 border rounded-lg">
                <div className="flex items-center gap-3"><Circle className="w-4 h-4 text-blue-500 fill-blue-500" /> <span className="font-semibold">Stay</span></div>
                <span className="font-bold">41% (₹7,600)</span>
              </div>
              <div className="flex justify-between items-center p-4 border rounded-lg">
                <div className="flex items-center gap-3"><Circle className="w-4 h-4 text-green-500 fill-green-500" /> <span className="font-semibold">Food</span></div>
                <span className="font-bold">22% (₹4,100)</span>
              </div>
              <div className="flex justify-between items-center p-4 border rounded-lg">
                <div className="flex items-center gap-3"><Circle className="w-4 h-4 text-yellow-500 fill-yellow-500" /> <span className="font-semibold">Transport</span></div>
                <span className="font-bold">17% (₹3,100)</span>
              </div>
              <div className="flex justify-between items-center p-4 border rounded-lg">
                <div className="flex items-center gap-3"><Circle className="w-4 h-4 text-purple-500 fill-purple-500" /> <span className="font-semibold">Activities</span></div>
                <span className="font-bold">12% (₹2,200)</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Safety' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-xl mb-4">Safety Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 border rounded-lg">
                <h4 className="font-semibold text-green-600 mb-2">Hospital</h4>
                <p className="font-bold">{safety.hospital}</p>
                <p className="text-gray-500">{safety.hospitalPhone}</p>
              </div>
              <div className="p-4 border rounded-lg">
                <h4 className="font-semibold text-blue-600 mb-2">Police</h4>
                <p className="font-bold">{safety.police}</p>
                <p className="text-gray-500">{safety.policePhone}</p>
              </div>
              <div className="p-4 border rounded-lg bg-red-50 md:col-span-2 flex justify-between items-center">
                <h4 className="font-bold text-red-600">National Emergency Number</h4>
                <p className="font-bold text-2xl text-red-600">{safety.emergency}</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Trip Details' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
             <h3 className="font-bold text-xl mb-4">Trip Configuration</h3>
             <ul className="space-y-3 text-gray-700">
               <li><strong className="text-gray-900">Destination:</strong> {normalizedItinerary.destination}</li>
               <li><strong className="text-gray-900">Duration:</strong> {normalizedItinerary.duration} Days</li>
               <li><strong className="text-gray-900">Dates:</strong> {normalizedItinerary.startDate ? new Date(normalizedItinerary.startDate).toLocaleDateString() : '--'} - {normalizedItinerary.endDate ? new Date(normalizedItinerary.endDate).toLocaleDateString() : '--'}</li>
               <li><strong className="text-gray-900">Travellers:</strong> {normalizedItinerary.travellers}</li>
               <li><strong className="text-gray-900">Budget Range:</strong> {normalizedItinerary.budgetRange} (₹{normalizedItinerary.budget})</li>
               <li><strong className="text-gray-900">Interests:</strong> {safeInterests.join(', ')}</li>
             </ul>
          </div>
        )}

      </div>

      {/* Right Sidebar */}
      <div className="w-full lg:w-[340px] flex-shrink-0 space-y-6">
         {/* Map Card */}
         <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
           <div className="flex justify-between items-center mb-4">
             <h3 className="font-bold text-brand-dark">Itinerary Map</h3>
             <button className="text-brand-blue text-sm font-semibold hover:underline">View Full Map</button>
           </div>
           <div className="mb-4">
             <MapComponent places={safePlaces} height="200px" />
           </div>
           <div className="space-y-3">
             {safePlaces.slice(0, 4).map((place, idx) => (
                <div key={place.id} className="flex items-center gap-3 text-sm">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] text-white font-bold
                    ${idx === 0 ? 'bg-blue-500' : idx === 1 ? 'bg-green-500' : idx === 2 ? 'bg-purple-500' : 'bg-orange-500'}`}>
                    {idx + 1}
                  </div>
                  <span className="font-medium text-gray-700">{place.name}</span>
                </div>
             ))}
             {safePlaces.length > 4 && <div className="text-sm text-gray-400 pl-8">+ {safePlaces.length - 4} more places</div>}
           </div>
         </div>

          {/* Budget Breakdown */}
         <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
           <h3 className="font-bold text-brand-dark mb-4">Budget Breakdown</h3>
            <div className="flex justify-between items-center mb-6">
              <div className="w-24 h-24 rounded-full border-[6px] border-blue-500 flex flex-col items-center justify-center border-t-green-500 border-r-yellow-500 border-l-purple-500">
                <span className="font-bold text-sm">₹{summary.estimatedCost}</span>
                <span className="text-[9px] text-gray-500">of ₹{normalizedItinerary.budget || '0'}</span>
              </div>
              <div className="flex-1 ml-6 space-y-2 text-xs">
                <div className="flex justify-between"><span className="flex items-center gap-1"><Circle className="w-2 h-2 fill-blue-500 text-blue-500" /> Stay</span> <span>41%</span> <span className="font-medium">₹7,600</span></div>
                <div className="flex justify-between"><span className="flex items-center gap-1"><Circle className="w-2 h-2 fill-green-500 text-green-500" /> Food</span> <span>22%</span> <span className="font-medium">₹4,100</span></div>
                <div className="flex justify-between"><span className="flex items-center gap-1"><Circle className="w-2 h-2 fill-yellow-500 text-yellow-500" /> Transport</span> <span>17%</span> <span className="font-medium">₹3,100</span></div>
                <div className="flex justify-between"><span className="flex items-center gap-1"><Circle className="w-2 h-2 fill-purple-500 text-purple-500" /> Activities</span> <span>12%</span> <span className="font-medium">₹2,200</span></div>
              </div>
           </div>
         </div>

         {/* Safety */}
         <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
           <h3 className="font-bold text-brand-dark mb-4">Safety & Emergency</h3>
           <div className="space-y-4">
             <div className="flex items-start gap-3">
               <Shield className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
               <div>
                 <div className="text-xs font-medium text-gray-500">Nearest Hospital</div>
                 <div className="text-sm font-bold text-gray-900">{safety.hospital}</div>
                 <div className="text-sm text-green-600 font-semibold mt-1">{safety.hospitalPhone}</div>
               </div>
             </div>
             <div className="flex items-start gap-3">
               <Shield className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
               <div>
                 <div className="text-xs font-medium text-gray-500">Nearest Police Station</div>
                 <div className="text-sm font-bold text-gray-900">{safety.police}</div>
                 <div className="text-sm text-blue-600 font-semibold mt-1">{safety.policePhone}</div>
               </div>
             </div>
             <div className="flex items-center justify-between bg-red-50 p-3 rounded-lg border border-red-100">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center"><Shield className="w-3 h-3 text-red-600" /></span>
                  <span className="text-sm font-bold text-gray-900">Emergency Number</span>
                </div>
                <span className="text-red-600 font-bold">{safety.emergency}</span>
             </div>
           </div>
         </div>
      </div>
    </div>
  );
}

function StarIcon() { return <svg className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>; }

export default function ItineraryDetailWithErrorBoundary() {
  return (
    <ErrorBoundary>
      <ItineraryDetail />
    </ErrorBoundary>
  );
}
