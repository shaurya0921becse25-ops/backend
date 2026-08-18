import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTripContext } from '../store/TripContext';
import { getOptionsForTrip } from '../services/placesService';
import { MapPin, Cloud, Car, Wallet, Route, CheckCircle2, Circle } from 'lucide-react';

const steps = [
  { id: 1, title: 'Finding top destinations', subtitle: 'Searching for amazing places to visit...', icon: MapPin },
  { id: 2, title: 'Checking real-time data', subtitle: 'Fetching weather, opening hours & travel info...', icon: Cloud },
  { id: 3, title: 'Calculating travel time', subtitle: 'Optimizing routes and distances...', icon: Car },
  { id: 4, title: 'Balancing your budget', subtitle: 'Ensuring the trip fits your budget...', icon: Wallet },
  { id: 5, title: 'Finalizing your itinerary', subtitle: 'Putting everything together for you...', icon: Route },
];

export default function LoadingOptions() {
  const navigate = useNavigate();
  const { pendingTripRequest, setOptions } = useTripContext();
  const [currentStep, setCurrentStep] = useState(1);

  useEffect(() => {
    // If accessed directly without a pending trip, bounce back to home
    if (!pendingTripRequest) {
      navigate('/');
      return;
    }

    let isMounted = true;

    const loadOptions = async () => {
      // Simulate progress steps
      for (let i = 1; i <= 5; i++) {
        if (!isMounted) return;
        setCurrentStep(i);
        await new Promise(r => setTimeout(r, 600)); // Delay for visual effect
      }

      // Fetch options from our mock service
      const optionsData = await getOptionsForTrip(pendingTripRequest);
      
      if (isMounted) {
        setOptions(optionsData.places);
        // Navigate to options page
        navigate('/options');
      }
    };

    loadOptions();

    return () => {
      isMounted = false;
    };
  }, [pendingTripRequest, navigate, setOptions]);

  const progress = Math.min((currentStep / steps.length) * 100, 100);

  return (
    <div className="flex-1 bg-brand-gray flex flex-col items-center pt-24 min-h-screen px-4">
      <div className="max-w-2xl w-full flex flex-col items-center">
        <h1 className="text-3xl font-bold text-brand-dark mb-2 text-center">Creating your perfect itinerary...</h1>
        <p className="text-gray-500 mb-16 text-center">Please wait while we find the best options for you.</p>

        <div className="w-full max-w-md space-y-8 mb-16 relative">
          <div className="absolute left-6 top-6 bottom-6 w-px border-l border-dashed border-gray-300 -z-10"></div>
          
          {steps.map((step, idx) => (
            <div key={step.id} className="flex gap-6 items-start">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 
                ${currentStep > step.id ? 'bg-brand-blue text-white' : 
                  currentStep === step.id ? 'bg-blue-100 text-brand-blue border-2 border-white ring-4 ring-blue-50' : 
                  'bg-white text-gray-300 border border-gray-200'}`}>
                <step.icon className="w-5 h-5" />
              </div>
              <div className="pt-2 flex-1 flex justify-between items-center">
                <div>
                  <h3 className={`font-semibold ${currentStep >= step.id ? 'text-gray-900' : 'text-gray-400'}`}>{step.title}</h3>
                  <p className={`text-sm ${currentStep >= step.id ? 'text-gray-500' : 'text-gray-300'}`}>{step.subtitle}</p>
                </div>
                <div>
                  {currentStep > step.id ? (
                    <CheckCircle2 className="w-6 h-6 text-brand-blue fill-brand-blue/10" />
                  ) : currentStep === step.id ? (
                    <div className="w-6 h-6 border-2 border-brand-blue border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <Circle className="w-6 h-6 text-gray-200" />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="w-full max-w-md">
          <div className="h-48 w-full rounded-2xl mb-8 flex items-center justify-center relative overflow-hidden">
             <img src="/assets/illustrations/map.png" alt="Map Illustration" className="w-full h-full object-contain" />
          </div>
          
          <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden mb-3">
            <div 
              className="h-full bg-brand-blue transition-all duration-300 ease-out rounded-full"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-center text-brand-blue font-semibold text-sm mb-1">{Math.round(progress)}% complete</p>
          <p className="text-center text-gray-500 text-sm">Almost there! Great trips take a little planning.</p>
        </div>
      </div>
    </div>
  );
}
