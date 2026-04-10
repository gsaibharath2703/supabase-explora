import test from "node:test";
import assert from "node:assert/strict";
import request from "supertest";

import { createApp } from "../src/app.js";

test("GET /api/health returns a healthy status payload", async () => {
  const app = createApp({
    ideaStore: {
      async listIdeas() {
        return [];
      },
      async createIdea() {
        return {};
      },
      async updateIdea() {
        return null;
      },
      async deleteIdea() {
        return false;
      }
    }
  });
  const response = await request(app).get("/api/health");

  assert.equal(response.status, 200);
  assert.equal(response.body.message, "API is running");
});

test("GET /api/health allows a different local frontend port during development", async () => {
  const app = createApp({
    ideaStore: {
      async listIdeas() {
        return [];
      },
      async createIdea() {
        return {};
      },
      async updateIdea() {
        return null;
      },
      async deleteIdea() {
        return false;
      }
    }
  });

  const response = await request(app)
    .get("/api/health")
    .set("Origin", "http://127.0.0.1:5501");

  assert.equal(response.status, 200);
  assert.equal(response.headers["access-control-allow-origin"], "*");
});
