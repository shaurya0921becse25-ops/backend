import React, { useRef } from 'react';
import { Star, ChevronRight, ChevronLeft } from 'lucide-react';
import SafeImage from '../shared/SafeImage';

const destinations = [
  { id: 1, name: 'Manali', region: 'Himachal Pradesh', rating: 4.6, image: '/assets/destinations/manali.png' },
  { id: 2, name: 'Goa', region: 'Goa', rating: 4.7, image: '/assets/destinations/goa.png' },
  { id: 3, name: 'Jaipur', region: 'Rajasthan', rating: 4.5, image: '/assets/destinations/jaipur.png' },
  { id: 4, name: 'Rishikesh', region: 'Uttarakhand', rating: 4.6, image: '/assets/destinations/rishikesh.png' },
  { id: 5, name: 'Agra', region: 'Uttar Pradesh', rating: 4.7, image: '/assets/destinations/agra.png' },
  { id: 6, name: 'Darjeeling', region: 'West Bengal', rating: 4.5, image: '/assets/destinations/darjeeling.png' },
];

export default function PopularDestinations() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto px-8 mb-16 relative">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">Popular Destinations</h2>
        <button className="text-brand-blue text-sm font-medium hover:underline flex items-center gap-1">
          View all destinations <ChevronRight className="w-4 h-4" />
        </button>
      </div>
      
      <div ref={scrollRef} className="flex gap-6 overflow-x-auto pb-4 snap-x hide-scrollbar">
        {destinations.map(dest => (
          <div key={dest.id} className="min-w-[240px] max-w-[240px] bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 snap-start cursor-pointer hover:shadow-md transition-shadow">
            <div className="h-32 w-full overflow-hidden">
              <SafeImage src={dest.image} alt={dest.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-4">
              <h3 className="font-bold text-gray-900">{dest.name}</h3>
              <p className="text-xs text-gray-500 mb-2">{dest.region}</p>
              <div className="flex items-center gap-1 text-sm font-semibold">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                {dest.rating}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Scroll button indicator */}
      <button className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-600 hover:text-brand-dark transition-colors z-10 border border-gray-100 hidden md:flex">
        <ChevronRight className="w-6 h-6" />
      </button>
    </div>
  );
}
