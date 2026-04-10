// Lesson 04: List Ideas
// Goal: Read data from Supabase and return it from the API.

// Route:
// GET /api/ideas

// MVC flow:
// route -> controller -> model -> Supabase

// Lecture notes:
// The model knows how to query the ideas table.
// The controller turns that result into a JSON response.
// The frontend only cares that it receives an array of ideas.

// Common mistake:
// Mixing request.query logic into the model and response.json logic into the route.

// Practice:
// Call GET /api/ideas and count how many idea objects come back.
