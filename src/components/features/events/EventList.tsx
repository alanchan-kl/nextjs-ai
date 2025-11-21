/**
 * EventList Component
 * Displays a grid of event cards with responsive layout
 */

'use client';

import { SportEvent } from '@/types/event';
import { GeolocationCoordinates } from '@/types/location';
import { EventCard } from './EventCard';
import { EmptyState } from './EmptyState';

interface EventWithDistance extends SportEvent {
  distance?: number;
}

interface EventListProps {
  events: EventWithDistance[];
  isLoading?: boolean;
  error?: string | null;
  onEventClick?: (eventId: string) => void;
  onRetry?: () => void;
}

export function EventList({
  events,
  isLoading = false,
  error = null,
  onEventClick,
  onRetry,
}: EventListProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {[...Array(6)].map((_, index) => (
          <div
            key={index}
            className="w-full h-64 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div data-testid="event-list-error">
        <EmptyState
          message="Something went wrong"
          description={error}
          action={
            onRetry
              ? {
                  label: 'Try Again',
                  onClick: onRetry,
                }
              : undefined
          }
        />
      </div>
    );
  }

  if (events.length === 0) {
    return (
      <div data-testid="event-list-empty">
        <EmptyState
          message="No Events Found"
          description="We couldn't find any events in your area. Try adjusting your search radius or check back later for new events."
        />
      </div>
    );
  }

  return (
    <div data-testid="event-list" className="w-full">
      <div
        data-testid="event-list-container"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        {events.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            distance={event.distance}
            onClick={onEventClick}
          />
        ))}
      </div>
    </div>
  );
}
