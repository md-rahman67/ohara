# Ohara (in progress)

Ohara is a practice project for learning backend development. It is a community for university students to share campus posts, useful links, questions, and memes. A student's university is saved with their account so the feed can show posts from their campus.

## What works now

- Register with a name, email, password, and university ID.
- Log in and log out using a secure HTTP-only cookie.
- Browse universities and open a university by its ID.
- Create, read, edit, delete, and filter campus posts. Only the post's author can edit or delete it.
- Slow down repeated failed login attempts with rate limiting.

The backend uses Express, TypeScript, and MongoDB. Code is grouped by feature in `backend/src/modules` [modules](backend/src/modules). Routes receive requests, controllers check them and send responses, and services handle the main work.

## Run the backend

1. Install Node.js and start MongoDB.
2. Create `backend/.env` with your MongoDB address and a private JWT secret:

   ```env
   MONGO_URL=mongodb://localhost:27017/ohara
   JWT_SECRET=replace-this-with-a-private-secret
   PORT=5000
   ```

3. From the project folder, run:

   ```sh
   cd backend
   npm run dev
   ```

The API uses the `/api/v1` prefix. Main routes include `/auth/register`, `/auth/login`, `/auth/me`, `/universities`, and `/posts`. Protected routes need the login cookie.

## Try the API with Postman

The `postman/collections/OHARA APIs` [Ohara APIs](postman/collections/OHARA%20APIs) folder contains requests for successful and failed API calls. The success collection covers signing up, logging in, universities, posts, and feeds. The failure collection checks how the API responds to invalid requests.

In Postman, choose the `Local` environment and fill in `baseUrl` and the university IDs. Start the backend, then try the success requests. Log in first before sending requests that need authentication. Try the failure requests to see the error responses.

## Next

The React frontend is planned. Students will choose a university during signup, then use their campus feed to share notes and resource links. File uploads can come later.

[See the planned project structure (PNG)](vision/ohara-structure.png) · [Download the structure (PDF)](vision/ohara-structure.pdf)
