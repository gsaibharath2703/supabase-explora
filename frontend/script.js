const API_BASE_URL = "http://127.0.0.1:4000/api";

const ideaForm = document.querySelector("#idea-form");
const ideaIdInput = document.querySelector("#idea-id");
const titleInput = document.querySelector("#title");
const descriptionInput = document.querySelector("#description");
const categoryInput = document.querySelector("#category");
const statusInput = document.querySelector("#status");
const cancelButton = document.querySelector("#cancel-button");
const messageElement = document.querySelector("#message");
const ideaList = document.querySelector("#idea-list");
const filterCategory = document.querySelector("#filter-category");
const filterStatus = document.querySelector("#filter-status");
const filterSearch = document.querySelector("#filter-search");
const refreshButton = document.querySelector("#refresh-button");
let currentIdeas = [];

function setMessage(text, tone = "") {
  messageElement.textContent = text;
  messageElement.className = tone ? `message ${tone}` : "message";
}

function readFilters() {
  const params = new URLSearchParams();

  if (filterCategory.value) {
    params.set("category", filterCategory.value);
  }

  if (filterStatus.value) {
    params.set("status", filterStatus.value);
  }

  if (filterSearch.value.trim()) {
    params.set("search", filterSearch.value.trim());
  }

  const query = params.toString();
  return query ? `?${query}` : "";
}

function resetForm() {
  ideaIdInput.value = "";
  ideaForm.reset();
  categoryInput.value = "community";
  statusInput.value = "open";
  cancelButton.hidden = true;
}

function fillForm(idea) {
  ideaIdInput.value = idea.id;
  titleInput.value = idea.title;
  descriptionInput.value = idea.description;
  categoryInput.value = idea.category;
  statusInput.value = idea.status;
  cancelButton.hidden = false;
  titleInput.focus();
}

function renderIdeas(ideas) {
  currentIdeas = ideas;

  if (!ideas.length) {
    ideaList.innerHTML =
      '<li class="empty-state">No ideas match the current filters yet.</li>';
    return;
  }

  ideaList.innerHTML = "";

  for (const idea of ideas) {
    const card = document.createElement("li");
    card.className = "idea-card";

    const header = document.createElement("header");
    const title = document.createElement("h3");
    title.textContent = idea.title;
    const statusPill = document.createElement("span");
    statusPill.className = "pill";
    statusPill.textContent = idea.status;
    header.append(title, statusPill);

    const description = document.createElement("p");
    description.textContent = idea.description;

    const meta = document.createElement("div");
    meta.className = "idea-meta";

    const category = document.createElement("span");
    category.textContent = `Category: ${idea.category}`;
    const createdAt = document.createElement("span");
    createdAt.textContent = `Created: ${new Date(idea.created_at).toLocaleString()}`;
    meta.append(category, createdAt);

    const actions = document.createElement("div");
    actions.className = "idea-actions";

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "edit-button";
    editButton.dataset.id = idea.id;
    editButton.textContent = "Edit";

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.dataset.id = idea.id;
    deleteButton.textContent = "Delete";

    actions.append(editButton, deleteButton);
    card.append(header, description, meta, actions);
    ideaList.append(card);
  }
}

async function fetchIdeas() {
  setMessage("Loading ideas...");

  try {
    const response = await fetch(`${API_BASE_URL}/ideas${readFilters()}`);
    const ideas = await response.json();

    if (!response.ok) {
      throw new Error(ideas.error ?? "Could not load ideas");
    }

    renderIdeas(ideas);
    setMessage(`Loaded ${ideas.length} idea${ideas.length === 1 ? "" : "s"}.`, "success");
  } catch (error) {
    setMessage(error.message, "error");
  }
}

async function createIdea(payload) {
  const response = await fetch(`${API_BASE_URL}/ideas`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  const body = await response.json();

  if (!response.ok) {
    throw new Error(body.error ?? "Could not save idea");
  }

  return body;
}

async function updateIdea(id, payload) {
  const response = await fetch(`${API_BASE_URL}/ideas/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  const body = await response.json();

  if (!response.ok) {
    throw new Error(body.error ?? "Could not update idea");
  }

  return body;
}

async function deleteIdea(id) {
  const response = await fetch(`${API_BASE_URL}/ideas/${id}`, {
    method: "DELETE"
  });

  const body = await response.json();

  if (!response.ok) {
    throw new Error(body.error ?? "Could not delete idea");
  }

  return body;
}

ideaForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const payload = {
    title: titleInput.value.trim(),
    description: descriptionInput.value.trim(),
    category: categoryInput.value,
    status: statusInput.value
  };

  try {
    if (ideaIdInput.value) {
      await updateIdea(ideaIdInput.value, payload);
      setMessage("Idea updated.", "success");
    } else {
      await createIdea(payload);
      setMessage("Idea created.", "success");
    }

    resetForm();
    await fetchIdeas();
  } catch (error) {
    setMessage(error.message, "error");
  }
});

ideaList.addEventListener("click", async (event) => {
  const target = event.target;

  if (!(target instanceof HTMLButtonElement)) {
    return;
  }

  const id = target.dataset.id;

  if (target.classList.contains("edit-button")) {
    const idea = currentIdeas.find((entry) => String(entry.id) === id);

    if (idea) {
      fillForm(idea);
    }

    return;
  }

  if (target.classList.contains("delete-button")) {
    try {
      await deleteIdea(id);
      setMessage("Idea deleted.", "success");
      await fetchIdeas();
    } catch (error) {
      setMessage(error.message, "error");
    }
  }
});

cancelButton.addEventListener("click", () => {
  resetForm();
  setMessage("Edit cancelled.");
});

refreshButton.addEventListener("click", fetchIdeas);
filterCategory.addEventListener("change", fetchIdeas);
filterStatus.addEventListener("change", fetchIdeas);
filterSearch.addEventListener("input", () => {
  window.clearTimeout(filterSearch._debounceId);
  filterSearch._debounceId = window.setTimeout(fetchIdeas, 250);
});

resetForm();
fetchIdeas();
