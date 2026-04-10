# Supabase Express Hackathon Course Design

**Date:** 2026-04-10

## Goal

Build a short, teachable full-stack course that helps hackathon students understand backend development through a small Express MVC application backed by Supabase. The student-facing app should stay simple, while the backend structure should be real enough to teach routes, controllers, models, validation, environment variables, and API-driven frontend integration.

## Product

The demo product is a `Hackathon Ideas Board`.

Students will learn how to:

- build an Express server
- organize a backend with MVC
- connect Express to Supabase
- write REST API endpoints
- call backend endpoints from a small HTML/CSS/JS frontend
- handle CRUD operations
- add filtering and error handling

Auth is intentionally excluded so the course stays focused on backend fundamentals.

## Architecture

### Frontend

The frontend will be a small browser app made with:

- `index.html`
- `style.css`
- `script.js`

The frontend will not talk to Supabase directly. It will only call the Express API.

### Backend

The backend will use:

- Node.js
- Express
- Supabase JavaScript client

The backend will follow a simple MVC structure:

- `routes/` define HTTP endpoints
- `controllers/` handle request and response flow
- `models/` contain database access logic
- `config/` contains Supabase configuration
- `middleware/` contains shared error handling

### Database

Supabase will store one main table: `ideas`.

Initial fields:

- `id`
- `title`
- `description`
- `category`
- `status`
- `created_at`

## Teaching Strategy

The course should be intentionally short and direct.

Each lesson should:

- explain one step only
- show the exact code students are working on
- avoid unnecessary theory
- tie the change to a working app outcome

The repository should mirror the checkpoint style of the reference tutorial by documenting one branch per lesson checkpoint.

## Lesson Flow

1. Project setup and MVC overview
2. First Express route
3. Supabase connection
4. List ideas
5. Create idea
6. Delete idea
7. Update idea
8. Filter and search
9. Error handling and validation
10. Final polish and deploy preparation

## Testing Strategy

### Automated verification

The repo should include:

- backend integration tests for REST endpoints
- a Docker-based way to run the backend and test flow
- a seed SQL script for the `ideas` table
- scripts that verify CRUD behavior end to end

### Credential dependency

Actual Supabase-backed verification requires environment credentials or a local compatible setup. The codebase should be runnable without hardcoding secrets, and instructor setup should be documented clearly.

## Non-Goals

- authentication
- file uploads
- realtime subscriptions
- advanced authorization rules
- deployment automation

## Success Criteria

The course is successful if a student can:

- explain MVC in the backend
- run an Express API locally
- connect the backend to Supabase
- create and consume REST endpoints
- build a tiny frontend that uses the API
- complete a full CRUD flow independently
