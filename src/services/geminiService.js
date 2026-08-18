const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "AIzaSyBBLGXA351Ax1DgpBIEz2ae__O_6sfC030";

export const generateItineraryWithGemini = async (tripDetails, selectedPlaces) => {
  const prompt = `
    You are an expert travel planner. Create a day-by-day itinerary for a trip to ${tripDetails.destination} for ${tripDetails.travellers} travellers from ${tripDetails.startDate} to ${tripDetails.endDate} with a budget of ₹${tripDetails.budget} (${tripDetails.budgetRange}).
    The user is interested in: ${tripDetails.interests.join(', ')}.
    
    The user has selected the following places to visit:
    ${selectedPlaces.map(p => `- ${p.name} (${p.categories.join(', ')})`).join('\n')}
    
    Please provide a structured JSON response following this exact format without any markdown blocks:
    {
      "id": "generated_trip_id",
      "destination": "${tripDetails.destination}",
      "startDate": "${tripDetails.startDate}",
      "endDate": "${tripDetails.endDate}",
      "duration": 3,
      "travellers": "${tripDetails.travellers}",
      "budget": ${tripDetails.budget},
      "interests": ${JSON.stringify(tripDetails.interests)},
      "summary": {
         "estimatedCost": 15000,
         "totalTravelTime": "10h",
         "placesCovered": ${selectedPlaces.length}
      },
      "weather": {
         "min": 15,
         "max": 25,
         "condition": "Clear Sky"
      },
      "days": [
        {
          "day": 1,
          "date": "${tripDetails.startDate}",
          "activities": [
             {
               "time": "10:00 AM",
               "title": "Visit Place",
               "description": "Enjoy the scenery.",
               "cost": "₹500"
             }
          ]
        }
      ]
    }
  `;

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: "application/json"
        }
      })
    });

    const data = await response.json();
    if (data.candidates && data.candidates[0].content.parts[0].text) {
      let text = data.candidates[0].content.parts[0].text;
      text = text.replace(/```json/gi, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(text);
      return parsed;
    }
  } catch (error) {
    console.error("Gemini API Error:", error);
  }

  // Fallback to mock if API fails
  return null;
};

export const generatePlacesWithGemini = async (tripDetails) => {
  const prompt = `
    You are an expert travel API. The user wants to visit ${tripDetails.destination}.
    Provide a list of 6-8 popular places to visit, including attractions, viewpoints, or famous restaurants in ${tripDetails.destination}.
    
    Return a JSON array of objects using this exact format:
    [
      {
        "id": "place-name-slug",
        "name": "Exact Name of Place",
        "type": "tourist_attraction",
        "categories": ["Nature", "Historic", "Religious", "Adventure", "Food", "Shopping"],
        "tags": ["Culture", "Photography", "Relaxation", "Views"],
        "rating": 4.6,
        "reviewCount": 1500,
        "price": 0,
        "priceType": "Entry Fee",
        "visitDurationMinutes": 120,
        "distanceFromCenterKm": 2.5,
        "description": "A highly compelling 2-sentence description of why to visit.",
        "recommended": true
      }
    ]
  `;

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: "application/json"
        }
      })
    });

    const data = await response.json();
    if (data.candidates && data.candidates[0].content.parts[0].text) {
      let text = data.candidates[0].content.parts[0].text;
      text = text.replace(/```json/gi, '').replace(/```/g, '').trim();
      return JSON.parse(text);
    }
  } catch (error) {
    console.error("Gemini API Error generating places:", error);
  }
  return null;
};
