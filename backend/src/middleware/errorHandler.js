export function errorHandler(error, request, response, next) {
  if (response.headersSent) {
    return next(error);
  }

  const message = error instanceof Error ? error.message : "Unknown server error";
  response.status(500).json({ error: message });
}
