# Supabase + Express Hackathon Course

This course teaches a small full-stack app with:

- `frontend/` for the browser UI
- `backend/` for the Express MVC API
- `lessons/` for short lecture-comment notes
- `branches/` for checkpoint guidance

The project app is a `Hackathon Ideas Board`.

Students learn how to:

- structure an Express backend with MVC
- connect Express to Supabase
- build REST API endpoints
- call those endpoints from plain HTML, CSS, and JavaScript
- complete a full CRUD flow

## Project Structure

```text
firebase/
├── backend/
│   ├── scripts/
│   ├── src/
│   └── tests/
├── branches/
├── docs/
├── frontend/
└── lessons/
```

## Backend MVC Structure

```text
backend/src/
├── app.js
├── server.js
├── config/
│   └── supabaseClient.js
├── controllers/
│   └── ideaController.js
├── middleware/
│   └── errorHandler.js
├── models/
│   └── ideaModel.js
└── routes/
    └── ideaRoutes.js
```

## Supabase Table Setup

Create a table named `ideas` in Supabase using the SQL in [backend/scripts/init-db.sql](/Users/diwakarmatsaa/Desktop/hackathon-friday/firebase/backend/scripts/init-db.sql).

## Environment Setup

Copy `backend/.env.example` to `backend/.env` and fill in:

- `PORT`
- `FRONTEND_ORIGIN`
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`

## Run The Backend

```bash
cd backend
npm install
npm run dev
```

The API will start on `http://localhost:4000`.

## Run The Frontend

Open `frontend/index.html` with a simple local static server.

Examples:

```bash
cd frontend
python3 -m http.server 5500
```

Then open `http://127.0.0.1:5500`.

## Run Backend Tests

```bash
cd backend
npm test
```

## Run Docker Verification

Docker verification expects valid Supabase credentials in your shell or env file.

```bash
docker compose up --build --abort-on-container-exit
```

This starts:

- the backend container
- a verifier container that runs CRUD checks against the API

## Course Order

1. `lessons/01-project-setup.js`
2. `lessons/02-first-route.js`
3. `lessons/03-supabase-connection.js`
4. `lessons/04-list-ideas.js`
5. `lessons/05-create-idea.js`
6. `lessons/06-delete-idea.js`
7. `lessons/07-update-idea.js`
8. `lessons/08-filter-and-search.js`
9. `lessons/09-error-handling.js`
10. `lessons/10-polish-and-deploy-prep.js`

## Branch Checkpoints

See [branches/README.md](/Users/diwakarmatsaa/Desktop/hackathon-friday/firebase/branches/README.md) for the suggested lesson branch naming strategy.
