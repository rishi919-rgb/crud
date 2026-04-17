# Notes Management REST API

A REST API for managing notes built with Node.js, Express, and MongoDB (Mongoose).

## Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/notes | Create a single note |
| POST | /api/notes/bulk | Create multiple notes |
| GET | /api/notes | Get all notes |
| GET | /api/notes/:id | Get note by ID |
| PUT | /api/notes/:id | Replace a note completely |
| PATCH | /api/notes/:id | Update specific fields |
| DELETE | /api/notes/:id | Delete a single note |
| DELETE | /api/notes/bulk | Delete multiple notes |

## Installation

```bash
npm install
```

## Running

```bash
# Development
npm run dev

# Production
npm start
```

## Environment Variables

Copy `.env.example` to `.env` and update:
- `MONGO_URI` - MongoDB connection string
- `PORT` - Server port (default: 5000)