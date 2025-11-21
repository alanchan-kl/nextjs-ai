/**
 * Event Types and Interfaces
 * Defines the data structures for sports events in the application
 */

export type SportType = 
  | 'soccer' 
  | 'basketball'
  | 'tennis'
  | 'volleyball'
  | 'badminton'
  | 'running'
  | 'cycling'
  | 'swimming'
  | 'other';

export interface EventLocation {
  name: string;
  address: string;
  city: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
}

export interface SportEvent {
  id: string;
  title: string;
  description: string;
  sportType: SportType;
  location: EventLocation;
  date: string; // ISO 8601 format
  startTime: string;
  endTime: string;
  organizerId: string;
  organizerName: string;
  participantCount: number;
  maxParticipants: number;
  cost: number; // 0 for free events
  currency: string; // USD, EUR, etc.
  skillLevel?: 'beginner' | 'intermediate' | 'advanced' | 'all';
  equipmentProvided: boolean;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}
