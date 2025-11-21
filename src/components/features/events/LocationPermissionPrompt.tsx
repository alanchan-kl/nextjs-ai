/**
 * LocationPermissionPrompt Component
 * Prompts user for location access and handles permission states
 */

'use client';

import { GeolocationCoordinates } from '@/types/location';

interface LocationPermissionPromptProps {
  onPermissionGranted: (coords: GeolocationCoordinates) => void;
  onPermissionDenied: () => void;
  onSkip: () => void;
  isLoading?: boolean;
}

export function LocationPermissionPrompt({
  onPermissionGranted,
  onPermissionDenied,
  onSkip,
  isLoading = false,
}: LocationPermissionPromptProps) {
  const handleEnableLocation = () => {
    if (!navigator.geolocation) {
      onPermissionDenied();
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        onPermissionGranted({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
        });
      },
      () => {
        onPermissionDenied();
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  return (
    <div
      data-testid="location-prompt"
      className="max-w-[480px] mx-auto rounded-2xl bg-[#FFFFFF] p-8 shadow-xl border border-[#E5E7EB]"
    >
      <div className="text-center mb-6">
        <div className="text-5xl mb-4" aria-hidden="true">
          📍
        </div>
        <h2
          data-testid="location-prompt-title"
          className="text-2xl font-semibold text-[#171717] mb-2"
        >
          Enable Location Services
        </h2>
        <p className="text-base text-[#737373] leading-6">
          To show you nearby sports events, we need access to your location. Your
          location is only used to find events near you and is never stored or shared.
        </p>
      </div>

      <div className="space-y-3">
        <button
          data-testid="location-prompt-button"
          onClick={handleEnableLocation}
          disabled={isLoading}
          className="w-full h-12 rounded-lg bg-[#2563EB] text-white font-medium text-base hover:bg-[#1D4ED8] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Requesting location...' : 'Enable Location'}
        </button>

        <button
          data-testid="location-prompt-skip"
          onClick={onSkip}
          disabled={isLoading}
          className="w-full h-12 rounded-lg bg-transparent text-[#737373] font-medium text-base hover:bg-[#F3F4F6] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#E5E7EB]"
        >
          Browse Without Location
        </button>
      </div>

      <p className="text-xs text-[#A3A3A3] text-center mt-6">
        You can change your location preferences at any time in your browser settings.
      </p>
    </div>
  );
}
