/**
 * Domain types for the Wedding Invitation Platform.
 *
 * These types are designed for the frontend-first MVP.
 * All shapes are intentionally flat and portable so they can be moved
 * behind a REST API in a future phase without structural changes.
 */

// ---------------------------------------------------------------------------
// Person / Couple
// ---------------------------------------------------------------------------

/** Represents one member of the couple. */
export interface Person {
  /** Display name shown on the invitation. */
  name: string;
  /** Short biographical note or tagline. Optional. */
  bio?: string;
  /** URL of a portrait photo. Optional. */
  photoUrl?: string;
}

/** Represents the couple being married. */
export interface Couple {
  /** First person (conventionally listed first on the invitation). */
  person1: Person;
  /** Second person. */
  person2: Person;
  /** Short love story or message about the couple. Optional. */
  story?: string;
}

// ---------------------------------------------------------------------------
// Venue
// ---------------------------------------------------------------------------

/** Physical location of an event. */
export interface Venue {
  /** Venue name, e.g. "Grand Palace Hotel". */
  name: string;
  /** Street address or locality. */
  address: string;
  /** City name. */
  city: string;
  /** Country name. */
  country: string;
  /**
   * Optional URL to an external map (Google Maps, Apple Maps, etc.).
   * Must be a full absolute URL.
   */
  mapUrl?: string;
  /** Optional short directions note shown below the address. */
  directions?: string;
}

// ---------------------------------------------------------------------------
// Event
// ---------------------------------------------------------------------------

/** Category of a wedding event. */
export type EventType = 'ceremony' | 'reception' | 'rehearsal-dinner' | 'other';

/** A single scheduled event (ceremony, reception, etc.). */
export interface WeddingEvent {
  /** Unique stable identifier for this event. */
  id: string;
  /** Human-readable event name, e.g. "Wedding Ceremony". */
  title: string;
  /** Category used for display logic. */
  type: EventType;
  /**
   * ISO 8601 date-time string in local time, e.g. "2025-12-20T10:00:00".
   * No timezone offset stored here — the display layer handles formatting.
   */
  dateTime: string;
  /** Duration in minutes. Optional. */
  durationMinutes?: number;
  /** Venue where this event takes place. */
  venue: Venue;
  /** Additional notes shown to guests. Optional. */
  notes?: string;
}

// ---------------------------------------------------------------------------
// RSVP
// ---------------------------------------------------------------------------

/** Meal preference options available for RSVP. */
export type MealPreference = 'standard' | 'vegetarian' | 'vegan' | 'gluten-free' | 'other';

/** Attendance status a guest can submit. */
export type AttendanceStatus = 'attending' | 'not-attending' | 'maybe';

/**
 * Shape of a submitted RSVP form.
 * This type is used for the form state and future API payloads.
 */
export interface RsvpSubmission {
  guestName: string;
  email: string;
  attendanceStatus: AttendanceStatus;
  guestCount: number;
  mealPreference?: MealPreference;
  dietaryNotes?: string;
  message?: string;
}

// ---------------------------------------------------------------------------
// Gallery
// ---------------------------------------------------------------------------

/** A single photo entry in the gallery. */
export interface GalleryPhoto {
  /** Unique stable identifier. */
  id: string;
  /** Absolute URL or asset import path. */
  url: string;
  /** Descriptive alt text for accessibility. Required. */
  alt: string;
  /** Optional caption shown below the photo. */
  caption?: string;
}

// ---------------------------------------------------------------------------
// Root invitation data
// ---------------------------------------------------------------------------

/**
 * Top-level shape for a complete wedding invitation.
 * This is the single data contract passed from the data layer
 * into the invitation page.
 */
export interface InvitationData {
  /** Unique invitation identifier. */
  id: string;
  /** The couple being celebrated. */
  couple: Couple;
  /**
   * Primary wedding date as an ISO 8601 date string, e.g. "2025-12-20".
   * Used for the countdown and hero display independently of event times.
   */
  weddingDate: string;
  /**
   * Short invitation message or greeting shown at the top of the page.
   */
  invitationMessage: string;
  /**
   * Ordered list of events (ceremony first, then reception, etc.).
   * At least one event is expected.
   */
  events: WeddingEvent[];
  /**
   * Optional hero / cover image URL.
   * When absent the page renders without a hero image.
   */
  heroImageUrl?: string;
  /**
   * Optional gallery of couple photos.
   */
  gallery?: GalleryPhoto[];
  /**
   * Whether the RSVP form is active and accepting submissions.
   * Always false in mock/frontend-only mode.
   */
  rsvpEnabled: boolean;
  /**
   * Deadline for RSVP submissions as ISO 8601 date string.
   * Optional; displayed when present.
   */
  rsvpDeadline?: string;
}
