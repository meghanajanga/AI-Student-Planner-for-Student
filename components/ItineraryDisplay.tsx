import React from 'react';
import type { Itinerary, DailyPlan } from '../types';
import MapDisplay from './MapDisplay';

interface ItineraryDisplayProps {
  itinerary: Itinerary;
}

const DayCard: React.FC<{ plan: DailyPlan }> = ({ plan }) => (
  <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-xl hover:border-blue-500/50 dark:hover:border-blue-400/50">
    <div className="p-5 bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
      <h3 className="text-xl font-semibold text-blue-700 dark:text-blue-400">Day {plan.day}: {plan.title}</h3>
    </div>
    <div className="p-5 space-y-4">
      {plan.activities.map((activity, index) => (
        <div key={index} className="flex items-start space-x-4">
          <div className="flex-shrink-0 mt-1">
            <div className="h-8 w-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
              <span className="font-bold text-blue-600 dark:text-blue-300 text-sm">{activity.time.substring(0, 1)}</span>
            </div>
          </div>
          <div className="flex-grow">
            <p className="font-semibold text-gray-800 dark:text-gray-200">{activity.description}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                <span className="font-medium text-yellow-600 dark:text-yellow-400">Budget Tip:</span> {activity.budgetTip}
            </p>
             {activity.isFree && (
                 <span className="inline-block bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs font-medium mt-2 px-2.5 py-0.5 rounded-full">
                    Free Activity
                 </span>
            )}
          </div>
        </div>
      ))}
    </div>
  </div>
);

const ItineraryDisplay: React.FC<ItineraryDisplayProps> = ({ itinerary }) => {
  const hasCoordinates = itinerary.dailyPlan.some(day => day.activities.some(act => act.latitude && act.longitude));

  return (
    <div className="space-y-8 animate-fade-in">
      <header className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{itinerary.tripTitle}</h2>
        <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">A {itinerary.duration}-day student adventure in {itinerary.destination}</p>
      </header>
      
      <div className="bg-yellow-50 dark:bg-yellow-900/40 border-l-4 border-yellow-400 dark:border-yellow-500 text-yellow-800 dark:text-yellow-200 p-4 rounded-r-lg">
        <h4 className="font-bold">Budget Summary</h4>
        <p>{itinerary.budgetSummary}</p>
      </div>

      {hasCoordinates && (
        <div className="space-y-4">
            <h3 className="text-2xl font-bold text-center text-gray-800 dark:text-gray-200">Trip Overview Map</h3>
            <div className="rounded-xl overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
                <MapDisplay dailyPlan={itinerary.dailyPlan} />
            </div>
        </div>
      )}
      
      <div className="space-y-6">
        {itinerary.dailyPlan.map(dayPlan => (
          <DayCard key={dayPlan.day} plan={dayPlan} />
        ))}
      </div>
    </div>
  );
};

export default ItineraryDisplay;