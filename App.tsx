
import React, { useState, useCallback } from 'react';
import { TripFormData, Itinerary } from './types';
import TripForm from './components/TripForm';
import ItineraryDisplay from './components/ItineraryDisplay';
import { generateStudentItinerary } from './services/geminiService';
import { SparklesIcon } from './components/icons/SparklesIcon';

const App: React.FC = () => {
  const [formData, setFormData] = useState<TripFormData>({
    destination: '',
    duration: 7,
    budget: 500,
    interests: [],
  });
  const [itinerary, setItinerary] = useState<Itinerary | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async () => {
    if (!formData.destination) {
        setError("Please enter a destination.");
        return;
    }
    setLoading(true);
    setError(null);
    setItinerary(null);
    try {
      const generatedItinerary = await generateStudentItinerary(formData);
      setItinerary(generatedItinerary);
    } catch (err) {
      console.error(err);
      setError('Failed to generate itinerary. The model may be overloaded. Please try again later.');
    } finally {
      setLoading(false);
    }
  }, [formData]);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans">
      <main className="container mx-auto px-4 py-8 md:py-12">
        <header className="text-center mb-10">
          <div className="inline-flex items-center justify-center bg-blue-100 dark:bg-blue-900/50 p-3 rounded-full mb-4">
              <SparklesIcon className="h-8 w-8 text-blue-500 dark:text-blue-400" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-cyan-400 dark:from-blue-500 dark:to-cyan-300 text-transparent bg-clip-text">
            AI Student Travel Planner
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Craft your perfect student adventure. Budget-friendly, unforgettable trips powered by AI.
          </p>
        </header>

        <div className="max-w-3xl mx-auto">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 md:p-8 border border-transparent dark:border-gray-700">
            <TripForm
              formData={formData}
              setFormData={setFormData}
              onSubmit={handleSubmit}
              isLoading={loading}
            />
          </div>
          
          <div className="mt-12">
            {loading && (
                <div className="text-center">
                    <div className="flex justify-center items-center mb-4">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                    </div>
                    <p className="text-lg text-gray-600 dark:text-gray-400">Crafting your student adventure...</p>
                    <p className="text-sm text-gray-500 dark:text-gray-500">This might take a moment.</p>
                </div>
            )}
            {error && (
              <div className="bg-red-100 dark:bg-red-900/50 border border-red-400 dark:border-red-600 text-red-700 dark:text-red-200 px-4 py-3 rounded-lg text-center" role="alert">
                <strong className="font-bold">Oops! </strong>
                <span className="block sm:inline">{error}</span>
              </div>
            )}
            {itinerary && <ItineraryDisplay itinerary={itinerary} />}
          </div>
        </div>
      </main>
      <footer className="text-center py-6 text-sm text-gray-500 dark:text-gray-400">
        <p>Powered by Google Gemini</p>
      </footer>
    </div>
  );
};

export default App;
