# StudyFlow AI

A full-stack, multi-user study planning platform built with React, TypeScript, Express and MongoDB. Students organize subjects and sessions, set weekly study goals, track focus time, and generate explainable weekly study suggestions.

## Included

- Responsive dashboard with light and dark themes, calendar, progress chart and focus timer.
- Account registration and login with bcrypt password hashing and HTTP-only JWT cookies.
- MongoDB models and user-scoped API routes for subjects, sessions, tasks, goals and spaced-repetition reviews.
- Rule-based study plan generator that explains its suggestions using topic priority, confidence, available hours and deadlines.
- Session overlap validation, form validation and protected API routes.
- API rate limits, Helmet headers, CORS configuration, and tests for planner behavior.

## Requirements

Node.js 20 or newer and a MongoDB Atlas connection string (or local MongoDB).

## Run locally

1. Copy `server/.env.example` to `server/.env` and set `MONGODB_URI` and a long random `JWT_SECRET`.
2. Copy `client/.env.example` to `client/.env` if the API is not at `http://localhost:4000/api`.
3. Install and run from the repository root:

   ```bash
   npm install
   npm run dev
   ```

4. Open `http://localhost:5173`. The API health endpoint is `http://localhost:4000/api/health`.

## Checks

```bash
npm test
npm run build
```

The test suite covers deterministic plan suggestions. Before production, add integration tests against a disposable MongoDB database for login, account isolation, CRUD ownership and overlapping sessions.

## Deployment

Deploy a Node Web Service on Render from the repository root.

- Build command `npm ci --include=dev && npm run build`
- Start command `npm start -w server`
- Health check path `/api/health`
- Environment variables `NODE_ENV=production`, `MONGODB_URI`, and `JWT_SECRET`

Express serves the built React app and API from the same origin. Set `MONGODB_URI` to the Atlas connection string for the StudyFlow database. Add the service's outbound IP ranges to the Atlas project IP access list. Never commit credentials or `.env` files.

Google sign-in and email password resets are not wired to a provider in this starter. Add and verify the relevant OAuth/email provider configuration before advertising those functions. The reset endpoint intentionally reports that an email provider is required.

## Security notes

All private API routes derive the account ID from a signed, HTTP-only cookie. Database queries include that user ID for ownership. Do not use client-provided IDs as authorization. Configure CSRF protections if deploying cross-site cookies. Use a transactional email provider and short-lived, single-use tokens for password reset before enabling it.

## Resume description

Built StudyFlow AI, a multi-user study planning platform with React, TypeScript, Express and MongoDB. Implemented account-scoped APIs, secure cookie authentication, study scheduling with conflict checks, progress analytics, a focus timer and an explainable weekly planner based on topic priority and learner confidence.
