import React from 'react';
import MainLayout from './components/layout/MainLayout';
import { Routes, Route } from 'react-router-dom';
import PlanTrip from './pages/PlanTrip';
import LoadingOptions from './pages/LoadingOptions';
import Options from './pages/Options';
import LoadingItinerary from './pages/LoadingItinerary';
import ItineraryDetail from './pages/ItineraryDetail';
import MyTrips from './pages/MyTrips';
import Itineraries from './pages/Itineraries';
import Profile from './pages/Profile';
import Settings from './pages/Settings';

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<PlanTrip />} />
        <Route path="loading/options" element={<LoadingOptions />} />
        <Route path="options" element={<Options />} />
        <Route path="loading/itinerary" element={<LoadingItinerary />} />
        <Route path="itinerary/:id" element={<ItineraryDetail />} />
        <Route path="my-trips" element={<MyTrips />} />
        <Route path="itineraries" element={<Itineraries />} />
        <Route path="profile" element={<Profile />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}

export default App;
