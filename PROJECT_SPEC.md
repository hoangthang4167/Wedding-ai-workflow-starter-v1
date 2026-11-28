# PROJECT_SPEC — Wedding Invitation Platform

> Status: Initial product draft. The project owner must review and approve this scope before implementation.

## 1. Product vision

Build a polished, responsive wedding invitation website that can later evolve into a platform where users create and manage their own invitations.

## 2. Users

- Primary visitor: a guest viewing a couple's public wedding invitation on a phone or desktop.
- Project owner during MVP: the developer creating and demonstrating the invitation experience.
- Future user: a couple or organizer who creates and manages an invitation through an admin dashboard. This is not part of the first milestone.

## 3. First milestone — public invitation frontend

Build one representative public invitation page using local typed mock data. Candidate sections:

- Hero / couple names / wedding date.
- Invitation message and couple introduction.
- Event details and venue.
- Photo gallery.
- Countdown, if it improves the experience.
- Location/map link.
- RSVP form UI with client-side validation and a clearly explained mock submission state.
- Guestbook/wishes UI only if time and scope allow.

The final list and visual direction must be approved by the project owner before implementation.

## 4. Explicitly out of scope for the first milestone

- User registration and authentication.
- Admin dashboard and multi-tenant invitation creation.
- Persistent RSVP or guestbook storage.
- Payment, subscriptions, analytics, email/SMS delivery.
- Production backend, database, file upload service, or AI features inside the product.

These may be evaluated after the public invitation frontend is complete.

## 5. Quality requirements

- Responsive mobile-first layout.
- Semantic HTML and accessible controls.
- TypeScript types for invitation and event data; avoid `any`.
- Reusable components without premature abstraction.
- Loading/empty/error/success states wherever the feature requires them.
- Optimized images and predictable layout dimensions.
- No secrets in frontend code or Git.

## 6. MVP acceptance criteria

- The app starts with the documented development command.
- A public invitation page renders from typed mock data.
- Main sections are navigable and readable on mobile and desktop.
- Interactive controls have keyboard-accessible behavior and visible focus states.
- RSVP does not claim to persist data until a backend is implemented; mock behavior is clearly identified.
- The production build succeeds.

## 7. Later roadmap (not approved for implementation yet)

1. Admin dashboard and invitation editing.
2. Backend API and persistent database.
3. Authentication, image storage, and invitation publishing.
4. Guest management, CSV export, themes, and multi-invitation support.

Every roadmap phase requires a separate task and project-owner approval.
