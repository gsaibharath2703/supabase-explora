// Lesson 05: Create Idea
// Goal: Add a new record through the backend.

// Route:
// POST /api/ideas

// Required fields:
// - title
// - description
// - category
// - status

// Lecture notes:
// The frontend sends JSON.
// The controller validates that the important fields exist.
// The model inserts a row into Supabase.

// Common mistake:
// Forgetting express.json(), which means req.body will not be parsed.

// Practice:
// Submit one new idea from the frontend form and refresh the list.
