/**
 * Events Discovery Page
 * Main page for discovering nearby sports events
 */

'use client';

import { useState, useCallback } from 'react';
import { useGeolocation } from '@/hooks/useGeolocation';
import { useEvents } from '@/hooks/useEvents';
import { LocationPermissionPrompt } from '@/components/features/events/LocationPermissionPrompt';
import { RadiusSelector } from '@/components/features/events/RadiusSelector';
import { EventList } from '@/components/features/events/EventList';
import { GeolocationCoordinates } from '@/types/location';

const RADIUS_OPTIONS = [1, 5, 10, 25, 50];
const DEFAULT_RADIUS = 10;

export default function EventsPage() {
  const [selectedRadius, setSelectedRadius] = useState(DEFAULT_RADIUS);
  const [showLocationPrompt, setShowLocationPrompt] = useState(true);
  const [manuallySkipped, setManuallySkipped] = useState(false);

  const {
    coordinates,
    error: locationError,
    isLoading: locationLoading,
    permissionState,
    requestLocation,
  } = useGeolocation();

  const {
    events,
    isLoading: eventsLoading,
    error: eventsError,
  } = useEvents({
    userLocation: coordinates,
    radiusKm: selectedRadius,
  });

  const handlePermissionGranted = useCallback((coords: GeolocationCoordinates) => {
    setShowLocationPrompt(false);
  }, []);

  const handlePermissionDenied = useCallback(() => {
    setShowLocationPrompt(false);
    setManuallySkipped(true);
  }, []);

  const handleSkip = useCallback(() => {
    setShowLocationPrompt(false);
    setManuallySkipped(true);
  }, []);

  const handleEventClick = useCallback((eventId: string) => {
    // In future: navigate to event details page
    console.log('Event clicked:', eventId);
  }, []);

  const shouldShowLocationPrompt =
    showLocationPrompt &&
    !coordinates &&
    !manuallySkipped &&
    permissionState !== 'denied';

  return (
    <div data-testid="events-page" className="min-h-screen bg-[#F9FAFB]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-8 lg:pt-16 pb-12">
        {/* Header Section */}
        <header data-testid="events-header" className="mb-8">
          <h1 className="text-4xl font-bold text-[#171717] leading-tight mb-2">
            Discover Nearby Events
          </h1>
          <p className="text-lg text-[#737373] leading-relaxed">
            Find and join sports events happening near you
          </p>
        </header>

        {/* Location Permission Prompt */}
        {shouldShowLocationPrompt && (
          <div className="mb-8">
            <LocationPermissionPrompt
              onPermissionGranted={handlePermissionGranted}
              onPermissionDenied={handlePermissionDenied}
              onSkip={handleSkip}
              isLoading={locationLoading}
            />
          </div>
        )}

        {/* Controls Section */}
        {!shouldShowLocationPrompt && (
          <div data-testid="events-controls" className="mb-8">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-end">
              <div className="w-full sm:w-64">
                <RadiusSelector
                  value={selectedRadius}
                  onChange={setSelectedRadius}
                  options={RADIUS_OPTIONS}
                />
              </div>

              {!coordinates && (
                <button
                  onClick={requestLocation}
                  className="inline-flex items-center px-4 py-2.5 rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] text-[#171717] text-sm font-medium hover:bg-[#F3F4F6] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:ring-opacity-50"
                >
                  <span className="mr-2">📍</span>
                  Enable Location
                </button>
              )}

              {coordinates && (
                <div className="text-sm text-[#10B981] flex items-center gap-2">
                  <span>✓</span>
                  <span>Location enabled</span>
                </div>
              )}
            </div>

            {locationError && (
              <div className="mt-4 p-4 rounded-lg bg-[#FEF2F2] border border-[#FEE2E2]">
                <p className="text-sm text-[#DC2626]">
                  Unable to access your location. Showing all events.
                </p>
              </div>
            )}
          </div>
        )}

        {/* Events Section */}
        <section data-testid="events-content" className="mt-8">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-[#171717]">
              {coordinates
                ? `Events within ${selectedRadius} km`
                : 'All Events'}
            </h2>
            {!eventsLoading && !eventsError && (
              <p className="text-sm text-[#737373] mt-1">
                {events.length} {events.length === 1 ? 'event' : 'events'} found
              </p>
            )}
          </div>

          <EventList
            events={events}
            isLoading={eventsLoading}
            error={eventsError}
            onEventClick={handleEventClick}
          />
        </section>
      </div>
    </div>
  );
}
