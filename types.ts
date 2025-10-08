export interface TripFormData {
  destination: string;
  duration: number;
  budget: number;
  interests: string[];
}

export interface Activity {
  time: string;
  description: string;
  budgetTip: string;
  isFree: boolean;
  locationName: string;
  latitude: number;
  longitude: number;
}

export interface DailyPlan {
  day: number;
  title: string;
  activities: Activity[];
}

export interface Itinerary {
  tripTitle: string;
  destination: string;
  duration: number;
  budgetSummary: string;
  dailyPlan: DailyPlan[];
}