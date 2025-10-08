import { GoogleGenAI, Type } from "@google/genai";
import type { TripFormData, Itinerary } from '../types';

if (!process.env.API_KEY) {
    throw new Error("AIzaSyDAQTafg2jd7yRUu3u1STDqeLsBgCxl7QE");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const itinerarySchema = {
    type: Type.OBJECT,
    properties: {
        tripTitle: {
            type: Type.STRING,
            description: "A catchy and exciting title for the trip. e.g., 'An Artistic Adventure in Paris'"
        },
        destination: { type: Type.STRING },
        duration: { type: Type.INTEGER },
        budgetSummary: {
            type: Type.STRING,
            description: "A short paragraph summarizing how a student can stick to the provided budget, including tips on food, transport, and attractions."
        },
        dailyPlan: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    day: { type: Type.INTEGER },
                    title: {
                        type: Type.STRING,
                        description: "A short, descriptive title for the day's theme. e.g., 'Historical Wonders & Local Eats'"
                    },
                    activities: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                time: {
                                    type: Type.STRING,
                                    description: "e.g., 'Morning', 'Afternoon', 'Evening'"
                                },
                                description: {
                                    type: Type.STRING,
                                    description: "A detailed description of the activity."
                                },
                                budgetTip: {
                                    type: Type.STRING,
                                    description: "A specific, actionable tip for saving money on this activity. e.g., 'Book tickets online to save 10%' or 'Pack a lunch to eat in the park nearby.'"
                                },
                                isFree: {
                                    type: Type.BOOLEAN,
                                    description: "True if the activity itself is free (excluding food or transport)."
                                },
                                locationName: {
                                    type: Type.STRING,
                                    description: "The specific name of the location for this activity, e.g., 'Louvre Museum'."
                                },
                                latitude: {
                                    type: Type.NUMBER,
                                    description: "The latitude of the activity's location."
                                },
                                longitude: {
                                    type: Type.NUMBER,
                                    description: "The longitude of the activity's location."
                                }
                            },
                            required: ["time", "description", "budgetTip", "isFree", "locationName", "latitude", "longitude"]
                        }
                    }
                },
                required: ["day", "title", "activities"]
            }
        }
    },
    required: ["tripTitle", "destination", "duration", "budgetSummary", "dailyPlan"]
};

export const generateStudentItinerary = async (formData: TripFormData): Promise<Itinerary> => {
    const interestsString = formData.interests.length > 0 ? `with a focus on ${formData.interests.join(', ')}` : '';

    const prompt = `
        Create a detailed travel itinerary for a student traveling to ${formData.destination} for ${formData.duration} days.
        The total budget for the trip is $${formData.budget} USD.
        The student is interested in ${interestsString}.
        
        The itinerary MUST be extremely budget-friendly and tailored for a student.
        - Prioritize free activities like walking tours, parks, and free museum days.
        - Suggest cheap eats like street food, local markets, and grocery stores instead of expensive restaurants.
        - Include student-specific advice, like looking for student discounts with an ID.
        - Recommend affordable transportation options like public transit or walking.
        - Make the budget tips practical and specific for each activity.
        - For each activity, you MUST provide a specific location name and its precise latitude and longitude coordinates.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: itinerarySchema,
            },
        });
        
        const jsonText = response.text.trim();
        const itineraryData = JSON.parse(jsonText);
        
        // Basic validation
        if (!itineraryData.dailyPlan || !itineraryData.tripTitle) {
            throw new Error("Invalid itinerary structure received from API.");
        }
        
        return itineraryData as Itinerary;

    } catch (error) {
        console.error("Error generating itinerary with Gemini:", error);
        throw new Error("Failed to parse or generate itinerary from the AI model.");
    }
};