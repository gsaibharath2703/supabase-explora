# Supabase Express Hackathon Course Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a short full-stack hackathon course with an Express MVC backend, a minimal HTML/CSS/JS frontend, Supabase-backed CRUD, and Docker-assisted verification.

**Architecture:** The frontend talks only to the Express API. The backend uses MVC boundaries and the Supabase JavaScript client as the data layer. Lessons map to app checkpoints so students can learn from a single evolving project.

**Tech Stack:** Node.js, Express, Supabase JavaScript client, HTML, CSS, JavaScript, Docker Compose, Node test runner

---

## Chunk 1: Repository Scaffolding

### Task 1: Create course structure

**Files:**
- Create: `README.md`
- Create: `frontend/index.html`
- Create: `frontend/style.css`
- Create: `frontend/script.js`
- Create: `backend/package.json`
- Create: `backend/src/app.js`
- Create: `backend/src/server.js`
- Create: `backend/src/routes/ideaRoutes.js`
- Create: `backend/src/controllers/ideaController.js`
- Create: `backend/src/models/ideaModel.js`
- Create: `backend/src/config/supabaseClient.js`
- Create: `backend/src/middleware/errorHandler.js`
- Create: `backend/.env.example`
- Create: `backend/tests/`
- Create: `lessons/`
- Create: `docker-compose.yml`

- [ ] **Step 1: Write the failing file-existence verification**

Run: `test -f README.md`
Expected: FAIL before files are created

- [ ] **Step 2: Create the minimal structure**

Add the files and folders above with placeholder content that can boot the project.

- [ ] **Step 3: Verify the structure exists**

Run: `find . -maxdepth 3 -type f | sort`
Expected: The scaffolded course files appear in the output

## Chunk 2: Backend MVC API

### Task 2: Build the first Express API

**Files:**
- Modify: `backend/package.json`
- Modify: `backend/src/app.js`
- Modify: `backend/src/server.js`
- Modify: `backend/src/routes/ideaRoutes.js`
- Test: `backend/tests/server.test.js`

- [ ] **Step 1: Write the failing health-route test**

Run: `npm --prefix backend test`
Expected: FAIL because the route is not implemented yet

- [ ] **Step 2: Add minimal Express app and route**

Implement a health route and base API mount.

- [ ] **Step 3: Verify the test passes**

Run: `npm --prefix backend test`
Expected: PASS for the health route test

### Task 3: Add Supabase-backed ideas endpoints

**Files:**
- Modify: `backend/src/config/supabaseClient.js`
- Modify: `backend/src/models/ideaModel.js`
- Modify: `backend/src/controllers/ideaController.js`
- Modify: `backend/src/routes/ideaRoutes.js`
- Test: `backend/tests/idea-api.test.js`

- [ ] **Step 1: Write failing CRUD API tests**

Run: `npm --prefix backend test`
Expected: FAIL because ideas endpoints and Supabase access do not exist yet

- [ ] **Step 2: Implement minimal model/controller/route code**

Add list, create, update, delete, and filter support.

- [ ] **Step 3: Verify CRUD tests pass**

Run: `npm --prefix backend test`
Expected: PASS for the implemented routes

## Chunk 3: Frontend Integration

### Task 4: Connect the browser app to the API

**Files:**
- Modify: `frontend/index.html`
- Modify: `frontend/style.css`
- Modify: `frontend/script.js`
- Create: `frontend/README.md`

- [ ] **Step 1: Write the failing UI test or verification script**

Run: `npm --prefix backend test`
Expected: FAIL for a simple frontend integration assertion or remain missing until implemented

- [ ] **Step 2: Build the minimal UI**

Add idea list, add form, edit flow, delete flow, filters, and status messages.

- [ ] **Step 3: Verify API-driven frontend behavior**

Run: `npm --prefix backend test`
Expected: PASS for the related assertions

## Chunk 4: Course Materials and Verification

### Task 5: Write the lesson files and teaching guide

**Files:**
- Create: `lessons/01-project-setup.js`
- Create: `lessons/02-first-route.js`
- Create: `lessons/03-supabase-connection.js`
- Create: `lessons/04-list-ideas.js`
- Create: `lessons/05-create-idea.js`
- Create: `lessons/06-delete-idea.js`
- Create: `lessons/07-update-idea.js`
- Create: `lessons/08-filter-and-search.js`
- Create: `lessons/09-error-handling.js`
- Create: `lessons/10-polish-and-deploy-prep.js`
- Create: `branches/README.md`

- [ ] **Step 1: Write the lesson content**

Keep lessons short, direct, and aligned to the project checkpoints.

- [ ] **Step 2: Verify lesson references are valid**

Run: `rg "Lesson|Goal|Practice|Common mistake" lessons`
Expected: Every lesson follows the intended lecture-note pattern

### Task 6: Add Docker-assisted verification

**Files:**
- Modify: `docker-compose.yml`
- Create: `backend/scripts/verify-api-flow.js`
- Create: `backend/scripts/init-db.sql`
- Create: `backend/scripts/run-course-checks.sh`

- [ ] **Step 1: Write the failing end-to-end verification**

Run: `docker compose up --build --abort-on-container-exit`
Expected: FAIL before the containers and checks are fully wired

- [ ] **Step 2: Implement the verification flow**

Add backend container, test runner, and documented environment requirements.

- [ ] **Step 3: Verify the Docker flow**

Run: `docker compose up --build --abort-on-container-exit`
Expected: PASS when valid Supabase credentials are supplied

### Task 7: Final verification

**Files:**
- Modify: `README.md`

- [ ] **Step 1: Verify backend tests**

Run: `npm --prefix backend test`
Expected: All backend tests pass

- [ ] **Step 2: Verify course structure**

Run: `find frontend backend lessons branches docs -maxdepth 3 -type f | sort`
Expected: Files exist in the expected structure

- [ ] **Step 3: Verify Docker configuration**

Run: `docker compose config`
Expected: Compose file validates successfully
