/**
 * Component tests for EventCard
 */

import { render, screen, fireEvent } from '@testing-library/react';
import { EventCard } from '../EventCard';
import { SportEvent } from '@/types/event';

const mockEvent: SportEvent = {
  id: 'evt_001',
  title: 'Weekend Soccer Match',
  description: 'Friendly soccer game at the park',
  sportType: 'soccer',
  location: {
    name: 'Golden Gate Park',
    address: '501 Stanyan St',
    city: 'San Francisco',
    coordinates: {
      latitude: 37.7694,
      longitude: -122.4862,
    },
  },
  date: '2025-11-29T10:00:00.000Z',
  startTime: '10:00',
  endTime: '12:00',
  organizerId: 'usr_001',
  organizerName: 'John Smith',
  participantCount: 8,
  maxParticipants: 12,
  cost: 0,
  currency: 'USD',
  skillLevel: 'all',
  equipmentProvided: false,
  createdAt: '2025-11-20T08:00:00.000Z',
  updatedAt: '2025-11-20T08:00:00.000Z',
};

describe('EventCard', () => {
  it('should render event information correctly', () => {
    render(<EventCard event={mockEvent} />);

    expect(screen.getByTestId('event-card')).toBeInTheDocument();
    expect(screen.getByTestId('event-title')).toHaveTextContent('Weekend Soccer Match');
    expect(screen.getByTestId('event-sport')).toHaveTextContent('soccer');
    expect(screen.getByTestId('event-location')).toHaveTextContent('Golden Gate Park, San Francisco');
  });

  it('should display distance when provided', () => {
    render(<EventCard event={mockEvent} distance={5.5} />);

    const distanceElement = screen.getByTestId('event-distance');
    expect(distanceElement).toBeInTheDocument();
    expect(distanceElement).toHaveTextContent('5.5 km');
  });

  it('should not display distance when not provided', () => {
    render(<EventCard event={mockEvent} />);

    expect(screen.queryByTestId('event-distance')).not.toBeInTheDocument();
  });

  it('should display participant count', () => {
    render(<EventCard event={mockEvent} />);

    const participantsElement = screen.getByTestId('event-participants');
    expect(participantsElement).toHaveTextContent('8/12');
  });

  it('should show "Free" for events with zero cost', () => {
    render(<EventCard event={mockEvent} />);

    expect(screen.getByText('Free')).toBeInTheDocument();
  });

  it('should show cost for paid events', () => {
    const paidEvent = { ...mockEvent, cost: 15 };
    render(<EventCard event={paidEvent} />);

    expect(screen.getByText('$15')).toBeInTheDocument();
  });

  it('should display skill level when provided', () => {
    render(<EventCard event={mockEvent} />);

    expect(screen.getByText(/All level/i)).toBeInTheDocument();
  });

  it('should show available spots status in green', () => {
    render(<EventCard event={mockEvent} />);

    const statusElement = screen.getByText('4 spots available');
    expect(statusElement).toHaveClass('text-[#10B981]');
  });

  it('should show limited spots status in yellow', () => {
    const limitedEvent = { ...mockEvent, participantCount: 10 };
    render(<EventCard event={limitedEvent} />);

    const statusElement = screen.getByText('2 spots left');
    expect(statusElement).toHaveClass('text-[#F59E0B]');
  });

  it('should show full status in red', () => {
    const fullEvent = { ...mockEvent, participantCount: 12 };
    render(<EventCard event={fullEvent} />);

    const statusElement = screen.getByText('Full');
    expect(statusElement).toHaveClass('text-[#EF4444]');
  });

  it('should call onClick when clicked', () => {
    const handleClick = jest.fn();
    render(<EventCard event={mockEvent} onClick={handleClick} />);

    const card = screen.getByTestId('event-card');
    fireEvent.click(card);

    expect(handleClick).toHaveBeenCalledWith('evt_001');
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('should call onClick when Enter key is pressed', () => {
    const handleClick = jest.fn();
    render(<EventCard event={mockEvent} onClick={handleClick} />);

    const card = screen.getByTestId('event-card');
    fireEvent.keyDown(card, { key: 'Enter' });

    expect(handleClick).toHaveBeenCalledWith('evt_001');
  });

  it('should call onClick when Space key is pressed', () => {
    const handleClick = jest.fn();
    render(<EventCard event={mockEvent} onClick={handleClick} />);

    const card = screen.getByTestId('event-card');
    fireEvent.keyDown(card, { key: ' ' });

    expect(handleClick).toHaveBeenCalledWith('evt_001');
  });

  it('should have proper accessibility attributes', () => {
    render(<EventCard event={mockEvent} />);

    const card = screen.getByTestId('event-card');
    expect(card).toHaveAttribute('role', 'button');
    expect(card).toHaveAttribute('tabIndex', '0');
    expect(card).toHaveAttribute('aria-label');
  });

  it('should format date correctly', () => {
    render(<EventCard event={mockEvent} />);

    const dateElement = screen.getByTestId('event-date');
    // Date format: "Fri, Nov 29 • 10:00 - 12:00"
    expect(dateElement).toHaveTextContent(/Nov 29/);
    expect(dateElement).toHaveTextContent('10:00 - 12:00');
  });

  it('should display sport type icon', () => {
    render(<EventCard event={mockEvent} />);

    // Soccer icon should be present (⚽)
    expect(screen.getByText('⚽')).toBeInTheDocument();
  });

  it('should have hover styles applied via CSS classes', () => {
    render(<EventCard event={mockEvent} />);

    const card = screen.getByTestId('event-card');
    expect(card).toHaveClass('hover:border-[#D1D5DB]');
    expect(card).toHaveClass('hover:shadow-md');
  });

  it('should have correct background and border colors', () => {
    render(<EventCard event={mockEvent} />);

    const card = screen.getByTestId('event-card');
    expect(card).toHaveClass('bg-[#FFFFFF]');
    expect(card).toHaveClass('border-[#E5E7EB]');
  });

  it('should have correct text colors', () => {
    render(<EventCard event={mockEvent} />);

    const title = screen.getByTestId('event-title');
    expect(title).toHaveClass('text-[#171717]');

    const sport = screen.getByTestId('event-sport');
    expect(sport).toHaveClass('text-[#737373]');
  });
});
