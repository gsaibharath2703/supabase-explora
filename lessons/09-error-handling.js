// Lesson 09: Error Handling
// Goal: Make the app fail in a clean way.

// Lecture notes:
// Backend apps should not send raw crashes to users.
// We use:
// - validation in the controller
// - status codes like 400, 404, and 500
// - one shared error-handling middleware

// Frontend job:
// Display useful messages when a request fails.

// Common mistake:
// Returning 200 even when an operation did not work.

// Practice:
// Remove one required field from the form request and read the API error message.
