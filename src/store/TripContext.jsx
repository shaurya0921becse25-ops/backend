import React, { createContext, useState, useEffect, useContext } from 'react';

const TripContext = createContext();

export const useTripContext = () => useContext(TripContext);

export const TripProvider = ({ children }) => {
  const [savedTrips, setSavedTrips] = useState(() => {
    const saved = localStorage.getItem('wanderwise_trips');
    return saved ? JSON.parse(saved) : [];
  });

  const [currentItinerary, setCurrentItinerary] = useState(() => {
    const saved = localStorage.getItem('wanderwise_current_itinerary');
    return saved ? JSON.parse(saved) : null;
  });

  const [pendingTripRequest, setPendingTripRequest] = useState(null);
  const [options, setOptions] = useState(null);
  const [selectedPlaces, setSelectedPlaces] = useState([]);
  const [userProfile, setUserProfile] = useState(() => {
    const saved = localStorage.getItem('wanderwise_user_profile');
    return saved ? JSON.parse(saved) : {
      name: 'Traveler',
      preferredTravelStyle: 'Balanced',
      budgetRange: 'medium',
      dietaryPreference: 'None'
    };
  });

  useEffect(() => {
    localStorage.setItem('wanderwise_trips', JSON.stringify(savedTrips));
  }, [savedTrips]);

  useEffect(() => {
    localStorage.setItem('wanderwise_user_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    if (currentItinerary) {
      localStorage.setItem('wanderwise_current_itinerary', JSON.stringify(currentItinerary));
    } else {
      localStorage.removeItem('wanderwise_current_itinerary');
    }
  }, [currentItinerary]);

  const saveTrip = (trip) => {
    if (!trip || !trip.id) return;
    setSavedTrips(prev => {
      const existsIndex = prev.findIndex(t => String(t.id) === String(trip.id));
      if (existsIndex >= 0) {
        // Update existing
        const newTrips = [...prev];
        newTrips[existsIndex] = trip;
        return newTrips;
      }
      return [trip, ...prev];
    });
  };

  const deleteTrip = (id) => {
    setSavedTrips(prev => prev.filter(t => t.id !== id));
  };

  return (
    <TripContext.Provider value={{
      savedTrips,
      currentItinerary,
      pendingTripRequest,
      options,
      selectedPlaces,
      userProfile,
      saveTrip,
      deleteTrip,
      setCurrentItinerary,
      setPendingTripRequest,
      setOptions,
      setSelectedPlaces,
      setUserProfile
    }}>
      {children}
    </TripContext.Provider>
  );
};
