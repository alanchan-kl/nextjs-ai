# Entity Relationship Diagram

## Database Schema for SportConnect

This document describes the database schema for the SportConnect application.

## Entities

### User
Represents a user of the application who can organize or participate in events.

**Fields:**
- `id` (string, primary key): Unique identifier
- `email` (string, unique): User's email address
- `name` (string): User's full name
- `createdAt` (datetime): Account creation timestamp
- `updatedAt` (datetime): Last update timestamp

**Relationships:**
- One-to-many with Event (as organizer)
- Many-to-many with Event (as participant)

### Event
Represents a sports event that users can organize or join.

**Fields:**
- `id` (string, primary key): Unique identifier
- `title` (string): Event title
- `description` (text): Detailed event description
- `sportType` (enum): Type of sport (soccer, basketball, etc.)
- `locationName` (string): Venue name
- `locationAddress` (string): Street address
- `locationCity` (string): City name
- `latitude` (decimal): Geographic latitude
- `longitude` (decimal): Geographic longitude
- `date` (datetime): Event date
- `startTime` (string): Start time
- `endTime` (string): End time
- `organizerId` (string, foreign key): References User.id
- `organizerName` (string): Cached organizer name
- `participantCount` (integer): Current number of participants
- `maxParticipants` (integer): Maximum allowed participants
- `cost` (decimal): Event cost (0 for free)
- `currency` (string): Currency code (USD, EUR, etc.)
- `skillLevel` (enum, optional): Required skill level
- `equipmentProvided` (boolean): Whether equipment is provided
- `notes` (text, optional): Additional notes
- `createdAt` (datetime): Event creation timestamp
- `updatedAt` (datetime): Last update timestamp

**Indexes:**
- `latitude, longitude` (for geospatial queries)
- `sportType` (for filtering)
- `date` (for date-based queries)
- `organizerId` (for user's organized events)

**Relationships:**
- Many-to-one with User (organizer)
- Many-to-many with User (participants)

## Entity Relationship Diagram

```mermaid
erDiagram
    User ||--o{ Event : organizes
    User }o--o{ Event : participates_in
    
    User {
        string id PK
        string email UK
        string name
        datetime createdAt
        datetime updatedAt
    }
    
    Event {
        string id PK
        string title
        text description
        enum sportType
        string locationName
        string locationAddress
        string locationCity
        decimal latitude
        decimal longitude
        datetime date
        string startTime
        string endTime
        string organizerId FK
        string organizerName
        integer participantCount
        integer maxParticipants
        decimal cost
        string currency
        enum skillLevel
        boolean equipmentProvided
        text notes
        datetime createdAt
        datetime updatedAt
    }
```

## Sport Types Enum

```
- soccer
- basketball
- tennis
- volleyball
- badminton
- running
- cycling
- swimming
- other
```

## Skill Level Enum

```
- beginner
- intermediate
- advanced
- all
```

## Geospatial Queries

The application uses the Haversine formula to calculate distances between user coordinates and event locations. The `latitude` and `longitude` fields are indexed for efficient proximity searches.

### Example Query Pattern

```sql
-- Find events within 10km of a location
SELECT *, (
  6371 * acos(
    cos(radians(userLat)) * 
    cos(radians(latitude)) * 
    cos(radians(longitude) - radians(userLon)) + 
    sin(radians(userLat)) * 
    sin(radians(latitude))
  )
) AS distance
FROM events
HAVING distance < 10
ORDER BY distance;
```

## Implementation Status

**Phase 1 (Current):** Using mock data with in-memory filtering and distance calculations.

**Phase 2 (Future):** Will implement with actual database using Prisma ORM and PostgreSQL/MySQL.

## Future Enhancements

- EventParticipant junction table for tracking participation status
- EventMessages table for event-specific chat
- EventReviews table for post-event feedback
- UserPreferences table for saved filters and favorite sports
- Notifications table for event reminders and updates
