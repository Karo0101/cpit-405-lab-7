
const ACCESS_KEY = "cPS0iuHD3ZgWFMgirqks223acNVS6H-jR5zKdAi2PBI";
const API_URL = "https://api.unsplash.com/search/photos";

const searchInput = document.getElementById("search-input");
const xhrBtn = document.getElementById("xhr-btn");
const fetchBtn = document.getElementById("fetch-btn");
const asyncBtn = document.getElementById("async-btn");
const statusMessage = document.getElementById("status-message");
const resultsGrid = document.getElementById("results-grid");


function displayImages(photos, methodLabel) {
  resultsGrid.innerHTML = "";

  if (!photos || photos.length === 0) {
    statusMessage.textContent = `No images found (${methodLabel}).`;
    return;
  }

  statusMessage.textContent = `Showing ${photos.length} results using ${methodLabel}`;

  photos.forEach((photo) => {
    const card = document.createElement("div");
    card.className = "card";

    const img = document.createElement("img");
    img.src = photo.urls.small;
    img.alt = photo.alt_description || "Unsplash photo";

    const info = document.createElement("div");
    info.className = "card-info";

    const authorLink = document.createElement("a");
    authorLink.href = photo.user.links.html;
    authorLink.target = "_blank";
    authorLink.rel = "noopener noreferrer";
    authorLink.textContent = `Photo by ${photo.user.name}`;

    info.appendChild(authorLink);
    card.appendChild(img);
    card.appendChild(info);
    resultsGrid.appendChild(card);
  });
}

function getQuery() {
  const query = searchInput.value.trim();
  if (!query) {
    statusMessage.textContent = "Please enter a search term first.";
    return null;
  }
  return query;
}

// 1. XMLHttpRequest (XHR)
function searchWithXHR() {
  const query = getQuery();
  if (!query) return;

  statusMessage.textContent = "Loading with XHR...";
  const xhr = new XMLHttpRequest();
  const url = `${API_URL}?query=${encodeURIComponent(query)}&per_page=12`;

  xhr.open("GET", url, true);
  xhr.setRequestHeader("Authorization", `Client-ID ${ACCESS_KEY}`);

  xhr.onload = function () {
    if (xhr.status >= 200 && xhr.status < 300) {
      const data = JSON.parse(xhr.responseText);
      displayImages(data.results, "XMLHttpRequest (XHR)");
    } else {
      statusMessage.textContent = `XHR Error: ${xhr.status} ${xhr.statusText}`;
    }
  };

  xhr.onerror = function () {
    statusMessage.textContent = "Network error occurred while using XHR.";
  };

  xhr.send();
}


function searchWithFetchPromises() {
  const query = getQuery();
  if (!query) return;

  statusMessage.textContent = "Loading with Fetch (Promises)...";
  const url = `${API_URL}?query=${encodeURIComponent(query)}&per_page=12`;

  fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Client-ID ${ACCESS_KEY}`,
    },
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      displayImages(data.results, "Fetch with Promises");
    })
    .catch((error) => {
      statusMessage.textContent = `Fetch Error: ${error.message}`;
    });
}


async function searchWithAsyncAwait() {
  const query = getQuery();
  if (!query) return;

  statusMessage.textContent = "Loading with Async/Await...";
  const url = `${API_URL}?query=${encodeURIComponent(query)}&per_page=12`;

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Client-ID ${ACCESS_KEY}`,
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error ${response.status}`);
    }

    const data = await response.json();
    displayImages(data.results, "Fetch with Async/Await");
  } catch (error) {
    statusMessage.textContent = `Async/Await Error: ${error.message}`;
  }
}


xhrBtn.addEventListener("click", searchWithXHR);
fetchBtn.addEventListener("click", searchWithFetchPromises);
asyncBtn.addEventListener("click", searchWithAsyncAwait);


searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    searchWithAsyncAwait();
  }
});