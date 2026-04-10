// Lesson 08: Filter And Search
// Goal: Use query parameters for more useful API reads.

// Route examples:
// GET /api/ideas?category=operations
// GET /api/ideas?status=done
// GET /api/ideas?search=mentor

// Lecture notes:
// Query parameters make one endpoint much more flexible.
// The controller reads the filters.
// The model adds conditional Supabase clauses only when filters exist.

// Common mistake:
// Writing separate routes for every filter combination.

// Practice:
// Filter by category first, then add a search term and compare results.
