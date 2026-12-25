# hamroRentals

A MERN stack marketplace for renting motorcycles, scooters, and bicycles across Nepal.

**Your Ride. Your Route. Your Nepal.**

## Features

- **Customer:** Browse vehicles, verify licenses, book rides, and track bookings.
- **Shop Owner:** Manage vehicles, approve bookings, verify licenses, and track earnings.
- **Admin:** Manage users, approve shops and vehicles, and monitor platform analytics.
- **Platform:** Interactive maps, English/Nepali support, notifications, and automatic booking expiry.

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, Zustand, TanStack Query
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Authentication:** JWT, bcrypt
- **Storage:** Cloudinary
- **Maps:** Leaflet, OpenStreetMap

## Project Structure

    hamroRentals/
    ├── client/       # React frontend
    ├── server/       # Express backend
    ├── .gitignore
    └── README.md

## Getting Started

### Prerequisites

- Node.js 20+
- MongoDB replica set or MongoDB Atlas
- Cloudinary account

### Installation

    git clone <repo-url>
    cd rentals-web

    cd server 
    npm install
    npm run dev
    
    cd client 
    npm install
    npm run dev
    

### Environment Variables

Create `server/.env`:

    PORT=9090
    NODE_ENV=development
    MONGO_URI=
    JWT_SECRET=
    JWT_EXPIRES_IN=7d
    CLIENT_URL=http://localhost:5173

    CLOUDINARY_CLOUD_NAME=
    CLOUDINARY_API_KEY=
    CLOUDINARY_API_SECRET=

    EMAIL_HOST=
    EMAIL_PORT=587
    EMAIL_USER=
    EMAIL_PASS=
    EMAIL_FROM=

    DEFAULT_COMMISSION_RATE=0.10
    BOOKING_EXPIRY_MINUTES=15

Create `client/.env`:

    VITE_API_URL=http://localhost:9090/api/v1

### Run Locally

Backend:

    cd server
    npm run dev

Frontend:

    cd client
    npm run dev

- Frontend: http://localhost:5173
- API: http://localhost:9090/api/v1

## Booking Lifecycle

    Pending Payment → Confirmed → Active → Completed

- Overlap prevention
- Automatic booking expiry
- License verification
- Commission calculation

## License

MIT
