/**
 * Location Utilities
 * Provides validation and formatting functions for location data
 */

import { GeolocationCoordinates } from '@/types/location';

/**
 * Validate latitude value
 * @param lat Latitude value
 * @returns True if valid
 */
export function isValidLatitude(lat: number): boolean {
  return typeof lat === 'number' && lat >= -90 && lat <= 90;
}

/**
 * Validate longitude value
 * @param lng Longitude value
 * @returns True if valid
 */
export function isValidLongitude(lng: number): boolean {
  return typeof lng === 'number' && lng >= -180 && lng <= 180;
}

/**
 * Validate coordinates object
 * @param coords Coordinates to validate
 * @returns True if valid
 */
export function isValidCoordinates(coords: GeolocationCoordinates): boolean {
  return (
    coords !== null &&
    typeof coords === 'object' &&
    isValidLatitude(coords.latitude) &&
    isValidLongitude(coords.longitude)
  );
}

/**
 * Format coordinates for display
 * @param coords Coordinates to format
 * @returns Formatted string (e.g., "37.7749° N, 122.4194° W")
 */
export function formatCoordinates(coords: GeolocationCoordinates): string {
  const lat = Math.abs(coords.latitude).toFixed(4);
  const lng = Math.abs(coords.longitude).toFixed(4);
  const latDir = coords.latitude >= 0 ? 'N' : 'S';
  const lngDir = coords.longitude >= 0 ? 'E' : 'W';
  
  return `${lat}° ${latDir}, ${lng}° ${lngDir}`;
}
