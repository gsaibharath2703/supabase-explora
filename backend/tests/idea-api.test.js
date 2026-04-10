import test from "node:test";
import assert from "node:assert/strict";
import request from "supertest";

import { createApp } from "../src/app.js";

function buildIdeaStore() {
  const ideas = [
    {
      id: 1,
      title: "Build a mentor matcher",
      description: "Match students with mentors during the hackathon.",
      category: "community",
      status: "open",
      created_at: "2026-04-10T00:00:00.000Z"
    },
    {
      id: 2,
      title: "Offline score tracker",
      description: "Track judging scores when the internet is unstable.",
      category: "operations",
      status: "in-progress",
      created_at: "2026-04-11T00:00:00.000Z"
    }
  ];

  return {
    async listIdeas(filters = {}) {
      return ideas.filter((idea) => {
        if (filters.category && idea.category !== filters.category) {
          return false;
        }

        if (filters.status && idea.status !== filters.status) {
          return false;
        }

        if (
          filters.search &&
          !`${idea.title} ${idea.description}`
            .toLowerCase()
            .includes(filters.search.toLowerCase())
        ) {
          return false;
        }

        return true;
      });
    },
    async createIdea(input) {
      const record = {
        id: ideas.length + 1,
        ...input,
        created_at: "2026-04-12T00:00:00.000Z"
      };

      ideas.push(record);
      return record;
    },
    async updateIdea(id, updates) {
      const idea = ideas.find((entry) => entry.id === id);

      if (!idea) {
        return null;
      }

      Object.assign(idea, updates);
      return idea;
    },
    async deleteIdea(id) {
      const index = ideas.findIndex((entry) => entry.id === id);

      if (index === -1) {
        return false;
      }

      ideas.splice(index, 1);
      return true;
    }
  };
}

test("GET /api/ideas returns seeded ideas", async () => {
  const app = createApp({ ideaStore: buildIdeaStore() });
  const response = await request(app).get("/api/ideas");

  assert.equal(response.status, 200);
  assert.equal(response.body.length, 2);
  assert.equal(response.body[0].title, "Build a mentor matcher");
});

test("GET /api/ideas filters by category and search", async () => {
  const app = createApp({ ideaStore: buildIdeaStore() });
  const response = await request(app).get(
    "/api/ideas?category=operations&search=score"
  );

  assert.equal(response.status, 200);
  assert.equal(response.body.length, 1);
  assert.equal(response.body[0].category, "operations");
});

test("POST /api/ideas creates a new idea", async () => {
  const app = createApp({ ideaStore: buildIdeaStore() });
  const response = await request(app).post("/api/ideas").send({
      title: "Volunteer shift planner",
      description: "Manage volunteer coverage by hour.",
      category: "operations",
      status: "open"
  });

  assert.equal(response.status, 201);
  assert.equal(response.body.title, "Volunteer shift planner");
  assert.equal(response.body.id, 3);
});

test("PUT /api/ideas/:id updates an idea", async () => {
  const app = createApp({ ideaStore: buildIdeaStore() });
  const response = await request(app).put("/api/ideas/2").send({ status: "done" });

  assert.equal(response.status, 200);
  assert.equal(response.body.status, "done");
});

test("DELETE /api/ideas/:id removes an idea", async () => {
  const app = createApp({ ideaStore: buildIdeaStore() });
  const response = await request(app).delete("/api/ideas/1");

  assert.equal(response.status, 200);
  assert.equal(response.body.message, "Idea deleted");
});

test("POST /api/ideas rejects incomplete payloads", async () => {
  const app = createApp({ ideaStore: buildIdeaStore() });
  const response = await request(app).post("/api/ideas").send({ title: "" });

  assert.equal(response.status, 400);
  assert.equal(
    response.body.error,
    "title, description, category, and status are required"
  );
});
