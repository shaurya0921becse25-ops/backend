import React, { useState, useEffect, useRef } from 'react';
import { MapPin } from 'lucide-react';

const LOCAL_DESTINATIONS = [
  "Manali, Himachal Pradesh, India",
  "Goa, India",
  "Jaipur, Rajasthan, India",
  "Rishikesh, Uttarakhand, India",
  "Agra, Uttar Pradesh, India",
  "Darjeeling, West Bengal, India",
  "Delhi, India",
  "Mumbai, Maharashtra, India",
  "Kashmir, Jammu and Kashmir, India",
  "Shimla, Himachal Pradesh, India",
  "Amritsar, Punjab, India",
  "Chandigarh, India",
  "Bengaluru, Karnataka, India",
  "Hyderabad, Telangana, India",
  "Kolkata, West Bengal, India"
];

export default function DestinationAutocomplete({ value, onChange, onSelect }) {
  const [query, setQuery] = useState(value || '');
  const [suggestions, setSuggestions] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const wrapperRef = useRef(null);

  useEffect(() => {
    setQuery(value || '');
  }, [value]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleInputChange = async (e) => {
    const val = e.target.value;
    setQuery(val);
    onChange(val);

    if (val.length >= 2) {
      setIsOpen(true);
      try {
        const PLACES_API_KEY = import.meta.env.VITE_PLACES_API_KEY || "AIzaSyASVoF0TmwcVu8amhC-_QqzLlMgkSFLK74";
        const res = await fetch('https://places.googleapis.com/v1/places:autocomplete', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Goog-Api-Key': PLACES_API_KEY
          },
          body: JSON.stringify({
            input: val,
            includedPrimaryTypes: ["(cities)"]
          })
        });
        
        if (res.ok) {
          const data = await res.json();
          if (data.suggestions) {
             const places = data.suggestions.map(s => ({
                display_name: s.placePrediction.text.text,
                placeId: s.placePrediction.placeId
             }));
             setSuggestions(places);
             setSelectedIndex(-1);
          } else {
             setSuggestions([]);
          }
        }
      } catch (err) {
        console.error("Failed to fetch places autocomplete", err);
      }
    } else {
      setIsOpen(false);
      setSuggestions([]);
    }
  };

  const handleKeyDown = (e) => {
    if (!isOpen) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev < suggestions.length - 1 ? prev + 1 : prev));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev > 0 ? prev - 1 : -1));
    } else if (e.key === 'Enter' && selectedIndex >= 0) {
      e.preventDefault();
      handleSelect(suggestions[selectedIndex]);
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  const handleSelect = (suggestion) => {
    setQuery(suggestion.display_name);
    onChange(suggestion.display_name);
    if (onSelect) {
       // Mock coords for now
       onSelect({ name: suggestion.display_name, lat: 20, lon: 70 });
    }
    setIsOpen(false);
  };

  return (
    <div ref={wrapperRef} className="relative w-full z-50">
      <input
        type="text"
        placeholder="Search any destination, city or place"
        className="block w-full pl-11 pr-36 py-4 bg-white border border-gray-200 rounded-xl leading-5 focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-brand-blue shadow-sm"
        value={query}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        onFocus={() => query.length >= 2 && setIsOpen(true)}
      />
      
      {isOpen && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-50 max-h-64 overflow-y-auto">
          {suggestions.map((item, index) => (
            <div
              key={index}
              className={`flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors ${selectedIndex === index ? 'bg-blue-50' : 'hover:bg-gray-50'}`}
              onMouseDown={(e) => {
                e.preventDefault();
                handleSelect(item);
              }}
            >
              <div className="bg-gray-100 p-1.5 rounded text-gray-500">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="text-sm font-medium text-gray-800">
                {item.display_name}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
