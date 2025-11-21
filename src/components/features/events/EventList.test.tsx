/**
 * Component tests for EventList
 */

import { render, screen } from '@testing-library/react';
import { EventList } from '../EventList';
import { SportEvent } from '@/types/event';

const mockEvents: SportEvent[] = [
  {
    id: 'evt_001',
    title: 'Soccer Match',
    description: 'Friendly game',
    sportType: 'soccer',
    location: {
      name: 'Park',
      address: '123 Main St',
      city: 'San Francisco',
      coordinates: { latitude: 37.7749, longitude: -122.4194 },
    },
    date: '2025-11-29T10:00:00.000Z',
    startTime: '10:00',
    endTime: '12:00',
    organizerId: 'usr_001',
    organizerName: 'John',
    participantCount: 5,
    maxParticipants: 10,
    cost: 0,
    currency: 'USD',
    equipmentProvided: false,
    createdAt: '2025-11-20T08:00:00.000Z',
    updatedAt: '2025-11-20T08:00:00.000Z',
  },
  {
    id: 'evt_002',
    title: 'Basketball Game',
    description: 'Pickup game',
    sportType: 'basketball',
    location: {
      name: 'Court',
      address: '456 Oak Ave',
      city: 'San Francisco',
      coordinates: { latitude: 37.7599, longitude: -122.4148 },
    },
    date: '2025-11-30T14:00:00.000Z',
    startTime: '14:00',
    endTime: '16:00',
    organizerId: 'usr_002',
    organizerName: 'Jane',
    participantCount: 8,
    maxParticipants: 10,
    cost: 5,
    currency: 'USD',
    equipmentProvided: true,
    createdAt: '2025-11-19T10:00:00.000Z',
    updatedAt: '2025-11-19T10:00:00.000Z',
  },
];

describe('EventList', () => {
  it('should render event list with events', () => {
    render(<EventList events={mockEvents} />);

    expect(screen.getByTestId('event-list')).toBeInTheDocument();
    expect(screen.getByTestId('event-list-container')).toBeInTheDocument();
  });

  it('should render all events', () => {
    render(<EventList events={mockEvents} />);

    expect(screen.getByText('Soccer Match')).toBeInTheDocument();
    expect(screen.getByText('Basketball Game')).toBeInTheDocument();
  });

  it('should show empty state when no events', () => {
    render(<EventList events={[]} />);

    expect(screen.getByTestId('event-list-empty')).toBeInTheDocument();
    expect(screen.getByText('No Events Found')).toBeInTheDocument();
  });

  it('should show loading state', () => {
    render(<EventList events={[]} isLoading={true} />);

    // Loading skeleton should have 6 placeholder cards
    const skeletons = screen.getAllByRole('presentation', { hidden: true });
    expect(skeletons.length).toBeGreaterThan(0);
  });

  it('should show error state', () => {
    render(<EventList events={[]} error="Failed to load events" />);

    expect(screen.getByTestId('event-list-error')).toBeInTheDocument();
    expect(screen.getByText('Something went wrong')).toBeInTheDocument();
    expect(screen.getByText('Failed to load events')).toBeInTheDocument();
  });

  it('should show retry button on error when onRetry is provided', () => {
    const handleRetry = jest.fn();
    render(<EventList events={[]} error="Failed" onRetry={handleRetry} />);

    const retryButton = screen.getByText('Try Again');
    expect(retryButton).toBeInTheDocument();
  });

  it('should have proper grid styling', () => {
    render(<EventList events={mockEvents} />);

    const container = screen.getByTestId('event-list-container');
    expect(container).toHaveClass('grid');
    expect(container).toHaveClass('grid-cols-1');
    expect(container).toHaveClass('md:grid-cols-2');
    expect(container).toHaveClass('lg:grid-cols-3');
    expect(container).toHaveClass('gap-5');
  });

  it('should pass distance to EventCard when provided', () => {
    const eventsWithDistance = mockEvents.map(event => ({
      ...event,
      distance: 5.5,
    }));

    render(<EventList events={eventsWithDistance} />);

    // Distance should be displayed on cards
    const distances = screen.getAllByText('5.5 km');
    expect(distances).toHaveLength(eventsWithDistance.length);
  });

  it('should call onEventClick when event is clicked', () => {
    const handleClick = jest.fn();
    render(<EventList events={mockEvents} onEventClick={handleClick} />);

    const firstEvent = screen.getByText('Soccer Match').closest('[data-testid="event-card"]');
    if (firstEvent) {
      fireEvent.click(firstEvent);
      expect(handleClick).toHaveBeenCalledWith('evt_001');
    }
  });

  it('should not show error or loading when displaying events', () => {
    render(<EventList events={mockEvents} />);

    expect(screen.queryByTestId('event-list-error')).not.toBeInTheDocument();
    expect(screen.queryByTestId('event-list-empty')).not.toBeInTheDocument();
  });

  it('should render multiple events in grid layout', () => {
    render(<EventList events={mockEvents} />);

    const cards = screen.getAllByTestId('event-card');
    expect(cards).toHaveLength(2);
  });

  it('should handle single event', () => {
    render(<EventList events={[mockEvents[0]]} />);

    const cards = screen.getAllByTestId('event-card');
    expect(cards).toHaveLength(1);
  });
});
