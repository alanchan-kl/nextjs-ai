/**
 * useEvents Hook
 * Manages event data fetching and filtering
 */

'use client';

import { useState, useEffect, useMemo } from 'react';
import { SportEvent, SportType } from '@/types/event';
import { GeolocationCoordinates } from '@/types/location';
import { calculateDistance, isWithinRadius } from '@/utils/distance';
import { mockEvents } from '@/mocks/events';

interface UseEventsOptions {
  userLocation?: GeolocationCoordinates | null;
  radiusKm?: number;
  sportType?: SportType;
}

interface EventWithDistance extends SportEvent {
  distance?: number;
}

export function useEvents(options: UseEventsOptions = {}) {
  const { userLocation, radiusKm = 10, sportType } = options;
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // In Phase 1, we use mock data
  // In Phase 2, this will be replaced with actual API calls
  const events = useMemo(() => {
    setIsLoading(true);
    setError(null);

    try {
      let filteredEvents: EventWithDistance[] = [...mockEvents];

      // Calculate distances if user location is available
      if (userLocation) {
        filteredEvents = filteredEvents.map((event) => ({
          ...event,
          distance: calculateDistance(userLocation, event.location.coordinates),
        }));

        // Filter by radius
        filteredEvents = filteredEvents.filter((event) =>
          event.distance !== undefined && event.distance <= radiusKm
        );

        // Sort by distance (closest first)
        filteredEvents.sort((a, b) => (a.distance || 0) - (b.distance || 0));
      }

      // Filter by sport type
      if (sportType) {
        filteredEvents = filteredEvents.filter((event) => event.sportType === sportType);
      }

      setIsLoading(false);
      return filteredEvents;
    } catch (err) {
      setError('Failed to load events');
      setIsLoading(false);
      return [];
    }
  }, [userLocation, radiusKm, sportType]);

  return {
    events,
    isLoading,
    error,
  };
}
