export function generateMockItinerary(details) {
  const { destination, startDate, endDate, travellers, budget, budgetRange, interests } = details;
  
  // Calculate duration
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = Math.abs(end - start);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1; // +1 to include both start and end days
  
  const itinerary = [];
  
  for (let i = 1; i <= diffDays; i++) {
    const dayDate = new Date(start);
    dayDate.setDate(dayDate.getDate() + (i - 1));
    
    itinerary.push({
      day: i,
      date: dayDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
      activities: [
        {
          time: '09:00 AM',
          title: `Morning Exploration in ${destination || 'the city'}`,
          description: `Start your day by visiting the local ${interests.length > 0 ? interests[0] : 'attractions'}.`,
          cost: budgetRange === 'low' ? '₹500' : budgetRange === 'medium' ? '₹1500' : '₹3000'
        },
        {
          time: '01:00 PM',
          title: 'Lunch Break',
          description: 'Enjoy local cuisine at a highly-rated restaurant.',
          cost: budgetRange === 'low' ? '₹300' : budgetRange === 'medium' ? '₹800' : '₹2000'
        },
        {
          time: '03:00 PM',
          title: `Afternoon ${interests.length > 1 ? interests[1] : 'Sightseeing'}`,
          description: 'Explore more of what the destination has to offer.',
          cost: budgetRange === 'low' ? '₹400' : budgetRange === 'medium' ? '₹1200' : '₹2500'
        }
      ]
    });
  }

  return {
    id: `trip_${Date.now()}`,
    destination: destination || 'Unknown Destination',
    startDate,
    endDate,
    duration: diffDays,
    travellers,
    budget,
    budgetRange,
    interests,
    days: itinerary,
    createdAt: new Date().toISOString()
  };
}
