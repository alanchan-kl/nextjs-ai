/**
 * EventCard Component
 * Displays individual event information in a card format
 */

'use client';

import { SportEvent } from '@/types/event';
import { formatDistance } from '@/utils/distance';

interface EventCardProps {
  event: SportEvent;
  distance?: number;
  onClick?: (eventId: string) => void;
}

const sportIcons: Record<string, string> = {
  soccer: '⚽',
  basketball: '🏀',
  tennis: '🎾',
  volleyball: '🏐',
  badminton: '🏸',
  running: '🏃',
  cycling: '🚴',
  swimming: '🏊',
  other: '🏅',
};

export function EventCard({ event, distance, onClick }: EventCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  };

  const getParticipantStatus = () => {
    const spotsLeft = event.maxParticipants - event.participantCount;
    if (spotsLeft === 0) {
      return { text: 'Full', color: 'text-[#EF4444]' };
    } else if (spotsLeft <= 2) {
      return { text: `${spotsLeft} spots left`, color: 'text-[#F59E0B]' };
    } else {
      return { text: `${spotsLeft} spots available`, color: 'text-[#10B981]' };
    }
  };

  const participantStatus = getParticipantStatus();

  const handleClick = () => {
    if (onClick) {
      onClick(event.id);
    }
  };

  return (
    <div
      data-testid="event-card"
      className="w-full rounded-xl border border-[#E5E7EB] bg-[#FFFFFF] p-6 shadow-sm transition-all duration-200 hover:border-[#D1D5DB] hover:shadow-md cursor-pointer"
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`${event.title} - ${event.sportType} event`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl" aria-hidden="true">
            {sportIcons[event.sportType] || sportIcons.other}
          </span>
          <div>
            <h3
              data-testid="event-title"
              className="text-lg font-semibold text-[#171717] leading-6"
            >
              {event.title}
            </h3>
            <span
              data-testid="event-sport"
              className="text-xs font-medium text-[#737373] uppercase tracking-wide"
            >
              {event.sportType}
            </span>
          </div>
        </div>
        {distance !== undefined && (
          <span
            data-testid="event-distance"
            className="text-sm font-medium text-[#2563EB] whitespace-nowrap"
          >
            {formatDistance(distance)}
          </span>
        )}
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-[#737373]">
          <span aria-hidden="true">📅</span>
          <span data-testid="event-date">
            {formatDate(event.date)} • {event.startTime} - {event.endTime}
          </span>
        </div>

        <div className="flex items-center gap-2 text-sm text-[#737373]">
          <span aria-hidden="true">📍</span>
          <span data-testid="event-location" className="truncate">
            {event.location.name}, {event.location.city}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-[#E5E7EB]">
        <div className="flex items-center gap-2">
          <span className="text-sm text-[#737373]">
            <span data-testid="event-participants">
              {event.participantCount}/{event.maxParticipants}
            </span>
          </span>
          <span className={`text-xs font-medium ${participantStatus.color}`}>
            {participantStatus.text}
          </span>
        </div>

        {event.cost > 0 ? (
          <span className="text-sm font-semibold text-[#171717]">
            ${event.cost}
          </span>
        ) : (
          <span className="text-sm font-medium text-[#10B981]">Free</span>
        )}
      </div>

      {event.skillLevel && (
        <div className="mt-3 pt-3 border-t border-[#E5E7EB]">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-[#F3F4F6] text-[#171717]">
            {event.skillLevel.charAt(0).toUpperCase() + event.skillLevel.slice(1)} level
          </span>
        </div>
      )}
    </div>
  );
}
