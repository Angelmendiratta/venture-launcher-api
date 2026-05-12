# Venture Launcher API

A simple Node.js + Express REST API to manage startup founders.

## Tech Stack
- Node.js
- Express.js
- In-memory storage (array)

## Setup & Run

1. Clone the repo:
   git clone <your-repo-link>
   cd venture-launcher-api

2. Install dependencies:
   npm install

3. Start the server:
   node index.js

4. Server runs at: http://localhost:3000

## API Endpoints

### POST /founders
Add a new founder.

**Request Body (JSON):**
{
  "name": "John Doe",
  "email": "john@example.com",
  "role": "CEO",
  "sector": "Fintech"
}

**Success Response (201):**
{
  "success": true,
  "message": "Founder added successfully",
  "data": { ... }
}

### GET /founders
Get all founders.

**Success Response (200):**
{
  "success": true,
  "count": 1,
  "data": [ ... ]
}

## Validation Rules
- All 4 fields (name, email, role, sector) are required
- Email must be in valid format
- Duplicate emails are not allowed