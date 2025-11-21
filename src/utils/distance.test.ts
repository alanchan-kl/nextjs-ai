/**
 * Unit tests for distance calculation utilities
 */

import { calculateDistance, formatDistance, isWithinRadius } from '../distance';
import { GeolocationCoordinates } from '@/types/location';

describe('calculateDistance', () => {
  it('should calculate distance between two coordinates using Haversine formula', () => {
    const coord1: GeolocationCoordinates = {
      latitude: 37.7749, // San Francisco
      longitude: -122.4194,
    };
    const coord2: GeolocationCoordinates = {
      latitude: 34.0522, // Los Angeles
      longitude: -118.2437,
    };

    const distance = calculateDistance(coord1, coord2);
    
    // Distance between SF and LA is approximately 559 km
    expect(distance).toBeGreaterThan(550);
    expect(distance).toBeLessThan(570);
  });

  it('should return 0 for identical coordinates', () => {
    const coord: GeolocationCoordinates = {
      latitude: 37.7749,
      longitude: -122.4194,
    };

    const distance = calculateDistance(coord, coord);
    expect(distance).toBe(0);
  });

  it('should calculate correct distance for nearby locations', () => {
    const coord1: GeolocationCoordinates = {
      latitude: 37.7749,
      longitude: -122.4194,
    };
    const coord2: GeolocationCoordinates = {
      latitude: 37.7694, // Golden Gate Park (about 0.6 km away)
      longitude: -122.4862,
    };

    const distance = calculateDistance(coord1, coord2);
    
    // Should be less than 10 km
    expect(distance).toBeGreaterThan(0);
    expect(distance).toBeLessThan(10);
  });

  it('should handle coordinates across the equator', () => {
    const coord1: GeolocationCoordinates = {
      latitude: 10,
      longitude: 0,
    };
    const coord2: GeolocationCoordinates = {
      latitude: -10,
      longitude: 0,
    };

    const distance = calculateDistance(coord1, coord2);
    
    // Should be approximately 2222 km (20 degrees of latitude)
    expect(distance).toBeGreaterThan(2200);
    expect(distance).toBeLessThan(2250);
  });

  it('should handle coordinates across the prime meridian', () => {
    const coord1: GeolocationCoordinates = {
      latitude: 51.5074, // London
      longitude: -0.1278,
    };
    const coord2: GeolocationCoordinates = {
      latitude: 48.8566, // Paris
      longitude: 2.3522,
    };

    const distance = calculateDistance(coord1, coord2);
    
    // Distance between London and Paris is approximately 343 km
    expect(distance).toBeGreaterThan(330);
    expect(distance).toBeLessThan(360);
  });
});

describe('formatDistance', () => {
  it('should format distance with one decimal place', () => {
    expect(formatDistance(5.456)).toBe('5.5 km');
    expect(formatDistance(10.123)).toBe('10.1 km');
    expect(formatDistance(0.5)).toBe('0.5 km');
  });

  it('should handle very small distances', () => {
    expect(formatDistance(0.05)).toBe('Less than 0.1 km');
    expect(formatDistance(0.01)).toBe('Less than 0.1 km');
    expect(formatDistance(0)).toBe('Less than 0.1 km');
  });

  it('should format large distances correctly', () => {
    expect(formatDistance(100.5)).toBe('100.5 km');
    expect(formatDistance(999.9)).toBe('999.9 km');
  });

  it('should round correctly', () => {
    expect(formatDistance(5.45)).toBe('5.5 km');
    expect(formatDistance(5.44)).toBe('5.4 km');
    expect(formatDistance(5.46)).toBe('5.5 km');
  });
});

describe('isWithinRadius', () => {
  const centerCoord: GeolocationCoordinates = {
    latitude: 37.7749,
    longitude: -122.4194,
  };

  it('should return true when location is within radius', () => {
    const nearbyCoord: GeolocationCoordinates = {
      latitude: 37.7694,
      longitude: -122.4862,
    };

    expect(isWithinRadius(centerCoord, nearbyCoord, 10)).toBe(true);
    expect(isWithinRadius(centerCoord, nearbyCoord, 5)).toBe(true);
  });

  it('should return false when location is outside radius', () => {
    const farCoord: GeolocationCoordinates = {
      latitude: 34.0522, // Los Angeles
      longitude: -118.2437,
    };

    expect(isWithinRadius(centerCoord, farCoord, 10)).toBe(false);
    expect(isWithinRadius(centerCoord, farCoord, 100)).toBe(false);
  });

  it('should return true for identical coordinates regardless of radius', () => {
    expect(isWithinRadius(centerCoord, centerCoord, 1)).toBe(true);
    expect(isWithinRadius(centerCoord, centerCoord, 0.1)).toBe(true);
  });

  it('should handle edge cases at the boundary', () => {
    // Create a coordinate that is exactly at the radius distance
    // This is an approximation for testing purposes
    const boundaryCoord: GeolocationCoordinates = {
      latitude: 37.8649, // Approximately 10km north
      longitude: -122.4194,
    };

    const distance = calculateDistance(centerCoord, boundaryCoord);
    expect(isWithinRadius(centerCoord, boundaryCoord, distance + 1)).toBe(true);
    expect(isWithinRadius(centerCoord, boundaryCoord, distance - 1)).toBe(false);
  });
});
