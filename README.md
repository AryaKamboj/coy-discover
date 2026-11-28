# Coy Discover — Dating Discovery App

A full-stack dating discovery application inspired by Coy. Users can discover profiles, express interest through swipes, and connect when their interest is mutual.

**Live Demo:** https://coy-discover-ten.vercel.app/

## Features

### Profile Discovery
- Browse a collection of 100 mock user profiles.
- Each profile includes a name, age, photograph, bio, city, and interests.
- View one profile at a time through an interactive swipe-card interface.
- Swipe right to like a profile or left to pass.
- Desktop users can also use the Like and Pass buttons.
- Smooth swipe animations and drag gestures.
- Previously swiped profiles do not reappear in the discovery feed.

### Mutual Matching
- A match is created only when two profiles have liked each other.
- Incoming likes remain private.
- One-sided likes are never displayed as matches.
- A match notification appears when mutual interest is established.
- View existing connections in the Matches section.

### Persistent Data
- Profile data, swipes, and matches are stored in a PostgreSQL database.
- User interactions persist across page reloads.
- Duplicate swipes are prevented.
- The discovery feed excludes profiles that the current user has already swiped on.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js, React, TypeScript |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Icons | Lucide React |
| Backend | Next.js API Routes |
| ORM | Prisma |
| Database | PostgreSQL (Neon) |
| Deployment | Vercel |

## Application Architecture

The application uses Next.js for both the frontend and backend.

- **Frontend:** Displays the discovery feed, swipe cards, navigation, match notifications, and matches view.
- **API Routes:** Handle profile retrieval, swipe actions, and match retrieval.
- **Prisma ORM:** Manages database operations and relationships.
- **PostgreSQL:** Stores profiles, swipe decisions, and mutual matches.

## API Documentation

| Method | Endpoint | Description |
|---|---|---|
| GET | `/feed` | Retrieves profiles available for discovery. |
| POST | `/swipe` | Records a LIKE or PASS action and checks for a mutual match. |
| GET | `/matches` | Retrieves mutual matches for the current user. |

### POST `/swipe`

Example request:

```json
{
  "profileId": "profile-01",
  "action": "LIKE"
}
```

Supported actions:
- `LIKE`
- `PASS`

The API checks whether the target profile has already liked the current user. If both users have liked each other, a match is created.

## Local Setup

### Prerequisites

- Node.js
- npm
- PostgreSQL database

### 1. Clone the repository

```bash
git clone https://github.com/AryaKamboj/coy-discover
cd coy-discover
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
DATABASE_URL="your_postgresql_pooled_connection_string"
DIRECT_URL="your_postgresql_direct_connection_string"
```

Use your own PostgreSQL connection strings. Do not commit `.env` or expose database credentials.

### 4. Generate the Prisma Client

```bash
npx prisma generate
```

### 5. Apply database migrations

```bash
npx prisma migrate deploy
```

### 6. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Database Models

The application uses three primary models:

- **Profile:** Stores user profile information.
- **Swipe:** Stores the direction of each interaction between two profiles. A unique constraint prevents duplicate interactions between the same pair.
- **Match:** Stores mutual connections between profiles. A unique constraint prevents duplicate matches.

## Deployment

The application is deployed using Vercel, with Neon PostgreSQL providing the hosted database.

The production deployment uses environment variables configured in Vercel for database connectivity.

**Live Application:** https://coy-discover-ten.vercel.app/
![Discover Screen](screenshots/home.png)
![Discover Screen](screenshots/home1.png)
![matches screen](screenshots/matches.png)
## Notes

- The project currently uses mock profiles and a shared demo user for evaluation.
- Authentication and individual user accounts are not implemented.
- Profile photographs are placeholder images.
- The application is intended as a functional demonstration of profile discovery, swipe interactions, and mutual matching.
