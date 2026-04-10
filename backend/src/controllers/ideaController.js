const REQUIRED_FIELDS = ["title", "description", "category", "status"];

function hasEmptyRequiredField(body) {
  return REQUIRED_FIELDS.some((field) => {
    const value = body[field];
    return typeof value !== "string" || value.trim() === "";
  });
}

export function createIdeaController(ideaStore) {
  return {
    async listIdeas(request, response, next) {
      try {
        const ideas = await ideaStore.listIdeas({
          category: request.query.category,
          status: request.query.status,
          search: request.query.search
        });

        response.json(ideas);
      } catch (error) {
        next(error);
      }
    },

    async createIdea(request, response, next) {
      try {
        if (hasEmptyRequiredField(request.body)) {
          return response
            .status(400)
            .json({ error: "title, description, category, and status are required" });
        }

        const idea = await ideaStore.createIdea({
          title: request.body.title.trim(),
          description: request.body.description.trim(),
          category: request.body.category.trim(),
          status: request.body.status.trim()
        });

        response.status(201).json(idea);
      } catch (error) {
        next(error);
      }
    },

    async updateIdea(request, response, next) {
      try {
        const updates = {};

        for (const field of REQUIRED_FIELDS) {
          if (request.body[field] !== undefined) {
            if (
              typeof request.body[field] !== "string" ||
              request.body[field].trim() === ""
            ) {
              return response
                .status(400)
                .json({ error: `${field} must be a non-empty string` });
            }

            updates[field] = request.body[field].trim();
          }
        }

        const idea = await ideaStore.updateIdea(Number(request.params.id), updates);

        if (!idea) {
          return response.status(404).json({ error: "Idea not found" });
        }

        response.json(idea);
      } catch (error) {
        next(error);
      }
    },

    async deleteIdea(request, response, next) {
      try {
        const deleted = await ideaStore.deleteIdea(Number(request.params.id));

        if (!deleted) {
          return response.status(404).json({ error: "Idea not found" });
        }

        response.json({ message: "Idea deleted" });
      } catch (error) {
        next(error);
      }
    }
  };
}
