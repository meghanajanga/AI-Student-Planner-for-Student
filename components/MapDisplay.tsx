import React, { useEffect, useRef } from 'react';
import type { DailyPlan } from '../types';

// Use a global L from the script tag in index.html
declare var L: any;

interface MapDisplayProps {
  dailyPlan: DailyPlan[];
}

const dayColors = [
    '#4A90E2', // Blue
    '#50E3C2', // Teal
    '#F5A623', // Orange
    '#BD10E0', // Purple
    '#9013FE', // Violet
    '#D0021B', // Red
    '#417505', // Green
];

const MapDisplay: React.FC<MapDisplayProps> = ({ dailyPlan }) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return; // Initialize map only once

    const firstActivity = dailyPlan?.[0]?.activities?.[0];
    if (!firstActivity || !firstActivity.latitude || !firstActivity.longitude) return;

    const initialCenter: [number, number] = [firstActivity.latitude, firstActivity.longitude];
    
    mapRef.current = L.map(mapContainerRef.current).setView(initialCenter, 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(mapRef.current);

    const allMarkers: any[] = [];

    dailyPlan.forEach((plan, dayIndex) => {
        const color = dayColors[dayIndex % dayColors.length];
        plan.activities.forEach(activity => {
            if (activity.latitude && activity.longitude) {
                const iconHtml = `<div style="background-color: ${color};" class="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold shadow-lg border-2 border-white">${plan.day}</div>`;
                const customIcon = L.divIcon({
                    html: iconHtml,
                    className: 'custom-map-icon', // an empty class name is needed
                    iconSize: [32, 32],
                    iconAnchor: [16, 16],
                    popupAnchor: [0, -16]
                });

                const marker = L.marker([activity.latitude, activity.longitude], {icon: customIcon})
                    .addTo(mapRef.current)
                    .bindPopup(`<b>${activity.locationName}</b><br>${activity.description}`);
                allMarkers.push(marker);
            }
        });
    });

    if (allMarkers.length > 0) {
        const group = L.featureGroup(allMarkers);
        mapRef.current.fitBounds(group.getBounds().pad(0.2));
    }

    // Cleanup on unmount
    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [dailyPlan]);


  return <div ref={mapContainerRef} className="w-full h-[400px] md:h-[500px]" aria-label="Map of itinerary locations"></div>;
};

export default MapDisplay;
