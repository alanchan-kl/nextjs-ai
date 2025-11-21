/**
 * useGeolocation Hook
 * Manages browser geolocation state and permissions
 */

'use client';

import { useState, useEffect, useCallback } from 'react';
import { GeolocationState, GeolocationError, PermissionState } from '@/types/location';

export function useGeolocation() {
  const [state, setState] = useState<GeolocationState>({
    coordinates: null,
    error: null,
    isLoading: false,
    permissionState: null,
  });

  const handleSuccess = useCallback((position: GeolocationPosition) => {
    setState({
      coordinates: {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy,
      },
      error: null,
      isLoading: false,
      permissionState: 'granted',
    });
  }, []);

  const handleError = useCallback((error: GeolocationPositionError) => {
    let errorType: GeolocationError;
    
    switch (error.code) {
      case error.PERMISSION_DENIED:
        errorType = 'permission_denied';
        break;
      case error.POSITION_UNAVAILABLE:
        errorType = 'position_unavailable';
        break;
      case error.TIMEOUT:
        errorType = 'timeout';
        break;
      default:
        errorType = 'not_supported';
    }

    setState((prev) => ({
      ...prev,
      error: errorType,
      isLoading: false,
      permissionState: errorType === 'permission_denied' ? 'denied' : prev.permissionState,
    }));
  }, []);

  const requestLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setState((prev) => ({
        ...prev,
        error: 'not_supported',
        isLoading: false,
        permissionState: 'denied',
      }));
      return;
    }

    setState((prev) => ({
      ...prev,
      isLoading: true,
      error: null,
    }));

    navigator.geolocation.getCurrentPosition(handleSuccess, handleError, {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0,
    });
  }, [handleSuccess, handleError]);

  // Check permission state on mount
  useEffect(() => {
    if (typeof navigator !== 'undefined' && 'permissions' in navigator) {
      navigator.permissions.query({ name: 'geolocation' as PermissionName }).then((result) => {
        setState((prev) => ({
          ...prev,
          permissionState: result.state as PermissionState,
        }));

        // If already granted, get position automatically
        if (result.state === 'granted') {
          requestLocation();
        }
      }).catch(() => {
        // Permissions API not supported, state remains null
      });
    }
  }, [requestLocation]);

  return {
    ...state,
    requestLocation,
  };
}
