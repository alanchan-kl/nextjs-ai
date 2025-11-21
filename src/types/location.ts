/**
 * Location Types and Interfaces
 * Defines data structures for geolocation functionality
 */

export interface GeolocationCoordinates {
  latitude: number;
  longitude: number;
  accuracy?: number;
}

export interface GeolocationState {
  coordinates: GeolocationCoordinates | null;
  error: GeolocationError | null;
  isLoading: boolean;
  permissionState: PermissionState | null;
}

export type GeolocationError = 
  | 'permission_denied'
  | 'position_unavailable'
  | 'timeout'
  | 'not_supported';

export type PermissionState = 'granted' | 'denied' | 'prompt';
