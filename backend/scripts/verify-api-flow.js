const API_BASE_URL = process.env.API_BASE_URL ?? "http://backend:4000/api";

async function waitForHealth(retries = 20) {
  for (let attempt = 1; attempt <= retries; attempt += 1) {
    try {
      const response = await fetch(`${API_BASE_URL}/health`);

      if (response.ok) {
        return;
      }
    } catch (error) {
      // The backend may still be starting.
    }

    await new Promise((resolve) => setTimeout(resolve, 1000));
  }

  throw new Error("Backend did not become healthy in time");
}

async function assertStatus(response, expectedStatus, action) {
  const text = await response.text();
  const body = text ? JSON.parse(text) : null;

  if (response.status !== expectedStatus) {
    throw new Error(
      `${action} failed with status ${response.status}: ${JSON.stringify(body)}`
    );
  }

  return body;
}

async function run() {
  await waitForHealth();

  const listBefore = await fetch(`${API_BASE_URL}/ideas`);
  const beforeIdeas = await assertStatus(listBefore, 200, "list ideas");

  const created = await fetch(`${API_BASE_URL}/ideas`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      title: "Verifier idea",
      description: "Created during the Docker verification flow.",
      category: "education",
      status: "open"
    })
  });
  const createdIdea = await assertStatus(created, 201, "create idea");

  const updated = await fetch(`${API_BASE_URL}/ideas/${createdIdea.id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      status: "done"
    })
  });
  const updatedIdea = await assertStatus(updated, 200, "update idea");

  if (updatedIdea.status !== "done") {
    throw new Error(`Expected updated idea to be done, received ${updatedIdea.status}`);
  }

  const filtered = await fetch(`${API_BASE_URL}/ideas?category=education&search=Verifier`);
  const filteredIdeas = await assertStatus(filtered, 200, "filter ideas");

  if (!filteredIdeas.some((idea) => idea.id === createdIdea.id)) {
    throw new Error("Expected filtered list to include the created idea");
  }

  const deleted = await fetch(`${API_BASE_URL}/ideas/${createdIdea.id}`, {
    method: "DELETE"
  });
  await assertStatus(deleted, 200, "delete idea");

  const listAfter = await fetch(`${API_BASE_URL}/ideas`);
  const afterIdeas = await assertStatus(listAfter, 200, "list ideas after delete");

  console.log(
    JSON.stringify(
      {
        beforeCount: beforeIdeas.length,
        afterCount: afterIdeas.length,
        verifiedIdeaId: createdIdea.id
      },
      null,
      2
    )
  );
}

run().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
