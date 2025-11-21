/**
 * Unit tests for location validation and formatting utilities
 */

import {
  isValidLatitude,
  isValidLongitude,
  isValidCoordinates,
  formatCoordinates,
} from '../location';
import { GeolocationCoordinates } from '@/types/location';

describe('isValidLatitude', () => {
  it('should return true for valid latitude values', () => {
    expect(isValidLatitude(0)).toBe(true);
    expect(isValidLatitude(45)).toBe(true);
    expect(isValidLatitude(-45)).toBe(true);
    expect(isValidLatitude(90)).toBe(true);
    expect(isValidLatitude(-90)).toBe(true);
    expect(isValidLatitude(37.7749)).toBe(true);
  });

  it('should return false for invalid latitude values', () => {
    expect(isValidLatitude(91)).toBe(false);
    expect(isValidLatitude(-91)).toBe(false);
    expect(isValidLatitude(180)).toBe(false);
    expect(isValidLatitude(-180)).toBe(false);
  });

  it('should return false for non-number values', () => {
    expect(isValidLatitude(NaN)).toBe(false);
    expect(isValidLatitude(Infinity)).toBe(false);
    expect(isValidLatitude(-Infinity)).toBe(false);
  });
});

describe('isValidLongitude', () => {
  it('should return true for valid longitude values', () => {
    expect(isValidLongitude(0)).toBe(true);
    expect(isValidLongitude(90)).toBe(true);
    expect(isValidLongitude(-90)).toBe(true);
    expect(isValidLongitude(180)).toBe(true);
    expect(isValidLongitude(-180)).toBe(true);
    expect(isValidLongitude(-122.4194)).toBe(true);
  });

  it('should return false for invalid longitude values', () => {
    expect(isValidLongitude(181)).toBe(false);
    expect(isValidLongitude(-181)).toBe(false);
    expect(isValidLongitude(360)).toBe(false);
    expect(isValidLongitude(-360)).toBe(false);
  });

  it('should return false for non-number values', () => {
    expect(isValidLongitude(NaN)).toBe(false);
    expect(isValidLongitude(Infinity)).toBe(false);
    expect(isValidLongitude(-Infinity)).toBe(false);
  });
});

describe('isValidCoordinates', () => {
  it('should return true for valid coordinates', () => {
    const validCoords: GeolocationCoordinates = {
      latitude: 37.7749,
      longitude: -122.4194,
    };
    expect(isValidCoordinates(validCoords)).toBe(true);
  });

  it('should return true for edge case coordinates', () => {
    expect(isValidCoordinates({ latitude: 0, longitude: 0 })).toBe(true);
    expect(isValidCoordinates({ latitude: 90, longitude: 180 })).toBe(true);
    expect(isValidCoordinates({ latitude: -90, longitude: -180 })).toBe(true);
  });

  it('should return false for invalid latitude', () => {
    expect(isValidCoordinates({ latitude: 91, longitude: 0 })).toBe(false);
    expect(isValidCoordinates({ latitude: -91, longitude: 0 })).toBe(false);
  });

  it('should return false for invalid longitude', () => {
    expect(isValidCoordinates({ latitude: 0, longitude: 181 })).toBe(false);
    expect(isValidCoordinates({ latitude: 0, longitude: -181 })).toBe(false);
  });

  it('should return false for null or undefined', () => {
    expect(isValidCoordinates(null as any)).toBe(false);
    expect(isValidCoordinates(undefined as any)).toBe(false);
  });

  it('should return false for invalid object structure', () => {
    expect(isValidCoordinates({} as any)).toBe(false);
    expect(isValidCoordinates({ latitude: 37.7749 } as any)).toBe(false);
    expect(isValidCoordinates({ longitude: -122.4194 } as any)).toBe(false);
  });

  it('should handle optional accuracy property', () => {
    const coordsWithAccuracy: GeolocationCoordinates = {
      latitude: 37.7749,
      longitude: -122.4194,
      accuracy: 10,
    };
    expect(isValidCoordinates(coordsWithAccuracy)).toBe(true);
  });
});

describe('formatCoordinates', () => {
  it('should format coordinates with cardinal directions', () => {
    expect(formatCoordinates({ latitude: 37.7749, longitude: -122.4194 }))
      .toBe('37.7749° N, 122.4194° W');
    
    expect(formatCoordinates({ latitude: -33.8688, longitude: 151.2093 }))
      .toBe('33.8688° S, 151.2093° E');
  });

  it('should handle zero coordinates', () => {
    expect(formatCoordinates({ latitude: 0, longitude: 0 }))
      .toBe('0.0000° N, 0.0000° E');
  });

  it('should handle coordinates on the equator', () => {
    expect(formatCoordinates({ latitude: 0, longitude: 100 }))
      .toBe('0.0000° N, 100.0000° E');
    
    expect(formatCoordinates({ latitude: 0, longitude: -100 }))
      .toBe('0.0000° N, 100.0000° W');
  });

  it('should handle coordinates on the prime meridian', () => {
    expect(formatCoordinates({ latitude: 50, longitude: 0 }))
      .toBe('50.0000° N, 0.0000° E');
    
    expect(formatCoordinates({ latitude: -50, longitude: 0 }))
      .toBe('50.0000° S, 0.0000° E');
  });

  it('should format to 4 decimal places', () => {
    expect(formatCoordinates({ latitude: 37.77491234, longitude: -122.41945678 }))
      .toBe('37.7749° N, 122.4195° W');
  });

  it('should handle negative latitudes correctly', () => {
    expect(formatCoordinates({ latitude: -37.7749, longitude: 144.9631 }))
      .toBe('37.7749° S, 144.9631° E');
  });

  it('should handle negative longitudes correctly', () => {
    expect(formatCoordinates({ latitude: 51.5074, longitude: -0.1278 }))
      .toBe('51.5074° N, 0.1278° W');
  });

  it('should ignore accuracy property if present', () => {
    const coordsWithAccuracy: GeolocationCoordinates = {
      latitude: 37.7749,
      longitude: -122.4194,
      accuracy: 10,
    };
    expect(formatCoordinates(coordsWithAccuracy))
      .toBe('37.7749° N, 122.4194° W');
  });
});
