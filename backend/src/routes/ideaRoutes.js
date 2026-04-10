import { Router } from "express";

import { createIdeaController } from "../controllers/ideaController.js";

export function createIdeaRouter(ideaStore) {
  const router = Router();
  const controller = createIdeaController(ideaStore);

  router.get("/", controller.listIdeas);
  router.post("/", controller.createIdea);
  router.put("/:id", controller.updateIdea);
  router.delete("/:id", controller.deleteIdea);

  return router;
}
