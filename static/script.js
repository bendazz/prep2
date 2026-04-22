const loadBtn = document.getElementById("load-btn");
const statusEl = document.getElementById("status");
const list = document.getElementById("documents");

async function loadDocuments() {
  statusEl.textContent = "Loading...";
  list.innerHTML = "";

  try {
    const response = await fetch("/documents");
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }
    const documents = await response.json();

    if (documents.length === 0) {
      statusEl.textContent = "No documents found.";
      return;
    }

    for (const doc of documents) {
      const li = document.createElement("li");
      li.className = "document";

      const id = document.createElement("span");
      id.className = "doc-id";
      id.textContent = doc.id;

      const text = document.createElement("p");
      text.className = "doc-text";
      text.textContent = doc.document;

      li.appendChild(id);
      li.appendChild(text);
      list.appendChild(li);
    }

    statusEl.textContent = `Loaded ${documents.length} document${
      documents.length === 1 ? "" : "s"
    }.`;
  } catch (err) {
    statusEl.textContent = `Error: ${err.message}`;
  }
}

loadBtn.addEventListener("click", loadDocuments);
loadDocuments();

const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const searchStatus = document.getElementById("search-status");
const results = document.getElementById("results");

async function runSearch(event) {
  event.preventDefault();
  const query = searchInput.value.trim();
  if (!query) return;

  searchStatus.textContent = "Searching...";
  results.innerHTML = "";

  try {
    const url = `/search?query=${encodeURIComponent(query)}&n=5`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }
    const matches = await response.json();

    if (matches.length === 0) {
      searchStatus.textContent = "No matches.";
      return;
    }

    for (const match of matches) {
      const li = document.createElement("li");
      li.className = "document";

      const header = document.createElement("div");
      header.className = "doc-header";

      const id = document.createElement("span");
      id.className = "doc-id";
      id.textContent = match.id;

      const distance = document.createElement("span");
      distance.className = "doc-distance";
      distance.textContent = `distance: ${match.distance.toFixed(4)}`;

      header.appendChild(id);
      header.appendChild(distance);

      const text = document.createElement("p");
      text.className = "doc-text";
      text.textContent = match.document;

      li.appendChild(header);
      li.appendChild(text);
      results.appendChild(li);
    }

    searchStatus.textContent = `Top ${matches.length} result${
      matches.length === 1 ? "" : "s"
    }.`;
  } catch (err) {
    searchStatus.textContent = `Error: ${err.message}`;
  }
}

searchForm.addEventListener("submit", runSearch);
