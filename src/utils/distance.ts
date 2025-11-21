/**
 * Distance Calculation Utilities
 * Provides functions for calculating distances between coordinates
 */

import { GeolocationCoordinates } from '@/types/location';

/**
 * Calculate distance between two coordinates using the Haversine formula
 * @param coord1 First coordinate point
 * @param coord2 Second coordinate point
 * @returns Distance in kilometers
 */
export function calculateDistance(
  coord1: GeolocationCoordinates,
  coord2: GeolocationCoordinates
): number {
  const R = 6371; // Earth's radius in kilometers
  
  const lat1Rad = toRadians(coord1.latitude);
  const lat2Rad = toRadians(coord2.latitude);
  const deltaLatRad = toRadians(coord2.latitude - coord1.latitude);
  const deltaLonRad = toRadians(coord2.longitude - coord1.longitude);
  
  const a = 
    Math.sin(deltaLatRad / 2) * Math.sin(deltaLatRad / 2) +
    Math.cos(lat1Rad) * Math.cos(lat2Rad) *
    Math.sin(deltaLonRad / 2) * Math.sin(deltaLonRad / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  
  const distance = R * c;
  
  return distance;
}

/**
 * Convert degrees to radians
 * @param degrees Angle in degrees
 * @returns Angle in radians
 */
function toRadians(degrees: number): number {
  return degrees * (Math.PI / 180);
}

/**
 * Format distance for display
 * @param distanceKm Distance in kilometers
 * @returns Formatted string (e.g., "2.5 km" or "0.8 km")
 */
export function formatDistance(distanceKm: number): string {
  if (distanceKm < 0.1) {
    return 'Less than 0.1 km';
  }
  
  return `${distanceKm.toFixed(1)} km`;
}

/**
 * Check if a location is within a given radius
 * @param userCoords User's coordinates
 * @param targetCoords Target location coordinates
 * @param radiusKm Search radius in kilometers
 * @returns True if location is within radius
 */
export function isWithinRadius(
  userCoords: GeolocationCoordinates,
  targetCoords: GeolocationCoordinates,
  radiusKm: number
): boolean {
  const distance = calculateDistance(userCoords, targetCoords);
  return distance <= radiusKm;
}
