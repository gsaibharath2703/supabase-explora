import cors from "cors";
import express from "express";

import { createIdeaModel } from "./models/ideaModel.js";
import { createIdeaRouter } from "./routes/ideaRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";

export function createApp(options = {}) {
  const app = express();
  const ideaStore = options.ideaStore ?? createIdeaModel();

  app.use(cors());
  app.use(express.json());

  app.get("/api/health", (request, response) => {
    response.json({ message: "API is running" });
  });

  app.use("/api/ideas", createIdeaRouter(ideaStore));
  app.use(errorHandler);

  return app;
}
