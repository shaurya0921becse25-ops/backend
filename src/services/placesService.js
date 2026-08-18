export const mockPlaces = [
  {
    id: "hidimba-temple",
    name: "Hidimba Temple",
    type: "tourist_attraction",
    categories: ["Religious", "Historic", "Nature"],
    tags: ["Culture", "Photography"],
    rating: 4.6,
    reviewCount: 1200,
    price: 0,
    priceType: "Entry Fee",
    visitDurationMinutes: 90,
    openingHours: { open: "08:00", close: "18:00" },
    distanceFromCenterKm: 2.4,
    latitude: 32.2396,
    longitude: 77.1887,
    description: "Famous wooden temple surrounded by cedar forests, offering a peaceful cultural experience.",
    image: { url: "https://images.unsplash.com/photo-1627914619725-b4618a801bc2?auto=format&fit=crop&q=80&w=800", source: "Unsplash" },
    recommended: true,
    recommendationReason: "Strong match for your Nature and Culture interests."
  },
  {
    id: "solang-valley",
    name: "Solang Valley",
    type: "tourist_attraction",
    categories: ["Adventure", "Nature"],
    tags: ["Snow", "Sports"],
    rating: 4.7,
    reviewCount: 2100,
    price: 1500,
    priceType: "Per Person",
    visitDurationMinutes: 240,
    openingHours: { open: "09:00", close: "17:00" },
    distanceFromCenterKm: 13,
    latitude: 32.3166,
    longitude: 77.1561,
    description: "Popular mountain destination known for adventure activities and scenic views of the Himalayas.",
    image: { url: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&q=80&w=800", source: "Unsplash" },
    recommended: true,
    recommendationReason: "Highly recommended for Adventure seekers."
  },
  {
    id: "jogini-falls",
    name: "Jogini Falls",
    type: "tourist_attraction",
    categories: ["Nature", "Hiking"],
    tags: ["Photography", "Relaxation"],
    rating: 4.5,
    reviewCount: 890,
    price: 0,
    priceType: "Entry Fee",
    visitDurationMinutes: 150,
    openingHours: { open: "00:00", close: "23:59" },
    distanceFromCenterKm: 4.8,
    latitude: 32.2612,
    longitude: 77.1822,
    description: "Scenic waterfall reached by a short trek through beautiful trails.",
    image: { url: "https://images.unsplash.com/photo-1542385151-efd9000785a0?auto=format&fit=crop&q=80&w=800", source: "Unsplash" },
    recommended: false,
  },
  {
    id: "old-manali",
    name: "Old Manali",
    type: "shopping_dining",
    categories: ["Culture", "Shopping", "Food"],
    tags: ["Relaxation", "Photography"],
    rating: 4.4,
    reviewCount: 1500,
    price: 0,
    priceType: "Entry Fee",
    visitDurationMinutes: 120,
    openingHours: { open: "10:00", close: "23:00" },
    distanceFromCenterKm: 1.5,
    latitude: 32.2483,
    longitude: 77.1772,
    description: "Charming old town with cafes, vibrant markets and local vibes.",
    image: { url: "https://images.unsplash.com/photo-1518177112002-3c22cc982705?auto=format&fit=crop&q=80&w=800", source: "Unsplash" },
    recommended: false,
  }
];

import { generatePlacesWithGemini } from './geminiService';

export const getOptionsForTrip = async (tripDetails) => {
  const geminiPlaces = await generatePlacesWithGemini(tripDetails);
  
  if (geminiPlaces && Array.isArray(geminiPlaces)) {
    return {
      destination: tripDetails.destination,
      places: geminiPlaces
    };
  }

  // Dynamic mock fallback if API fails
  const destName = tripDetails.destination.split(',')[0] || tripDetails.destination;
  
  const dynamicMockPlaces = [
    {
      id: "main-attraction-1",
      name: `${destName} Central Square`,
      type: "tourist_attraction",
      categories: ["Culture", "Historic"],
      tags: ["Photography", "Walking"],
      rating: 4.8,
      reviewCount: 3200,
      price: 0,
      priceType: "Entry Fee",
      visitDurationMinutes: 120,
      distanceFromCenterKm: 0.5,
      description: `The beating heart of ${destName}, featuring stunning architecture and vibrant street life.`,
      recommended: true
    },
    {
      id: "scenic-view-2",
      name: `${destName} Panoramic Viewpoint`,
      type: "tourist_attraction",
      categories: ["Nature", "Adventure"],
      tags: ["Views", "Nature"],
      rating: 4.7,
      reviewCount: 2100,
      price: 200,
      priceType: "Entry Fee",
      visitDurationMinutes: 90,
      distanceFromCenterKm: 4.2,
      description: `Get the best panoramic views of ${destName} from this highly recommended observation deck.`,
      recommended: true
    },
    {
      id: "museum-3",
      name: `The Grand ${destName} Museum`,
      type: "tourist_attraction",
      categories: ["Historic", "Culture"],
      tags: ["Indoor", "History"],
      rating: 4.5,
      reviewCount: 1500,
      price: 500,
      priceType: "Entry Fee",
      visitDurationMinutes: 180,
      distanceFromCenterKm: 1.2,
      description: `Discover the rich history and cultural heritage of ${destName} through incredible artifacts.`,
      recommended: false
    },
    {
      id: "food-street-4",
      name: `${destName} Culinary Street`,
      type: "shopping_dining",
      categories: ["Food", "Shopping"],
      tags: ["Gastronomy", "Nightlife"],
      rating: 4.9,
      reviewCount: 4500,
      price: 0,
      priceType: "Entry Fee",
      visitDurationMinutes: 150,
      distanceFromCenterKm: 0.8,
      description: `Taste the best authentic street food and experience the vibrant culinary scene of ${destName}.`,
      recommended: true
    }
  ];

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        destination: tripDetails.destination,
        places: dynamicMockPlaces
      });
    }, 1000);
  });
};
