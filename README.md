# InterviewAI-Pro

A full-stack interview practice application.

## Structure

```
InterviewAI-Pro/
├── client/     # React App (Vite)
├── server/     # Express API
└── README.md
```

## Server

```bash
cd server
npm install
npm run dev
```

### Endpoints

| Method | Path                | Description        |
| ------ | ------------------- | ------------------ |
| GET    | /api/health         | Health check       |
| POST   | /api/auth/register  | Register a user    |
| POST   | /api/auth/login     | Log in a user      |

### Layout

```
server/src/
├── config/         # App/environment configuration
├── controllers/    # Request/response handling
├── middleware/     # Express middleware
├── repositories/   # Data access
├── routes/         # Route definitions
├── services/       # Business logic
└── app.js          # Express app setup
```

## Client

```bash
cd client
npm install
npm run dev
```
