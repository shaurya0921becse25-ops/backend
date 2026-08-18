import { generateMockItinerary as oldMockGen } from '../utils/generateMockItinerary';
import { generateItineraryWithGemini } from './geminiService';

export const generateItinerary = async (tripDetails, selectedPlaces) => {
  // Try to use Gemini
  const geminiData = await generateItineraryWithGemini(tripDetails, selectedPlaces);
  if (geminiData) {
    geminiData.id = tripDetails.id || Date.now().toString(); // ensure a unique ID
    geminiData.destination = tripDetails.destination || geminiData.destination;
    geminiData.selectedPlaces = selectedPlaces;
    return geminiData;
  }

  // Fallback to mock if Gemini fails
  return new Promise((resolve) => {
    setTimeout(() => {
      const baseItinerary = oldMockGen(tripDetails);
      resolve({
         ...baseItinerary,
         id: tripDetails.id || baseItinerary.id,
         destination: tripDetails.destination || baseItinerary.destination,
         selectedPlaces,
         summary: {
           totalBudget: tripDetails.budget,
           estimatedCost: 18450,
           totalTravelTime: "17h 45m",
           placesCovered: selectedPlaces.length,
         },
         weather: {
           min: 12,
           max: 18,
           condition: "Mostly Cloudy"
         },
         safety: {
           hospital: `District Hospital ${tripDetails.destination}`,
           hospitalPhone: "+91 1902 252 467",
           police: `${tripDetails.destination} Police Station`,
           policePhone: "+91 1902 252 100",
           emergency: "112"
         }
      });
    }, 2000);
  });
};
